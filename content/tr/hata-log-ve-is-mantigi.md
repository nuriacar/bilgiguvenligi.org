---
title: 'Hata Yönetimi, Loglama ve İş Mantığı'
description: 'Hata anında kapalı kalan kod, güvenli loglama, parola sıfırlama akışı, yarış durumu ve iş mantığı açıkları.'
lastmod: 2026-12-23
hero: '/img/hero/haftalik-kontrol.webp'
---

Bir alışveriş sitesinde 100 TL'lik indirim kuponu var, tek kullanımlık. Biri aynı anda yirmi sekmeden "uygula" düğmesine basıyor. Kupon yirmi kez işliyor. SQL injection yok, XSS yok, tarama araçlarının hepsi yeşil. Kod tam olarak yazıldığı gibi çalıştı. Sorun, kimsenin "ya aynı anda gelirse?" diye sormamış olması.

**Özlü kural:** Güvenlik açıklarının bir kısmı yanlış kodda değil, düşünülmemiş durumdadır. "Ya hata olursa? Ya iki kez gelirse? Ya sırayı atlarsa?" diye sor.

OWASP Top 10:2025 bu konuların ikisine ayrı yer verir: loglama ve uyarı hataları (A09) ile beklenmedik durumların yanlış yönetilmesi (A10).

## 61.1 Hata Anında Kapı Kapalı Kalsın

Elektrik kesilince kapı kilidin açılıyor mu, kapanıyor mu? Kodunda da aynı soru var. Yetki servisi yanıt vermezse ne olur?

```python
# KÖTÜ: Hata olunca herkese izin veriyor (fail-open)
def can_delete(user, document):
    try:
        return permission_service.check(user.id, 'delete', document.id)
    except Exception:
        return True  # "Kullanıcı mağdur olmasın"

# İYİ: Hata olunca reddediyor (fail-closed)
def can_delete(user, document):
    try:
        return permission_service.check(user.id, 'delete', document.id)
    except Exception:
        logger.exception('permission check failed')
        return False
```

Aynı düşünce her yerde geçerli: imza doğrulanamadıysa geçersiz say, virüs taraması çalışmadıysa dosyayı bekletmeye al, yapılandırma okunamadıysa uygulamayı başlatma.

## 61.2 Kullanıcıya Az, Loga Çok

Hata sayfasında çıkan dosya yolu, SQL sorgusu veya kütüphane sürümü saldırgan için haritadır.

```python
import logging
import uuid
from werkzeug.exceptions import HTTPException

logger = logging.getLogger(__name__)

@app.errorhandler(Exception)
def handle_error(error):
    if isinstance(error, HTTPException):
        return error  # 404, 403 gibi beklenen hatalar
    error_id = uuid.uuid4().hex
    # Ayrıntı yalnızca logda
    logger.exception('unexpected error id=%s', error_id)
    # Kullanıcıya numara yeter
    return {'error': 'Something went wrong', 'id': error_id}, 500
```

Kullanıcı destek hattına numarayı söyler, sen logda o numarayı ararsın. Herkes mutlu, saldırgan hariç.

## 61.3 Ne Loglanır, Ne Loglanmaz?

```python
# KÖTÜ: Parola loga düştü. Logu gören herkes görür, yedeklerde yıllarca kalır
logger.info(f"login: {username} {password}")

# İYİ: Kim, nereden, ne oldu. %r satır sonlarını
# kaçışlar, sahte log satırı eklenemez
logger.info("login failed user=%r ip=%s", username, request.remote_addr)
```

| Logla | Asla loglama |
|-------|--------------|
| Başarılı ve başarısız girişler | Parola, yanlış yazılmış parola bile |
| Yetki reddi (403) | Oturum cookie'si, token, API anahtarı |
| Parola, e-posta ve yetki değişikliği | Kart numarası, CVV |
| Yönetici işlemleri | T.C. kimlik numarası, sağlık verisi |
| Doğrulama ve imza hataları | İsteğin gövdesinin tamamı |

{{< alert level="warning" >}}
**Yanlış yazılmış parolayı da loglama.** İnsanlar çoğu zaman tek harf yanlış yazar veya başka sitedeki parolasını girer. Ayrıca parolayı kullanıcı adı kutusuna yazanlar da olur; bu yüzden "bilinmeyen kullanıcı adı" kaydına da dikkat et.
{{< /alert >}}

Kimsenin bakmadığı log, log değildir. En az şunlara uyarı kur: bir hesaba çok sayıda başarısız giriş, bir IP'den çok sayıda 403, yeni yönetici eklenmesi, logların kesilmesi. Logları uygulamanın silemeyeceği ayrı bir yere gönder: sisteme giren kişinin ilk işi izini silmektir.

## 61.4 Yarış Durumu (Race Condition)

```python
# KÖTÜ: Kontrol ile işaretleme arasında boşluk var
coupon = db.execute(
    "SELECT used FROM coupons WHERE code = ?", (code,)
).fetchone()
if coupon and not coupon[0]:
    apply_discount(order)
    db.execute("UPDATE coupons SET used = 1 WHERE code = ?", (code,))

# İYİ: Kontrol ve işaretleme tek adımda. Yalnızca
# bir istek 1 satır değiştirebilir
def redeem_coupon(db, code):
    result = db.execute(
        "UPDATE coupons SET used = 1 WHERE code = ? AND used = 0",
        (code,)
    )
    db.commit()
    return result.rowcount == 1
```

İki istek aynı anda "kullanılmamış" yanıtını alırsa ikisi de geçer. Çözüm, kontrolü ve değişikliği veritabanına **tek işlemde** yaptırmaktır. Aynı açık şuralarda da çıkar: para çekme, stok düşme, oy verme, davet kodu, "ilk 100 kişiye" kampanyası.

## 61.5 Parola Sıfırlama

En sağlam giriş ekranını yapıp yanına kâğıttan bir arka kapı koymak: "Şifremi unuttum" budur.

```python
import hashlib
import secrets
import time

def request_reset(db, email):
    user = db.execute(
        "SELECT id FROM users WHERE email = ?", (email,)
    ).fetchone()
    if user:
        token = secrets.token_urlsafe(32)
        db.execute("DELETE FROM resets WHERE user_id = ?", (user[0],))
        db.execute(
            "INSERT INTO resets (token_hash, user_id, expires) "
            "VALUES (?, ?, ?)",
            (hashlib.sha256(token.encode()).hexdigest(),
             user[0], time.time() + 1800)
        )
        db.commit()
        send_mail(email, f"https://example.com/reset#{token}")
    return "Bu adres kayıtlıysa bağlantı gönderdik."

def use_reset(db, token):
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    row = db.execute(
        "DELETE FROM resets WHERE token_hash = ? AND expires > ? "
        "RETURNING user_id",
        (token_hash, time.time())
    ).fetchone()
    db.commit()
    return row[0] if row else None  # Tek kullanımlık: kullanılınca silinir
```

Bu kodda önemli olanlar:

- **Aynı yanıt.** "Böyle bir kullanıcı yok" demek, kimin üye olduğunu söylemektir. Süre de ele verebilir: e-postayı arka planda, kuyruğa koyarak gönder.
- **Token'ın kendisi değil özeti saklanır.** Veritabanı sızarsa bağlantılar işe yaramaz.
- **30 dakika ve tek kullanım.** Yeni istek eskisini geçersiz kılar.
- **Bağlantıdaki alan adı sabit.** Onu isteğin `Host` başlığından üretme: saldırgan kendi alan adını yazdırıp token'ı kendine getirtebilir.
- **Sıfırlama sonrası** bütün oturumları kapat ve kullanıcıya e-postayla haber ver. İki adımlı doğrulamayı atlatma.
- Bu uca [hız sınırı](/tr/erisim-kontrolu-ve-api-guvenligi/) koy.

Güvenlik sorusu kullanma. "Annenizin kızlık soyadı" gizli bir bilgi değildir.

## 61.6 İş Mantığı Açıkları

Bunları hiçbir tarama aracı bulamaz, çünkü kuralı yalnızca sen bilirsin.

- **Fiyat istekten geliyor:** `{"urun": 5, "fiyat": 1}`. Fiyatı her zaman sunucuda hesapla.
- **Eksi adet:** Sepete -3 adet koyunca toplam düşüyor. Alt sınırı kontrol et.
- **Adım atlama:** Ödeme sayfasını geçip doğrudan "sipariş tamam" adresine gitmek. Her adımda bir öncekinin bittiğini sunucuda kontrol et.
- **İade döngüsü:** Kuponla al, kuponsuz fiyattan iade et.
- **Deneme sürümü:** `ali+1@`, `ali+2@` ile sonsuz ücretsiz ay.

{{< scenario label="Kötü Niyetli Kullanıcı Oyunu" >}}
Yeni özelliği bitirdin. Ekipten birine on dakika ver, tek görevi hile yapmak olsun: bedavaya almak, iki kez almak, başkasınınkini almak, sırayı atlamak. Buldukları her yol bir teste dönüşsün. Bu oyun, çoğu tarama aracının bulamadığını bulur ve pahalı değildir: bir kahve yeter.
{{< /scenario >}}

{{< dodont >}}
+ Hata durumunda reddet
+ Kullanıcıya hata numarası ver, ayrıntıyı loga yaz
+ Kontrol ve değişikliği tek veritabanı işleminde yap
+ Fiyatı, yetkiyi ve adımı sunucuda hesapla
+ Hile senaryolarını otomatik teste çevir
- Hatayı boş bir `except: pass` ile yutma
- Parola, token veya kart numarası loglama
- "Bu e-posta kayıtlı değil" deme
- Gizli form alanına güvenme
{{< /dodont >}}

{{< checklist title="Hata, Log ve İş Mantığı Kontrol Listesi" >}}
- Yetki servisi çökünce erişim reddediliyor
- Üretimde ayrıntılı hata sayfası kapalı
- Loglarda gizli bilgi olmadığı kontrol edildi
- Kritik olaylara uyarı kurulu ve biri bakıyor
- Tek kullanımlık işlemler aynı anda gelen isteklerle sınandı
- Sıfırlama bağlantısı kısa ömürlü ve tek kullanımlık
- Fiyat ve adet sunucuda doğrulanıyor
{{< /checklist >}}

**Benzetme:** Lunaparkta bilet kontrolü sağlam, ama çıkış kapısından geri girilebiliyor. Kapıdaki görevli işini kusursuz yapıyor. Açık, planı çizen kimsenin çıkıştan girmeyi düşünmemiş olmasında.

## İlgili Bölümler

- [Erişim Kontrolü ve API Güvenliği](/tr/erisim-kontrolu-ve-api-guvenligi/)
- [Kimlik Doğrulama ve Oturum Yönetimi](/tr/kimlik-dogrulama-ve-yetkilendirme/)
- [Olay Müdahalesi](/tr/olay-mudahalesi/)
- [Diğer Kritik Web Zafiyetleri](/tr/diger-web-zafiyetleri/)
- [Dosya Yükleme ve Dış Veri](/tr/dosya-yukleme-ve-dis-veri/)
