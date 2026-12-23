---
title: 'Tedarik Zinciri Güvenliği'
description: 'Yazılım tedarik zinciri saldırıları, SolarWinds, dependency confusion, typosquatting, SLSA framework, Sigstore, SBOM ve package manager güvenliği.'
lastmod: 2026-12-23
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

2020'de SolarWinds'a sızmış saldırganlar, Orion yazılımının build sürecine kod enjekte etti. Şirketin tahminine göre 18.000'e yakın müşteri bu güncellemeyi kurmuş olabilir. Etkilenenler arasında ABD Ticaret, Hazine ve İç Güvenlik bakanlıkları, Microsoft ve FireEye vardı. Saldırganlar müşterilerin ağına "meşru" bir güncellemeyle girdi. Müşterinin koduna saldırmadılar, satıcının build pipeline'ını sömürdüler. "Tedarik zinciri saldırısı" sözü bu olaydan sonra herkesin diline yerleşti. Senin yazılımın da yüzlerce, belki binlerce üçüncü taraf bileşenden oluşuyor. Hepsi güvenli mi? Build sürecin güvenli mi? Bu bölüm bu sorulara cevap arıyor.

Tedarik zinciri güvenliği, yazılımının bütünlüğünü yaşam döngüsü boyunca korumaktır: kaynak koddan build'e, dağıtımdan son kullanıcıya. SLSA (Supply-chain Levels for Software Artifacts), Sigstore ve SBOM bu işin ortak araçları haline geldi.

## 68.1 Tedarik Zinciri Saldırı Tipleri

### 1. Dependency Saldırısı (Third-Party Library)

En yaygın tedarik zinciri saldırısı (supply chain attack). Kullandığın bir kütüphane ele geçirilir.

**event-stream olayı (2018):** Popüler npm kütüphanesi `event-stream`, yardım teklif eden bir gönüllüye devredildi. Bakımcı onu tanımıyordu. Yeni bakımcı, `flatmap-stream` adlı bir dependency ekledi. Bu pakete sonradan, Copay adlı Bitcoin cüzdanını hedefleyen kötü amaçlı kod kondu. Haftalarca kimse fark etmedi, paket bu sürede milyonlarca kez indirildi.

**Tehlike, doğrudan eklediğin pakette değil, bağımlılığın bağımlılığında olabilir (transitive dependency). Temsili örnek:**

```
your-app
  └── express
        └── body-parser
              └── raw-body
                    └── bytes  ← saldırgan bunu ele geçirirse
```

`bytes` gibi küçük bir kütüphaneyi ele geçiren saldırgan, onu dolaylı kullanan çok sayıda uygulamaya ulaşır. Bu, "transitive dependency riski" olarak bilinir.

**Shai-Hulud (Eylül 2025):** npm'de kendi kendine yayılan bir solucan (worm) ortaya çıktı. Zararlı paketi kuran geliştiricinin npm token'ını çalıyor, onunla o kişinin diğer paketlerine de kendini ekliyordu. ABD'nin siber güvenlik kurumu CISA, 500'den fazla paketin etkilendiğini duyurdu. Zararlı kod daha paket kurulurken çalışabiliyordu. Bu yüzden aşağıda önerdiğimiz iki ayar önemli: kurulum betiklerini kapatmak ve yeni sürümü birkaç gün bekletmek.

### 2. Dependency Confusion

2021'de güvenlik araştırmacısı Alex Birsan bu yöntemi duyurdu ve 35'ten fazla büyük şirketin sistemlerinde çalıştığını gösterdi. Yöntem, açık (public) ve özel (private) package'ların isim çakışmasını sömürür.

**Senaryo:** Şirketin `sirketim-auth-utils` adında private bir package kullanıyor (sadece senin eriştiğin registry'de). Saldırgan, public registry'de aynı isimle bir package yayınlar ve sürümü yüksek tutar (örn. `99.0.0`). Senin build'in, sürüm karşılaştırması yapar; public'deki yüksek sürümü çeker ve kötü amaçlı kodu çalıştırır.

{{< alert level="critical" >}}
Private package'ların varsa ve package manager'ının hangi registry'den çektiğini kontrol etmiyorsan, dependency confusion riski altındasın. npm'de paketlerini `@sirketim/` gibi sana ait bir scope altında yayınla ve `.npmrc` ile bu scope'u private registry'ye bağla. pip'te `--extra-index-url` kullanma, tek bir `--index-url` ile kendi proxy registry'ne yönlendir. Maven'de repository'leri kendi registry'nle sınırla.
{{< /alert >}}

### 3. Typosquatting

Yaygın kütüphane adlarına benzer sahte paketler. `requests` yerine `request` (eksik s), `python-dateutil` yerine `python-dateutils` (fazla s), `lodash` yerine `lodahs`. Yorgun bir geliştirici yanlış yazınca, kötü amaçlı kod yüklenir.

### 4. Build Pipeline Saldırısı

SolarWinds'in başına gelen buydu. Saldırgan build ortamına sızdı ve build çıktısına, yani temiz kaynak koddan üretilen dosyaya (artifact) kötü amaçlı kod ekledi. Kaynak kod temiz, dağıtılan dosya (binary) kirli.

Bu saldırı "koda güveniyorum" varsayımını kırar, çünkü kaynak kodu okusan bile tehlikeyi göremezsin. Bu yüzden **SLSA** (Supply-chain Levels for Software Artifacts) framework'ü ortaya çıktı.

### 5. Ele Geçirilen Bakımcı veya Yayın Süreci (Compromised Maintainer)

Biri, kütüphane bakımcısının hesabını ya da paketi yayınlayan süreci ele geçirir. Aralık 2024'te popüler `ultralytics` Python paketinin GitHub Actions süreci ele geçirildi; PyPI'da kripto madencisi içeren sürümler yayınlandı. Bazen sorun bakımcının kendisidir: Mart 2022'de `node-ipc` yazarı, protesto amacıyla Rusya ve Belarus'taki bilgisayarlarda dosyaların üzerine yazan kod ekledi. Yalnızca bakımcının iyi niyetine güvenirsen her şey tek noktaya bağlı kalır (single point of failure).

### 6. Malicious PR / Commit

Açık kaynak projelere gönderilen pull request'ler, kod incelemesinden geçse bile kötü amaçlı olabilir. 2024'te ortaya çıkan XZ Utils arka kapısı (backdoor) bunun en bilinen örneği. "Jia Tan" adını kullanan saldırgan, projeye yıllarca katkı verip bakımcı yetkisi kazandı ve arka kapıyı 5.6.0 ile 5.6.1 sürümlerine yerleştirdi (CVE-2024-3094). Yaygın Linux dağıtımlarının kararlı sürümlerine ulaşmadan fark edildi.

## 68.2 SLSA (Yazılım Tedarik Zinciri Seviyeleri, İng. Supply-chain Levels for Software Artifacts)

Google'ın önderlik ettiği, Linux Foundation'ın sahiplendiği framework. Build sürecinin güvenliğini seviyelendirir.

| Seviye | Gereklilik | Örnek |
|--------|-----------|-------|
| **Build L1** | Provenance (kaynak kaydı) var | Build'in nasıl yapıldığının kaydı |
| **Build L2** | Hosted build service, imzalı provenance | GitHub Actions + artifact attestation |
| **Build L3** | İzole build ortamı, sahtesi üretilemeyen provenance | Build adımları imza anahtarına erişemez |

Bu seviyeler SLSA 1.0 ve sonrasındaki Build Track'e göredir. Eski 0.1 taslağında bir de SLSA 4 vardı (iki kişilik onay, reproducible build); 1.0 sürümünde çıkarılıp ileriye bırakıldı. SLSA 1.2 ile kaynak kodu sürecini kapsayan ayrı bir Source Track da eklendi. Çoğu kurum için Build L2 iyi bir başlangıç, Build L3 iyi bir hedeftir.

## 68.3 Sigstore ve Code Signing

Artifact'lerin kriptografik imzası. "Bu binary'i biz ürettik, değiştirilmedi" kanıtı.

**Sigstore'un 3 bileşeni:**
1. **Cosign:** Container image ve dosya imzalama aracı
2. **Rekor:** Transparency log (herkes tarafından doğrulanabilir)
3. **Fulcio:** Kısa süreli certificate authority (OIDC tabanlı)

```bash
# Container image'ı imzala (keyless: tarayıcıda veya
# CI'da OIDC ile kimlik doğrular)
# Tag değil digest imzala: tag sonradan başka bir imaja işaret edebilir
cosign sign --yes myregistry.com/app@sha256:<digest>

# İmzayı doğrula: KİMİN imzaladığını da kontrol et
cosign verify \
  --certificate-identity \
    "https://github.com/ORG/REPO/.github/workflows/build.yml@refs/heads/main" \
  --certificate-oidc-issuer "https://token.actions.githubusercontent.com" \
  myregistry.com/app@sha256:<digest>
```

Sigstore'un avantajı: her imza, kısa ömürlü bir sertifika kullanır. Uzun süre saklaman gereken bir anahtar yoktur. Kubernetes projesi de kendi sürümlerini Sigstore ile imzalar. Dikkat: keyless imzada kimliğin (e-posta veya workflow adresi) herkese açık Rekor kaydına yazılır.

Geçerli bir imza tek başına yetmez: dosya düzgün imzalanmış ama başka bir depodan gelmiş olabilir. Bu yüzden imzayla birlikte kökeni de denetle. Yukarıdaki `--certificate-identity` bunun içindir. Tedarikçiden toplu dosya alıyorsan her biri için aynı kontrolü bir politikaya bağlamak gerekir, bizim geliştirdiğimiz [Mühür](https://timurg.org/tr/products/muhur) bu işi yapar.

## 68.4 SBOM (Yazılım Bileşen Listesi, İng. Software Bill of Materials)

Bir yazılımın "içindekiler etiketi." Hangi dependency, hangi sürüm, hangi license.

**Formatlar:**
- **SPDX** — Linux Foundation
- **CycloneDX** — OWASP (Open Worldwide Application Security Project)

```bash
# SBOM üretimi (Syft ile)
syft dir:. -o cyclonedx-json > sbom.json

# Vulnerability taraması (Grype ile)
grype sbom:./sbom.json
```

**SBOM neden kritik?** Aralık 2021'de Log4Shell açıklandığında, SBOM'u olmayan kurumlar "hangi sistemlerimizde bu kütüphane var?" sorusunun cevabını elle aramak zorunda kaldı. SBOM varsa bu, tek bir sorgudur.

**Kanun ne diyor?** Nereye sattığına bağlı:

- **Avrupa Birliği:** Siber Dayanıklılık Yasası (Cyber Resilience Act, 2024/2847 sayılı tüzük) yazılım dahil dijital ürünleri kapsar. Ürününü AB'ye satıyorsan Türkiye'de olsan da seni ilgilendirir. Üreticiler 11 Eylül 2026'dan beri, fiilen sömürülen açıkları ve ağır güvenlik olaylarını bildirmek zorunda. Asıl yükümlülükler 11 Aralık 2027'de başlıyor. Bunlardan biri, en azından doğrudan bağımlılıkları kapsayan, makinenin okuyabildiği yaygın bir formatta SBOM hazırlamak. Bu alt sınırla yetinme: saldırı çoğu zaman dolaylı bağımlılıktan gelir.
- **ABD:** 2021 tarihli 14028 sayılı başkanlık kararnamesi SBOM'u federal alımların gündemine soktu. Ocak 2026'da yayınlanan OMB M-26-05 genelgesiyle, SBOM isteyip istememe kararı kurumlara bırakıldı.

Bu genel bilgidir, hukuki danışmanlık değildir.

## 68.5 Package Manager Güvenliği

Her dilin farklı package manager'ı ve farklı tehdit modeli (threat model).

| Dil | Package Manager | Lock File | Bütünlük kontrolü |
|-----|-----------------|-----------|-------------------|
| Python | pip, Poetry | hash'li requirements.txt, poetry.lock | hash (özet) check |
| Node.js | npm, yarn, pnpm | package-lock.json, yarn.lock, pnpm-lock.yaml | integrity hash |
| Java | Maven, Gradle | Maven'de yok, Gradle'da gradle.lockfile (açman gerekir) | checksum, GPG imzası |
| Go | go modules | go.mod + go.sum | hash + checksum database |
| Rust | cargo | Cargo.lock | hash |
| Ruby | bundler | Gemfile.lock | checksum (Bundler sürümüne bağlı) |

npm ve PyPI, paketin hangi depodan ve hangi workflow'dan çıktığını Sigstore tabanlı kayıtlarla da gösterebilir. Kritik paketlerde bu kaydı kontrol et.

**En iyi pratikler:**
- Lock file'ı commit et (`package-lock.json`, `poetry.lock`)
- `npm ci` / `pip install -r requirements.txt --require-hashes` ile lock dosyasına sadık kal
- Kurulum betiklerini kapat: `npm ci --ignore-scripts`, pip'te `--only-binary :all:`. Betiğe gerçekten ihtiyacı olan paketlere tek tek izin ver
- Yeni çıkan sürümü birkaç gün beklet: npm'de `min-release-age` (11.10 ve sonrası), Renovate'te `minimumReleaseAge`. Dependabot sürüm güncellemelerini zaten 3 gün bekletir, süreyi `cooldown` ile değiştirebilirsin. Zararlı sürümler genellikle ilk günlerde fark edilip kaldırılır. Açık kapatan güncellemeyi ise bekletme
- Private registry kullan (Artifactory, Nexus, GitHub Packages)
- Proxy üzerinden geç, public registry'lere doğrudan erişimi kapat
- Dependency taramasını her build'de çalıştır, yılda bir de elle gözden geçir

**Zararlı bir paket kurduysan** paketi silmek yetmez. O makineyi veya CI ortamını ele geçirilmiş say, ağdan ayır. Oradan erişilebilen bütün anahtar ve token'ları temiz bir cihazdan yenile. Sonra [Olay Müdahalesi](/tr/olay-mudahalesi/) bölümündeki adımları izle.

**Açık taraması her şeyi göstermez.** Bir paketin bilinen açığı olmayabilir ama yine de başını ağrıtabilir. Üç şeye daha bak (bağlantı verdiğimiz üç aracı da biz geliştiriyoruz):

- **Bakımı sürüyor mu?** Deposu arşive alınmış veya tek kişiye kalmış paketin açığını kimse kapatmaz. Paketin deposuna kendin bakabilir veya [Dr. Repo](https://timurg.org/tr/products/drrepo) ile hepsini birden taratabilirsin.
- **Lisansı seninkiyle uyuşuyor mu?** Kapalı kaynak ürününe giren GPL lisanslı tek bir paket hukuki sorun çıkarabilir. [Lefteris](https://timurg.org/tr/products/lefteris) çakışanları gösterir.
- **Dosya göründüğü şey mi?** Uzantısı `.txt` olan dosya aslında program olabilir. [Enfiye](https://timurg.org/tr/products/enfiye) dosyayı adından değil içeriğinden tanır.

## 68.6 Lockfile ve Reproducible Builds

```json
// package-lock.json — sürüm + hash
{
  "name": "myapp",
  "lockfileVersion": 3,
  "packages": {
    "node_modules/express": {
      "version": "4.18.2",
      "resolved": "https://registry.npmjs.org/express/-/express-4.18.2.tgz",
      "integrity": "sha512-..."
    }
  }
}
```

CI'da `npm install` yerine `npm ci` kullan. `ci`, lockfile'da ne yazıyorsa onu kurar, yeni sürüm çekmez. Her seferinde aynı kurulumu elde etmenin (reproducibility) temeli budur.

## 68.7 CI/CD Pipeline Sertleştirme

SolarWinds'in başına gelen olmaması için:

```yaml
# GitHub Actions örneği - hardened build
name: Build and Sign
on: [push]

permissions: {}  # varsayılan: hiçbir yetki yok

jobs:
  build:
    runs-on: ubuntu-24.04  # latest değil, belirli sürüm
    permissions:
      contents: read
      id-token: write      # OIDC: imza için
      attestations: write  # provenance kaydı için
      artifact-metadata: write
    steps:
      # 1. Kodu checkout et (action commit SHA ile pinli)
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
        with:
          persist-credentials: false

      # 2. Toolchain'i pin'le
      - uses: actions/setup-python@6d4fd22b20465ccc0f7354476588e8df7c9ca0e0  # v7.1.0
        with:
          python-version: "3.12"

      # 3. Dependency'leri lock ile yükle ("build" paketi de bu dosyada olmalı)
      - run: pip install --require-hashes -r requirements.txt

      # 4. Build
      - run: python -m build --no-isolation

      # 5. SBOM üret
      - uses: anchore/sbom-action@dfcb83b97731532d72be422cbc51ee64adb6fd56  # v0.24.4
        with:
          path: .
          format: cyclonedx-json
          output-file: sbom.cdx.json

      # 6. İmzalı SLSA provenance üret (Sigstore ile imzalanır)
      - uses: actions/attest@1e69f48acb82d1966a394da916b4c1698aa569d6  # v4.2.2
        with:
          subject-path: "dist/*"
```

Artifact'ı kullanan taraf kaydı şöyle doğrular:

```bash
gh attestation verify dist/app.tar.gz --repo ORG/REPO
```

SHA'lar Aralık 2026'daki sürümlere aittir. Kopyalamadan önce güncel sürümü ve SHA'sını action'ın kendi deposundan kontrol et. Private repolarda artifact attestation için GitHub Enterprise Cloud gerekir.

{{< alert level="info" >}}
GitHub Actions'da `@v4` yerine commit SHA kullan. `@v4` tag'i başka bir koda kaydırılabilir; saldırgan onu kötü koda yönlendirirse pipeline'ın o kodu çalıştırır. Mart 2026'da `trivy-action` ile tam olarak bu yaşandı (CVE-2026-33634). SHA değişmez. Üçüncü taraf action'lar için Dependabot kullan, yeni sürümleri sana önerir.
{{< /alert >}}

{{< dodont >}}
+ **Lock file commit et:** package-lock.json, poetry.lock, go.sum repoda
+ **npm ci / pip install --require-hashes:** Reproducible install
+ **SBOM üret:** CycloneDX veya SPDX formatında
+ **Vulnerability taraması:** Trivy, Grype, Snyk — CI'da
+ **Action'ları commit SHA ile pin'le:** Tag değil, SHA
+ **Private registry / proxy:** Public registry'lere doğrudan erişimi kapat
+ **Cosign ile imzala:** Container, binary, package
+ **SLSA provenance üret:** Build sürecini kanıtla
+ **Automated dependency update:** Dependabot, Renovate
- **CI'da npm install kullanma:** Lock dosyasını değiştirebilir
- **"latest" tag kullanma:** Sürüm belirsizdir, bir gün saldırgan tarafından güncellenmiş olabilir
- **3. parti action'ları tag'le çekme:** Tag başka bir koda yönlendirilebilir
- **Private package'ı public registry'de aratma:** Aynı isimli sahte paket gelebilir
- **Transitive dependency'leri görmezden gelme:** Saldırı çoğu zaman oradan gelir
- **Bakımcıya körü körüne güvenme:** Hesabı ele geçirilmiş olabilir
- **Build log'una secret yazdırma:** Log'u gören herkes anahtarı da görür
{{< /dodont >}}

{{< checklist title="Tedarik Zinciri Güvenliği Kontrol Listesi" >}}
- Lock file commit ediliyor (package-lock, poetry.lock, go.sum)
- `npm ci` / `--require-hashes` ile reproducible install yapılıyor
- SBOM üretiliyor (CycloneDX/SPDX), transitive dependency'ler görünüyor
- Dependency vulnerability taraması CI'da (Trivy/Grype)
- GitHub Actions action'ları commit SHA ile pin'li
- Cosign ile container/binary imzalanıyor
- SLSA Build L2 veya L3 provenance üretiliyor
- Private registry veya proxy kullanılıyor, paket isimleri scope'lu
- Kurulum betikleri varsayılan olarak kapalı, yeni sürümler birkaç gün bekletiliyor
- Dependabot/Renovate ile otomatik güncelleme
- Yıllık dependency audit + kritik paketlerde bakımcı doğrulama
{{< /checklist >}}

**Gerçek olay:** SolarWinds saldırısı Aralık 2020'de keşfedildi. Devlet destekli saldırgan, Orion yazılımının build sürecine girip Mart-Haziran 2020 arasında yayınlanan sürümlere arka kapı eklemişti. SolarWinds, 18.000'den az müşterinin bu sürümleri kurmuş olabileceğini, gerçekten hedef alınanların ise çok daha az olduğunu açıkladı. Saldırgan bazı müşteri ağlarında aylarca gizli kaldı ve temizlik aylar sürdü. Build süreci güvensiz bir satıcıya güveniyorsan, o satıcıya sızan saldırgana da güveniyorsun demektir.

**Benzetme:** Yazılım geliştirmek bir yemek pişirmek gibidir. Tarif (kaynak kod) senin; malzemeler (dependency'ler) dış kaynaklı. Malzemeleri marketten alıyorsun.

- **Lock file:** Malzeme listesini kesinleştirir — "bu marka, bu miktar"
- **SBOM:** Yemeğin "içindekiler etiketi" — alerjisi olan (sömürülebilir sistemi olan) görebilir
- **Sigstore:** Malzemenin güvenilir üreticiden geldiğinin mührü
- **SLSA:** Mutfak hijyen sertifikası — yemeğin hazırlık sürecini denetler
- **Private registry:** Kendi kilitli kilerin
- **Dependency confusion:** Market rafında senin etiketini taşıyan sahte ürün
- **Typosquatting:** Ünlü bir markanın adını tek harf değiştirerek taklit eden ürün

SolarWinds olayı, güvendiği restoranda yemek yiyip zehirlenen müşterilere benzer. Tarif iyi, malzemeler iyi ama biri mutfağa girip yemeğe bir şey katmış.

## İlgili Bölümler

- [Güvenlik Testi ve DevSecOps →](/tr/guvenlik-testi-ve-devsecops/) — CI/CD pipeline, SAST/DAST
- [Güvenli Kodlama Temelleri →](/tr/guvenli-kodlama-temelleri/) — Kod inceleme, sola kaydırma
- [Kriptografi ve Secret Yönetimi →](/tr/kriptografi-ve-secret-yonetimi/) — İmzalama, hash
- [Bulut Güvenliği →](/tr/bulut-guvenligi/) — Container registry, image scan
- [Olay Müdahalesi →](/tr/olay-mudahalesi/) — Tedarik zinciri ihlali sonrası
- [Yapay Zekâyla Kod Yazarken Güvenlik →](/tr/yapay-zekayla-kod-yazma/) — AI ile yazılan kodu denetleme
- [DevSecOps Araçları →](/tr/devsecops-araclari/) — Taramaları tek hatta toplayan araçlar

{{< accordion question="Yüzlerce dependency'miz var, hepsini nasıl denetleyelim?" id="supply-audit" >}}
Pratik yaklaşım: (1) **SBOM üret** (Syft ile). (2) **Vulnerability tara** (Grype, Trivy, Snyk). (3) **Popülerlik/bakım kontrolü:** Yıllardır güncellenmeyen veya çok az indirilen paketlere daha dikkatli bak. (4) **Critical path analizi:** Ana fonksiyonu etkileyen dependency'leri derin denetle. (5) **License kontrolü:** GPL gibi lisansların yükümlülükleri vardır; ticari ürününe uyup uymadığını kontrol et. (6) **Renovate/Dependabot:** Otomatik PR'lar ile güncel tut. (7) **Yıllık dış denetim:** En kritik dependency'lere odaklansın. Hepsini elle denetlemek imkânsız; araçlara dayan ve öncelik belirle.
{{< /accordion >}}

{{< accordion question="Log4Shell sonrası tüm sistemlerimizi taramamız gerekti, günlerce sürdü. SBOM bunu nasıl hızlandırır?" id="supply-sbom-cve" >}}
SBOM varsa, tek komut: `grep -r "log4j" sbom/`. Birkaç saniye sonra hangi uygulamada, hangi sürümün olduğunu bilirsin. İyi bir SBOM, onu hangi bağımlılığın getirdiğini de gösterir. SBOM'u olmayan şirket, her ekibe "log4j kullanıyor musunuz?" diye sorar, insanlar hatırlamaya çalışır, haftalarca sürer. 2024'te CVE-2024-3094 (XZ Utils backdoor) duyurulduğunda da soru aynıydı: "5.6.0 veya 5.6.1 bizde var mı?" SBOM mevzuata uyum için de işe yarar ama asıl değeri böyle günlerde ortaya çıkar.
{{< /accordion >}}

{{< accordion question="Açık kaynak kütüphane kullanmaktan korkmalı mıyım?" id="supply-open-source" >}}
Hayır, ama dikkatli ol. Açık kaynağın güvenlik açısından avantajları var: şeffaflık (kodu herkes okuyabilir), topluluk incelemesi, hızlı yama. Zayıf yanları da var: bakımcılar çoğu zaman ücretsiz çalışan gönüllülerdir, projeyi uzun vadede sahiplenen kimse olmayabilir. Strateji: (1) En çok güvendiğin kütüphanelere destek ol (sponsorluk, katkı). (2) İşin için kritik dependency'lerin kendi kopyasını sakla, gerekirse fork'lamaya hazır ol. (3) Kendi SBOM'unu tut. (4) Projenin sağlığını izle: son commit, issue kapanma oranı, katkı veren sayısı. Çözüm açık kaynaktan kaçmak değil, onu yönetmek.
{{< /accordion >}}
