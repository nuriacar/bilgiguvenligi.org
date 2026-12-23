---
title: 'Güvenlik Testi ve DevSecOps'
description: 'SAST, DAST, SCA güvenlik test yöntemleri, fuzzing, CI/CD güvenlik pipeline entegrasyonu, container ve IaC güvenliği. Bandit, OWASP ZAP, pip-audit araçları ile pratik örnekler.'
lastmod: 2026-12-23
hero: '/img/hero/obje-el-sikisma.webp'
---

2021'de Codecov adlı bir CI/CD aracı tedarik zinciri saldırısına uğradı. Saldırgan, Codecov'un betiğini değiştirdi ve onu kullanan şirketlerin pipeline'larından gizli anahtarları çaldı. Saldırı yaklaşık 2 ay fark edilmedi. Ders: pipeline'ında güvenlik testi olabilir ama pipeline'ın kendisi de korunmalı.

Güvenli kod yazmak yetmez. Onu sürekli sınayan otomatik kontroller de gerekir. DevSecOps, güvenliği geliştirme sürecinin doğal bir parçası yapar: geliştirici kod yazarken, CI/CD hattı çalışırken, üretime dağıtırken güvenlik testleri otomatik çalışır.

**Özlü kural:** Güvenlik testi, "bitti" deyince başlayan bir denetim olmasın. Onu "başladık" dediğin andan itibaren sürecin içine yerleştir. Geliştirici kod gönderdiği an testler çalışmalı, ciddi bir açık varsa dağıtım durmalı.

**Hızlı ipucu:** `pip install bandit && bandit -r src/` komutunu bugün çalıştır. HIGH seviyeli bulgu çıkarsa ilk onları düzelt.

## 67.1 SAST (Statik Uygulama Güvenlik Testi, İng. Static Application Security Testing)

SAST, kaynak kodu çalıştırmadan analiz eder. Kodu tarar ve bilinen güvenlik açığı kalıplarını arar. "Bu `os.system()` çağrısı kullanıcı girdisi içeriyor, bu bir command injection riski" der.

### Python SAST Aracı: Bandit

```bash
# Bandit kurulumu
pip install bandit

# Tek dosyayi tara
bandit app.py

# Tum projeyi tara
bandit -r src/

# Sonucu JSON olarak kaydet
bandit -r src/ -f json -o bandit-report.json
```

Bandit çıktısı örneği:

```
Issue: [B602:subprocess_popen_with_shell_equals_true] subprocess call with shell=True
   Severity: HIGH   Confidence: HIGH
   Location: app/utils.py:45
   More Info: https://bandit.readthedocs.io/en/latest/plugins/b602_subprocess_popen_shell_true.html

45  subprocess.call("convert " + filename, shell=True)
```

Bu bulgu, 45. satırda `shell=True` ile bir kabuk komutu kurulduğunu söyler. `filename` kullanıcıdan geliyorsa bu bir command injection açığıdır. Severity (önem) ve Confidence (güven) dereceleri, hangi bulguların öncelikli düzeltilmesi gerektiğini gösterir.

{{< alert level="tip" >}}
SAST araçları false positive (yanlış alarm) üretir. Bandit'in her bulgusu gerçek bir açık değildir. Önemli olan: HIGH severity + HIGH confidence bulgularını öncelikli düzelt. LOW confidence bulguları incele ama panik yapma. False positive oranını zamanla azaltmak için baseline dosyası oluştur ve bilinen false positive'leri dışla.
{{< /alert >}}

**Diğer SAST Araçları:**

| Araç | Dil | Tip | Özellik |
|------|-----|------|---------|
| Bandit | Python | Açık kaynak | Hızlı, basit |
| Semgrep | Çoklu | Açık kaynak | Özel kural yazılabilir |
| SonarQube | Çoklu | Ücretsiz/Ücretli | Code quality + security |
| Fortify | Çoklu | Ücretli | Kurumsal, detaylı |
| CodeQL | Çoklu | GitHub | GitHub code scanning |

## 67.2 DAST (Dinamik Uygulama Güvenlik Testi, İng. Dynamic Application Security Testing)

DAST, çalışan uygulamayı dışarıdan tarar. Kaynak koda ihtiyacı yoktur. Uygulamaya HTTP istekleri gönderir, SQL injection, XSS (Siteler Arası Betik Çalıştırma, İng. Cross-Site Scripting), CSRF (Siteler Arası İstek Sahteciliği, İng. Cross-Site Request Forgery) gibi açıkları canlı test eder. "Kara kutu" testidir: saldırganın bakış açısıyla.

### ZAP (Zed Attack Proxy, eski adıyla OWASP ZAP)

```bash
# ZAP temel tarama (Docker). Rapor bulundugun klasore yazilir.
# SADECE kendi sistemini veya yazili izin aldigin sistemi tara
docker run -v "$(pwd)":/zap/wrk/:rw -t zaproxy/zap-stable zap-baseline.py \
    -t https://staging.example.com \
    -r zap-report.html

# Tam tarama (daha yavas, daha detayli)
docker run -v "$(pwd)":/zap/wrk/:rw -t zaproxy/zap-stable zap-full-scan.py \
    -t https://staging.example.com \
    -r zap-report.html
```

Temel tarama pasiftir: siteyi gezer, yanıtlara bakar, saldırı göndermez. Tam tarama gerçekten saldırı dener. İkisi birlikte şunları bulabilir:
- SQL injection açıkları (forma `' OR 1=1` gönderir, yanıtı analiz eder)
- XSS açıkları (forma `<script>alert(1)</script>` gönderir)
- Eksik güvenlik başlıkları (HSTS, X-Frame-Options, CSP)
- Bazı kimlik doğrulama zayıflıkları
- Oturum yönetimi zafiyetleri

**SAST vs DAST:**

| Özellik | SAST | DAST |
|---------|------|------|
| Ne tarar | Kaynak kod | Çalışan uygulama |
| Ne zaman | Commit/push anında | Staging/pre-prod |
| Hız | Saniyeler/dakikalar | Saatler sürebilir |
| False positive | Yüksek | Düşük |
| Açık tipi | Kod kalıbı | Çalışan zafiyet |
| Dil gerekli | Evet | Hayır (kara kutu) |

İkisini birlikte kullan. SAST erken yakalar (geliştirme aşaması), DAST gerçek açığı doğrular (staging aşaması).

## 67.3 SCA (Yazılım Bileşen Analizi, İng. Software Composition Analysis)

SCA, projenin kullandığı üçüncü parti kütüphanelerdeki bilinen açıkları tarar. Modern bir uygulamadaki kodun büyük bölümü açık kaynak kütüphanelerden gelir. Senin yazdığın kod güvenli olabilir ama bağımlılıklarında bilinen bir açık varsa, bütün sistemin tehlikededir.

### Python Bağımlılık Tarama

```bash
# pip-audit: Python bağımlılıklarını CVE veritabanıyla karsilastirir
pip install pip-audit
pip-audit

# Cikti ornegi (kisaltilmis):
# Name   Version  ID             Fix Versions
# flask  1.1.0    PYSEC-2023-62  2.2.5, 2.3.2
#                 (diger adi: CVE-2023-30861)

# safety: Alternatif tarama aracı
pip install safety
safety scan  # hesap acmani ister; eski 'safety check' komutunun yerini aldi
```

**requirements.txt Analiz:**

```bash
# Tum bağımlılıkları güncel mi kontrol et
pip list --outdated

# Bilinen açıklara sahip paketler
pip-audit --requirement requirements.txt

# SBOM (Software Bill of Materials) uret
pip install cyclonedx-bom
cyclonedx-py requirements requirements.txt -o sbom.json
# Bu komut yalnizca requirements.txt'te yazanlari listeler.
# Bagimliliklarin bagimliliklari da gelsin istersen, projenin sanal ortaminda:
#   cyclonedx-py environment -o sbom.json
# Yeni bir CVE yayinlandiginda "bu kutuphane bizde var mi?" diye SBOM'a bakarsin
```

{{< alert level="info" >}}
Log4Shell (CVE-2021-44228) krizinde asıl soru "bu kütüphane bizde nerede var?" idi. SBOM'un varsa bu soruyu dakikalar içinde yanıtlarsın. Yoksa bütün projeleri tek tek taraman gerekir. Ayrıntısı [Tedarik Zinciri Güvenliği](/tr/tedarik-zinciri-guvenligi/) bölümünde.
{{< /alert >}}

## 67.4 Fuzzing

Fuzzing, programa rastgele (veya yarı-rastgele) veri gönderip çökme veya beklenmeyen davranış bulma tekniğidir. SAST ve DAST bulamayan açıkları bulur çünkü kimsenin denemeyi akıl etmeyeceği türden girdileri otomatik üretir.

```python
# Basit fuzzing ornegi (atheris kutuphanesi)
import atheris
import sys

def test_parser(data: bytes):
    """Parser fonksiyonunu fuzz et"""
    try:
        # Rastgele veriyi parser'a ver
        parsed = my_parser(data)
        assert parsed is not None
    except (ValueError, TypeError):
        pass  # Beklenen hatalar
    # Beklenmeyen crash'ler yakalanir ve raporlanir

# Kapsam (coverage) takibini ac ve fuzzing'i baslat
atheris.instrument_all()
atheris.Setup(sys.argv, test_parser)
atheris.Fuzz()
```

**Fuzzing türleri:**

| Tür | Nasıl çalışır | Örnek |
|-----|--------------|-------|
| Dumb fuzz | Tamamen rastgele byte'lar | `/dev/urandom` |
| Smart fuzz | Formatı bilir, kurallı üretir | JSON grammar ile |
| Coverage-guided | Hangi girdi yeni kod yolu açar, onu takip eder | AFL, libFuzzer |
| Grammar-based | Dilbilgisi kurallarına göre üretir | SQL ifadeleri |

AFL (American Fuzzy Lop), onun devamı AFL++ ve libFuzzer, en bilinen coverage-guided fuzzing araçlarıdır. Güvenlik açığı araştırmacıları, fuzzing ile sıfırıncı gün (zero-day) açıklar bulur.

{{< accordion question="Fuzzing production'da mı, test'te mi çalışır?" id="fuzz-prod" >}}
Asla production'da. Fuzzing, programa kasıtlı olarak geçersiz/bozuk veri gönderir. Bu, production veritabanını bozabilir, hizmet çökertebilir. Fuzzing her zaman test/staging ortamında, izole edilmiş bir sanal makinede çalıştırılır. CI pipeline'ına eklenebilir ama her zaman ayrı bir job olarak, uzun süreli (gece boyu) çalışacak şekilde.
{{< /accordion >}}

## 67.5 CI/CD Güvenlik Pipeline'ı

DevSecOps'un (geliştirme, güvenlik ve operasyon birlikte, İng. Development, Security, Operations) kalbi CI/CD (Sürekli Entegrasyon ve Sürekli Dağıtım, İng. Continuous Integration / Continuous Deployment) pipeline'ıdır. Her commit, her pull request otomatik olarak güvenlik testinden geçer. Tekrarlayan kontroller otomatikleşir; insan incelemesi mimari ve iş mantığına odaklanır.

### GitHub Actions Örneği

```yaml
# .github/workflows/security.yml
name: Security Pipeline

on: [push, pull_request]

permissions:
  contents: read  # En az yetki prensibi

jobs:
  # 1. SAST: Statik kod analizi
  bandit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1, SHA ile sabit
      - name: Bandit ile tara, HIGH severity varsa basarisiz ol
        run: |
          pip install bandit
          bandit -r src/ --severity-level high

  # 2. SCA: Bagimlilik taramasi
  dependency-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
      - name: pip-audit calistir
        run: |
          pip install pip-audit
          pip-audit --requirement requirements.txt

  # 3. Secret tarama (commit SHA ile pinle: @main de,
  #    surum tag'i de degistirilebilir)
  secret-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
        with:
          fetch-depth: 0  # Tam git history
      - name: TruffleHog ile secret tara
        uses: trufflesecurity/trufflehog@3dc82c45120c916f3c5bbc5d56f4a75bbb70cb47  # v3.101.0

  # 4. Container tarama (Docker image)
  container-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
      - name: Docker image olustur
        run: docker build -t app:${{ github.sha }} .
      - name: Trivy ile image tara
        uses: aquasecurity/trivy-action@ed142fd0673e97e23eac54620cfb913e5ce36c25  # v0.36.0
        with:
          image-ref: app:${{ github.sha }}
          severity: CRITICAL,HIGH
          exit-code: 1  # CRITICAL/HIGH varsa pipeline durur
```

Bu pipeline'da:
1. `bandit` kodu statik olarak tarar
2. `pip-audit` bağımlılıkları kontrol eder
3. `trufflehog` secret sızıntısı arar
4. `trivy` Docker image'ı tarar

Bir adım sorun bulursa pipeline durur: `bandit` HIGH bulguda, `pip-audit` bilinen her açıkta, `trufflehog` sızmış bir secret'ta, `trivy` CRITICAL/HIGH açıkta. Kod üretime ulaşamaz. (Bunun için GitHub'da branch protection ile bu job'ları zorunlu yap.)

**Neden tag değil SHA?** Mart 2026'da saldırganlar `trivy-action` deposunu ele geçirdi ve 0.35.0'dan eski sürüm tag'lerinin neredeyse tamamını, CI secret'larını çalan bir koda yönlendirdi (CVE-2026-33634). `@0.20.0` gibi bir tag kullanan pipeline'lar, tek satır değiştirmeden zararlı kodu çalıştırdı. Commit SHA'sı ise başka bir koda yönlendirilemez. SHA'ları güncel tutmak için Dependabot veya Renovate kullan.

{{< alert level="tip" >}}
Pipeline'ı kademeli kur. İlk hafta sadece "report" modunda çalıştır (uyarı ver ama pipeline'ı durdurma). Ekip tooling alıştığında "enforced" moda geç (pipeline'ı durdur). Bu, "security team broke my build" kültürel direncini azaltır.
{{< /alert >}}

**Kendin mi kuracaksın, hazır mı alacaksın?** Küçük bir projede yukarıdaki dosya yeter. Proje sayısı artınca her aracı ayrı kurmak, güncellemek ve raporlarını birleştirmek başlı başına bir işe dönüşür. O noktada hazır bir hat düşün. Bizim geliştirdiğimiz [Zülüflü](https://timurg.org/tr/products/zuluflu) bu bölümdeki kontrolleri CI'ına tek satırla bağlar, kendi sunucunda çalıştırır ve tek raporda toplar. Hangisini seçersen seç, şunu sor: taranmayan bir şey kaldıysa bana söylüyor mu?

## 67.6 Container ve IaC Güvenliği

Modern altyapı, Docker container ve Terraform/CloudFormation gibi Infrastructure as Code (IaC) üzerine kuruludur. Bunlarda da güvenlik açığı olabilir.

### Docker Image Tarama

```dockerfile
# KÖTÜ Dockerfile
# full image: cok buyuk, fazla saldiri yuzeyi; tag sabit degil
FROM python:3.12
# .env dosyasi da kopyalanir!
COPY . /app
# USER yok: root olarak calisir
CMD ["python", "/app/app.py"]
```

```dockerfile
# İYİ Dockerfile (<digest> yerine imajin gercek SHA-256 ozetini yaz)
# Tag degil digest ile sabitle
FROM python:3.12-slim@sha256:<digest>
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
# root olmayan kullanici olustur
RUN useradd -m appuser
# .dockerignore ile .env, .git, __pycache__ dislanmali
COPY . .
# root'tan cik, appuser olarak calis (kod dosyalari
# root'un, appuser degistiremez)
USER appuser
HEALTHCHECK --interval=30s CMD ["python", "-c", \
  "import urllib.request; \
  urllib.request.urlopen('http://localhost:8000/health', timeout=3)"]
CMD ["python", "app.py"]
```

Dockerfile'da yorumu kendi satırına yaz. `FROM` veya `USER` satırının sonuna eklenen `# ...` yorum sayılmaz, build hata verir.

**Trivy ile container tarama:**

```bash
# Docker image'i bilinen açıklar icin tara
trivy image app:latest

# Sadece CRITICAL ve HIGH açıklari goster
trivy image --severity CRITICAL,HIGH app:latest

# Cikti ornegi:
# app:latest (debian)
# Total: 2 (HIGH: 1, CRITICAL: 1)
#
# CRITICAL: curl    (CVE-2023-38545)
# HIGH:     openssl (CVE-2023-5363)
```

### IaC Tarama (Terraform)

```bash
# Trivy: Terraform kodunu guvenlik acisindan tara
# (eski tfsec araci Trivy'ye tasindi)
trivy config src/terraform/

# Tipik bulgular:
#   S3 bucket'ta Block Public Access kapali
#   Security Group 0.0.0.0/0'a acik

# checkov: Alternatif IaC tarayici
checkov -d src/terraform/
```

{{< accordion question="Distroless image nedir, neden daha güvenli?" id="distroless" >}}
Distroless image, içinde işletim sistemi paket yöneticisi (apt, yum), shell, debug araçları BARINDIRMAYAN minimal Docker image'dir. Sadece uygulama çalışması için gereken paylaşılan kütüphaneler ve uygulamanın kendisi vardır. Avantajı: saldırgan container'a girse bile shell yok, paket yöneticisi yok; komut çalıştırması ve yeni araç indirmesi çok zorlaşır. Saldırı yüzeyi (attack surface) minimumdadır. Google Distroless ve Chainguard Images en bilinen sağlayıcılardır.
{{< /accordion >}}

{{< accordion question="SBOM'u pipeline'a nasıl eklerim?" id="sbom-pipeline" >}}
CI/CD pipeline'ında her build'de SBOM üret ve artifact olarak sakla. Syft (container image için) veya cyclonedx (dil bazlı) araçlarını kullan. SBOM'u güncel tut: her yeni build'de yeni SBOM üret, eskisini arşivle. Yeni bir CVE (Ortak Zafiyet Kaydı, İng. Common Vulnerabilities and Exposures) yayınlandığında, en son SBOM'u al, etkilenen paket var mı diye sorgula. SBOM'u olmayan bir proje, bağımlılık krizinde günlerce manuel arama yapar.
{{< /accordion >}}

{{< dodont >}}
+ SAST, SCA ve secret taramayı pipeline'a ekle
+ Docker image'da root yerine non-root kullanıcı kullan
+ Slim veya distroless base image kullan
+ Her build'de SBOM üret
- .env dosyasını Docker image'ına kopyalama
- Latest tag kullanma (sürüm sabit değil)
- Pipeline'ı sadece report modda bırakma
- SAST bulgularını incelemeden false positive sayma
{{< /dodont >}}

{{< scenario label="Senaryo: Pipeline Olmasaydı" >}}
Bir geliştirici, yeni bir özellik için bir görüntü işleme kütüphanesinin eski bir sürümünü ekledi. Bu sürümde uzaktan kod çalıştırmaya izin veren, bilinen bir kritik açık var. Ekip yayına yetişmek için pipeline'ı atladı, kodu doğrudan main'e merge etti. 1 hafta sonra otomatik bir tarayıcı, şirketin public API'sinde (Uygulama Programlama Arayüzü, İng. Application Programming Interface) bu açığı buldu. Saldırgan, açığı sömürerek sunucuda kod çalıştırdı. Pipeline'da SCA adımı çalışsaydı, merge anında "bu sürümde CRITICAL açık var, güncel sürüme yükselt" derdi ve merge'i engellerdi. Pipeline, birkaç dakikalık gecikmeye mal olur ama çok daha pahalı bir ihlali önler.
{{< /scenario >}}

{{< checklist title="DevSecOps Pipeline Kontrol Listesi" >}}
- SAST (Bandit/Semgrep) her PR'da otomatik çalışıyor
- SCA (pip-audit) bağımlılıkları CVE veritabanıyla kontrol ediyor
- Secret tarama (TruffleHog) pre-commit hook ve pipeline'da
- DAST (ZAP) staging ortamında haftalık çalışıyor
- Docker image'lar Trivy ile taranıyor
- IaC (Terraform) Trivy/checkov ile denetleniyor
- GitHub Actions'taki tüm action'lar commit SHA ile sabit
- Container non-root kullanıcı ile çalışıyor
- SBOM her build'de üretiliyor ve saklanıyor
- Pipeline enforced modda (HIGH/CRITICAL = durdur)
- False positive'ler için baseline tanımlı
{{< /checklist >}}

Düzenli test, kanunun da beklediği bir şey. KVKK Madde 12, veri sorumlusunun gerekli denetimleri yapmasını veya yaptırmasını ister. GDPR Madde 32 de aldığın tedbirlerin işe yarayıp yaramadığını düzenli olarak sınamayı örnek tedbirler arasında sayar. AB'de yazılım veya bağlantılı ürün satıyorsan Siber Dayanıklılık Yasası da (Cyber Resilience Act) devreye girer; tarihleri [Tedarik Zinciri Güvenliği](/tr/tedarik-zinciri-guvenligi/) bölümünde.

**Gerçek olay:** Baştaki Codecov olayına dönelim. Saldırganın değiştirdiği dosya Bash Uploader betiğiydi ve müşteriler onu kendi CI/CD ortamlarında çalıştırıyordu. O ortamda hangi gizli bilgi varsa (API anahtarı, token, ortam değişkenindeki parola) saldırganın sunucusuna gidebiliyordu. Fark edilmesi yaklaşık 2 ay sürdü. Ders: işi kodunu iyileştirmek olan bir araç bile hedeftir. Tedarik zinciri güvenliği bu yüzden şart.

**Benzetme:** DevSecOps, bir otomobil fabrikasının kalite kontrol bandına benzer. Her parça (kod) takılırken (commit) kontrol edilir (SAST). Araba tamamlanınca (staging) test sürücüsü yola çıkarır (DAST). Fabrikadan ayrılmadan (dağıtım) son muayenesi yapılır (container taraması). Hiçbir adım atlanmaz. Birini atlarsan araba er geç yolda kalır.

## İlgili Bölümler

- [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/)
- [Enjeksiyon Saldırıları ve Savunma](/tr/enjeksiyon-saldirilari/)
- [Kriptografi ve Secret Yönetimi](/tr/kriptografi-ve-secret-yonetimi/)
- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [Yapay Zekâyla Kod Yazarken Güvenlik](/tr/yapay-zekayla-kod-yazma/)
- [DevSecOps Araçları](/tr/devsecops-araclari/)
