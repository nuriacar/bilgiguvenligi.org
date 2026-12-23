---
title: 'Olay Müdahalesi (Incident Response)'
description: "NIST IR lifecycle, siber olay müdahale planı, fidye yazılımı playbook'u, iletişim planı, forensik zincir, tabletop egzersizleri ve SOAR."
lastmod: 2026-12-23
hero: '/img/hero/kriz.webp'
---

Cuma akşamı 22:00. SOC (Güvenlik Operasyon Merkezi, İng. Security Operations Center) analisti bir uyarı görüyor: "Aşırı veri çıkışı, finans sunucusundan 50 GB". Logları açıyor — bilinmeyen bir IP, son 4 saattir veri çekiyor. Ne yapmalı? Kimi aramalı? Sistemi kapatmalı mı, izlemeli mi? Her saniye önemli. İşte olay müdahalesi (IR, İng. incident response) tam budur: kriz anında soğukkanlı, planlı ve disiplinli hareket etmek.

Olay müdahalesi, bir siber saldırı tespit edildiğinde uygulanan planlı yanıt sürecidir. Sahada en çok kullanılan yol haritası, SANS'ın altı adımlı modelidir: Hazırlık, Tespit, İzolasyon, Temizlik, Kurtarma, Dersler. İyi bir IR planı, ihlalin süresini ve maliyetini düşürür.

## 49.1 NIST ve SANS: IR Yaşam Döngüsü

ABD Ulusal Standartlar ve Teknoloji Enstitüsü'nün (NIST, İng. National Institute of Standards and Technology) güncel rehberi **NIST SP 800-61 Rev. 3**'tür (Nisan 2025). Rev. 2'nin yerini aldı. Olay müdahalesini ayrı bir süreç olarak değil, Siber Güvenlik Çerçevesi'nin (CSF 2.0) altı işlevinin parçası olarak anlatır:

- **Yönet, Tanımla, Koru:** Olaydan önceki hazırlık
- **Tespit Et, Müdahale Et, Kurtar:** Olay müdahalesinin kendisi

Günlük pratikte ise SANS'ın altı adımlı modeli (PICERL) kullanışlıdır. İki yaklaşım çelişmez; NIST çerçeveyi, SANS iş sırasını verir. Aşağıda bu altı adımı, iç içe geçen üçünü tek başlıkta toplayarak anlatıyoruz. KVKK (Kişisel Verilerin Korunması Kanunu) ve ISO 27001 belirli bir modeli şart koşmaz ama ikisi de ihlale hazırlıklı olmanı bekler.

### 1. Hazırlık (Preparation)

Olay olmadan önce yapılması gerekenler. Bu olmadan diğer aşamalar çöker.

- **IR ekibi tanımla:** Kim ne yapacak? (Teknik lider, iletişim sorumlusu, hukuk, yönetim)
- **İletişim planı:** Kriz anında kim, hangi sırayla, hangi kanaldan haberdar edilecek? Kendi ağına bağlı olmayan bir kanal da belirle (telefon, Signal); saldırgan e-postanı okuyor olabilir
- **Araçlar hazır:** Forensik disk imaging, log toplama, sandbox, MDR (Yönetilen Tespit ve Yanıt, İng. Managed Detection and Response) platformu
- **Yetkilendirme:** Ekip neyi yapmaya yetkili? (Sistemi kapatma, hesap dondurma, dış müdahale)
- **Eğitim ve tatbikat:** Yılda en az 2 tabletop egzersiz

{{< alert level="info" >}}
KVKK Madde 12'deki ihlal bildirimi yükümlülüğü, IR planının bir parçası olmak zorunda. İhlali öğrendiğin andan itibaren gecikmeden, en geç 72 saat içinde Kurul'a bildirim yapman gerekir. Etkilenen kişilere de en kısa sürede haber verirsin.

7545 sayılı Siber Güvenlik Kanunu (Mart 2025) da bilişim sistemleriyle hizmet sunan, veri toplayan veya işleyenlerden, tespit ettikleri açıkları ve siber olayları gecikmeden Siber Güvenlik Başkanlığı'na bildirmelerini ister (Madde 7). Uymamanın idari para cezası vardır. Senin için ne gerektirdiğini hukukçunla olaydan önce netleştir.
{{< /alert >}}

### 2. Tespit ve Analiz (Detection & Analysis)

Olayın fark edilmesi ve kapsamının belirlenmesi.

- **Kaynaklar:** SIEM (Güvenlik Bilgi ve Olay Yönetimi, İng. Security Information and Event Management) uyarıları, EDR (Uç Nokta Tehdit Tespiti ve Yanıtı, İng. Endpoint Detection and Response) bildirimleri, kullanıcı şikayetleri, dış ihbar (araştırmacı, medya)
- **İlk triyaj:** Gerçek pozitif mi, yanlış alarm (false positive) mı?
- **Kapsam:** Hangi sistemler, hangi hesaplar, hangi veriler etkilendi?
- **Önceliklendirme:** İş sürekliliği etkisi, KVKK kapsamı, finansal kayıp riski
- **Olay günlüğü:** İlk dakikadan başlayarak her bulguyu ve kararı saatiyle yaz. Kişisel veri ihlalini öğrendiğin anı ayrıca not et

### 3. İzolasyon, Temizlik, Kurtarma (Containment, Eradication, Recovery)

Bu üç aşama pratikte iç içe geçer.

**İzolasyon (Containment):** Kanamayı durdur. Bunu ekipçe, tek seferde yap; planı saldırganın okuyor olabileceği e-posta veya sohbette konuşma. Bazen saldırganın nereye kadar yayıldığını görmek için kısa süre izlenir. Bu, deneyimli kişilerin bilerek verdiği bir karardır, beklemek için bahane değil.
- Hesapları dondur (parola sıfırla, oturumları kapat, token'ları iptal et)
- Etkilenen cihazları ağdan ayır (ama KAPATMA, RAM'deki kanıt kaybolur. Tek istisna: ağdan başka türlü ayıramıyorsan ve fidye yazılımı yayılıyorsa kapat)
- Saldırganın C2 sunucusuna giden trafiği engelle

**Temizlik (Eradication):** Saldırganın geri dönüş yollarını yok et. Önce kanıtı güvenceye al (49.5).
- Kötü amaçlı yazılımı (malware) temizle
- Açıkları yama
- Saldırganın oluşturduğu hesapları sil
- Sızdırılan parolaları, anahtarları ve token'ları sıfırla

**Kurtarma (Recovery):** Sistemi güvenli şekilde yeniden aç.
- Temiz yedekten geri yükle
- Aşamalı açılış (önce kritik sistemler)
- Yoğun izleme dönemi (genelde 2-4 hafta)
- Kurtarma süresini takip et (İng. Mean Time to Recover)

### 4. Derslerin Çıkarılması (Post-Incident)

İhlal sonrası "post-mortem" toplantısı. Suçlama değil, öğrenme odaklı.

- **Zaman çizelgesi:** İlk sızma, tespit, izolasyon, kurtarma tarihleri
- **Kök neden analizi (Root Cause Analysis):** Neden oldu?
- **Maliyet analizi:** Doğrudan (müdahale, ceza) + dolaylı (itibar, iş kaybı)
- **İyileştirme planı:** Hangi kontroller eklenecek, hangi süreç değişecek?
- **Güncellenmiş IR planı:** Bu olaydan çıkarılan dersler plana işlensin

{{< scenario label="Fidye Yazılımı Olayı - 72 Saat" >}}
**Saat 0 (Pazartesi 03:00):** Saldırgan phishing (oltalama) ile bir muhasebe elemanının bilgisayarına sızmış. **Saat 4 (07:00):** Lateral movement; ağda 50 sisteme yayıldı. **Saat 48 (Çarşamba 03:00):** Şifreleme başlar. **Saat 49 (04:00):** SOC uyarıyı doğrular, IR ekibi toplanır. İhlal öğrenildi: KVKK'nın 72 saati şimdi başlar. **Saat 50:** Etkilenen segment izole edilir, ele geçirilen hesap dondurulur. **Saat 52 (07:00):** Kriz iletişimi: yönetim, hukuk, KVKK sorumlusu, sigorta. **Saat 53 (08:00):** Çalışanlar kilitli ekranlarla karşılaşır, hazır bilgilendirme metni gönderilir. **Saat 60:** Forensik image alınır, ardından temiz yedekten geri yükleme başlar. **Saat 72 (Perşembe 03:00):** Kurul'a bildirim yapılır. Son sınır Saat 121'di (49 + 72); ekip beklemedi. **Gün 7:** Kritik sistemler geri açılır. **Gün 30:** Post-mortem raporu.
{{< /scenario >}}

## 49.2 Fidye Yazılımı (Ransomware) Playbook'u

Fidye yazılımı, 2020'den beri en yıkıcı siber tehdit. Özel IR playbook'u gerekir.

{{< dodont >}}
+ **Yedekleri izole et:** Çevrimdışı/immutable yedek olduğundan emin ol (saldırgan ulaşamasın)
+ **Forensik image al:** Temizlik ve geri yüklemeden önce RAM ve disk görüntüsü, adli delil ve kök neden için
+ **Saldırganla iletişimi kayda al:** Bazı durumlarda müzakere gerekir; uzmanla yap
+ **Segmentasyonu doğrula:** Saldırganın yayılma yolunu kes (Active Directory, SMB)
+ **Yasal bildirimleri yap:** KVKK Kurulu (72 saat), Siber Güvenlik Başkanlığı, sektörünün düzenleyicisi (bankacılıkta BDDK), etkilenen kişiler (en kısa sürede)
+ **Suç duyurusunda bulun:** Savcılığa veya siber suçlarla mücadele birimine başvur, kanıtı teslim et
- **Fidyeyi hemen ödeme:** Ödeme suçu teşvik eder, veri geri gelmeyebilir, ikinci şantaj olabilir
- **Tüm sistemi aynı anda açma:** Saldırgan kalıcılık (persistence) sağladıysa tekrar şifreler
- **Zararlıyı silip geçme:** Girdiği açık duruyorsa saldırgan geri döner
- **Doğrulanmamış bilgiyle kamuya açıklama yapma:** Yanlış açıklama güveni bir kez daha yıkar
- **Yedekleri aynı ağda tutma:** Fidye yazılımı yedekleri de şifreler
{{< /dodont >}}

## 49.3 İletişim Planı

Olay anında iletişim, teknik müdahaleden daha zor olabilir.

**İç iletişim:** Yönetim kurulu, çalışanlar, hukuk ekibi, İK (bazı çalışanlar soruşturma kapsamına girebilir).

**Dış iletişim:**
- **KVKK Kurulu** (kişisel veri ihlalleri, 72 saat)
- **Siber Güvenlik Başkanlığı** (siber olaylar, gecikmeden)
- **Sektörel regülatörler** (BDDK, SPK, EPDK, BTK)
- **Savcılık veya kolluk** (siber suçlarla mücadele birimi)
- **Sigorta şirketi** (siber sigorta varsa)
- **Kamuoyu** (kontrollü, hukuk onaylı)
- **Kullanıcılar/müşteriler** (KVKK Madde 12 gereği etkilendilerse)

{{< alert level="warning" >}}
Bilgi ver, tahmin yürütme. "Saldırgan X sistemi ele geçirdi" yerine "Bir güvenlik olayı tespit ettik, müdahale ediyoruz" de. Her cümleyi hukuka onaylat. Dikkatli olmak yanıltmak değildir: doğru olduğunu bildiğin bir şeyi inkâr etme, küçümseme. Etkilenen kişilere sade dille yaz, kendilerini nasıl koruyacaklarını da söyle.
{{< /alert >}}

## 49.4 Tabletop Egzersizleri

Sporcu gibi, IR ekibi de maça çıkmadan antrenman yapmalı. Tabletop egzersizi, ekibin bir senaryo üzerinden ağızdan tartışmasıdır.

**Senaryo örneği:** "Salı sabahı, müşterilerden 'sisteme giremiyoruz' çağrıları geliyor. Ağınızda bilinmeyen cihazlar var. Bir fidye yazılımı çetesi 50 milyon TL fidye talep ediyor. Kim ne yapar?"

Her çeyrekte bir senaryo: fidye yazılımı, içeriden sızma, tedarikçi ihlali, veri sızıntısı, DDoS (Dağıtık Hizmet Engelleme, İng. Distributed Denial of Service).

## 49.5 Forensik Zincir ve Delil Yönetimi

Adli dava ihtimali için delil zinciri (chain of custody) sağlam olmalı.

- **Delil toplama:** Disk image (Write Blocker ile), RAM dump, log export. Her parçanın hash (özet) değerini kaydet
- **Zincir:** Kim, ne zaman, nerede, neyi topladı, kime devretti (imzalı tutanak)
- **Saklama:** Şifreli, erişim kontrollü, yazmaya karşı korumalı depolama
- **Raporlama:** Türk mahkemesinde geçerli, bilirkişi tarafından hazırlanabilir rapor

## 49.6 Otomasyon: SOAR

SOAR (Security Orchestration, Automation and Response), tekrarlayan müdahale adımlarını otomatikleştirir. Örneğin: "Phishing e-postası bildirildi" → otomatik e-posta analizi → URL sandbox'ta patlat → kötü amaçlıysa göndereni engelle → tüm kullanıcılardan sil → case aç. Analistin saatlerini alan iş dakikalara iner.

## 49.7 Metrikler

İyi bir IR programı ölçülmelidir:
- **MTTD** (Tespit Süresi, İng. Mean Time to Detect): Sızma ile tespit arası süre (hedef: 24 saatten az)
- **MTTR** (Müdahale Süresi, İng. Mean Time to Respond): Tespit ile müdahalenin başlaması arası süre (hedef: 1 saatten az)
- **MTTC** (İzolasyon Süresi, İng. Mean Time to Contain): Tespit ile izolasyonun tamamlanması arası süre (hedef: olay tipine göre)
- **Fark edilmeden kalma süresi** (Dwell time): Saldırgan ağda ne kadar süre fark edilmedi (Mandiant M-Trends 2026 raporunda ortanca değer 14 gün)

## 49.8 Siber Sigorta

[Risk Yanıtları ve İzleme →](/tr/risk-yanitlari-ve-izleme/) bölümünde "risk transferi" altında değinmiştik. IR açısından siber sigorta:
- İhlal sonrası IR maliyetini (uzman ekip, forensik, hukuk) karşılayabilir
- Poliçe genelde "first-party" (kendi zararın) + "third-party" (başkasının zararı) bölümlerinden oluşur
- Underwriting süreci mevcut IR planına bakar; plan zayıfsa poliçe pahalı olur veya hiç verilmez
- İhlal anında sigorta şirketinin onayladığı IR firmasıyla çalışmak zorunda kalabilirsin

{{< checklist title="IR Hazırlık Kontrol Listesi" >}}
- Yazılı IR planı var (hazırlıktan derslere altı adım)
- IR ekibi tanımlı (teknik, iletişim, hukuk, yönetim)
- İletişim planı yazılı (iç + dış, KVKK 72 saat)
- İletişim listesi ağ dışında, kâğıtta veya ayrı bir cihazda da duruyor
- Yıllık en az 2 tabletop egzersizi planlandı
- Çevrimdışı/immutable yedek var (fidye yazılımına karşı)
- SOAR/MDR aracı kurulu veya hizmet olarak alınıyor
- Forensik araç ve yetkili personel tanımlı
- Siber sigorta poliçesi mevcut ve kapsam anlaşıldı
- IR planı tatbikatta denendi, çıkan eksikler giderildi
- Yedekler ana ağdan ayrı, geri yükleme testi yapıldı
- İhlal bildirimini 72 saat içinde kimin yapacağı belli, bildirim taslağı hazır
{{< /checklist >}}

**Gerçek olay:** Mart 2017'de Apache Struts'ta kritik bir açık (CVE-2017-5638) duyuruldu. Equifax, bir sistemindeki bu açığı yamamadı. Saldırganlar yaklaşık 147 milyon kişinin verisini çaldı (sosyal güvenlik numarası, ad, adres, doğum tarihi). Saldırı 76 gün boyunca fark edilmedi. Bunun bir nedeni, ağ trafiğini inceleyen cihazın sertifikasının süresinin aylar önce dolmuş olmasıydı. Şirket 2019'da ABD makamlarıyla, tutarı 700 milyon dolara kadar çıkabilen bir uzlaşma yaptı. Acı olan şu: açık biliniyordu, sadece kapatılmamıştı.

**Benzetme:** Olay müdahalesi, bir hastanenin acil servisi gibidir. Hazırlık = doktor/hemşire eğitimi, ekipman kontrolü. Tespit = triyaj (hasta içeri girince durum değerlendirme). İzolasyon = karantina (bulaşıcı hastayı ayırma). Temizlik = tedavi. Kurtarma = taburcu. Dersler = vaka toplantısı (gelecek hastalar için öğrenme). Acil servisi olmayan bir hastane, ilk gerçek acil vakada felç olur.

## İlgili Bölümler

- [Risk Yanıtları ve İzleme →](/tr/risk-yanitlari-ve-izleme/) — Risk transferi ve Siber Sigorta
- [Risk Kategorileri ve Değerlendirme →](/tr/risk-kategorileri-ve-degerlendirme/) — Risk değerlendirme
- [Kriptografi ve Secret Yönetimi →](/tr/kriptografi-ve-secret-yonetimi/) — Şifreleme ve anahtar yönetimi
- [Güvenlik Testi ve DevSecOps →](/tr/guvenlik-testi-ve-devsecops/) — Önleyici güvenlik
- [Kurumsal Kontrol Kartları →](/tr/kurumsal-kontrol-kartlari/)
- [Hata Yönetimi, Loglama ve İş Mantığı →](/tr/hata-log-ve-is-mantigi/)

{{< accordion question="Fidye yazılımına yakalandık, fidyeyi ödemeli miyiz?" id="ir-fidye" >}}
Ödeme son çaredir, çünkü: (1) Veriyi geri alacağın garanti değil. (2) İkinci bir talep gelebilir, örneğin çalınan veriyi yayımlama tehdidi ("double extortion"). (3) Ödeme suçu teşvik eder ve bazı ülkelerde yasadışı olabilir. (4) OFAC (ABD Hazinesi yaptırım dairesi, İng. Office of Foreign Assets Control) yaptırım listesindeki gruplara ödeme ABD'de suç. Önce: çevrimdışı yedek kontrolü, forensik analiz, ücretsiz çözme araçları (nomoreransom.org), savcılığa veya kolluğa başvuru, IR firmasıyla görüşme. Şirket iflas riski altındaysa ve son çareyse, uzman müzakereci ve avukatla çalış.
{{< /accordion >}}

{{< accordion question="KVKK'ya ihlali 72 saat içinde bildirmek tam olarak ne gerektirir?" id="ir-kvkk-72" >}}
KVKK Madde 12/5 ve Kurul'un 24.01.2019 tarihli, 2019/10 sayılı kararına göre: ihlali öğrendiğin andan itibaren gecikmeden ve en geç 72 saat içinde Kurul'a bildirirsin. Bildirimde ihlalin niteliği, etkilenen veriler ve kişiler, olası sonuçlar, alınan ve alınacak önlemler yer alır. Haklı bir nedenle 72 saate yetişemezsen gecikmenin nedenini de açıklarsın. Etkilenen kişileri belirledikten sonra onlara da makul olan en kısa sürede haber verirsin; bunun için ayrı bir risk eşiği yoktur. 72 saat, müdahale devam ederken de işler.
{{< /accordion >}}

{{< accordion question="Tabletop egzersizi nasıl yapılır?" id="ir-tabletop" >}}
Bir odada IR ekibi, yönetim, hukuk toplanır. Bir moderatör senaryoyu adım adım okur: "Saldırgan hastane sisteminize sızmış, hasta verilerini yayımlamakla tehdit ediyor. Ne yapıyorsunuz?" Herkes rolü gereği yanıtlar. Hatalar, eksikler, belirsiz yetkiler ortaya çıkar. 2-3 saatlik egzersizin sonunda "çıkarılan dersler" raporu yazılır. Maliyet düşük, değer yüksek. Dış danışmanla daha gerçekçi olur.
{{< /accordion >}}
