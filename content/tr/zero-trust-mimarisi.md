---
title: 'Zero Trust Mimarisi'
description: 'Zero Trust prensipleri, NIST SP 800-207, "asla güvenme, sürekli doğrula" felsefesi, kimlik merkezli mimari, mikro-segmentasyon, ZTNA ve VPN sonrası dönem.'
lastmod: 2026-12-23
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

Eskiden "içerisi güvenli, dışarısı tehlikeli" mantığı vardı. Şirket ağına giren herkes güvenilirdi; VPN ile bağlanan çalışana tüm sistemler açılırdı. Sınır güçlü, içeride özgürdü. Bu mantık 2010'lardan itibaren çöktü: bulut, uzaktan çalışma, SaaS (Hizmet Olarak Yazılım, İng. Software as a Service), mobil cihazlar, tedarikçi erişimi... "İçerisi" diye bir şey kalmadı. Saldırgan bir kez o sınırdan geçti, içeride istediği gibi dolaştı. Zero Trust (Sıfır Güven) bu varsayıma "hayır" diyor.

Zero Trust (Sıfır Güven), "asla güvenme, sürekli doğrula" felsefesidir. Klasik sınır güvenliğinin (firewall, VPN) aksine, her erişim isteğini — içeriden veya dışarıdan — her seferinde doğrular. Temel başvuru belgesi NIST SP 800-207'dir (Ağustos 2020). Odağı ağın sınırından alıp kullanıcıya, cihaza ve kaynağa taşıyan bir mimari tanımlar. Uygulama örnekleri için NIST, Haziran 2025'te SP 1800-35 rehberini yayımladı.

## 54.1 "Asla Güvenme, Sürekli Doğrula"

Klasik güvenlik: "Kapıdan giren artık aileden sayılır." İçeride dilediğince dolaşır.

Zero Trust: "Kapıdan giren bile her oda için tekrar kimliğini ispatlar. Ve sadece girmesi gereken odaya girer."

Bu felsefe pratikte şu varsayımlara dayanır:

1. **Ağ, güvenilir değildir:** İç ağ da dış ağ da tehlikeli olabilir. "Şirket ağındayım" demek hiçbir ayrıcalık kazandırmaz.
2. **Her cihaz doğrulanır:** Şirket cihazı mı, kişisel cihaz mı? Güncel mi, enfekte mi? Her erişimde kontrol.
3. **Her kullanıcı doğrulanır:** CEO da stajyer de aynı sürece tabi. Yetkiyi unvan değil, ihtiyaç ve bağlam belirler.
4. **Sürekli doğrulama:** Tek seferlik giriş yetmiyor. Bağlam değişirse (lokasyon, cihaz, davranış), erişim yeniden değerlendirilir.
5. **En az ayrıcalık (least privilege):** Bir kullanıcı, bir görev için sadece ihtiyacı olan kaynağa erişir. "Tüm sunucular" değil, "sadece finans DB'si, sadece okuma, sadece 1 saat".

## 54.2 Zero Trust'ın 3 Sütunu

### 1. Kimlik (Identity)

"Kim olduğunu" doğrulama, sadece parola ile bitmez. Modern kimlik doğrulama:

- **Çok faktörlü (MFA):** Parolanın yanına ikinci bir faktör ekle. En güçlüsü passkey veya donanım anahtarı (FIDO2), sonra doğrulama uygulaması. SMS en zayıfıdır, yalnızca başka seçenek yoksa kullan
- **Adaptive / Risk-based:** Olağandışı girişlerde ek faktör sor (yeni lokasyon, yeni saat, yeni cihaz)
- **Single Sign-On (SSO):** Tek giriş, tüm uygulamalar — ama her uygulamaya geçişte bağlam kontrolü
- **Kimlik sağlayıcı:** Microsoft Entra ID (eski adı Azure AD), Okta, Google Workspace
- **Passwordless:** [Kimlik Doğrulama ve Oturum Yönetimi →](/tr/kimlik-dogrulama-ve-yetkilendirme/) bölümünde passkey ve WebAuthn'i ayrıntılı anlattık

### 2. Cihaz (Device / Endpoint)

Cihaz, kullanıcının kim olduğundan bağımsız bir güvenlik boyutu.

- **Cihaz durumu:** OS güncel mi? Antivirüs açık mı? Disk şifreli mi? Enfekte mi?
- **Yönetilen vs. Kişisel (BYOD):** Yönetilen cihaz durumunu kanıtlayabilir, kişisel cihaz çoğu zaman kanıtlayamaz. İkisine farklı düzeyde erişim ver
- **MDM (Mobil Cihaz Yönetimi, İng. Mobile Device Management):** Cihazı uzaktan yönetme, wipe, policy enforce
- **Health attestation:** Cihazın "sağlıklı" olduğunun kriptografik kanıtı

### 3. Ağ / Kaynak (Network / Resource)

Erişilen kaynağın kendisi.

- **Mikro-segmentasyon:** Ağ, küçük bölmelere ayrılır. Saldırgan bir bölmeye girse de diğerlerine geçemez.
- **Service-to-service authentication:** Sadece insanlar değil, servisler de birbirini doğrular (mTLS, SPIRE)
- **Software-defined perimeter (SDP):** Kaynaklar "gizli" tutulur; yetkili kullanıcı için açılır (örn. Cloudflare Access)
- **ZTNA (Sıfır Güven Ağ Erişimi, İng. Zero Trust Network Access):** VPN'in yerini alır. Tüm ağ yerine, sadece uygulama düzeyinde erişim

{{< scenario label="Klasik VPN vs Zero Trust" >}}
**Klasik VPN:** Çalışan VPN ile bağlanır. Tüm şirket ağına ulaşır: finance server, HR database, code repository, yönetim paneli. Saldırgan o kullanıcının VPN hesabını çalarsa, aynı geniş erişime kavuşur.

**Zero Trust (ZTNA):** Çalışan ZTNA istemcisi ile bağlanır. Sadece "finance app"e erişim ister. Sistem: (1) kullanıcı MFA (Çok Faktörlü Doğrulama, İng. Multi-Factor Authentication) geçti mi? (2) cihaz şirketin mi + güncel mi? (3) lokasyon normal mi? (4) saat mesai içinde mi? Hepsi evet → sadece finance app açılır. Diğer sistemleri göremez bile. Bir terslik görünürse erişim reddedilir veya oturum kendiliğinden kapatılır.
{{< /scenario >}}

## 54.3 NIST SP 800-207 İlkeleri

ABD Ulusal Standartlar ve Teknoloji Enstitüsü'nün (NIST) Zero Trust yayını yedi temel ilke sayar. Kısaca:

1. Tüm veri kaynakları ve servisler kaynak olarak kabul edilir (yerel/bulut fark etmez)
2. İster şirket içi ister dış, tüm iletişim güvence altına alınır
3. Erişim her oturum için ayrı ve kaynak bazında verilir, ağ bazlı değil
4. Erişime kimliği, uygulamayı, cihaz durumunu ve davranışı hesaba katan dinamik politika karar verir
5. Varlık bütünlüğü ve güvenliği sürekli izlenir
6. Tüm kaynakların kimlik doğrulaması ve yetkilendirmesi (authorization) dinamik yapılır ve erişimden önce sıkı biçimde uygulanır
7. Kullanıcılar, cihazlar, ağ hakkında olabildiğince çok bilgi toplanır ve güvenliği iyileştirmek için kullanılır

## 54.4 Uygulama Yol Haritası

Zero Trust bir proje değil, bir dönüşümdür. Aşamalı yapılır.

**Aşama 1: Görünürlük** — Ne var? Kim hangi kaynağa erişiyor? Shadow IT, yetkisiz erişimler, kullanılmayan hesaplar. En basit adım: log toplama ve analiz.

**Aşama 2: Kimlik merkezli** — SSO + MFA tüm uygulamalara. Parola yöneticisi (password manager). Hesap hayat döngüsü (joiner/mover/leaver).

**Aşama 3: Cihaz güvenliği** — MDM, EDR (Uç Nokta Tehdit Tespiti ve Yanıtı, İng. Endpoint Detection and Response), health check. Şirket cihazı kişisel cihazdan ayır.

**Aşama 4: Mikro-segmentasyon** — Ağ böl. Her segmentte farklı policy. Doğu-batı trafiğini (içerideki) de izle.

**Aşama 5: ZTNA ile VPN'i aşamalı kaldır** — Uygulama bazlı erişim. Her kullanıcı sadece işi için gerekli uygulamaya.

**Aşama 6: Sürekli izleme** — Anomali tespiti, UEBA (User and Entity Behavior Analytics), risk skorlama.

{{< alert level="info" >}}
Zero Trust bir "ürün" değildir. "Zero Trust satın almak" diye bir şey yoktur. Bir mimari felsefesidir; kimlik, cihaz, ağ katmanlarında birden fazla çözüm birlikte çalışır.
{{< /alert >}}

## 54.5 ZTNA Çözümleri ve Pazar

VPN'in yerine geçen ZTNA pazarı hızla büyüyor:

- **Ticari:** Zscaler, Cloudflare Access, Akamai Enterprise Access, Netskope, Cisco Duo
- **Açık kaynak:** Pomerium, Oathkeeper, Keycloak + SPIRE
- **Bulut yerel:** AWS Verified Access, Microsoft Entra Private Access, Google Cloud Identity-Aware Proxy

ZTNA'nın VPN'e göre avantajları:
- Saldırgan "kullanıcı hesabı çaldı → tüm ağ" modeli kırılır
- Daha iyi kullanıcı deneyimi (VPN istemcisi karmaşası yok)
- İnce erişim politikaları (role + context + device health)
- Erişim logları daha zengin (kim ne zaman hangi uygulamaya)

{{< dodont >}}
+ **Kimliği merkeze al:** Tüm uygulamalara tek kimlik sağlayıcı üzerinden girilsin (Microsoft Entra ID, Okta, Google Workspace gibi)
+ **MFA zorunlu, her yerde:** Sadece admin değil, tüm çalışanlar
+ **Cihaz health check:** Erişim vermeden önce cihaz güncel + enfekte değil kontrolü
+ **Mikro-segmentasyon ile ağ böl:** Saldırgan yayılamaz
+ **Policy'leri rol + bağlam bazlı yaz:** "Finans ekibi + şirket cihazı + mesai içinde + Türkiye IP"
+ **Log ve telemetri topla:** Her erişim, her cihaz kontrolü, her anomali
- **VPN'i tek seferde kaldırma:** Hazır olmayan uygulamalar ve ekipler erişimsiz kalır
- **Sadece parolaya güvenme:** Zero Trust + parola-only çelişkidir
- **"Şirket cihazı güvenli" diye varsayma:** Şirket cihazı da enfekte olabilir
- **Policy'leri karmaşıklaştırma:** Yönetilemez policy yığını, denetlenemez
- **Eski cihazları unutma:** ICS/IoT/medikal cihazlar da Zero Trust kapsamında
{{< /dodont >}}

## 54.6 Zero Trust ve KVKK / ISO 27001

Zero Trust, KVKK Madde 12 "teknik tedbirler" ve ISO 27001:2022 Ek A (Annex A) kontrolleri için doğrudan faydalı:

- **En az ayrıcalık** (A.5.15, A.5.18, A.8.2) — Zero Trust temel ilkesi
- **Erişim kayıtları** (A.8.15) — ZTNA zengin log sağlar
- **Şifreleme** (A.8.24) — Zero Trust mTLS ile iç trafiği şifreler
- **Ağ segmentasyonu** (A.8.22) — Mikro-segmentasyon ile sağlanır

Hiçbir kanun sana "Zero Trust kur" demez ama kurarsan KVKK (Kişisel Verilerin Korunması Kanunu) yükümlülüğünü yerine getirmen ve belgelemen kolaylaşır. İhlal olursa, zararın tek bir uygulamayla sınırlı kaldığını loglarla gösterebilmek Kurul'un ve müşterinin karşısında elini güçlendirir. Bu loglar çalışanlarının kişisel verisidir: saklama süresi belirle, kimin görebileceğini sınırla.

{{< checklist title="Zero Trust Olgunluk Kontrol Listesi" >}}
- SSO + MFA tüm uygulamalarda zorunlu
- Cihaz health check olmadan erişim yok (MDM/EDR)
- Mikro-segmentasyon en az kritik 3 segmentte uygulandı
- ZTNA ile en az 1 uygulama VPN dışına çıkarıldı
- Erişim logları SIEM'de toplanıyor, anomali uyarıları açık
- Servisler arası mTLS/SPIRE pilotu var
- Policy'ler rol + cihaz + lokasyon + zaman bazlı
- Aylık erişim review süreci var
- "İç ağ güvenli" varsayımına dayanan politika kalmadı
- VPN ile tam ağ erişimi kaldırıldı veya küçük, segmente bir alanla sınırlandı
{{< /checklist >}}

**Gerçek olay:** Google, 2009'daki Operation Aurora saldırısından sonra "BeyondCorp" girişimini başlattı. Aurora'da Çin bağlantılı olduğu değerlendirilen saldırganlar Google'ın ve en az 20 başka kuruluşun ağını hedef aldı, fikri mülkiyet çaldı. Klasik "iç ağ güvenli" yaklaşımı çöktü. Google, çalışanların ve cihazların iç uygulamalara erişimini baştan tasarladı. Hedef şuydu: her çalışan, güvenilmeyen bir ağdan bile VPN istemcisi kullanmadan çalışabilsin; erişimi ağın yeri değil, kimlik ve cihaz belirlesin. BeyondCorp, Zero Trust'ın en bilinen örneklerinden biri oldu.

**Benzetme:** Klasik güvenlik bir "kale" gibidir: yüksek duvarlar (firewall), kalın kapı (VPN). İçeri giren artık güvenli. Ama bir casus kaleye girerse, mutfakta, hazinede, kralın odasında serbest dolaşır.

Zero Trust bir "otel" gibidir: lobi herkese açık ama oda anahtarı herkese farklı. Misafir sadece kendi odasına girer. Temizlikçi sadece temizlik saatlerinde, sadece ortak alanlara. Otel müdürü kasaya girer ama misafir odalarına değil. Her kapıda kart okutursun, her erişim loglanır. Casus bir odaya girse, sadece o odaya erişir; diğer odalara geçemez.

## İlgili Bölümler

- [Kimlik Doğrulama ve Oturum Yönetimi →](/tr/kimlik-dogrulama-ve-yetkilendirme/) — MFA, Passkeys, oturum güvenliği
- [Erişim Kontrolü ve API Güvenliği →](/tr/erisim-kontrolu-ve-api-guvenligi/) — Yetkilendirme, IDOR, RBAC
- [Tehdit Modelleme Çerçeveleri →](/tr/tehdit-modelleme-cerceveleri/) — STRIDE, PASTA
- [Shadow IT →](/tr/shadow-it/) — Bilinmeyen uygulamalar, görünürlük
- [Olay Müdahalesi →](/tr/olay-mudahalesi/) — İhlalde ne yapılır
- [Bulut Güvenliği →](/tr/bulut-guvenligi/) — Bulutta Zero Trust (AWS/GCP)

{{< accordion question="Zero Trust'a geçiş ne kadar sürer?" id="zt-sure" >}}
Tam Zero Trust olgunluğu tipik olarak 3-5 yıl alır. Genelde yol haritası: Yıl 1: SSO+MFA+cihaz envanteri. Yıl 2: Kritik uygulamalar ZTNA'ya taşınır, mikro-segmentasyon başlar. Yıl 3: Servisler arası mTLS, policy otomasyonu. Yıl 4-5: Tüm ağ, eski VPN kalkar veya küçük bir alana iner, sürekli izleme. Ama ilk somut kazanımlar (örn. phishing'e karşı MFA) ilk 3-6 ayda gelir.
{{< /accordion >}}

{{< accordion question="Zero Trust bütçesi çok yüksek, nereden başlayalım?" id="zt-budget" >}}
En yüksek etki/düşük maliyet adımları: (1) SSO+MFA, önce tüm admin hesaplarına, sonra herkese (birçok kimlik sağlayıcının ücretsiz veya düşük maliyetli başlangıç planı var). (2) Basit bağlam kuralları, örneğin çalışanın olmayan ülkelerden girişi engelle. (3) Erişim logu toplama (SIEM açık kaynak: Wazuh). (4) Cihaz envanteri + MDM (kullandığın ofis paketinin içinde zaten olabilir). (5) Bulut ZTNA: Cloudflare Access küçük ekipler için ücretsiz plan sunuyor (güncel sınırı kontrol et). İlk yıl bu temel atılır; sonraki yıllarda yatırım derinleşir.
{{< /accordion >}}

{{< accordion question="VPN'i tamamen kaldırmalı mıyız?" id="zt-vpn" >}}
Aşamalı kaldır. Önce düşük riskli uygulamalar (web tabanlı, SaaS) ZTNA'ya taşınır. Sonra iç uygulamalar. Eski cihazlar (endüstriyel kontrol sistemleri, medikal cihazlar) başka bir şeyi desteklemeyebilir, onlar için VPN kalabilir. Gerçekçi hedef VPN'i küçültmektir, ne pahasına olursa olsun kaldırmak değil. Kalan VPN'i küçük ve segmente tut, güncellemelerini hemen yap: VPN ağ geçitleri saldırganların sevdiği hedeflerdendir.
{{< /accordion >}}
