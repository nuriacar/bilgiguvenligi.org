---
title: 'Güvenli Kodlama Temelleri'
description: 'Güvenli yazılım geliştirme yaşam döngüsü, sola kaydırma felsefesi, güvenli tasarım prensipleri, kod inceleme kültürü ve güvenlik standartları.'
lastmod: 2026-12-23
hero: '/img/hero/lisans.webp'
---

2017'de dünyanın en büyük kredi derecelendirme şirketlerinden biri olan Equifax, yaklaşık 147 milyon kişinin verisini sızdırdı. Sebep? Apache Struts kütüphanesindeki bilinen bir açığın (CVE-2017-5638) yaması iki ay önce çıkmıştı ama uygulanmamıştı. Sonuç: en az 575 milyon dolarlık uzlaşma ve CEO istifası. Sızan veriler arasında adlar, doğum tarihleri, 145 milyondan fazla ABD sosyal güvenlik numarası ve yaklaşık 209.000 ödeme kartı vardı.

**Özlü kural:** Güvenlik bir özellik değil, bir süreçtir. Kodun sonuna eklenen bir güvenlik modülü değil, her satırın yazılış şeklidir.

**Hızlı ipucu:** Kod deposunda `grep -ri "os.system\|eval(\|innerHTML" .` komutunu çalıştır. Çıkan her satır bir açık olabilir, hepsine tek tek bak.

## 57.1 Güvenli SDLC Nedir?

SDLC (Yazılım Geliştirme Yaşam Döngüsü), yazılımın ilk fikirden emekliye ayrıldığı güne kadar geçirdiği süreçtir. Geleneksel SDLC'de güvenlik, test aşamasının sonuna bırakılır. Ekip geliştirir, test eder ve son gün "nasılsa güvenlik ekibi gelip bir şeyler bulur" diye bekler. Bu yaklaşımın devri kapandı.

Güvenli SDLC, güvenliği sürecin her aşamasına gömer:

<table>
<caption>Güvenli SDLC aşamaları ve güvenlik aktiviteleri</caption>
<thead>
<tr><th scope="col">Aşama</th><th scope="col">Güvenlik Aktivitesi</th></tr>
</thead>
<tbody>
<tr><td>Gereksinim</td><td>Güvenlik gereksinimleri topla, tehdit modellemesi planla</td></tr>
<tr><td>Tasarım</td><td>Tehdit modellemesi yap, mimari risk analizi</td></tr>
<tr><td>Geliştirme</td><td>Güvenli kodlama standartları, statik analiz (static analysis)</td></tr>
<tr><td>Test</td><td>SAST, DAST, sızma testi (penetrasyon testi)</td></tr>
<tr><td>Dağıtım</td><td>Güvenlik yapılandırma kontrolü, gizli anahtar taraması (secret scanning)</td></tr>
<tr><td>Bakım</td><td>Yama yönetimi, olay müdahale planı</td></tr>
</tbody>
</table>

{{< alert level="tip" >}}
Güvenli SDLC'nin en bilinen çerçevesi Microsoft SDL'dir. [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/) bölümünde SDL'nin detaylarını bulabilirsin.
{{< /alert >}}

**Maliyet farkı:** Bir güvenlik hatasını gereksinim aşamasında düzeltmek için planı değiştirmen yeter. Aynı hata üretime çıktıktan sonra bulunursa kodu, testleri ve dağıtımı yeniden yaparsın; üstüne ihlalin bedelini de ödersin.

**Saldırgan gözüyle:** Saldırgan, "daha sonra düzeltiriz" diye ertelediğin teknik borcu sever. Bir TODO yorumu, bir `// FIXME`, "düzeltilmeyecek" diye kapatılmış bir Jira kaydı: hepsi ona "burada bir açık var" der.

{{< scenario label="Senaryo: Hatalı Hızlı Yayınlama" >}}
Ekip, yeni bir ödeme sayfasını iki haftada yayına almak zorunda. Tasarım aşamasında tehdit modellemesi (threat modeling) atlandı. Kod yazıldı, test edildi, üretime alındı. İki ay sonra bir güvenlik araştırmacısı, ödeme sayfasında SQL injection (SQL enjeksiyonu) açığı bildirdi. Loglara bakınca bir saldırganın açığı ondan önce bulduğu anlaşıldı. İhlal şirkete 500.000 TL'ye mal oldu. Tehdit modellemesi 2 saat sürecekti. Şimdi açığı kapatmak, KVKK (Kişisel Verilerin Korunması Kanunu) gereği Kurul'a ve müşterilere bildirim yapmak, olası bir para cezasını beklemek ve itibarı onarmakla uğraşıyorlar.
{{< /scenario >}}

## 57.2 Sola Kaydırma (Shift-Left) Felsefesi

Sola kaydırma (shift-left), güvenliği sürecin soluna, yani en başına çekmektir. Geleneksel süreçte güvenlik sağdadır (en sonda). Sola kaydırma felsefesi şunu söyler: hata ne kadar erken yakalanırsa düzeltme o kadar ucuz olur.

<table>
<caption>Hatanın bulunduğu aşamaya göre düzeltme maliyeti</caption>
<thead>
<tr><th scope="col">Ne zaman bulundu?</th><th scope="col">Maliyet</th><th scope="col">Neden</th></tr>
</thead>
<tbody>
<tr><td>Gereksinim/Tasarım</td><td><strong>En düşük</strong></td><td>Kod yazılmadı, sadece plan değişti</td></tr>
<tr><td>Geliştirme</td><td><strong>Düşük</strong></td><td>Kod yeniden yazılacak</td></tr>
<tr><td>Test</td><td><strong>Yüksek</strong></td><td>Kod yazıldı, test edildi, belgelendi; hepsi değişecek</td></tr>
<tr><td>Üretim</td><td><strong>En yüksek</strong></td><td>Müşteri etkilenir, veri sızar, ceza gelir, itibar çöker</td></tr>
</tbody>
</table>

Geliştiricinin sorumluluğu sadece çalışan kod yazmak değildir. Güvenli kod yazmaktır. Güvenlik ekibi polis gibi değil, danışman gibi çalışmalıdır. Geliştirici güvenli kod yazmayı bilirse denetimde çıkan sorun azalır. Yine de denetim gerekir: herkesin gözünden bir şey kaçar.

{{< alert level="warning" >}}
Sola kaydırmanın başarısız olduğu en yaygın senaryo: geliştiriciye "güvenli kod yaz" denir ama eğitim verilmez. Bir açığın neye benzediğini bilmeyen geliştirici, farkında olmadan her gün yenisini üretir. Eğitim şarttır.
{{< /alert >}}

## 57.3 Güvenli Tasarım Prensipleri

Saltzer ve Schroeder'in 1975'te yazdığı sekiz tasarım ilkesi bugün hâlâ geçerli. Aşağıda bunların yedisi ve sonradan yaygınlaşan Derinlemesine Savunma ilkesi var. Listede olmayan sekizinci ilke, en az ortak mekanizmadır (least common mechanism): kullanıcıların ortaklaşa bağımlı olduğu bileşenleri en aza indir.

**1. En Az Yetki (Least Privilege):** Bir kullanıcı, işlem veya program, görevini yerine getirmek için yalnızca gereken en düşük yetkiye sahip olmalıdır. Bir raporlama servisinin veritabanına yazma yetkisi olmamalıdır. Sadece okuma yeterlidir.

**2. Derinlemesine Savunma (Defense in Depth):** Tek bir savunma hattına güvenme. Bir saldırgan güvenlik duvarını (firewall) geçerse, kimlik doğrulama durdurmalı. Kimlik doğrulamayı geçerse, erişim kontrolü durdurmalı. Erişim kontrolünü geçerse, veri şifreli olmalı. Katmanlar çoğaldıkça saldırganın işi zorlaşır.

**3. Güvenli Varsayılanlar (Fail-Safe Defaults):** Bir şeyler ters gittiğinde sistem en güvenli duruma düşmelidir. Erişim kararsız kalırsa, varsayılan "reddet" olmalıdır. Bir hata hiçbir zaman "izin ver"e dönüşmemelidir.

**4. Tam Arabuluculuk (Complete Mediation):** Her erişim isteği, her seferinde yetki kontrolünden geçmelidir. Kullanıcı bir kez giriş yaptığında, "giriş yaptı" diye bir bayrak saklanıp sonraki tüm isteklerde bu bayrağa güvenilmemelidir. Her istekte yetki yeniden kontrol edilmelidir.

**5. Mekanizma Ekonomisi (Economy of Mechanism):** Tasarım ne kadar basitse, açıklar o kadar az olur. Karmaşık sistemde açığı sen bulamazsın, saldırgan bulur. Güvenlik tasarımında basitlik, karmaşıklıktan her zaman üstündür.

**6. Açık Tasarım (Open Design):** Güvenlik, sistemin gizli olmasına değil, doğru tasarlanmasına dayanmalıdır. "Nasıl çalıştığını kimse bilmiyor, demek ki güvenli" (security by obscurity) yaklaşımı ayakta kalmaz. AES ve RSA gibi algoritmaların nasıl çalıştığını herkes bilir. Yine de uygun anahtar uzunluğuyla ve doğru kullanıldıklarında bugünkü bilgisayarlarla kırmanın pratik bir yolu yoktur.

**7. Görev Ayrımı (Separation of Duties):** Kritik bir işlem tek kişinin onayına bırakılmamalıdır. Para transferi, veri silme, yönetici yetkisi verme gibi işlemlerde iki kişinin onayı istenmelidir. Böylece içeriden tek bir kişi sistemi çökertemez.

**8. Psikolojik Kabul Edilebilirlik (Psychological Acceptability):** Güvenlik önlemleri kullanımı zorlaştırdığında insanlar onları atlatmaya çalışır. Günde 10 kez karmaşık parola isteyen bir sistem, kullanıcının parolayı kağıda yazmasına neden olur. Güvenlik, kullanım kolaylığıyla dengelenmelidir.

{{< dodont >}}
+ Her servise sadece gereken en düşük yetkiyi ver
+ Güvenliği tasarım aşamasında planla
+ Hata durumunda sistemi en güvenli duruma düşür
+ Savunmayı birden fazla katmana yay
- Güvenliği, sistemin gizli kalmasına (obscurity) dayandırma
- Karmaşık mimariyi "daha güvenli" sanma
- Güvenliği sadece test aşamasına bırakma
- Geliştiriciye güvenli kod eğitimi vermeden "güvenli yaz" deme
{{< /dodont >}}

## 57.4 Kod İnceleme (Code Review) Kültürü

Kod inceleme (code review), başka bir geliştiricinin (veya güvenlik uzmanının) yazılan kodu güvenlik açısından denetlemesidir. Otomatik araçlar (SAST) birçok hatayı yakalar ama bazı hatalar sadece insan gözüyle tespit edilir. Örneğin: iş mantığı hatası, yetki kontrolünün yanlış yerde yapılması, yarış durumu (race condition).

**Güvenlik odaklı kod inceleme kontrol listesi:**

1. **Girdi doğrulama (input validation):** Dışarıdan gelen her veri doğrulanıyor mu? Tip, uzunluk, format kontrolü var mı?
2. **Çıktı kodlama (output encoding):** Veri ekrana basılmadan önce kodlanıyor mu? (XSS savunması)
3. **Kimlik doğrulama (authentication):** Doğru uygulanmış mı? Parola yavaş bir algoritmayla özetleniyor (hash) mu?
4. **Yetkilendirme (authorization):** Her istekte yetki kontrolü yapılıyor mu? IDOR (Güvensiz Doğrudan Nesne Erişimi, İng. Insecure Direct Object Reference) açığı var mı?
5. **Gizli anahtar yönetimi (secret management):** Kodda, commit mesajında, loglarda gizli anahtar (secret) var mı?
6. **Hata yönetimi (error handling):** Hata mesajları hassas bilgi sızdırıyor mu? Yığın izi (stack trace) kullanıcıya gösteriliyor mu?
7. **Bağımlılıklar (dependencies):** Yeni eklenen kütüphane bilinen bir açığa sahip mi?
8. **Şifreleme (crypto):** Doğru algoritma kullanılıyor mu? Anahtar yönetimi doğru mu?

{{< alert level="tip" >}}
Kod incelemeyi "saldırgan simülasyonu" olarak düşün. Her kod inceleme isteğinde (pull request) soru şu: "Saldırgan bu kodu nasıl sömürür?" Bu bakış, kontrol listesinin kaçırdığını bulur.
{{< /alert >}}

## 57.5 Güvenlik Standartları ve Sınıflandırmaları

Güvenlik dünyasında ortak bir dil oluşturmak için standartlar geliştirilmiştir:

**CWE (Ortak Zafiyet Sınıflandırması):** Yazılım güvenlik zafiyetlerini sınıflandıran bir katalogdur. Her zafiyet tipine bir CWE-ID verilir. Örneğin CWE-89 SQL Injection, CWE-79 XSS, CWE-78 işletim sistemi komut enjeksiyonudur. MITRE Corporation tarafından yönetilir. CWE, "bu tür hata ne denir?" sorusunu cevaplar.

**CVE (Ortak Güvenlik Açığı Kaydı):** Bilinen, somut güvenlik açıklarının kaydıdır. Her açığa bir CVE-ID verilir (örneğin CVE-2021-44228 Log4Shell). "Hangi kütüphane, hangi sürümde hangi açığa sahip?" sorusunu cevaplar. Kayıtlara cve.org, ABD'nin NVD (Ulusal Güvenlik Açığı Veritabanı) sitesi ve Avrupa'nın EUVD veritabanı üzerinden bakabilirsin.

**CVSS (Ortak Güvenlik Açığı Puanlama Sistemi):** Bir açığın ciddiyetini 0-10 arası puanlar. CVSS 9-10 kritik, 7-8.9 yüksek, 4-6.9 orta, 0.1-3.9 düşüktür. Önceliklendirme için kullanılır: "Önce hangi açığı kapatmalıyım?" sorusuna yardım eder. Ama puan cevabın yalnızca yarısıdır: sistemin internete açık olup olmadığına ve açığın şu an kullanılıp kullanılmadığına da bak.

**OWASP (Açık Dünya Geneli Uygulama Güvenliği Projesi):** Web uygulama güvenliği için en bilinen sivil topluluk kuruluşu. OWASP Top 10 (en kritik 10 web uygulama riski), OWASP ASVS (Uygulama Güvenliği Doğrulama Standardı) gibi kaynaklar yayınlar.

**NIST (Ulusal Standartlar ve Teknoloji Enstitüsü):** ABD standart kuruluşu. NIST 800-53 (güvenlik kontrolleri), NIST 800-63B (kimlik doğrulama rehberi) gibi yayınları, kurumsal güvenlik politikalarının temelini oluşturur.

**CERT (Bilgisayar Acil Müdahale Ekibi):** Güvenlik olaylarına müdahale eden ve güvenlik duyuruları yayınlayan ekiplerdir. İlki Carnegie Mellon Üniversitesi'ndeki CERT/CC'dir. Çoğu ülkenin ulusal bir ekibi var; Türkiye'de bu görevi USOM (TR-CERT) yürütür. Duyurularını takip et.

{{< accordion question="CWE, CVE ve CVSS arasındaki ilişki nedir?" id="std-iliski" >}}
CWE zafiyet türünü tanımlar (örneğin CWE-89 SQL Injection). CVE, o türün somut bir örneğidir (örneğin CVE-2023-34362, MOVEit Transfer'daki SQL injection açığı). CVSS ise o CVE'nin kritikliğini puanlar (örneğin CVSS 9.8 kritik). Yani: CWE "ne tür hata?", CVE "hangi ürün, hangi sürümde?", CVSS "ne kadar ciddi?" sorularını cevaplar.
{{< /accordion >}}

{{< accordion question="SBOM nedir, neden önemli?" id="sbom" >}}
SBOM (Yazılım Bileşen Listesi), bir yazılımın kullandığı tüm bileşenlerin (kütüphaneler, sürümler, lisanslar) listesidir. Tıpkı bir yemek tarifindeki malzeme listesi gibi. Yeni bir CVE yayınlandığında SBOM'un varsa, "bu kütüphaneyi kullanıyor muyum?" sorusunu saniyeler içinde cevaplarsın. SBOM yoksa, tüm projeyi tarayıp manuel arama yapmak gerekir. ABD'de federal kurumlar yazılım tedarikçisinden SBOM isteyebilir; Ocak 2026'dan beri bu karar kurumlara bırakılmıştır. AB'ye dijital ürün satacaksan dikkat: Siber Dayanıklılık Yasası (Cyber Resilience Act) üreticiden SBOM ister ve ana yükümlülükleri 11 Aralık 2027'de başlar. [Güvenlik Testi ve DevSecOps](/tr/guvenlik-testi-ve-devsecops/) bölümünde detaylıca inceleyeceğiz.
{{< /accordion >}}

{{< accordion question="STRIDE ile OWASP Top 10 farkı nedir?" id="stride-owasp" >}}
STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) bir tehdit modelleme çerçevesidir: "sisteme kim, nasıl saldırabilir?" sorusuna sistematik cevap arar. OWASP Top 10 ise bir risk listesidir: "web uygulamalarında en kritik 10 sorun nedir?" STRIDE tasarım aşamasında mimariyi analiz etmek için, OWASP ise geliştirme aşamasında kodun kalitesini ölçmek için kullanılır. İkisi birbirini tamamlar.
{{< /accordion >}}

{{< scenario label="Senaryo: CVE Önceliklendirme" >}}
Pazartesi sabahı bir e-posta geldi: "Log4j 2.14.1 sürümünde kritik açık (CVE-2021-44228, CVSS 10.0)." Ekipten biri panikle "tüm sistemleri kapatmalı mıyız?" diyor. Doğru yaklaşım: önce SBOM'a bak, hangi sistemlerin Log4j kullandığını tespit et. Sonra etkilenen sistemleri önceliklendir: İnternete açık olanlar önce. Yamayı test et, dağıt, uygulandığını doğrula. Yamayı beklerken üreticinin önerdiği geçici önlemi al ve birinin çoktan girip girmediğine bak. Panik değil, süreç. CVSS 10.0 "kritik" demektir ama panik demek değildir. Sistematik önceliklendirme her zaman panikten hızlıdır.
{{< /scenario >}}

**Gerçek olay:** Baştaki Equifax olayına dönelim. Güvenlik ekibi yamanın uygulanmasını istemişti. Gerçekten uygulandığını ise kimse kontrol etmedi. O eksik kontrol, ABD kurumlarıyla en az 575 milyon dolarlık uzlaşmaya, CEO'nun koltuğuna ve yaklaşık 147 milyon kişinin mahremiyetine mal oldu. "Yamayı uygulayın" demek yama yapmak değildir. Doğrula.

{{< checklist title="Güvenli Kodlama Temelleri Kontrol Listesi" >}}
- Güvenlik gereksinimleri proje başında toplandı
- Tasarım aşamasında tehdit modellemesi yapıldı
- Geliştiricilere güvenli kodlama eğitimi verildi
- Her kod inceleme isteğinde (PR) güvenlik odaklı inceleme yapılıyor
- En az yetki prensibi tüm servislere uygulandı
- SBOM oluşturuldu ve güncel tutuluyor
- CVE takip süreci tanımlandı (kim, nasıl, ne zaman)
- Yamaların uygulandığı sonradan doğrulanıyor
- Güvenlik standartları (OWASP, NIST) referans alınıyor
{{< /checklist >}}

**Benzetme:** Güvenli kodlama, bir binanın temeline benzer. Temel atılmadan çatı kurulmaz. Çatıdan sızan suyu tamir etmek, temelden başlayan bir çatlağı tamir etmekten her zaman daha kolaydır ama ikisi de temel sağlam değilse anlamsızdır. Güvenliği "sonradan ekleyeceğiz" demek, binayı bitirip sonra temel kazmaya çalışmaktır.

## İlgili Bölümler

- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [Shadow IT](/tr/shadow-it/)
- [Enjeksiyon Saldırıları ve Savunma](/tr/enjeksiyon-saldirilari/)
- [Güvenlik Testi ve DevSecOps](/tr/guvenlik-testi-ve-devsecops/)
- [Hata Yönetimi, Loglama ve İş Mantığı](/tr/hata-log-ve-is-mantigi/)
- [Dosya Yükleme ve Dış Veri](/tr/dosya-yukleme-ve-dis-veri/)
- [Yapay Zekâyla Kod Yazarken Güvenlik](/tr/yapay-zekayla-kod-yazma/)
