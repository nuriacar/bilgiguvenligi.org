---
title: 'Diğer Kritik Web Zafiyetleri'
description: "SSRF, mass assignment, insecure deserialization, security misconfiguration, frontend framework güvenliği (React/Angular/Vue) ve OWASP Top 10'un geri kalanı."
lastmod: 2026-12-23
hero: '/img/hero/internet-tarayici-guvenligi.webp'
---

SQL injection, XSS ve CSRF'yi [Enjeksiyon Saldırıları](/tr/enjeksiyon-saldirilari/) bölümünde işledik. Ama OWASP Top 10 bununla bitmiyor. SSRF ile bulut sunucusunun metadata servisinden kimlik bilgisi çalmak, mass assignment ile admin olmak, insecure deserialization ile uzaktan kod çalıştırmak, frontend framework'lerin "bypass security" tuzağına düşmek: bunlar yayındaki gerçek sistemlerde bulunan açıklardır. Capital One'ın 2019'da 100 milyondan fazla kişiyi etkileyen ihlali SSRF ile başladı.

Bu bölüm, [Enjeksiyon Saldırıları](/tr/enjeksiyon-saldirilari/) ve [Kimlik Doğrulama](/tr/kimlik-dogrulama-ve-yetkilendirme/) bölümlerinin dışında kalan kritik web zafiyetlerini toplar: SSRF, mass assignment (toplu atama), insecure deserialization (güvensiz geri yükleme), security misconfiguration (yanlış yapılandırma) ve frontend framework güvenliği. Her biri için yanlış ve doğru kodu yan yana göreceksin.

## 62.1 SSRF (Sunucu Taraflı İstek Sahteciliği, İng. Server-Side Request Forgery)

SSRF, sunucunu saldırganın vekiline çevirir. Saldırgan, sunucudan kendi yerine istek yapmasını ister. Sunucu güvenlik duvarı (firewall) arkasında olduğu için, saldırganın doğrudan ulaşamayacağı kaynaklara (iç servisler, bulut metadata, yönetim arayüzleri) erişebilir.

**Senaryo:** Sitende "URL'den profil fotoğrafı yükle" özelliği var. Kullanıcı `https://example.com/avatar.jpg` girer, sunucu onu indirir. Saldırgan `http://169.254.169.254/latest/meta-data/iam/security-credentials/` girer. Bu, AWS EC2'nin metadata servisidir ve sunucudan erişilebilir. Saldırgan, sunucunun IAM (Kimlik ve Erişim Yönetimi, İng. Identity and Access Management) kimlik bilgilerini alır ve AWS hesabında o sunucunun rolü neye izin veriyorsa onu yapar. Rol fazla genişse bu, hesabın tamamı demektir.

```python
# KÖTÜ: SSRF'ye açık, her URL'ye istek atar
import requests
from flask import Flask, request

app = Flask(__name__)

@app.route('/fetch_avatar')
def fetch_avatar():
    url = request.args.get('url')
    r = requests.get(url)  # saldırgan iç IP/localhost/metadata girebilir
    return r.content

# İYİ: allowlist + tüm IP'leri kontrol et + kontrol ettiğin IP'ye bağlan
import ipaddress
import socket
from urllib.parse import urlparse

import urllib3
from flask import Response, abort

ALLOWED_DOMAINS = {'cdn.example.com', 'avatars.githubusercontent.com'}
# SVG yok: script içerebilir
ALLOWED_TYPES = {'image/png', 'image/jpeg', 'image/webp'}
MAX_BYTES = 5 * 1024 * 1024

def resolve_public_ip(hostname):
    """Adresi çöz; tek bir iç ağ IP'si bile varsa reddet"""
    infos = socket.getaddrinfo(
        hostname, 443, socket.AF_INET, socket.SOCK_STREAM
    )
    ips = [info[4][0] for info in infos]
    for ip in ips:
        addr = ipaddress.ip_address(ip)
        # is_global: özel ağ, localhost, 169.254.x.x ve
        # 100.64.x.x için False döner
        if not addr.is_global or addr.is_multicast:
            abort(400, 'Internal IP blocked')
    return ips[0]

@app.route('/fetch_avatar')
def fetch_avatar():
    parsed = urlparse(request.args.get('url', ''))
    host = parsed.hostname

    # 1. HTTPS ve 443 zorunlu
    if parsed.scheme != 'https' or parsed.port not in (None, 443):
        abort(400, 'Only HTTPS allowed')

    # 2. Domain allowlist
    if host not in ALLOWED_DOMAINS:
        abort(400, 'Domain not allowed')

    # 3. DNS'i bir kez çöz, IP'yi kontrol et
    ip = resolve_public_ip(host)
    path = parsed.path or '/'
    if parsed.query:
        path += '?' + parsed.query

    # 4. Kontrol ettiğin IP'ye bağlan (DNS rebinding koruması).
    #    Sertifika yine alan adına göre doğrulanır.
    pool = urllib3.HTTPSConnectionPool(
        ip, port=443, server_hostname=host, assert_hostname=host,
        cert_reqs='CERT_REQUIRED', timeout=5, retries=False,
    )
    # 5. Redirect'leri takip etme: iç adrese yönlendirme yapılabilir
    r = pool.request('GET', path, headers={'Host': host},
                     redirect=False, preload_content=False)

    # 6. Sadece resim döndür, boyutu sınırla
    if r.status != 200 or r.headers.get('Content-Type') not in ALLOWED_TYPES:
        abort(400, 'Not an image')
    data = r.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        abort(400, 'Too large')
    return Response(data, mimetype=r.headers['Content-Type'])
```

{{< alert level="warning" >}}
Bulut ortamında SSRF kritiktir. AWS sunucuların hâlâ IMDSv1 kabul ediyorsa tek bir SSRF açığı sunucunun kimlik bilgilerini saldırgana verebilir. Metadata servisinde `HttpTokens=required` ayarıyla IMDSv2'yi zorunlu kıl: bu sürüm, PUT isteğiyle alınan bir token ister. Diğer bulut sağlayıcılarında da metadata servisi vardır, onların ayarlarına da bak.
{{< /alert >}}

## 62.2 Mass Assignment (Overposting)

Bu açık, framework'lerin bir "kolaylığından" doğar: form verisi modele otomatik atanır. Saldırgan isteğe fazladan bir alan ekler: `is_admin=true`. Sunucu, bu alanı da işler ve kullanıcı admin olur.

**Senaryo:** Kayıt formu: `name`, `email`, `password`. Backend:

```python
# KÖTÜ: Gelen her şey doğrudan modele gidiyor
@app.route('/register', methods=['POST'])
def register():
    user = User(**request.json)  # saldırgan {"is_admin": true} eklerse?
    db.session.add(user)
    db.session.commit()
    return 'OK'

# Saldırgan payload: {"name": "x", "email": "x@x.com",
# "password": "x", "is_admin": true}
# User admin olarak oluşturuldu!
```

```python
# İYİ: Whitelist ile sadece beklenen alanları al
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    user = User(
        name=data.get('name'),
        email=data.get('email'),
        password=hash_password(data.get('password'))
        # is_admin, is_premium, role: KESİNLİKLE yok
    )
    db.session.add(user)
    db.session.commit()
    return 'OK'

# Python dataclass / Pydantic ile de çözüm
from pydantic import BaseModel, ConfigDict

class RegisterDTO(BaseModel):
    # Varsayılan davranış fazla alanı SESSİZCE yok saymaktır; forbid ile reddet
    model_config = ConfigDict(extra='forbid')

    name: str
    email: str
    password: str
    # is_admin burada yok, gönderilirse ValidationError
```

{{< dodont >}}
+ **Alanları beyaz listeyle (whitelist) seç:** Sadece beklenen form alanlarını al
+ **DTO kalıbını kullan:** Pydantic veya dataclass ile girdi modeli tanımla
+ **Alan izinlerini açıkça yaz:** Hangi alan yazılabilir, hangisi salt okunur, belirt (Django REST Framework'te `read_only_fields`, Rails'te strong parameters)
+ **Denetim kaydı tut:** Yetki değişikliklerini logla, olağandışı olanlara uyarı kur
- **Toplu atama yapma:** request.json içeriğini doğrudan modele açma, en tehlikeli kalıp budur
- **ORM'nin "auto-fill" özelliğine güvenme:** Alanın formda olmaması onu korumaz
- **Formda alan yok diye güvenli sayma:** Saldırgan kendi isteğini yazar
- **Mass assignment hatalarını "küçük" görme:** Admin yetkisi, ücretsiz premium, e-posta değiştirme, hepsi buradan çıkar
{{< /dodont >}}

## 62.3 Insecure Deserialization

Serialization, bir nesneyi (object) saklanabilir veya gönderilebilir veriye çevirmektir. Deserialization o veriyi yeniden nesneye çevirir. Güvenmediğin veriyi geri yüklersen saldırgan sunucunda kod çalıştırabilir.

**Etkilenen formatlar:**
- **Python pickle:** Güvenilmeyen veri ile kullanımı KABUL EDİLEMEZ
- **PHP unserialize:** Nesne enjeksiyonu saldırılarının uzun bir geçmişi var
- **Java ObjectInputStream:** Apache Commons Collections RCE zinciri
- **Node.js:** `node-serialize`
- **YAML:** Güvensiz yükleyiciyle `yaml.load()` (güvenli olan `yaml.safe_load()`)

```python
# KÖTÜ: pickle ile güvenilmeyen veri
import pickle
import base64

@app.route('/session')
def session_data():
    cookie = request.cookies.get('session')
    data = pickle.loads(base64.b64decode(cookie))  # RCE!
    return data['username']

# Saldırgan şu sınıftan bir nesneyi pickle'lar ve cookie'ye yazar:
# class Saldiri:
#     def __reduce__(self):
#         return (os.system, ('id',))
# Sunucu cookie'yi açtığı anda os.system('id') çalışır;
# 'id' yerine her komut gelebilir
```

```python
# İYİ: imzalı JSON + schema validation
import os
from flask import abort
from itsdangerous import BadSignature, URLSafeTimedSerializer
from pydantic import BaseModel, ValidationError

signer = URLSafeTimedSerializer(os.environ['SECRET_KEY'], salt='session')

class SessionData(BaseModel):
    username: str
    # role burada yok: yetkiyi her istekte veritabanından oku

# Girişte: response.set_cookie('session', signer.dumps({'username': username}),
#                              httponly=True, secure=True, samesite='Lax')

@app.route('/session')
def session_data():
    try:
        # İmza yanlışsa veya 1 saatten eskiyse BadSignature fırlatır.
        # İmzasız JSON KULLANMA: kullanıcı cookie'yi değiştirip başkası olur.
        raw = signer.loads(request.cookies.get('session', ''), max_age=3600)
        session = SessionData(**raw)  # tip kontrolü, RCE yok
    except (BadSignature, ValidationError):
        abort(401)
    return session.username
```

{{< alert level="critical" >}}
pickle.loads() güvenilmeyen veri ile = remote code execution. Sunucunu saldırgana teslim etmenin en kolay yollarından biridir. Kullanıcı verisini asla pickle ile okuma. JSON veya Protobuf kullan. Veri kullanıcıda duruyorsa (cookie gibi) mutlaka imzala.
{{< /alert >}}

## 62.4 Security Misconfiguration

Yanlış yapılandırma, OWASP Top 10:2025'te ikinci sırada (A02). Konfigürasyon hataları "kodda açık yok ama sistem yine de savunmasız" durumudur.

### Yaygın örnekler

- **Production'da debug açık:** Django `DEBUG=True`, Flask `app.debug=True`. Stack trace sızar, Flask'ın etkileşimli hata ayıklayıcısı saldırgana kod bile çalıştırtabilir
- **Varsayılan parolalar:** admin/admin, root/root, sa/sa. Birinin içeri girmesini bekleyen açık kapı
- **Gereksiz özellikler açık:** Yönetim paneli internete açık, pingback, dizin listeleme
- **Eksik veya zayıf TLS (Aktarım Katmanı Güvenliği, İng. Transport Layer Security):** HTTP hâlâ açık, mixed content, zayıf cipher suite
- **Hata mesajları detaylı:** `500 Internal Server Error: psycopg2.errors.UniqueViolation: duplicate key value violates unique constraint "users_email_key"`. Veritabanının yapısı sızar
- **S3 bucket public:** `acl:public-read`. Herkes veriyi indirir
- **Fazla geniş bulut IAM yetkisi:** `Action: *`, `Resource: *` yazan politika. Çalınan tek bir kimlik bilgisiyle tüm hesap gider

```python
# KÖTÜ: Production config
app.config['DEBUG'] = True  # stack trace sızar
app.config['SECRET_KEY'] = 'dev'  # zayıf secret
CORS(app, origins='*')  # her origin

# İYİ: Production config
app.config['DEBUG'] = False
app.config['SECRET_KEY'] = os.environ['SECRET_KEY']  # güçlü, env var
CORS(app, origins=['https://sirketin.com'], supports_credentials=True)
```

### Güvenlik Başlıkları ve CSP

Sunucun, tarayıcıya "bu sayfada şunlara izin ver, gerisini engelle" diyebilir. Bunu yanıt başlıklarıyla yapar. En güçlüsü **CSP**'dir (İçerik Güvenlik Politikası, İng. Content Security Policy): sayfaya bir şekilde sızan betiğin çalışmasını engeller. XSS'e karşı ikinci kapıdır, birincisi hâlâ çıktıyı kaçışlamaktır.

```python
import secrets
from flask import g

@app.before_request
def create_nonce():
    g.csp_nonce = secrets.token_urlsafe(16)  # Her istekte yeni

@app.after_request
def security_headers(response):
    response.headers['Content-Security-Policy'] = (
        "default-src 'self'; "
        f"script-src 'self' 'nonce-{g.csp_nonce}'; "
        "object-src 'none'; base-uri 'self'; form-action 'self'; "
        "frame-ancestors 'none'"  # Sayfan başka sitede çerçeve içinde açılamaz
    )
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Referrer-Policy'] = 'strict-origin-when-cross-origin'
    response.headers['Strict-Transport-Security'] = 'max-age=31536000'
    return response
```

Şablonda kendi satır içi betiğine aynı değeri ver: `<script nonce="{{ g.csp_nonce }}">`. Saldırganın eklediği betik bu değeri bilemez ve çalışmaz.

| Başlık | Ne işe yarar |
|--------|--------------|
| `Content-Security-Policy` | Hangi kaynaktan betik, resim, çerçeve yüklenebileceğini belirler |
| `frame-ancestors` (CSP içinde) | Tıklama tuzağını (clickjacking) önler. Eski tarayıcılar için `X-Frame-Options: DENY` ekle |
| `Strict-Transport-Security` | Tarayıcıya "bu siteye hep HTTPS ile gel" der. Alt alan adların hazır değilse `includeSubDomains` ekleme |
| `X-Content-Type-Options: nosniff` | Tarayıcının dosya türünü tahmin etmesini engeller |
| `Referrer-Policy` | Dış siteye giden ziyaretçinin hangi sayfadan geldiğini kısaltır |

**Çalışan siteye nasıl eklersin?** Önce `Content-Security-Policy-Report-Only` adıyla ekle: tarayıcı engellemez, yalnızca konsola yazar. Neyin bozulacağını gör, düzelt, sonra gerçek başlığa geç. `script-src` içine `'unsafe-inline'` yazarsan CSP'nin XSS'e karşı faydasının çoğu gider.

### Docker ve Konteyner Misconfiguration

```dockerfile
# KÖTÜ Dockerfile
FROM ubuntu:latest
RUN apt-get update && apt-get install -y python3
COPY . /app
CMD ["python3", "/app/server.py"]
# root olarak çalışır, latest tag belirsiz, dependency'ler her build'de farklı

# İYİ Dockerfile (<digest> yerine imajın gerçek SHA-256 özetini yaz)
FROM python:3.12-slim@sha256:<digest> AS builder
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim@sha256:<digest>
WORKDIR /app
# --prefix ile kurulan her şey gelir: kütüphaneler ve gunicorn komutu
COPY --from=builder /install /usr/local
COPY . .
RUN useradd -m appuser
# root değil
USER appuser
# slim imajda curl yok, bu yüzden Python kullan
HEALTHCHECK --interval=30s CMD ["python", "-c", \
  "import urllib.request; \
  urllib.request.urlopen('http://localhost:8000/health', timeout=3)"]
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "app:app"]
```

Dockerfile'da yorum kendi satırında olmalı. `USER appuser  # root değil` yazarsan Docker, yorumu komutun parçası sayar ve build hata verir. `.env` ve `.git` klasörünü `.dockerignore` dosyasına ekle.

## 62.5 Frontend Framework Güvenliği

Modern frontend framework'ler (React, Vue, Angular) XSS'e (siteler arası betik çalıştırma, İng. Cross-Site Scripting) karşı temel koruma sağlar ama "bypass" özellikleri tehlikelidir.

### React

```jsx
// KÖTÜ: dangerouslySetInnerHTML (XSS)
function Comment({ text }) {
  return <div dangerouslySetInnerHTML={{ __html: text }} />;
}

// Saldırgan text: <img src=x onerror=alert(document.cookie)>
// React bu HTML'i render eder, XSS çalışır

// İYİ: JSX otomatik escape
function Comment({ text }) {
  return <div>{text}</div>;  // HTML değil text, otomatik güvenli
}

// Markdown için: önce HTML'e çevir, sonra sonucu DOMPurify ile temizle
import DOMPurify from 'dompurify';
import { marked } from 'marked';
function Comment({ text }) {
  const clean = DOMPurify.sanitize(marked.parse(text));
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
```

### Vue

```vue
<!-- KÖTÜ: v-html (XSS) -->
<template>
  <div v-html="userContent"></div>
</template>

<!-- İYİ: {{ }} interpolation -->
<template>
  <div>{{ userContent }}</div>  <!-- escape'li -->
</template>
```

### Angular

```typescript
// KÖTÜ: bypassSecurityTrustHtml
constructor(private sanitizer: DomSanitizer) {}
content = this.sanitizer.bypassSecurityTrustHtml(this.userData);
// Bypass "buna güvenebileceğini varsay" demektir, çoğu zaman güvenemezsin

// İYİ: default binding (Angular auto-escape)
content = this.userData;
// [innerHTML]="content": Angular sanitize eder
```

{{< alert level="warning" >}}
Üç framework'ün ortak kuralı: "bypass" özelliği aslında "tehlike" bayrağıdır. `dangerouslySetInnerHTML`, `v-html`, `bypassSecurityTrust*`: hepsi, temizlenmemiş veriyle XSS açığı yaratır. Kullanmadan önce iki kez düşün; çoğu durumda gerekmez.
{{< /alert >}}

Otomatik kaçışlamanın kapsamadığı bir tuzak daha var: bağlantılar. Bağlantının hedefini kullanıcı belirliyorsa `javascript:` ile başlayan bir adres yazabilir. Yalnızca `https:` (gerekiyorsa `mailto:`) ile başlayanları kabul et.

## 62.6 OWASP Top 10 Bağlantıları

Aşağıdaki numaralar **OWASP Top 10:2025** sürümüne göredir. 2021 sürümünde sıralama farklıydı: örneğin SSRF ayrı bir maddeydi (A10:2021), enjeksiyon ise A03:2021'di. Eski raporları okurken yılına bak.

Bu bölümün kapsadığı OWASP (Open Worldwide Application Security Project) kategorileri:

- **A01:2025 - Broken Access Control**: Bu bölüm (SSRF) ve [Erişim Kontrolü ve API Güvenliği](/tr/erisim-kontrolu-ve-api-guvenligi/) (IDOR, yetkilendirme)
- **A02:2025 - Security Misconfiguration**: Bu bölüm
- **A08:2025 - Software or Data Integrity Failures**: Bu bölüm (insecure deserialization, mass assignment)

Diğer OWASP maddeleri için:
- A03:2025 - Software Supply Chain Failures: [Tedarik Zinciri Güvenliği](/tr/tedarik-zinciri-guvenligi/)
- A04:2025 - Cryptographic Failures: [Kriptografi ve Secret Yönetimi](/tr/kriptografi-ve-secret-yonetimi/)
- A05:2025 - Injection: [Enjeksiyon Saldırıları](/tr/enjeksiyon-saldirilari/)
- A06:2025 - Insecure Design: [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/)
- A07:2025 - Authentication Failures: [Kimlik Doğrulama](/tr/kimlik-dogrulama-ve-yetkilendirme/)
- A09:2025 - Security Logging and Alerting Failures: [Hata Yönetimi, Loglama ve İş Mantığı](/tr/hata-log-ve-is-mantigi/), [Olay Müdahalesi](/tr/olay-mudahalesi/)
- A10:2025 - Mishandling of Exceptional Conditions: [Hata Yönetimi, Loglama ve İş Mantığı](/tr/hata-log-ve-is-mantigi/), [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/) (hata durumunda güvenli varsayılan)

{{< checklist title="Diğer Web Zafiyetleri Kontrol Listesi" >}}
- SSRF: URL girdilerinde scheme + domain + IP kontrolü var, bağlantı kontrol edilen IP'ye yapılıyor
- AWS IMDSv2 zorunlu (metadata servisi token gerektirir)
- Mass assignment: whitelist/DTO ile alan seçimi yapılıyor
- Güvenilmeyen veri pickle, eval veya exec ile işlenmiyor; JSON + şema kullanılıyor
- Production'da DEBUG kapalı
- Yönetim panelleri internete kapalı (VPN/ZTNA arkasında)
- Frontend'de v-html, dangerouslySetInnerHTML gibi bypass'lar yok veya veri DOMPurify'dan geçiyor
- CORS: wildcard yerine belirli origin'ler tanımlı
- Cloud IAM least privilege, bucket'lar private
- Docker: root değil, digest pinned, multi-stage
{{< /checklist >}}

**Gerçek olay:** 2019'da Capital One, 100 milyondan fazla kişinin verisini sızdırdı. Yanlış yapılandırılmış bir WAF (Web Uygulama Güvenlik Duvarı, İng. Web Application Firewall), SSRF'ye izin veriyordu. Saldırgan bu yolla EC2 metadata servisinden IAM kimlik bilgilerini çekti ve S3 bucket'larını okudu. Sızma Mart 2019'da oldu, temmuzda fark edildi. Bedeli: 80 milyon dolar düzenleyici para cezası ve toplu davada 190 milyon dolarlık uzlaşma. Tek bir SSRF, geniş yetkili bir IAM rolüyle birleşince büyük bir ihlale dönüştü.

**Benzetme:** Web uygulaman bir otele benzer. SQL injection, resepsiyonda sır tutamayan bir görevlidir. Bu bölümdeki açıklar ise:

- **SSRF:** Otel görevlisine "şu kapalı kapının arkasındaki kasayı getir" diyen misafir; görevli, misafirin yetkisi olmadığını sormadan gider getirir.
- **Mass assignment:** Misafir "oda numaram 101" derken formda "oda tipi: kral dairesi" ekler; resepsiyonist hepsini sisteme işler.
- **Insecure deserialization:** Misafir otele bir paket yollatır; görevli açar ve içinden bomba çıkar.
- **Misconfiguration:** Bütün kapıların kodu 1234, müdürün odası sokağa açılıyor, yangın kapısının önü kapalı.
- **Frontend bypass:** Misafir "benim onayım var" der, görevli "tabii efendim" deyip sormadan içeri alır.

Her açığın çözümü aynı prensibe dayanır: varsayılan olarak güvenme, her girdiyi doğrula, en az yetki ver, izle.

## İlgili Bölümler

- [Enjeksiyon Saldırıları](/tr/enjeksiyon-saldirilari/): SQL, command, XSS, CSRF
- [Kimlik Doğrulama ve Oturum Yönetimi](/tr/kimlik-dogrulama-ve-yetkilendirme/): Login, session, JWT
- [Erişim Kontrolü ve API Güvenliği](/tr/erisim-kontrolu-ve-api-guvenligi/): RBAC, IDOR, rate limiting
- [Bulut Güvenliği](/tr/bulut-guvenligi/): IAM, S3, IMDS, misconfig
- [Kriptografi ve Secret Yönetimi](/tr/kriptografi-ve-secret-yonetimi/): Şifreleme, anahtar
- [Tedarik Zinciri Güvenliği](/tr/tedarik-zinciri-guvenligi/): Dependency, SBOM
- [Güvenlik Testi ve DevSecOps](/tr/guvenlik-testi-ve-devsecops/): SAST, DAST, fuzzing
- [Hata Yönetimi, Loglama ve İş Mantığı](/tr/hata-log-ve-is-mantigi/): Hata mesajı, log, yarış durumu
- [Dosya Yükleme ve Dış Veri](/tr/dosya-yukleme-ve-dis-veri/): Dosya yükleme, webhook, XML, zip

{{< accordion question="SSRF açığını tam kapatmak mümkün mü?" id="ssrf-tam" >}}
Zor ama yüksek oranda azaltılabilir. (1) URL allowlist (sadece ihtiyaç duyulan domainler). (2) IP kontrolü (RFC 1918, link-local, localhost reddet). (3) DNS (Alan Adı Sistemi, İng. Domain Name System) sabitleme: adı bir kez çöz, sonra o IP'ye bağlan (DNS rebinding önlemi). (4) AWS IMDSv2 (token gerektiren metadata servisi). (5) Ağ politikası: uygulama sunucusunun dışarı giden trafiğini kısıtla. (6) Vekil (proxy) katmanı: uygulama internete doğrudan değil, vekil üzerinden çıksın. Hiçbiri tek başına %100 değildir, derinlemesine savunma gerekir.
{{< /accordion >}}

{{< accordion question="Pickle yerine ne kullanmalıyım?" id="pickle-alt" >}}
Veri tipine göre: (1) Yapılandırılmış veri: JSON + Pydantic. (2) İkili veri: MessagePack, Protobuf. (3) Konfigürasyon: YAML (`safe_load` ile!). (4) Cache: Redis (JSON serialization). (5) Session: server-side session store veya imzalı cookie. Asla pickle, PHP unserialize, Java ObjectInputStream ile güvenilmeyen veri okuma. Eski bir sistem yüzünden pickle kullanmak zorundaysan, veriyi açmadan önce HMAC (Anahtarlı Özet Doğrulama Kodu, İng. Hash-based Message Authentication Code) imzasını doğrula ve yalnızca kendi yazdığın pickle'ı oku.
{{< /accordion >}}

{{< accordion question="React/Vue/Angular otomatik XSS koruması yapıyor, neden uğraşayım?" id="framework-xss" >}}
Framework'ler "text interpolation" için XSS koruması yapar (otomatik escape). Ama HTML render gerektiğinde (zengin metin editörü, markdown, kullanıcı içeriği) bypass kullanmak gerekir. İşte o noktada: (1) DOMPurify gibi sanitize kütüphanesi kullan. (2) Markdown'ı önce marked ile HTML'e çevir, sonra DOMPurify'dan geçir. (3) CSP (Content-Security-Policy) ile ek katman. (4) Framework'ü güncel tut: bilinen atlatma yolları yeni sürümlerde kapatılıyor. Framework ilk savunman, ama tek başına yetmez.
{{< /accordion >}}
