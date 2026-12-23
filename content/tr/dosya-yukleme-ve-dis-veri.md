---
title: 'Dosya Yükleme ve Dış Veri'
description: 'Güvenli dosya yükleme, zip bombası ve zip slip, XXE, webhook imza doğrulama ve dış API verisine güvenmeme.'
lastmod: 2026-12-23
hero: '/img/hero/veri-paylasimi.webp'
---

Bir profil fotoğrafı yükleme düğmesi koydun. Kullanıcı `tatil.jpg` yüklüyor. Bir başkası `kedi.php` yüklüyor. Sunucun ikisini de aynı klasöre kaydediyor. Sonra ikinci kişi tarayıcısına `site.com/uploads/kedi.php` yazıyor ve sunucunda komut çalıştırmaya başlıyor. Arada karmaşık bir saldırı yok: sen "dosya getir" dedin, o da getirdi.

**Özlü kural:** Dışarıdan gelen her şey, adı ne derse desin, içeriğine bakılana kadar yabancıdır. Dosya, XML, webhook, başka bir şirketin API'si: hepsi.

## 63.1 Dosya Yükleme

### Kötü Kod (Kırılgan)

```python
# KÖTÜ: Dosya adına ve uzantısına güveniyor
@app.post('/photo')
def upload_photo():
    file = request.files['photo']
    file.save('static/uploads/' + file.filename)
    return 'ok'
```

Bu üç satırda dört sorun var:

- `file.filename` saldırganın elinde. `../../app.py` yazıp başka bir dosyanın üstüne yazabilir.
- Dosya, sunucunun dağıttığı klasörde. `.html` veya `.svg` yüklerse içindeki betik senin sitende çalışır. PHP çalıştıran bir sunucuda `.php` komut çalıştırır.
- Boyut sınırı yok. 50 GB'lık dosya diski doldurur.
- `Content-Type` başlığını kontrol etsen de fark etmez, onu da saldırgan yazar.

### İyi Kod (Güvenli)

```python
import secrets
from pathlib import Path
from flask import Flask, abort, request
from PIL import Image

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5 MB sınırı
UPLOAD_DIR = Path('/srv/uploads')  # Web kök dizininin dışında
ALLOWED = {'JPEG': '.jpg', 'PNG': '.png', 'WEBP': '.webp'}

@app.post('/photo')
def upload_photo():
    file = request.files.get('photo')
    if file is None:
        abort(400)
    try:
        # İçeriğe bakar, ada değil
        image = Image.open(file.stream, formats=list(ALLOWED))
        extension = ALLOWED[image.format]
        image = image.convert('RGB')
        # JPEG yorum alanı kayıtta korunur; sil ki yalnızca piksel kalsın
        image.info = {}
    except (OSError, ValueError, SyntaxError, Image.DecompressionBombError):
        abort(400)
    name = secrets.token_hex(16) + extension  # Adı biz veririz
    image.save(UPLOAD_DIR / name)
    return {'file': name}, 201
```

Neden işe yarıyor? Resmi açıp ek bilgilerini silerek yeniden kaydettiğin için içine gizlenmiş betik ve konum bilgisi gibi fazlalıklar geride kalır. Adı sen verdiğin için yol oyunu biter. Klasör web kökünün dışında olduğu için dosya doğrudan çalıştırılamaz.

Resim olmayan dosyalarda (PDF, Word) yeniden kaydetmek zordur. O zaman:

- Dosyaları **ayrı bir alan adından** sun (`dosya.ornek.com` değil, `ornek-dosyalar.com`). Böylece betik çalışsa bile oturum cookie'ne ulaşamaz.
- `Content-Disposition: attachment` ve `X-Content-Type-Options: nosniff` başlıklarını ekle: tarayıcı açmaz, indirir.
- İndirirken yetkiyi yeniden kontrol et. Rastgele ad, yetki kontrolünün yerine geçmez.
- Zararlı yazılım taraması yap, ama tek savunman bu olmasın.

{{< alert level="warning" >}}
**SVG resim değildir, belgedir.** İçinde JavaScript taşıyabilir. Kullanıcıdan SVG kabul etme. Şartsa ayrı alan adından ve indirme olarak sun.
{{< /alert >}}

## 63.2 Zip Dosyaları

Zip açmanın iki tuzağı var. **Zip slip:** arşivin içindeki dosyanın adı `../../etc/cron.d/x` olabilir ve klasörünün dışına yazılır. **Zip bombası:** birkaç kilobaytlık dosya açılınca gigabaytlara çıkar.

```python
import zipfile
from pathlib import Path

MAX_TOTAL = 100 * 1024 * 1024  # 100 MB
MAX_FILES = 1000

def safe_extract(archive_path, target):
    target = Path(target).resolve()
    with zipfile.ZipFile(archive_path) as archive:
        members = archive.infolist()
        if (len(members) > MAX_FILES
                or sum(m.file_size for m in members) > MAX_TOTAL):
            raise ValueError('archive too large')
        for member in members:
            if not (target / member.filename).resolve().is_relative_to(target):
                raise ValueError('path outside the target folder')
        archive.extractall(target)
```

Python'un `extractall` işlevi `..` parçalarını kendisi temizler, ama birçok dilin kütüphanesi bunu yapmaz. Kontrolü açıkça yazmak niyetini de belgeler ve şüpheli arşivi sessizce düzeltmek yerine reddeder.

## 63.3 XXE (XML Dış Varlık Saldırısı, İng. XML External Entity)

XML'in unutulmuş bir özelliği var: belge, "şu dosyanın içeriğini buraya koy" diyebilir.

```xml
<?xml version="1.0"?>
<!DOCTYPE order [
  <!ENTITY file SYSTEM "file:///etc/passwd">
]>
<order><note>&file;</note></order>
```

Ayrıştırıcın bunu dinlerse siparişin not alanında sunucunun kullanıcı listesi yazar. Aynı yolla iç ağdaki adreslere istek de attırılabilir (bkz. [SSRF](/tr/diger-web-zafiyetleri/)).

```python
# pip install defusedxml
from defusedxml.ElementTree import fromstring

# DTD veya varlık görürse hata verir
root = fromstring(xml_text, forbid_dtd=True)
```

- **Python:** Yerleşik `xml.etree` dış varlıkları yüklemez, ama iç içe varlıklarla belleği şişiren saldırılara karşı `defusedxml` kullan.
- **Java:** Birçok ayrıştırıcıda DTD varsayılan olarak açıktır. `disallow-doctype-decl` özelliğini `true` yap.
- **PHP:** 8.0 ve sonrasında dış varlıklar varsayılan olarak yüklenmez. `LIBXML_NOENT` bayrağını verme, onu geri açar.
- **Unutulan yer:** `.docx`, `.xlsx` ve `.svg` dosyalarının içi de XML'dir.

## 63.4 Webhook Doğrulama

Ödeme sağlayıcın "para geldi" diye senin adresine istek atar. O adresi bulan herkes de atabilir. İmzayı doğrulamazsan, isteyen herkes siparişini "ödendi" yapar.

```python
import hashlib
import hmac
import os
import time
from flask import Flask, abort, request

app = Flask(__name__)
WEBHOOK_SECRET = os.environ['WEBHOOK_SECRET'].encode()

@app.post('/webhook/payment')
def payment_webhook():
    body = request.get_data()  # Ham gövde: imza bunun üzerinden hesaplanır
    timestamp = request.headers.get('X-Timestamp', '')
    signature = request.headers.get('X-Signature', '')
    if not timestamp.isdecimal() or abs(time.time() - int(timestamp)) > 300:
        abort(400)  # Eski isteğin tekrar gönderilmesini engeller
    expected = hmac.new(
        WEBHOOK_SECRET,
        timestamp.encode() + b'.' + body,
        hashlib.sha256
    ).hexdigest()
    # Süresi sabit karşılaştırma
    if not hmac.compare_digest(expected.encode(), signature.encode()):
        abort(401)
    event = request.get_json()
    if already_processed(event['id']):  # Aynı olay iki kez gelebilir
        return '', 200
    process(event)
    return '', 200
```

{{< alert level="info" >}}
Başlık adları ve imzalanan metnin biçimi sağlayıcıya göre değişir. Sağlayıcının resmî kütüphanesi varsa imzayı kendin hesaplama, onu kullan. Yukarıdaki kod mantığı gösterir.
{{< /alert >}}

Sık yapılan üç hata: JSON'u ayrıştırıp yeniden metne çevirerek imza hesaplamak (bir boşluk değişir, imza tutmaz), `==` ile karşılaştırmak ve imza tutmayınca "test ortamıdır" deyip devam etmek.

## 63.5 Başkasının API'sinden Gelen Veri

"Bu bizim iş ortağımız" cümlesi doğrulama değildir. Onlar ele geçirilirse gelen veri de saldırganındır.

- Yanıtı şemaya göre doğrula: beklediğin alanlar, beklediğin türler.
- Zaman aşımı koy: `requests.get(url, timeout=5)`. Yoksa onların arızası senin arızan olur.
- Ekrana basarken kaçışla, sorguya koyarken parametre kullan. Kaynağı kullanıcı olmasa da [enjeksiyon](/tr/enjeksiyon-saldirilari/) aynı enjeksiyondur.
- Yönlendirmeleri körü körüne izleme.

{{< scenario label="Senaryo: Özgeçmiş Yükleme" >}}
Bir şirket iş başvuru sayfasında PDF kabul ediyor ve yalnızca uzantıya bakıyor. Saldırgan `ozgecmis.pdf.html` yüklüyor. Dosya şirketin kendi alan adından açılıyor. İK çalışanı tıklayınca sayfadaki betik onun oturumuyla bütün adayların bilgilerini indiriyor. Tek bir "indir" başlığı ve ayrı bir alan adı bunu durdururdu.
{{< /scenario >}}

{{< dodont >}}
+ Dosyanın türünü içeriğinden anla
+ Dosya adını sen üret
+ Web kökünün dışında, mümkünse ayrı alan adında sakla
+ Webhook imzasını ham gövde üzerinden doğrula
+ Dış isteklere zaman aşımı koy
- Uzantıya veya Content-Type başlığına güvenme
- Kullanıcıdan gelen SVG'yi sitenin içinde gösterme
- Arşivi boyutuna bakmadan açma
- İmza tutmayan webhook'u işleme
{{< /dodont >}}

{{< checklist title="Dış Veri Kontrol Listesi" >}}
- Yüklemede boyut sınırı var
- İzin verilen türler listesi var ve içerikten doğrulanıyor
- Yüklenen dosya sunucuda çalıştırılamıyor
- İndirme sırasında yetki kontrol ediliyor
- XML ayrıştırıcıda DTD kapalı
- Webhook'larda imza, zaman ve tekrar kontrolü var
- Dış API yanıtları şemaya göre doğrulanıyor
{{< /checklist >}}

**Benzetme:** Apartman görevlisi, kargocunun elindeki kutunun üstünde "kitap" yazıyor diye kutuyu doğrudan kasanın yanına koymaz. Kimden geldiğine bakar, kapıda tutar, sahibine haber verir. Dosya yükleme alanın da o kapıdır.

## İlgili Bölümler

- [Diğer Kritik Web Zafiyetleri](/tr/diger-web-zafiyetleri/)
- [Enjeksiyon Saldırıları](/tr/enjeksiyon-saldirilari/)
- [Erişim Kontrolü ve API Güvenliği](/tr/erisim-kontrolu-ve-api-guvenligi/)
- [Hata Yönetimi, Loglama ve İş Mantığı](/tr/hata-log-ve-is-mantigi/)
