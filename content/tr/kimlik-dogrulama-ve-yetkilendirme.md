---
title: 'Kimlik Doğrulama ve Oturum Yönetimi'
description: 'Parola saklama (bcrypt, argon2), oturum yönetimi, JWT güvenliği, OAuth 2.0 ve MFA mimarisi. Python kod örnekleri ile güvenli kimlik doğrulama uygulamaları.'
lastmod: 2026-12-23
hero: '/img/hero/hesap-parola.webp'
---

2009'da RockYou adlı sosyal uygulama şirketi 32 milyon kullanıcının parolasını sızdırdı. Parolalar düz metin olarak veritabanında duruyordu. Hiçbir koruma yoktu. Bu sızıntı, dünyanın en yaygın parola listelerinden birine kaynak oldu: o parolalar bugün hâlâ deneme yanılma (brute force) saldırılarında kullanılıyor.

**Özlü kural:** Parola asla düz metin olarak saklanmaz. Hash'lenir, tuzlanır ve yavaş bir algoritmayla işlenir. "Veritabanım güvende" diye düşünme; bir gün sızacağını varsay ve hırsızın içinde ne bulacağına bugünden karar ver.

**Hızlı ipucu:** Veritabanındaki parola kolonuna bak. Düz metin veya MD5 görüyorsan, bu gece düzelt.

## 59.1 Parola Saklama

Parola saklamanın tek doğru yolu vardır: yavaş, tuzlu ve maliyeti ayarlanabilen bir hash (özet) fonksiyonu kullanmak. Hızlı algoritmalar (MD5, SHA-1, SHA-256) parola saklamak için YANLIŞ'tır. Neden? Çünkü bu algoritmalar saldırgana saniyede milyarlarca deneme yaptırır. Saldırgan bir GPU (ekran kartı işlemcisi, İng. Graphics Processing Unit) ile saniyede 100 milyar MD5 hash üretebilir. Harf ve rakamdan oluşan 8 karakterlik her parola bir saatten kısa sürede denenir. Sembol eklesen de bir günü bulmaz.

### Kötü Yaklaşımlar

```python
import hashlib

# YANLIŞ 1: Düz metin saklama
def save_password_bad_v1(password):
    db.execute("INSERT INTO users (password) VALUES (?)", (password,))
    # Veritabanı sızarsa tüm parolalar açıkta

# YANLIŞ 2: MD5 (kırılmış, çok hızlı)
def save_password_bad_v2(password):
    hashed = hashlib.md5(password.encode()).hexdigest()
    db.execute("INSERT INTO users (password) VALUES (?)", (hashed,))
    # MD5 saniyede 100 milyar deneme yapılabilir
    # Rainbow table ile anında kırılır

# YANLIŞ 3: SHA-256 tuzsuz (hızlı, rainbow table açığı)
def save_password_bad_v3(password):
    hashed = hashlib.sha256(password.encode()).hexdigest()
    db.execute("INSERT INTO users (password) VALUES (?)", (hashed,))
    # SHA-256 saniyede milyarlarca deneme
    # Tuz yok, aynı parola aynı hash üretir
```

Üçü de yanlış. Hash kullanan ikisi bile işe yaramaz, çünkü HIZLI. Parola hash'lerken hız istemezsin, tam tersini istersin. Her deneme saniyenin milyarda biri yerine üçte biri kadar sürerse, 8 karakterlik rastgele parolaların hepsini denemek gerçekçi olmaktan çıkar. "123456" gibi bir parola yine hemen düşer, çünkü ilk denenenlerden biridir. Bu yüzden sızmış parola listelerinde geçen parolaları da kabul etme.

### Doğru Yaklaşım: bcrypt

```python
import bcrypt

def hash_password(password: str) -> bytes:
    """Parolayı bcrypt ile güvenli şekilde hash'le"""
    # 1. Parolayı bytes'a çevir
    password_bytes = password.encode('utf-8')

    # bcrypt en fazla 72 byte işler. Eski sürümler fazlasını sessizce keser,
    # bcrypt 5.0+ ValueError fırlatır. Sınırı kendin koy, kullanıcıya söyle.
    if len(password_bytes) > 72:
        raise ValueError("Parola 72 byte'tan uzun olamaz")

    # 2. bcrypt otomatik olarak tuz (salt) üretir
    # gensalt(12) içindeki 12, maliyet faktörüdür (cost factor)
    # Her artış, hashleme süresini 2 katına çıkarır
    # 12 = yaklaşık 0.3 saniye (varsayılan)
    salt = bcrypt.gensalt(rounds=12)
    
    # 3. Hash'le
    hashed = bcrypt.hashpw(password_bytes, salt)
    return hashed

def verify_password(password: str, hashed: bytes) -> bool:
    """Kullanıcı girişini doğrula"""
    password_bytes = password.encode('utf-8')
    if len(password_bytes) > 72:
        return False
    # checkpw, hash ve girişi karşılaştırır
    # timing attack'e karşı sabit süreli karşılaştırma yapar
    return bcrypt.checkpw(password_bytes, hashed)

# Kullanım
hashed_pw = hash_password("KullanicininParola123")
# Veritabanına hashed_pw kaydet

# Giriş doğrulama
if verify_password(input_password, stored_hashed_pw):
    print("Parola doğru")
else:
    print("Parola yanlış")
```

bcrypt'in özelliği: hash'in içinde tuz (salt) gömülüdür. Aynı parola her seferinde farklı hash üretir. Maliyet faktörü (rounds=12) zamanla artırılabilir, böylece donanım geliştikçe güvenlik seviyesi korunur.

### Alternatif: Argon2

```python
# Argon2, bcrypt'in halefidir, daha modern bir parola hash algoritmasıdır
# 2015 Parola Hashleme Yarışması kazananıdır
import argon2
from argon2 import PasswordHasher

ph = PasswordHasher(
    time_cost=3,       # İterasyon sayısı (yüksek = yavaş = güvenli)
    memory_cost=65536, # 64 MB bellek kullanımı (GPU saldırılarını engeller)
    parallelism=4,     # Eş zamanlı iş parçacığı sayısı
)

def hash_password_argon2(password: str) -> str:
    return ph.hash(password)

def verify_password_argon2(password: str, hash_str: str) -> bool:
    try:
        return ph.verify(hash_str, password)
    except argon2.exceptions.VerifyMismatchError:
        return False  # Parola yanlış
    except argon2.exceptions.InvalidHashError:
        return False  # Hash formatı bozuk
```

Argon2, GPU ve ASIC saldırılarına karşı daha dirençli çünkü bellek gereksinimi yüksektir. Saniyede 100 milyar MD5 hesaplayan bir ekran kartı, aynı anda ancak belleğine sığdığı kadar Argon2 hesabı yapabilir; burada her hesap 64 MB ister.

Node.js ve PHP'de de hazır işlevler var, kendin yazma:

```javascript
// Node.js (npm install argon2)
import argon2 from 'argon2';

const hash = await argon2.hash(password);
const ok = await argon2.verify(hash, password);
```

```php
<?php
$hash = password_hash($password, PASSWORD_DEFAULT);
$ok = password_verify($password, $hash);
```

Hangisini seçmeli? Yeni projede Argon2id kullan: bu kütüphanenin varsayılanıdır ve OWASP rehberinin de ilk tercihidir. Sistemin makul bir maliyet faktörüyle bcrypt kullanıyorsa acelen yok.

**Eski hash'lerden nasıl geçersin?** Kullanıcıların giriş yapmasını bekleme. Düz metin parolaları hemen hash'le. Eldeki MD5 veya SHA-1 değerlerini de bugün bcrypt veya Argon2'den geçir ve eski değeri sil. Kullanıcı bir sonraki girişinde parolayı doğruladıktan sonra onu doğrudan yeni algoritmayla hash'leyip kaydet. Eski yedeklerde kalan parolaları unutma. Parolalar bir kez sızdıysa hash'i değiştirmek yetmez, kullanıcılara parolalarını değiştirt.

{{< alert level="critical" >}}
Hangi algoritmayı kullanırsan kullan, kullanıcının parolasını ASLA loglama, ASLA ekrana yazma, ASLA hata mesajına ekleme. Parola hash'i bile loglanmamalı. Hata ayıklaman (debug) gerekiyorsa "parola doğru/yanlış" yaz, parolanın kendisini asla yazdırma.
{{< /alert >}}

**Pepper (Biber) kavramı:** Salt her kullanıcı için farklıdır ve hash'in içinde saklanır. Pepper ise tüm kullanıcılar için aynıdır ve veritabanının DIŞINDA, environment variable'da veya bir secret yöneticisinde (Vault, KMS) saklanır. Koda yazılmaz. Yalnızca veritabanını çalan saldırganda pepper olmaz, bu yüzden hash'ler üzerinde parola denemeye başlayamaz. Pepper'ı iyi sakla: kaybeder veya değiştirirsen eldeki hash'ler doğrulanamaz.

```python
import os
import hmac
import hashlib
import bcrypt

# Pepper uygulamanın environment variable'ında saklanır
# Veritabanında DEĞİL
PEPPER = os.environ['PASSWORD_PEPPER']  # örneğin: 32 byte rastgele string

def hash_with_pepper(password: str) -> bytes:
    """Önce pepper ile HMAC uygula, sonra bcrypt ile hash'le"""
    # 1. Parola + pepper -> HMAC-SHA256
    peppered = hmac.new(
        PEPPER.encode('utf-8'),
        password.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    
    # 2. Pepper'lanmış değeri bcrypt ile hash'le
    return bcrypt.hashpw(peppered.encode('utf-8'), bcrypt.gensalt(12))

def verify_with_pepper(password: str, hashed: bytes) -> bool:
    peppered = hmac.new(
        PEPPER.encode('utf-8'),
        password.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    return bcrypt.checkpw(peppered.encode('utf-8'), hashed)
```

{{< dodont >}}
+ Argon2id veya bcrypt (rounds=12+) kullan
+ Her kullanıcı için ayrı tuz (salt) kullan
+ Pepper değerini environment variable veya secret yöneticisinde sakla
+ Maliyet faktörünü yıllık gözden geçir, gerekirse artır
- MD5, SHA-1, SHA-256 ile parola hash'leme
- Aynı tuzu tüm kullanıcılar için kullanma
- Parolayı loglama, hata mesajına ekleme
- Kendi hash fonksiyonunu yazma
{{< /dodont >}}

## 59.2 Oturum Yönetimi

Kullanıcı giriş yaptı. Şimdi "bu kullanıcının oturumu hâlâ açık mı?" sorusunu her istekte yanıtlaman gerek. Bunu oturum (session) yönetimi ile yaparsın.

### Güvenli Oturum ID'si Üretimi

```python
import secrets

def generate_session_id() -> str:
    """ Kriptografik olarak güvenli oturum ID'si üret"""
    # secrets module, random'dan farklı olarak
    # işletim sisteminin entropy kaynağını kullanır
    # 32 byte = 256 bit = 43 karakterlik URL-safe string
    return secrets.token_urlsafe(32)

# KÖTÜ: random kullanma
import random
bad_id = str(random.randint(100000, 999999))  # Tahmin edilebilir!

# uuid4 rastgeledir ama 122 bit taşır ve sır olmak için tasarlanmamıştır.
# Oturum ID'si için secrets kullan.
```

### Güvenli Cookie Ayarları

```python
from flask import Flask, make_response

app = Flask(__name__)

@app.route('/login', methods=['POST'])
def login():
    # ... parola doğrulama ...
    
    session_id = generate_session_id()
    save_session(session_id, user_id)
    
    response = make_response("Giriş başarılı")
    response.set_cookie(
        'session_id',
        session_id,
        httponly=True,       # JavaScript erişemez (XSS koruması)
        secure=True,         # Sadece HTTPS üzerinden gönderilir
        samesite='Lax',      # CSRF koruması
        max_age=3600,        # 1 saat sonra cookie biter
        path='/',            # Tüm site geçerli
    )
    return response
```

| Cookie bayrağı | Ne yapar | Neden önemli |
|----------------|---------|-------------|
| `HttpOnly` | JavaScript cookie'ye erişemez | XSS ile cookie çalınmasını engeller |
| `Secure` | Cookie sadece HTTPS'te gönderilir | Dinleme (sniffing) saldırılarını engeller |
| `SameSite=Lax` | Başka siteden gelen POST ve gömülü isteklerde cookie gitmez (linke tıklamada gider) | CSRF'ye karşı ek koruma sağlar |
| `max_age` | Cookie'nin ömrü | Sonsuz oturum riskini azaltır |

`max_age` kuralını tarayıcı uygular, ama cookie'yi çalan saldırgan senin tarayıcını kullanmaz. Süreyi sunucuda da kontrol et. Kullanıcı çıkış yapınca oturumu sunucudan sil.

{{< alert level="warning" >}}
Oturumun iki tür zaman aşımı (timeout) vardır: mutlak (absolute) ve atıl (idle). Mutlak olan, kullanıcı ne kadar aktif olursa olsun belli bir süre sonra oturumu kapatır (örneğin 8 saat). Atıl olan, kullanıcı bir süre işlem yapmazsa kapatır. Kritik uygulamalarda ikisini birlikte kullan: örneğin 15 dk atıl + 8 saat mutlak.
{{< /alert >}}

**Oturum sabitleme (session fixation) saldırısı:** Saldırgan, kullanıcıya kendi belirlediği bir oturum ID'si verir (örneğin URL ile). Kullanıcı bu ID ile giriş yapar. Saldırgan aynı ID'yi kullanarak kullanıcı hesabına girer.

```python
def login_secure(user_id):
    # ESKİ oturum ID'sini hemen geçersiz kıl
    old_session = request.cookies.get('session_id')
    if old_session:
        delete_session(old_session)
    
    # HER ZAMAN yeni oturum ID'si üret
    # Giriş sırasında oturum ID değişmezse, fixation açığı var demektir
    new_session_id = generate_session_id()
    save_session(new_session_id, user_id)
    return new_session_id
```

## 59.3 JWT (JSON Web Token) Güvenliği

JWT (JSON Web Token), oturum bilgilerini JSON olarak taşıyan, dijital imzalı (digital signature) bir token'dır. Tarayıcıdan sunucuya her istekte gönderilir. Oturum bilgisi sunucuda değil, token'ın içinde taşınır (stateless).

JWT üç bölümden oluşur: `header.payload.signature`

```
eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjMsImV4cCI6MTcwMH0.aBcDeFgHiJkL
|-----header-----||------------payload------------||-signature|
```

### Doğru Kullanım

```python
import jwt
import datetime
import os

SECRET_KEY = os.environ['JWT_SECRET']  # Çok uzun, rastgele bir anahtar

def create_jwt(user_id: int) -> str:
    """Giriş yapmış kullanıcı için JWT üret"""
    payload = {
        'user_id': user_id,
        'iat': datetime.datetime.now(datetime.timezone.utc),  # Oluşturma zamanı
        'exp': (datetime.datetime.now(datetime.timezone.utc)
                + datetime.timedelta(minutes=15)),
        'iss': 'myapp',  # Token'ı kim yayınladı
        'aud': 'myapp-users',  # Token kimin için
    }
    # HS256 ile imzala
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')

def verify_jwt(token: str) -> dict:
    """Token'ı doğrula ve payload'u döndür"""
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=['HS256'],  # SADECE beklenen algoritma
            issuer='myapp',
            audience='myapp-users',
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise Exception("Token süresi dolmuş")
    except jwt.InvalidTokenError:
        raise Exception("Geçersiz token")
```

### Kritik Güvenlik Açıkları

**1. `alg: none` açığı:** En tehlikeli JWT açığı. Saldırgan token'ın header'ını `{"alg": "none"}` olarak değiştirir. Zayıf uygulamalar imzayı kontrol etmeden token'ı kabul eder.

```python
# KÖTÜ: imza kontrolünü tamamen kapatır (sahte token kabul edilir)
# ASLA böyle yapma!
payload = jwt.decode(token, options={"verify_signature": False})

# İYİ: sadece HS256 kabul eder, issuer ve audience'ı da doğrular
payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'],
                     issuer='myapp', audience='myapp-users')
# algorithms parametresi ZORUNLU, eksik olamaz
```

**2. Symmetric vs Asymmetric karışıklığı:** Sunucu RS256 (asymmetric) bekliyor ama algoritmayı token'ın header'ından okuyorsa, saldırgan header'ı HS256 (symmetric) yapar ve token'ı herkese açık public key ile imzalar. Sunucu aynı public key'i HMAC (Anahtarlı Özet Doğrulama Kodu, İng. Hash-based Message Authentication Code) anahtarı sanıp imzayı geçerli bulur. Çözüm: `algorithms` listesine sadece beklediğin tek algoritmayı yaz.

**3. Hassas veri payload'da:** JWT payload Base64 ile encode edilir, şifrelenmez. "password", "credit_card" gibi verileri payload'a KOYMA. Token'ı eline geçiren herkes içini okur.

{{< alert level="warning" >}}
JWT tek başına iptal edilemez. Bir token yayınladığında, süresi dolana kadar geçerlidir. Kullanıcı "çıkış yap" dediğinde, tarayıcı token'ı siler ama token hâlâ geçerlidir. Çalındıysa saldırgan süresi dolana kadar kullanabilir. Çözüm: kısa süreli access token (15 dk) + uzun süreli refresh token (7 gün). Refresh token'ı veritabanında hash'leyerek tut ki iptal edebilesin.
{{< /alert >}}

## 59.4 OAuth 2.0 ve OIDC

OAuth 2.0, bir uygulamanın başka bir uygulamada senin adına işlem yapmasına izin veren bir yetki protokolüdür. "Bu uygulamanın senin adına paylaşım yapmasına izin veriyor musun?" ekranını düşün. OIDC (OpenID Connect), OAuth 2.0'ın üzerine kurulu bir kimlik doğrulama katmanıdır. "... ile giriş yap" düğmelerinin çoğunun arkasında o vardır.

En yaygın akış: Authorization Code Flow + PKCE

```python
# OAuth 2.0 Authorization Code Flow (kabaca)
import base64
import hashlib
import hmac
import secrets
from urllib.parse import urlencode

import requests

# 1. state ve PKCE değerlerini üret, kullanıcının oturumunda sakla
state = secrets.token_urlsafe(32)
pkce_verifier = secrets.token_urlsafe(64)
digest = hashlib.sha256(pkce_verifier.encode()).digest()
pkce_challenge = base64.urlsafe_b64encode(digest).rstrip(b'=').decode()
session['oauth_state'] = state
session['pkce_verifier'] = pkce_verifier

# 2. Kullanıcıyı yetki sunucusuna yönlendir
auth_url = "https://auth.example.com/authorize?" + urlencode({
    "response_type": "code",
    "client_id": CLIENT_ID,
    "redirect_uri": REDIRECT_URI,
    "scope": "openid profile email",
    "state": state,                    # CSRF koruması
    "code_challenge": pkce_challenge,  # PKCE
    "code_challenge_method": "S256",   # Yazmazsan "plain" sayılır!
})
# Tarayıcı auth_url'e yönlenir

# 3. Yetki sunucusu kod ile geri döner
# https://app.example.com/callback?code=xyz123&state=xxx
expected = session.pop('oauth_state', None)
received = request.args.get('state', '')
if not expected or not hmac.compare_digest(
        expected.encode(), received.encode()):
    abort(400, "state uyuşmuyor")

# 4. Kodu access token ile takas et
response = requests.post("https://auth.example.com/token", data={
    "grant_type": "authorization_code",
    "code": request.args['code'],
    "client_id": CLIENT_ID,
    "code_verifier": session.pop('pkce_verifier'),  # PKCE
    "redirect_uri": REDIRECT_URI,
}, timeout=10)
response.raise_for_status()
access_token = response.json()["access_token"]
```

**PKCE (Proof Key for Code Exchange):** Mobil ve tek sayfa uygulamalarında client_secret güvenli saklanamaz. PKCE, her yetki isteği için dinamik bir secret üretir. OAuth güvenlik rehberi RFC 9700 (Ocak 2025), mobil ve tek sayfa uygulamaları gibi public client'larda PKCE'yi zorunlu tutar, sunucu tarafındaki confidential client'larda önerir. Sen hepsinde kullan.

{{< accordion question="Implicit flow neden önerilmiyor?" id="implicit-flow" >}}
Eski OAuth 2.0 uygulamalarında "implicit flow" kullanılırdı. Bu akışta access token doğrudan URL fragment'ında (`#access_token=...`) gönderilir. Sorun: token tarayıcı geçmişinde kalabilir, sayfadaki başka betiklere sızabilir, loglara düşebilir. Modern uygulamalarda implicit flow yerine authorization code flow + PKCE kullanılır. Token URL'de taşınmaz, ayrı bir POST isteğiyle alınır.
{{< /accordion >}}

## 59.5 MFA (Çok Faktörlü Doğrulama, İng. Multi-Factor Authentication) Mimarisi

Multi-Factor Authentication (MFA), kullanıcının kim olduğunu kanıtlamak için iki veya daha fazla faktör ister. Faktörler:

- **Bildiği bir şey** (parola, PIN)
- **Sahip olduğu bir şey** (telefon, donanım anahtarı)
- **Olduğu bir şey** (parmak izi, yüz tanıma)

### TOTP (Time-based One-Time Password)

```python
import time
import pyotp

# 1. Kullanıcı için benzersiz secret üret
secret = pyotp.random_base32()  # 32 karakter base32
# Bu secret'i ŞİFRELEYEREK kullanıcı ile birlikte sakla
# (hash'leme: geri okuman gerekir)
# Kullanıcıya QR kod olarak göster (Google Authenticator ile tara)

# 2. 6 haneli kod üret (30 saniyede bir değişir)
totp = pyotp.TOTP(secret)
current_code = totp.now()  # örneğin: "123456"

# 3. Giriş sırasında kullanıcının girdiği kodu doğrula
user_code = request.form['mfa_code']
step = int(time.time()) // 30
# Aynı zaman diliminde ikinci girişi reddet: çalınan kod tekrar kullanılamasın
if totp.verify(user_code) and user.last_totp_step != step:
    user.last_totp_step = step  # veritabanına kaydet
    print("MFA doğrulandı")
else:
    print("Yanlış kod")
    # Burada rate limiting yap: 3 yanlıştan sonra kilitle
```

**Backup codes:** Telefonunu kaybeden kullanıcı hesaba giremez. Bunun için kayıt sırasında tek kullanımlık yedek kodlar üret ve kullanıcıdan bunları yazdırmasını veya güvenli bir yere kaydetmesini iste:

```python
import secrets

def generate_backup_codes(count=10) -> list:
    """Tek kullanımlık yedek kodlar üret"""
    codes = []
    for _ in range(count):
        # Her kod 16 haneli, tire ile ayrık (örneğin: A1B2-C3D4-E5F6-0789)
        raw = secrets.token_hex(8).upper()
        formatted = '-'.join([raw[i:i+4] for i in range(0, 16, 4)])
        codes.append(formatted)
    # Kullanıcıya bir kez göster. Veritabanına
    # hash'leyerek yaz, kullanılanı sil.
    return codes
```

{{< alert level="tip" >}}
MFA uygularken rate limiting şarttır. 6 haneli bir TOTP kodunun yalnızca 1.000.000 kombinasyonu vardır. Sınırsız denemeye izin verirsen, otomatik bir araç er ya da geç geçerli kodu tutturur. Çözüm: 3 yanlış denemeden sonra kod girişini 15 dakika kilitle veya her denemede bekleme süresini uzat. Kullanıcıya da haber ver: kod ekranına kadar gelen kişi parolayı zaten biliyor demektir.
{{< /alert >}}

{{< scenario label="Senaryo: JWT Token Çalındı" >}}
Bir kullanıcının JWT token'ı XSS (Siteler Arası Betik Çalıştırma, İng. Cross-Site Scripting) açığı ile çalındı. Saldırgan bu token'ı kullanarak API'ye (Uygulama Programlama Arayüzü, İng. Application Programming Interface) istek gönderiyor. JWT stateless olduğu için sunucu token'ın çalındığını bilemez. Token'ın süresi 1 saat. Bu 1 saat boyunca saldırgan istediği işlemi yapabilir. Çözüm: access token süresini kısa tut (15 dakika). Daha uzun süreli oturum için refresh token kullan ve refresh token'ı veritabanında tut. Çalınma şüphesi olduğunda refresh token'ı veritabanından sil. Kullanıcı yeniden giriş yapar, saldırgan da access token'ın süresi dolunca dışarıda kalır.
{{< /scenario >}}

{{< accordion question="SMS tabanlı MFA neden önerilmiyor?" id="sms-mfa" >}}
SMS ile gönderilen doğrulama kodu, SIM swap saldırısına açıktır. Saldırgan telefon sağlayıcısını kandırıp kullanıcının numarasını kendi SIM kartına aktarır. Artık doğrulama SMS'leri saldırgana gider. Ayrıca SMS uçtan uca şifreli değildir ve operatörler arası sinyalleşme ağındaki (SS7) açıklarla ele geçirilebilir. NIST (ABD Ulusal Standartlar ve Teknoloji Enstitüsü, İng. National Institute of Standards and Technology), SMS tabanlı MFA'yı "kısıtlı kullanım" kategorisine aldı. Kimlik doğrulayıcı uygulama (TOTP) daha güvenlidir. Passkey veya YubiKey gibi bir donanım anahtarı ondan da güvenlidir, çünkü oltalamaya dayanır: TOTP kodu sahte siteye yazılabilir, passkey yazılamaz. Kullanıcının başka seçeneği yoksa SMS, hiç MFA olmamasından iyidir.
{{< /accordion >}}

{{< checklist title="Kimlik Doğrulama Güvenlik Kontrol Listesi" >}}
- Parolalar Argon2id veya bcrypt (rounds=12+) ile hash'leniyor
- Her kullanıcı için ayrı salt + pepper kullanılıyor
- Oturum ID'leri secrets.token_urlsafe ile üretiliyor
- Cookie'lerde HttpOnly + Secure + SameSite bayrakları açık
- Girişte yeni oturum ID üretiliyor (fixation koruması)
- JWT'de algorithms parametresi zorunlu, alg:none kabul edilmiyor
- JWT payload'da hassas veri yok
- Access token kısa (15 dk), refresh token veritabanında
- MFA var (passkey veya TOTP), rate limiting açık
- Backup codes üretiliyor ve tek kullanımlık
{{< /checklist >}}

**Gerçek olay:** 2012'de LinkedIn'den parolalar sızdı. İlk başta yaklaşık 6,5 milyon hash ortaya çıktı, 2016'da ise 160 milyondan fazla hesabın etkilendiği anlaşıldı. Parolalar SHA-1 ile hash'lenmişti ama tuzsuz (unsalted). Saldırganlar milyonlarca parolayı kolayca kırdı. Veriler yeraltı pazarlarında satıldı, aynı parolayı başka yerde kullananlar orada da riske girdi. Ders: hash yetmez, tuz (salt) ve yavaş algoritma şarttır.

**Benzetme:** Kimlik doğrulama, bir binanın kapısındaki güvenlik görevlisidir. Parolanı söylersin, içeri alır. Oturum yönetimi, içeride dolaşırken "hâlâ sen misin?" diye biletini kontrol eden görevlidir. JWT ise mühürlü bir bilettir: görevli her seferinde mühre ve son kullanma saatine bakar, ama "bu bilet iptal edildi mi?" diye listeye bakmaz. Bilet çalınırsa, süresi dolana kadar başkası senin yerine gezer.

## 59.6 Passkeys ve WebAuthn — Parola Sonrası

Parolaların temel sorunu: insanlar kötü seçer, yeniden kullanır, dolandırıcıya kendi eliyle verir. Çözüm: **parolayı tamamen kaldır**. Apple, Google ve Microsoft'un 2022'de birlikte destek sözü verdiği passkey (geçiş anahtarı) tam olarak bunu yapar.

**Passkey nasıl çalışır?**

Passkey bir kriptografik anahtar çiftidir:
- **Açık anahtar (public key):** Sunucuda saklanır
- **Özel anahtar (private key):** Cihazında veya parola yöneticinde durur. Onu Secure Enclave ya da TPM (Trusted Platform Module) gibi bir donanım veya uçtan uca şifreleme korur

Giriş yaparken:
1. Sunucu sana rastgele bir değer (challenge) gönderir
2. Yüzünle, parmak izinle veya ekran kilidiyle onay verirsin, cihazın bu değeri özel anahtarla imzalar
3. Sunucu imzayı açık anahtarla doğrular
4. Özel anahtar sunucuya hiçbir zaman gönderilmez

**Avantajları:**

- **Oltalamaya (phishing) dayanıklı:** Passkey alan adına bağlıdır. Google passkey'in sahte `g00gle.com` sitesinde çalışmaz.
- **Sızıntıda çalınacak şey az:** Sunucuda yalnızca açık anahtar var, hırsızın işine yaramaz.
- **Kullanımı kolay:** Hatırlanacak parola yok, giriş saniyeler sürer.
- **Senkronize:** Apple iCloud Anahtar Zinciri, Google Şifre Yöneticisi ve birçok parola yöneticisi passkey'leri cihazların arasında taşır. Donanım anahtarındaki (hardware security key) passkey ise o anahtardan çıkmaz.
- **Farklı markalar arasında çalışır:** Telefonundaki passkey ile, QR kod okutarak başka marka bir bilgisayarda giriş yapabilirsin.

**Dezavantajları:**

- Cihazını kaybetme riski var (senkronizasyon, ikinci bir passkey ve hesap kurtarma bunu azaltır)
- Eski sistemler desteklemeyebilir
- Bazı kullanıcılar parola alışkanlığını kolay bırakamaz
- Zayıf halka hesap kurtarma olur: "passkey'imi kaybettim" yolu bir SMS koduna çıkıyorsa saldırgan oraya gider

**WebAuthn (W3C standardı):**

```javascript
// Tarayıcı API: passkey oluşturma
const credential = await navigator.credentials.create({
  publicKey: {
    challenge: new Uint8Array([/* sunucudan gelen random */]),
    rp: { name: "Şirketim", id: "sirketim.com" },
    user: {
      id: new Uint8Array([/* user id */]),
      name: "ahmet@sirketim.com",
      displayName: "Ahmet"
    },
    pubKeyCredParams: [
      { type: "public-key", alg: -7 },   // ES256
      { type: "public-key", alg: -257 }  // RS256
    ],
    authenticatorSelection: {
      residentKey: "required",      // passkey: kullanıcı adı yazmadan giriş
      userVerification: "required"  // cihaz kilidi zorunlu: biyometri veya PIN
    }
  }
});

// Giriş: passkey kullanma
const assertion = await navigator.credentials.get({
  publicKey: {
    challenge: new Uint8Array([/* yeni random */]),
    allowCredentials: [{ type: "public-key", id: credential.rawId }],
    userVerification: "required"
  }
});

// İki sonucu da sunucuya gönder. Sunucu challenge, origin, rpId ve imzayı
// doğrulamalı. Bunu elle yazma: simplewebauthn veya
// py_webauthn gibi bir kütüphane kullan.
```

**Geçiş stratejisi:**

Passkey'i mevcut parolanın yanında ek seçenek olarak sun, kullanıcı hazır olunca geçsin. Herkesi bir günde zorlarsan kullanıcı kaybedersin. Google, Apple ve Microsoft da ikisini yan yana yürüttü. Passkey'i doğru anda öner, örneğin başarılı bir girişin hemen ardından.

**Kurumsal geçiş:**

Passkey, Zero Trust mimarisine iyi oturur: çok faktörlüdür, oltalamaya dayanır ve kullanımı kolaydır. [Zero Trust Mimarisi](/tr/zero-trust-mimarisi/) bölümünde onu "kimlik" (identity) sütununda ele alıyoruz.

## İlgili Bölümler

- [Hesap ve Parola Güvenliği](/tr/hesap-parola/)
- [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/)
- [Enjeksiyon Saldırıları ve Savunma](/tr/enjeksiyon-saldirilari/)
- [Erişim Kontrolü ve API Güvenliği](/tr/erisim-kontrolu-ve-api-guvenligi/)
- [Hata Yönetimi, Loglama ve İş Mantığı](/tr/hata-log-ve-is-mantigi/)
