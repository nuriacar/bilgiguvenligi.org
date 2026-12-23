---
title: 'Kriptografi ve Secret Yönetimi'
description: 'Zayıf şifreleme algoritmaları, AES ve ChaCha20 ile veri şifreleme, secret management, anahtar yönetimi ve secret tarama araçları. Python cryptography kütüphanesi ile pratik örnekler.'
lastmod: 2026-12-23
hero: '/img/hero/hesap-parola.webp'
---

Şöyle bir senaryo düşün: Bir kripto para borsası, müşteri veritabanını şifreliyor. Veriler AES-256 ile korunuyor. Ama şifreleme anahtarı da aynı veritabanında, şifrelenmemiş bir tabloda duruyor. Saldırgan veritabanına sızdığında hem kasayı hem anahtarı aynı anda ele geçiriyor. Şifreleme, anahtarı üstünde duran bir kilit kadar işe yarıyor: hiç.

Kriptografi, veriyi okunamaz hale getirip yalnızca doğru anahtara sahip kişinin okuyabilmesini sağlar. Ama yanlış kullanıldığında, sahte güvenlik hissi yaratır. Zayıf bir algoritmayla korunan sistem, şifresiz olandan daha tehlikeli olabilir. Çünkü şifresiz sistem en azından "korunmuyorum" der; zayıf şifreli sistem "güvendeyim" yalanını söyler.

**Özlü kural:** Kendi şifreleme algoritmanı yazma. Standart, test edilmiş, açık kriptografi kütüphaneleri kullan. Kendi kriptografini yazmak, güvenlikte yapabileceğin en ağır hatalardan biridir.

**Hızlı ipucu:** Kod tabanında `grep -rinE "md5|sha-?1|\bdes\b|3des|rc4|ecb" .` çalıştır. Çıkan her satırda kırılmış bir algoritma kullanılıyor olabilir.

## 66.1 Zayıf Şifreleme Algoritmaları

Bazı algoritmalar kırılmıştır ve artık güvenli değildir. Canlı sistemde (production) kullanma.

| Algoritma | Tür | Durum | Yerine ne |
|-----------|-----|-------|-----------|
| MD5 | Hash | **Kırık** | SHA-256+ veya bcrypt/Argon2 (parola için) |
| SHA-1 | Hash | **Kırık** | SHA-256 veya SHA-3 |
| DES | Simetrik | **Kırık** (56-bit anahtar) | AES-256 |
| 3DES | Simetrik | **Kullanımdan kalktı** | AES-256 |
| RC4 | Simetrik | **Kırık** | AES-256-GCM veya ChaCha20-Poly1305 |
| RSA-1024 | Asimetrik | **Zayıf** | RSA-2048+ veya ECDSA (imza için) |
| ECB mode | Mod | **Güvensiz** (desen sızdırır) | GCM veya CBC+HMAC |

{{< alert level="critical" >}}
ECB (Electronic Codebook) modunda şifrelenen veride desenler görünür. Ünlü "ECB pingvin" örneği: bir pingvin resmi ECB ile şifrelendiğinde, şifreli veride pingvinin silueti hâlâ görülebilir. ECB ASLA kullanılmamalıdır. Her zaman GCM (hem şifreler hem bütünlük sağlar) veya CBC + HMAC (Anahtarlı Özet Doğrulama Kodu, İng. Hash-based Message Authentication Code) kullan.
{{< /alert >}}

**Parolayı şifreleme, özetle.** Şifrelenen parola, anahtar çalınınca geri açılır. SHA-256 de tek başına yetmez: çok hızlıdır, saldırgan saniyede milyarlarca deneme yapabilir. Parola için Argon2id veya bcrypt gibi bilerek yavaş çalışan bir yöntem kullan.

**Kuantum bilgisayarlar:** Yeterince güçlü bir kuantum bilgisayar RSA ve ECDSA'yı kırabilir. Bugün kaydedilen şifreli trafik de o gün açılabilir. NIST buna dayanıklı ilk standartları 2024'te yayınladı (anahtar değişimi için ML-KEM, imza için ML-DSA). Uzun yıllar gizli kalması gereken verin varsa TLS kütüphaneni güncel tut ve ML-KEM desteğini sor. AES-256 bu tehdide karşı güvenli sayılıyor.

## 66.2 Veri Şifreleme (Rest vs Transit)

Veriyi iki yerde şifrelemen gerekir: dururken (at rest) ve hareket halindeyken (in transit).

### Transit (Hareket Halinde): TLS (Aktarım Katmanı Güvenliği, İng. Transport Layer Security)

Veri ağ üzerinden giderken TLS ile şifrelenir. HTTPS, TLS'nin web'deki kullanımıdır.

```python
# Python requests ile TLS baglantisi
import requests

# DOĞRU: HTTPS kullan + sertifika doğrulama açık (varsayılan) + timeout
response = requests.get('https://api.example.com/data', timeout=10)
# requests varsayılan olarak sertifikayi dogrular

# KÖTÜ: TLS doğrulamayi kapatma (ASLA!)
response = requests.get('https://api.example.com/data', verify=False)
# verify=False, "herhangi bir sertifikayi kabul et" demek
# Ortadaki adam saldirisina açık
```

{{< alert level="warning" >}}
`verify=False` Python requests kodunda en sık görülen güvenlik hatasıdır. Geliştirici, self-signed sertifika sorunu yaşamamak için `verify=False` yazıp işini çözer. Bu, tüm TLS güvenliğini sıfırlar. Doğru çözüm: CA sertifikanı sisteme eklemek veya `verify='/path/to/ca-bundle.crt'` kullanmak.
{{< /alert >}}

### Rest (Dururken): Uygulama Seviyesinde Şifreleme

Veritabanında saklanan hassas veriler (T.C. No, kredi kartı, sağlık kaydı) uygulama seviyesinde şifrelenmelidir. Veritabanı şifrelemesi (TDE - Transparent Data Encryption) disk seviyesinde korur ama veritabanına sızan biri tüm veriyi okuyabilir.

```python
import os
import sqlite3
from cryptography.fernet import Fernet

# 1. Anahtari TEK SEFER, uygulamanin DISINDA uret ve guvenli yerde sakla:
#    python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
# Her acilista generate_key() cagirma: onceki kayitlari bir daha acamazsin!
# Anahtar veritabaninda DEGIL, KMS / Vault veya environment variable'da
fernet = Fernet(os.environ['TC_ENCRYPTION_KEY'])

# 2. Hassas veriyi sifrele
def encrypt_tc_no(tc_no: str) -> bytes:
    """TC Kimlik No'yu veritabanina kaydetmeden once sifrele"""
    return fernet.encrypt(tc_no.encode('utf-8'))

# 3. Sifreyi coz (sadece uygulama icinde)
def decrypt_tc_no(encrypted: bytes) -> str:
    return fernet.decrypt(encrypted).decode('utf-8')

# Kullanim
db = sqlite3.connect('app.db')
db.row_factory = sqlite3.Row  # sutunlara adiyla erismek icin
encrypted_tc = encrypt_tc_no("12345678901")
db.execute(
    "INSERT INTO citizens (tc_no_encrypted) VALUES (?)",
    (encrypted_tc,)
)
db.commit()

# Okuma
row = db.execute(
    "SELECT tc_no_encrypted FROM citizens WHERE id = ?", (user_id,)
).fetchone()
tc_no = decrypt_tc_no(row['tc_no_encrypted'])
```

**Fernet nedir?** Python `cryptography` kütüphanesinin sağladığı, AES-128-CBC + HMAC-SHA256 kullanan yüksek seviyeli bir şifreleme API'sidir (Uygulama Programlama Arayüzü, İng. Application Programming Interface). Şifreleme + bütünlük kontrolü tek turda yapar. Anahtar üretimi, IV üretimi, zaman damgası otomatiktir. "Yanlış kullanma" ihtimalini en aza indirir.

{{< alert level="info" >}}
**Kanun ne diyor?** KVKK Madde 12 "gerekli her türlü teknik ve idari tedbiri" almanı ister, o maddede şifrelemeyi adıyla anmaz. GDPR ise şifrelemeyi uygun tedbirlere örnek gösterir (Madde 32). GDPR'a göre çalınan veri saldırgan için okunamaz durumdaysa, örneğin şifreliyse, etkilenen kişilere haber vermen gerekmeyebilir (Madde 34). Bu ancak anahtar da sızmadıysa işe yarar. İki kanun ayrıdır. Bu genel bilgidir, hukuki danışmanlık değildir.
{{< /alert >}}

### AES-GCM ile Daha İnce Kontrol

```python
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os

# 256-bit anahtar uret
key = AESGCM.generate_key(bit_length=256)
aesgcm = AESGCM(key)

# Şifrele
# nonce: her sifreleme icin BENZERSIZ olmali (asla tekrar kullanma!)
# 96-bit nonce standarttir
nonce = os.urandom(12)
plaintext = "Gizli mesaj".encode('utf-8')
ciphertext = aesgcm.encrypt(nonce, plaintext, associated_data=None)
# nonce gizli degildir: ciphertext ile birlikte sakla, cozerken lazim

# Coz
decrypted = aesgcm.decrypt(nonce, ciphertext, associated_data=None)
```

{{< accordion question="Veritabanı şifrelemesi (TDE) yeterli mi?" id="tde-yeterli" >}}
Hayır. TDE (Transparent Data Encryption) disk seviyesinde şifreler. Disk fiziksel olarak çalınırsa veri korunur. Ama saldırgan veritabanına SQL injection ile sızarsa, TDE bir işe yaramaz çünkü veritabanı veriyi şifresi çözülmüş halde verir. Uygulama seviyesi şifreleme, veriyi veritabanına yazılmadan önce şifreler. Sızan saldırgan şifreli veriyi görür, anahtarsız okuyamaz. İkisini birlikte kullan: TDE disk için, uygulama şifrelemesi veri için.
{{< /accordion >}}

## 66.3 Koddaki Secret'lar

En yaygın ve en tehlikeli güvenlik hatası: API anahtarları, parolalar ve bağlantı string'lerinin koda gömülmesidir.

### Kötü Kod (Kırılgan)

```python
# KODDA SECRET BIRAKMA - ASLA!
API_KEY = "sk-1234567890abcdef"
DB_PASSWORD = "SuperSecret123!"
AWS_SECRET = "wJalrXUt+something"
JWT_SECRET = "my-secret-key"

# Bu kod git history'sine islenir
# Git gecmisinden silmek neredeyse imkansizdir
# GitHub'a push edersen, bot'lar dakikalar icinde yakalar
```

{{< alert level="critical" >}}
Herkese açık bir GitHub deposuna push edilen secret, dakikalar içinde saldırganlar tarafından bulunabilir. Otomatik tarayıcılar yeni commit'leri sürekli izler. Secret'ı silsen bile git history'sinde kalır. Sızan bir AWS anahtarı, sana çok yüksek bir fatura çıkarabilir (kripto madenci bot'lar hesabı kullanır).
{{< /alert >}}

### Doğru Yaklaşım: Environment Variables

```python
import os

# Environment variable'dan oku
# .env dosyasi git'e commit EDILMEZ (.gitignore'a ekle!)
API_KEY = os.environ['API_KEY']
DB_PASSWORD = os.environ['DB_PASSWORD']
JWT_SECRET = os.environ['JWT_SECRET']

# Varsayilan deger VERME (production'da yanlislikla varsayılan calismasin)
# KÖTÜ: API_KEY = os.environ.get('API_KEY', 'default-key')
# İYİ: KeyError fırlat, eksik secret uygulama başlamasın
```

**`.env` dosyası:**

```bash
# .env (bu dosya .gitignore'da OLMALI)
API_KEY=api-anahtarin-buraya
DB_PASSWORD=guclu-parola-buraya
JWT_SECRET=32-bayt-rastgele-deger-buraya
```

**`.gitignore`:**

```
.env
.env.*
*.pem
*.key
```

### Daha İyi: Vault Çözümleri

Environment variables da sızabilir (process listesi, crash dump, loglar). Daha güvenli yöntem, secret'ları merkezi bir vault'ta tutmak:

```python
# HashiCorp Vault ornegi
import hvac

# Vault'a baglan
client = hvac.Client(
    url='https://vault.internal:8200',
    token=os.environ['VAULT_TOKEN']  # Sadece bu tek secret env'de
)

# Secret'i Vault'tan dinamik olarak oku
secret = client.secrets.kv.read_secret_version(
    path='database/production',
    mount_point='secret'
)
db_password = secret['data']['data']['password']
```

Vault'un avantajları:
- Secret'lar loglanmaz (sadece erişim loglanır)
- Dinamik secret üretimi (veritabanı motoru gibi destekleyen motorlarda, kısa ömürlü parola)
- Otomatik rotasyon (parolayı belirlediğin aralıkla değiştirir)
- Audit trail (kim, ne zaman, hangi secret'a erişti)

{{< dodont >}}
+ Secret'ları environment variable veya Vault'ta sakla
+ .env dosyasını .gitignore'a ekle
+ Secret eksikse uygulamayı başlatma, hata verdir (fail-fast)
+ Secret'ları periyodik olarak rotate et
- API anahtarını koda gömme
- Secret için varsayılan değer tanımlama
- .env dosyasını commit etme
- Secret'ı loglama, hata mesajında gösterme
{{< /dodont >}}

## 66.4 Key Management

Şifreleme anahtarları (encryption key), şifrelenmiş veriden daha değerlidir. Anahtarın sızarsa şifreli verinin tamamı okunabilir. Anahtar yönetimi şifrelemeden daha zor ve daha önemlidir.

### Anahtar Üretimi

```python
import secrets

# KRIPTOGRAFIK GUVENLI rastgele bytes uret
# random module KULLANMA (tahmin edilebilir)
# secrets module isletim sistemi entropy kaynagini kullanir

# 256-bit (32 byte) symmetric key
symmetric_key = secrets.token_bytes(32)

# 128-bit (16 byte) API key (URL-safe string)
api_key = secrets.token_urlsafe(16)

# 128-bit rastgele ID (hex string)
unique_id = secrets.token_hex(16)
```

{{< alert level="warning" >}}
Python'un `random` modülü kriptografi için KULLANILMAZ. `random`, Mersenne Twister adlı sözde rastgele sayı üreteci kullanır. İç durum bilinirse tüm "rastgele" sayılar tahmin edilebilir. Kriptografi için her zaman `secrets` modülünü kullan. `secrets`, işletim sisteminin `/dev/urandom` kaynağını kullanır.
{{< /alert >}}

### Anahtar Rotasyonu

Anahtar sonsuza kadar aynı kalmamalıdır. Sızma şüphesi olmasa bile, periyodik rotasyon şarttır:

```python
# Anahtar rotasyon stratejisi
# 1. Yeni anahtar uret
# 2. Yeni veriler yeni anahtarla sifrelenir
# 3. Eski veriler talep geldikce yeni anahtarla yeniden sifrelenir
# 4. Tum veri migrate edildiginde eski anahtar imha edilir

# Anahtar versiyonlama
key_versions = {
    'v1': old_encryption_key,  # read-only (gecis donemi)
    'v2': current_encryption_key,  # read + write
}

def encrypt_data(plaintext: bytes) -> tuple:
    """Veriyi mevcut anahtarla sifrele, versiyonu ile birlikte dondur"""
    version = 'v2'
    ciphertext = encrypt_with_key(key_versions[version], plaintext)
    return (version, ciphertext)  # versiyon da kaydedilir

def decrypt_data(version: str, ciphertext: bytes) -> bytes:
    """Dogru versiyondaki anahtarla coz"""
    key = key_versions[version]
    return decrypt_with_key(key, ciphertext)
```

### HSM (Hardware Security Module)

En yüksek seviye anahtar koruması HSM'dir. HSM, anahtarları fiziksel olarak koruyan donanım modülüdür. Anahtar HSM'den asla çıkmaz; tüm şifreleme işlemleri HSM içinde yapılır. Bankacılık, devlet ve askeri sistemlerde kullanılır.

Cloud alternatifleri:
- AWS KMS (Key Management Service)
- Google Cloud KMS
- Azure Key Vault
- HashiCorp Vault (self-hosted)

## 66.5 Secret Tarama Araçları

Koda gömülmüş secret'ları otomatik tespit eden araçlar:

**truffleHog:** Git reposundaki commit tarihçesini tarar, yüksek entropili string'leri ve bilinen pattern'leri (AWS key, Stripe key, etc.) arar.

```bash
# truffleHog ile repo tara
trufflehog git https://github.com/example/repo.git

# Tum commit tarihcesini tarar
# Sizdirdigin bir secret 2 yil once bile olsa bulur
```

**git-secrets:** AWS tarafından geliştirildi. Pre-commit hook olarak çalışır ve içinde secret varsa commit'i engeller.

```bash
# git-secrets kurulumu
git secrets --install
git secrets --register-aws

# Pre-commit hook olarak calisir
# Commit sirasinda AWS key pattern kontrolu yapar
# Eslesme varsa commit reddedilir
```

**Keyik:** Bizim geliştirdiğimiz [Keyik](https://timurg.org/tr/products/keyik), Base64 gibi kodlamalarla saklanmış anahtarları da çözüp arar. Koda karışmış kart numarası, IBAN ve T.C. kimlik numarasını da bulur. VS Code eklentisi sen yazarken uyarır.

**pre-commit ile otomatik koruma:**

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/trufflesecurity/trufflehog
    rev: v3.101.0  # güncel sürümü kontrol et: pre-commit autoupdate --freeze
    hooks:
      - id: trufflehog

  - repo: https://github.com/Yelp/detect-secrets
    rev: v1.5.0
    hooks:
      - id: detect-secrets
        args: ['--baseline', '.secrets.baseline']
```

Bu yapılandırma ile her `git commit` öncesinde otomatik olarak secret taraması yapılır. detect-secrets için önce bir kez `detect-secrets scan > .secrets.baseline` çalıştır. Secret bulunursa commit engellenir. Ama hook geliştiricinin bilgisayarında çalışır ve atlanabilir (`--no-verify`); bu yüzden aynı taramayı CI'da ve GitHub push protection ile de yap.

{{< accordion question="Secret'ı git history'sinden nasıl silerim?" id="git-secret-sil" >}}
Önce secret'ı hemen yenile: yeni anahtar üret, eskisini iptal et. En önemli adım budur; eski secret history'de kalsa bile artık işe yaramaz. Sonra history'yi temizle. `git rm` ya da sonraki bir commit'te silmek onu history'den kaldırmaz. Bunun için `git filter-repo` veya `BFG Repo-Cleaner` kullan (git, eski `filter-branch` komutunu artık önermiyor). Bu işlem commit hash'lerini değiştirir, herkesin depoyu yeniden clone etmesi gerekir.
{{< /accordion >}}

{{< scenario label="Senaryo: AWS Anahtarı Sızıntısı" >}}
Bir geliştirici, AWS access key'i kod içinde bırakıp GitHub public reposuna pushladı. 4 dakika sonra otomatik bir bot, anahtarı tespit etti. Bot, anahtarla AWS API'sine bağlandı, 50 EC2 instance (büyük sunucu) açtı ve kripto para madenciliği başlattı. 6 saat sonra AWS alarm verdiğinde fatura 14.000 dolardı. Çözüm: AWS console'dan anahtarı iptal et (1 dakika), bütün bölgelerdeki instance'ları kapat (5 dakika), CloudTrail'de saldırganın yeni kullanıcı veya anahtar açıp açmadığına bak ve varsa sil, AWS Support'a başvur (faturada indirim istemek için). En iyisi bunu baştan önlemek: secret tarayan bir pre-commit hook, bu senaryoyu commit aşamasında durdururdu.
{{< /scenario >}}

{{< checklist title="Kriptografi ve Secret Yönetimi Kontrol Listesi" >}}
- MD5, SHA-1, DES, RC4, ECB mod kullanılmıyor
- Veri at rest: AES-256-GCM veya Fernet ile şifreli
- Veri in transit: TLS kullanılıyor, verify=False yok
- Kodda hardcoded secret yok
- Secret'lar environment variable veya Vault'ta
- .env .gitignore'da
- pre-commit hook ile secret tarama otomatik
- Anahtar rotasyon politikası tanımlı (örn. 90 günde bir)
- Kriptografik rastgelelik için secrets modülü kullanılıyor
{{< /checklist >}}

**Gerçek olay:** 2020'de donanım cüzdanı üreticisi Ledger'ın e-ticaret veritabanı sızdırıldı. Yaklaşık 272.000 müşterinin adı, posta adresi, telefonu ve aldığı ürün yıl sonunda bir hacker forumunda yayınlandı. Şirket, cüzdanların ve paraların etkilenmediğini açıkladı. Ama bu liste, dolandırıcılara kripto parası olan insanların adresini vermiş oldu ve müşteriler kimlik avı mesajlarına hedef oldu. Ders: ürünün kriptografisi sağlam olsa bile yanındaki müşteri veritabanını korumazsan insanlar zarar görür. Hassas alanları şifrele, anahtarı ayrı yerde tut, ihtiyacın olmayan veriyi sil.

**Benzetme:** Kriptografi, bir kasadır. Kasanın sağlamlığı, kasayı üreten firmanın (AES, RSA) kalitesine bağlıdır. Kendi kasanı yapmaya çalışma. Anahtar yönetimi ise kasanın anahtarını nerede sakladığındır. Anahtarı kasanın üstüne bantlamak (koda gömmek), anahtarı güvenli kutuda (Vault) saklamaktan çok daha risklidir.

## İlgili Bölümler

- [Kimlik Doğrulama ve Oturum Yönetimi](/tr/kimlik-dogrulama-ve-yetkilendirme/)
- [Erişim Kontrolü ve API Güvenliği](/tr/erisim-kontrolu-ve-api-guvenligi/)
- [Shadow IT](/tr/shadow-it/)
- [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/)
- [DevSecOps Araçları](/tr/devsecops-araclari/)
