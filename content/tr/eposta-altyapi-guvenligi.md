---
title: 'E-posta Altyapı Güvenliği'
description: 'SPF, DKIM, DMARC, BIMI, BEC savunması, e-posta altyapı sertleştirme, MTA-STS, TLS-RPT ve kurumsal e-posta güvenliği en iyi pratikleri.'
lastmod: 2026-12-23
hero: '/img/hero/mesajlasma.webp'
---

E-posta hâlâ iş dünyasının başlıca iletişim araçlarından biri. Ve saldırganların en sevdiği kapılardan biri. Verizon'un 2026 Veri İhlali Araştırmaları Raporu'na (DBIR) göre ihlallerin %16'sında ilk giriş yolu oltalama. Bir çalışan hata yapar, saldırgan şirket domaininden çıkmış gibi görünen bir e-posta gönderir, muhasebe "CEO'dan" gelen talimatla parayı yurt dışına gönderir. Bu senaryonun adı: BEC (Business Email Compromise). 2025'te yalnızca FBI'ın şikayet merkezine (IC3) bildirilen BEC kaybı yaklaşık 3 milyar dolar.

E-posta altyapı güvenliği, "kimin kim olduğu" belirsizliğini ortadan kaldırır. SPF (hangi IP'ler bizim adımıza mail atabilir), DKIM (imzalı mail), DMARC (politika uygulama), MTA-STS (TLS zorunluluğu) gibi standartlar, kurumunun mail adresini başkasının taklit etmesini zorlaştırır. Teknik kurulumdan önce farkındalık eğitimi; sonra sürekli izleme.

## 55.1 BEC (Business Email Compromise)

E-posta altyapı güvenliğinin neden kritik olduğunu BEC (İş e-postası dolandırıcılığı, İng. Business Email Compromise) senaryoları gösterir.

**Senaryo 1 — CEO Dolandırıcılığı:** Muhasebe ekibine "CEO"dan acil mail: "Büyük bir anlaşma var, 450.000 EUR'yu şu IBAN'a hemen gönderin, detayları sonra konuşuruz." İmza, üslup, konu satırı birebir doğru. Aciliyet baskısı. Para gider.

**Senaryo 2 — Tedarikçi Dolandırıcılığı:** "Tedarikçimiz"den mail: "Banka hesabımızı değiştirdik, eski IBAN'a göndermeyin." Yeni IBAN saldırgana ait. Şirket bir sonraki ödemeyi oraya yapar.

**Senaryo 3 — Veri Hırsızlığı:** İK personeline "genel müdürden" mail: "Tüm çalışanların kimlik ve maaş listesini öğlene kadar gönder." Liste gider. Bu kez çalınan para değil, veridir.

{{< alert level="warning" >}}
BEC saldırılarında çoğu zaman teknik zafiyet yoktur. Saldırgan, oltalamayla ele geçirdiği gerçek bir kurumsal hesabı kullanır veya seninkine benzeyen bir domainden yazar. SPF/DKIM/DMARC, domainini birebir taklit eden maillere karşı en güçlü teknik engeldir. Çalınmış hesaba ve benzer domaine karşı ise işe yaramaz.
{{< /alert >}}

## 55.2 E-posta Kimlik Doğrulama Standartları

### SPF (Sender Policy Framework)

"Benim domainimden sadece şu IP'ler mail atabilir" listesi. DNS'te TXT kaydı olarak yayınlanır. Alıcı sunucu, gönderen IP'nin bu listede olup olmadığını kontrol eder. Dikkat: SPF, kullanıcının gördüğü "Kimden" adresine değil, arka plandaki zarf adresine (Return-Path) bakar.

**Örnek SPF kaydı:**
```
example.com. IN TXT "v=spf1 include:_spf.google.com include:mailgun.org include:sendgrid.net ~all"
```

- `v=spf1` — sürüm
- `include:` — bu sağlayıcıların IP'leri de senin adına mail atabilir
- `~all` — listede olmayan IP'ler "soft fail" (işaretle, engelleme)
- `-all` — listede olmayan IP'ler "hard fail" (engelle)

{{< alert level="info" >}}
`~all` mı, `-all` mı? Google, Workspace için `~all` önerir. Microsoft, Microsoft 365 için DKIM ve DMARC'la birlikte `-all` önerir. DMARC ikisini de SPF hatası sayar, yani DMARC uygulanıyorsa fark küçüktür. DMARC yoksa `-all` daha iyi korur ama listeye yazmayı unuttuğun meşru servisleri (pazarlama, bülten) kesebilir. Aşamalı geçmek istersen: `?all` (test) → `~all` (soft) → `-all` (hard).

Domain başına tek SPF kaydı yayımla ve kısa tut. Değerlendirme en fazla 10 DNS sorgusu yapabilir, her `include` bu sayıya girer.
{{< /alert >}}

### DKIM (DomainKeys Identified Mail)

Mail, kriptografik imza ile gönderilir. Alıcı taraf, senin DNS'te (Alan Adı Sistemi, İng. Domain Name System) yayınlanan public key ile imzayı doğrular. Mail yolda değiştirilmişse imza geçersiz olur.

**DKIM nasıl çalışır:**
1. Mail sunucun her maile özel bir imza ekler (private key ile)
2. Public key DNS'te yayınlanır: `selector._domainkey.example.com TXT "v=DKIM1; k=rsa; p=MIGfMA0GCSq..."`
3. Alıcı sunucu, imzayı public key ile doğrular
4. Geçerli ise mail "DKIM pass" olarak işaretlenir

### DMARC (Domain-based Message Authentication, Reporting & Conformance)

SPF ve DKIM'in "ne yapalım?" sorusuna cevap veren politika katmanı. Bir işi daha var: hizalama (alignment). Mailin DMARC'tan geçmesi için SPF veya DKIM'in geçmesi yetmez; geçen domainin, kullanıcının gördüğü "Kimden" domainiyle de eşleşmesi gerekir. Taklidi asıl yakalayan budur.

**Örnek DMARC kaydı:**
```
_dmarc.example.com. IN TXT "v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com; ruf=mailto:forensics@example.com"
```

- `p=none` — izle, engelleme (başlangıç)
- `p=quarantine` — DMARC'tan geçemeyen mailleri spam'a at
- `p=reject` — DMARC'tan geçemeyen mailleri tamamen engelle (en güçlü)
- `t=y` — test modu: alıcıdan politikayı bir kademe hafif uygulamasını ister (`reject` → `quarantine`, `quarantine` → `none`)
- `pct` — eski kayıtlarda görürsün; politikanın, geçemeyen maillerin yüzde kaçına uygulanacağını söylerdi. Mayıs 2026'da yayımlanan RFC 9989 bu etiketi kaldırdı, yeni kayıtta kullanma
- `rua` — toplu raporlar
- `ruf` — tek tek maillere ait hata raporları. Kişisel veri içerebilir, birçok alıcı da bunları göndermez

{{< scenario label="DMARC Rollout - 3 Aşamalı Geçiş" >}}
**Aşama 1 (p=none, 1 ay):** Raporları topla. Hangi meşru gönderenler var? (Mailchimp, Salesforce, HR sistemi, vb.) Hepsini SPF/DKIM'e ekle. **Aşama 2 (p=quarantine):** Geçemeyen mailler spam'a düşer. İstersen önce `t=y` ile dene; bu etiketi tanımayan eski alıcıların politikayı tam uygulayabileceğini unutma. Yanlış pozitif var mı? Çalışanlar/müşteriler şikayet ediyor mu? **Aşama 3 (p=reject):** Geçemeyen tüm mailleri engelle. Artık domainini birebir taklit eden mailler, DMARC uygulayan alıcıların gelen kutusuna çok zor ulaşır.
{{< /scenario >}}

Son aşama için bir uyarı: e-posta listeleri ve otomatik yönlendirme SPF ile DKIM'i bozabilir. RFC 9989, kullanıcıları e-posta listelerine yazan domainlere `p=reject` önermez. `p=reject` yayımlayacaksan yalnızca SPF'e güvenme, maillerini mutlaka DKIM ile imzala.

### MTA-STS ve TLS-RPT

Mail transfer sırasında TLS (Aktarım Katmanı Güvenliği, İng. Transport Layer Security) zorunluluğu:

- **MTA-STS (MTA Strict Transport Security):** "Bize mail gönderenler TLS kullanmak zorunda" — downgrade saldırılarına karşı
- **TLS-RPT (TLS Reporting):** TLS hatalarını raporlayan mekanizma

### BIMI (Brand Indicators for Message Identification)

DMARC pass olan maillerde şirketinin logosu görünür. Marka güveni + inbox'ta öne çıkarma. Gmail, Yahoo, Apple Mail destekliyor. BIMI için DMARC `p=quarantine` veya `p=reject` zorunlu (kaydında hâlâ `pct` varsa 100 olmalı). Gmail ayrıca logon için sertifika ister: VMC (Verified Mark Certificate) veya CMC (Common Mark Certificate).

## 55.3 E-posta Altyapısının Diğer Boyutları

### Gönderen İtibarı (Sender Reputation)

Her IP ve domain için bir "itibar skoru" var. ISP'ler (Gmail, Outlook, Yandex) bu skora göre mailleri inbox'a mı, spam'a mı atacağına karar verir. Düşük skor = mail spam'a düşer.

İtibarı etkileyen:
- Spam şikayetleri
- Bounce oranı (geçersiz adres)
- Engelleme oranları
- Volume ani artışı
- Blacklist'lerde olma (Spamhaus, Barracuda)

### İçerik Filtreleme

Spam filtreleri (Proofpoint, Mimecast, Google Workspace ve Microsoft 365'in kendi filtreleri) içeriğe bakar:
- Phishing (oltalama) link'leri (gerçek zamanlı URL tarayıcı)
- Kötü amaçlı ekler (sandbox patlatma)
- Dil analizi (aciliyet baskısı, para talebi)
- Gönderenin adıyla adresinin uyuşmaması

### E-posta Şifreleme (İçerik)

Mail içeriğini uçtan uca şifrelemek (end-to-end encryption) için:
- **PGP/GPG:** Klasik ama kullanıcı dostu değil
- **S/MIME:** Sertifikaya dayalı, kurumsal
- **Üçüncü taraf gateway:** Proofpoint, Virtru, Zix — şifreli portal

Özellikle KVKK (Kişisel Verilerin Korunması Kanunu) kapsamında kişisel veri, finansal bilgi, sağlık verisi gönderiyorsan içerik şifrelemeyi varsayılan yap. Konu satırı genellikle açık kalır, oraya hassas bilgi yazma.

## 55.4 BEC Savunması: Teknik + İnsan

E-posta standartları (SPF/DKIM/DMARC) sadece domainini birebir taklit edenleri engeller. Ama saldırgan kurumsal hesabı çalarsa (oltalama ile) veya "lookalike domain" kullanırsa (örn. `şirket.com` yerine `sirket.com`), bu standartlar işe yaramaz. İnsan katmanı şart.

{{< dodont >}}
+ **Çift onay (Dual authorization):** Belirli tutar üstü para transferlerinde 2 imza
+ **Sesli doğrulama:** Yeni IBAN, acil transfer talebi → e-postadaki numarayı değil, sende kayıtlı numarayı arayıp doğrula
+ **"Yeni hesap" uyarısı:** İlk kez görülen IBAN'a transferde manuel onay adımı
+ **Eğitim:** Çeyrekte 1 BEC simülasyonu. Sonucu utandırmak için değil, öğretmek için kullan
+ **DMARC monitor:** Anomaliye bak — biri senin adına mail deniyor mu?
+ **Lookalike domain monitoring:** Domainine benzer kayıtları izle
- **Sadece SPF ile yetinme:** DKIM + DMARC olmadan eksik
- **DMARC p=reject'e hemen geçme:** Meşru mailler de reddedilebilir
- **"IT bunu halleder" deyip insan eğitimini atlama:** BEC önce insanı kandırır
- **İlk kez görülen IBAN'a doğrulamadan para gönderme:** Hesap saldırganın olabilir
- **CEO'dan "acil" mail gelince panikle hareket etme:** Aciliyet = kırmızı bayrak
{{< /dodont >}}

{{< alert level="critical" >}}
Para gittiyse: bankanı hemen ara, işlemin geri çağrılmasını ve alıcı hesaba bloke konmasını iste. Sonra savcılığa veya siber suçlarla mücadele birimine başvur. En çok ilk saatler önemlidir. E-postayı silme, o kanıttır.
{{< /alert >}}

## 55.5 E-posta Gönderen Sağlayıcıları ve Sertleştirme

SaaS (Hizmet Olarak Yazılım, İng. Software as a Service) sağlayıcılar (Mailchimp, Sendgrid, AWS SES, Microsoft 365) senin adına mail atabilir. Her birini SPF/DKIM/DMARC kapsamına al. Aşağıdaki kayıtlar, o domainden yalnızca bu sağlayıcının mail attığını varsayar. Birkaçını kullanıyorsan hepsini tek kayıtta birleştir.

**Microsoft 365:**
```
v=spf1 include:spf.protection.outlook.com -all
```

**Google Workspace:**
```
v=spf1 include:_spf.google.com ~all
```

**AWS SES (özel MAIL FROM alt alan adında, örneğin `bounce.sirketiniz.com`):**
```
v=spf1 include:amazonses.com ~all
```

SES varsayılan olarak zarf adresinde kendi alan adını kullanır. SPF o zaman Amazon için geçer, senin alan adın için geçmez ve DMARC ile hizalanmaz. Özel bir MAIL FROM alan adı kur, alan adın için DKIM imzasını aç veya ikisini de yap.

**Mailchimp/Sendgrid ile pazarlama mailleri:**
`mail.sirketiniz.com` gibi ayrı bir subdomain kullan, ana domaininin itibarı korunur. Bu servislerin çoğunda hizalamayı DKIM sağlar, hesap ayarlarındaki DKIM kayıtlarını da yayımla.

{{< checklist title="E-posta Altyapı Güvenliği Kontrol Listesi" >}}
- SPF kaydı DNS'te tanımlı, domain başına tek kayıt var
- DKIM imzalama aktif (en az 1024-bit, önerilen 2048)
- DMARC kaydı var (p=quarantine veya reject)
- DMARC raporları izleniyor (rua mailbox)
- MTA-STS aktif
- Tüm 3. parti mail sağlayıcılar SPF/DKIM kapsamında
- Hiç mail göndermeyen domainler de kapalı (SPF `-all` ve DMARC `p=reject`)
- BEC simülasyonu çeyreklik yapılıyor
- Çift onaylı para transfer süreci var
- Yeni IBAN'lar telefonla doğrulanıyor
- Pazarlama mailleri subdomain'den gidiyor
- BIMI logosu tanımlı (DMARC quarantine veya reject sonrası)
- Meşru gönderenler netleşince SPF'te ~all'dan -all'a geçiş değerlendirildi
- DMARC p=none aşaması tamamlandı, politika uygulanıyor
- Çalışanlar "CEO acil" maillerini uygulamadan önce telefonla doğruluyor
{{< /checklist >}}

**Gerçek olay:** Ağustos 2019'da otomotiv parça üreticisi Toyota Boshoku'nun Avrupa'daki bir iştiraki, sahte ödeme talimatıyla kandırıldı. Şirket, beklenen kaybı en fazla yaklaşık 4 milyar yen (37 milyon dolar) olarak açıkladı. Talimatın sahte olduğu, ödeme yapıldıktan sonra anlaşıldı. Bu tek bir örnek: FBI'ın İnternet Suçları Şikayet Merkezi (IC3, İng. Internet Crime Complaint Center), 2025'te 24.768 BEC şikayeti ve yaklaşık 3 milyar dolar kayıp kaydetti.

**Benzetme:** E-posta, fiziksel posta gibidir. SPF, "bizim postanenin bu arabayı kullandığını" beyan eder. DKIM, her zarfın mühürlenmiş damgasıdır. DMARC, postaneye "damgasız ya da yanlış arabayla geleni kabul etme" emridir. MTA-STS, "kuryeyi, takip edilebilir güvenli yoldan gönder" zorunluluğudur.

BEC ise sistemi içeriden kullanır: postanenin kendi çalışanı ya da gerçek üniforma giymiş sahte bir kurye gibi. Teknik kapı ne kadar sağlam olursa olsun, içeriden bir sahtekara karşı "görevlini arayıp doğrula" refleksi gerekir. Eğitim, son savunma hattıdır.

## İlgili Bölümler

- [Sosyal Mühendislik →](/tr/sosyal-muhendislik/) — Phishing, oltalama psikolojisi
- [Çevrimiçi Dolandırıcılık →](/tr/cevrimici-dolandiricilik/) — Dolandırıcılık senaryoları, BEC
- [Risk Yanıtları ve İzleme →](/tr/risk-yanitlari-ve-izleme/) — Siber sigorta
- [Olay Müdahalesi →](/tr/olay-mudahalesi/) — İhlalde ne yapılır
- [Zero Trust Mimarisi (Sıfır Güven Mimarisi) →](/tr/zero-trust-mimarisi/) — Sürekli doğrulama felsefesi
- [KVKK: Teknik Tedbirler →](/tr/kvkk-teknik-tedbirler/) — KVKK zorunlulukları

{{< accordion question="SPF kaydımız var ama DMARC yok, sorun mu?" id="email-spf-dmarc" >}}
Evet, koruman eksik. SPF senin adına hangi sunucuların mail atabileceğini söyler ama yalnızca arka plandaki zarf adresine bakar. Saldırgan kendi domainiyle SPF'ten geçip "Kimden" satırında yine senin adresini gösterebilir. SPF, geçemeyen maile ne yapılacağını da açıkça söylemez, o mail gelen kutusuna düşebilir. DMARC iki boşluğu da kapatır: görünen domainin eşleşmesini ister, eşleşmezse ne yapılacağını alıcıya söyler. SPF, DKIM ve DMARC birlikte çalışır.
{{< /accordion >}}

{{< accordion question="DMARC p=reject yaptık, müşteri maillerimiz düşmeye başladı." id="email-reject" >}}
Muhtemelen meşru bir göndereni SPF/DKIM'e eklemedin. Önce p=none'a geri dön (sorun küçükse p=quarantine). DMARC raporlarını (rua) incele: hangi gönderenler geçemiyor? Onları SPF/DKIM'e ekle. Sonra kademeli ilerle: p=none → p=quarantine → p=reject. Raporlar temizlenmeden bir sonraki adıma geçme. Bu süreç birkaç ay alabilir. Acele = müşteri mailleri kaybı.
{{< /accordion >}}

{{< accordion question="Microsoft 365 kullanıyoruz, ek olarak ne yapmalıyız?" id="email-m365" >}}
Yalnızca varsayılan ayarlara güvenme. Ek olarak: (1) Safe Links ve Safe Attachments'ı aç (Defender for Office 365, lisansına bağlı). (2) Kendi domainin için DKIM imzasını aç, özel domainlerde varsayılan olarak kapalıdır. (3) Dışarıdan gelen ve "transfer", "IBAN", "ödeme" gibi kelimeler geçen maillere uyarı ekleyen bir mail akış kuralı yaz. (4) Dış göndereni etiketle. (5) Conditional Access ile MFA'yı zorunlu kıl, eski kimlik doğrulama yöntemlerini engelle. (6) DMARC'ı izle, istersen üçüncü taraf bir servisle. (7) Anti-phishing politikasında kimliğe bürünme korumasını (impersonation protection) aç, CEO ve CFO'nun adını ekle.
{{< /accordion >}}
