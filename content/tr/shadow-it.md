---
title: 'Shadow IT'
description: 'Shadow IT nedir, neden ortaya çıkar, hangi güvenlik riskleri taşır ve nasıl yönetilir? BYOD, STRIDE ile shadow IT tehdit modellemesi.'
lastmod: 2026-12-23
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

Çalışanlar, BT departmanından habersiz kendi çözümlerini kullanıyor. Kendi indirdiği uygulama, kendi bulduğu bulut servisi, kendi taktığı USB Wi-Fi kartı. Buna Shadow IT denir. Çoğu kurumda var ve çoğu kurum farkında değil.

**Örnek senaryo:** Parmak izi kayıtlarının tutulduğu, internete kapalı bir kurum bilgisayarı. Memur, YouTube'dan müzik dinlemek için bu bilgisayara USB Wi-Fi kartı takmış! Shadow IT budur işte.

**Özlü kural:** Shadow IT'yi tamamen yok edemezsin. Ama görmezden gelmek, Truva atını kapıya davet etmektir.

## 53.1 Shadow IT Nedir?

Shadow IT, çalışanların BT departmanının bilgisi veya izni olmadan satın aldığı ve kullandığı teknoloji araçları ve hizmetleridir. Resmi politikalara uymayan bu çözümler güvenlik riskleri taşır ve kurumun BT stratejisiyle çatışır.

{{< scenario label="Senaryo: Şirket Telefonu" >}}
Şirket hattı verdiğin personele bir de cep telefonu verdin. Akşam çocuklarını eğlendirmek için telefonuna dandik bir oyun indirdi. Oyun, Rusya'daki bir sunucuyla iletişim kuran bir veri sızdırma aracı çıktı. Personel sabah ofise gelip kurum ağına bağlandığında, truva atı içeri girdi.
{{< /scenario >}}

Shadow IT sandığından daha yaygındır. İşte birkaç örnek:

**Shadow IT Örnekleri**

- Patronun çocuğu ofise gelir, canı sıkılmasın diye tableti şirket ağına bağlanır
- Siber güvenlik şirketi sahibi patron, World of Tanks için Rus forumlarında aimbot satın alıp iş bilgisayarına kurar ve akşama kadar oynar
- Evden çalışan personel, ekran takip yazılımını atlatmak için tarayıcıya otomatik tıklama eklentisi kurar
- BT departmanının kendine kıyak geçmek için kurduğu kuralsız, limitsiz gizli ağ (IT Darknet'i)
- Finans analisti mali tabloları bir AI sohbet botuna yapıştırıp "bunu yönetim kurulu için özetle" der
- İK uzmanı 50 personelin performans formlarını (isim, maaş, not) AI'ye verip özet çıkartır
- Yazılımcı tescilli kaynak kodu yapıştırıp hata aratır; kod eğitim verisine karışabilir
- Çalışan tarayıcı eklentisi AI agent'ına şirket e-postalarını okuma izni verir

## 53.2 Neden Ortaya Çıkar?

- Resmi süreçler yetersiz veya karmaşık
- Çalışanlar işlerini daha hızlı yapmaya çalışıyor
- BT'nin sunduğu araçlar ihtiyacı karşılamıyor
- "İşi yapsınlar da nasıl yaparlarsa yapsınlar" zihniyeti

Güzel bir yanı da var: Çalışanlar kendi çözümlerini bularak daha verimli çalışabilir. Ama bu çözümlerin güvenlik standartlarıyla uyumlu olması gerekir.

## 53.3 Güvenlik Riskleri

- **Veri ihlali (data breach):** Resmi politikalara uymayan uygulamalar hassas verilere kötü niyetli erişim sağlayabilir.
- **Kötü amaçlı yazılım (malware):** Çalışanın indirdiği crack'li yazılım veya ücretsiz uygulama, kurum ağına kötü amaçlı yazılım bulaştırabilir.
- **Görünürlük kaybı:** BT, hangi verinin nerede olduğunu bilmiyor. Veri nereye gidiyor, kim erişiyor, hangi bulutta duruyor; hiçbiri kontrol altında değil.
- **Sahipsiz hesaplar:** Çalışan ayrıldığında, kimsenin bilmediği hesabı kimse kapatmaz.
- **Uyumluluk ihlali:** KVKK (Kişisel Verilerin Korunması Kanunu) veya GDPR (AB Genel Veri Koruma Tüzüğü, İng. General Data Protection Regulation) kapsamındaki veriler, onaylanmamış sistemlerde işleniyor.

## 53.4 BYOD İlişkisi

BYOD (Bring Your Own Device), Shadow IT'nin yakın akrabasıdır. Çalışanların kişisel cihazlarını iş amaçlı kullanması, resmi BT politikalarını atlatabilir.

{{< alert level="warning" >}}
Kişisel cihaz iş ağına bağlandığında, kişisel cihazdaki tüm riskler kurum ağına taşınır. Çocuğun tabletini şirket ağına bağlamak, evde indirilen oyunların içindeki kötü amaçlı yazılımı kurum ağına davet etmektir. Misafirlere ve kişisel cihazlara ayrı bir ağ ver.
{{< /alert >}}

## 53.5 Yapay Zekâ ve Web AI Araçları

Yapay zekâ araçları iş akışına sessizce girdi. Rapor özetletiliyor, Excel analiz ettiriliyor, sözleşme yorumlanıyor, kod debug ediliyor, hasta dosyası formatlanıyor. Verimlilik artıyor; güzel. Ama her seferinde şirket verisi bir yabancı sunucuya kopyalanıyor. Habersiz. İzinsiz. Maskelemeden.

{{< scenario label="Senaryo: Finans - Çeyreklik Rapor" >}}
Finans analistin, çeyreklik mali tabloları bir AI sohbet botuna yapıştırıp "bunu yönetim kurulu için özetle" yazıyor. Gelir rakamları, gider kalemleri, personel maaşları, müşteri sözleşmeleri. Tek bir prompt. Veri sağlayıcının sunucusunda depolanıyor; belki bir sonraki modelin eğitim verisi olacak. KVKK ihlali mi? Büyük ihtimalle evet: kişisel veri dayanaksız, sözleşmesiz ve onaysız biçimde dışarı gitti. Kimin haberi var? Kimsenin. Analist "işimi hızlı bitirdim" diye seviniyor.
{{< /scenario >}}

{{< scenario label="Senaryo: Sağlık - Hasta Dosyaları" >}}
Bir özel hastane çalışanı, gün içinde biriken 40 hasta dosyasını (T.C. kimlik no, teşhis, reçete, doktor notları) bir AI aracına yapıştırıp rapor formatlıyor. "Elle yazsam iki saat, AI ile beş dakika" diyor. 40 kişinin sağlık verisi artık başkasının sunucusunda. Geri çekmek çok zor. Hastane yönetiminin haberi yok. Hastaların haberi hiç yok.
{{< /scenario >}}

Günlük hayatta sık görülen türden örnekler:

**Olmaması Gereken AI Kullanım Desenleri**

- Finans analisti mali tabloları yapıştırıp yönetim özeti istiyor
- İK uzmanı performans formlarını (isim, maaş, disiplin kaydı) AI'ye verip özet çıkartıyor
- Avukat müvekkil gizliliğindeki sözleşmeyi yapıştırıp madde analizi yaptırıyor
- Sağlık çalışanı hasta dosyalarını (kimlik, teşhis, ilaç) AI'ye verip rapor formatlıyor
- Yazılımcı tescilli kaynak kodu yapıştırıp hata aratıyor
- Satış temsilcisi müşteri listesini (telefon, e-posta, satın alma geçmişi) yapıştırıp e-posta şablonu yazdırıyor
- Proje yöneticisi henüz duyurulmamış ürün planını AI'ye verip roadmap çıkartıyor
- Muhasebeci vergi beyannamesini ve şirket kredi bilgilerini AI'ye kontrol ettiriyor
- Çalışan hata log'unu yapıştırıyor; log'un içinde API (Uygulama Programlama Arayüzü, İng. Application Programming Interface) anahtarı ve token duruyor
- Çevirmen gizli dahili belgeyi "çevir" diye yapıştırıyor, belgede ne var okumadan
- Müdür ayrılmak isteyen kritik personelin dosyasını AI'ye verip "nasıl ikna ederim" diye soruyor
- Stajyer şirket wiki'sinden kopyaladığı sayfayı yapıştırıyor; sayfada gizli proje detayları var
- Pazarlama uzmanı müşteri anket sonuçlarını yapıştırıp trend analizi yaptırıyor
- BT personeli sunucu yapılandırma dosyasını yapıştırıyor; dosyada parola hash (özet)'leri var
- Çalışan ekran görüntüsü alıp vision AI'ye veriyor; görüntüde müşteri bilgileri var
- Çalışan AI agent'ına şirket hesaplarına erişim veriyor; agent ne çekiyor, kime gönderiyor, belli değil
- Şirket bilgisayarında AI araçları yasak; çalışan şahsi telefonuyla ekrandan fotoğraf çekip AI'ye gönderiyor
- Toplantıda biri tarayıcı eklentisi AI'yı sessize açıyor; toplantıyı dinleyip özetliyor. Katılımcılardan izin alınmadı
- Savunma sanayi çalışanı gizli tasarım çizimlerini AI'ye verip optimizasyon istiyor

{{< scenario label="Senaryo: Çok Gizli Toplantı" >}}
Kısıtlı seviye toplantı. Katılımcılardan biri "daha iyi not tutayım" diye tarayıcı eklentisi AI'yı açıyor. Eklenti tüm konuşmaları metne döküp özetliyor ve bir sunucuya gönderiyor. Toplantıda ne vardı? NATO seviyesinde istihbarat paylaşımı, stratejik kararlar, gizli müzakereler, devlet sırrı seviyesinde bilgiler. Katılımcılardan hiçbirinden izin alınmadı; kimse eklentiyi fark etmedi bile. Veri şimdi bir AI sağlayıcının sunucusunda. Hangi ülkede? Kim erişebilir? Bilinmiyor.
{{< /scenario >}}

{{< alert level="critical" >}}
Bu sadece KVKK değil. Bir tarayıcı eklentisi, saniyeler içinde sınıflandırılmış bir toplantının tüm içeriğini yabancı bir sunucuya taşıyabilir. Devlet sırrı seviyesinde bilgiler, uluslararası anlaşmalar, stratejik kararlar; hepsi bir prompt içinde. Geri alınamaz. Hassas toplantıda bilgisayar ve telefon odanın dışında kalır.
{{< /alert >}}

Bunları neden yapıyorlar? Niyetleri kötü olduğu için değil:

- "AI akıllıysa verimi de korur" (yanılgı)
- "Bedava araç, ne zararı olur?"
- "Kimse benim prompt'umu okumaz"
- "Beni takip edip ne yapsınlar? Saklayacak şeyim yok!"
- "Ben sadece bir kez yapıştırdım"
- "API anahtarını verdim, çalışıyor işte"
- Veriyi yapıştırmadan önce hiç okumamak
- AI agent'ına şirket sistemlerine erişim vermek "sadece denemek için"

{{< alert level="warning" >}}
"Beni takip edip ne yapsınlar? Saklayacak şeyim yok!" diyen kişi, konuyu kendinden ibaret sanıyor. Senin eğrelti otundan hallice hayatına dair saklayacak şeylerin olmayabilir; ama yönlendirdiğin veri başka. Müşteri kimlikleri, hasta dosyaları, mali tablolar, sözleşmeler. Sorun sen değilsin; şirketin, müşterilerin, hastaların var.
{{< /alert >}}

**PII (Personally Identifiable Information):** Kişiyi tanımlayan bilgiler. İsim, T.C. kimlik no, telefon, adres, e-posta, sağlık kaydı, mali durum, parmak izi. KVKK'daki adı "kişisel veri"dir ve daha geniştir: kişiyi dolaylı olarak belli eden bilgiyi de kapsar. Çalışan bunların ne olduğunu bilemeyebilir; ama veriyi yapıştırdığı an hepsi gider.

{{< alert level="critical" >}}
Çalışan "burada PII yok" diye düşünüp belgeyi yapıştırıyor. Ama belgede isim var, maaş var, not var, hastalık kaydı var. Okumadan yapıştırıyor. Veri bir kez girdi; artık senin kontrolünde değil.
{{< /alert >}}

**Riskler:**

- **Veri sızıntısı:** Yapıştırılan veri AI sağlayıcının sunucularına gider. Ne kadar saklanacağını sağlayıcı ve kullandığın plan belirler; sen değil.
- **PII ifşası:** Müşteri, hasta, çalışan bilgileri korumasız gönderilir. KVKK ihlali.
- **Eğitim verisi:** Bazı AI araçları, özellikle bireysel planlarda, girdileri eğitimde kullanabilir. Verin, bir başkasının sorgusunun cevabı olarak geri dönebilir. Ayarı ve sözleşmeyi kontrol et.
- **IP sızıntısı:** Kaynak kodu, tasarım dosyası, tescilli algoritma yapıştırıldığı an sızar.
- **Geri alınamaz:** Veri bir kez girdikten sonra tamamen geri çektiğinden emin olamazsın.
- **Sınır ötesi veri transferi:** KVKK kapsamındaki veriler yurt dışındaki sunuculara izinsiz gönderilir. KVKK Madde 9'a göre aktarım için yeterlilik kararı ya da standart sözleşme gibi uygun bir güvence gerekir (standart sözleşme, imzadan sonra beş iş günü içinde Kuruma bildirilir); açık rıza (explicit consent) yalnızca arızi (istisnai) durumlarda dayanak olur. Ama kimsenin haberi yok.
- **AI ajanları:** Otonom AI agent'ları şirket sistemlerine bağlanır. Hangi veriyi çekiyor, kime gönderiyor, ne yetkiyle ne yapıyor? Kimse bilmiyor. Çalışan "bir deneyeyim" demiş; agent, okumadığı belgeleri okumaya, erişmediği sistemlere erişmeye başlamış.

{{< alert level="warning" >}}
Bir çalışan tarayıcı eklentisi şeklindeki AI aracına "şirket e-postalarımı oku ve özetle" iznini veriyor. Eklenti tüm e-postaları bir sunucuya gönderiyor. Hangi sunucu? Hangi ülke? Hangi saklama politikası? Çalışan hiç düşünmüyor; "çalışıyor işte" diyor.
{{< /alert >}}

AI'ye veri göndermeden önce yapılması gerekenler:

- **Veri maskeleme:** PII'yi sahte veriyle değiştir. Gerçek isim yerine "Ahmet Y.", gerçek kimlik no yerine "XXX". AI yine işini yapar; veri korunur.
- **Veri anonimleştirme (anonymization):** Kişiyi tanımlayan tüm bilgileri çıkar. İsim, kimlik no, telefon, adres. Geriye sadece içerik kalsın. Dikkat: ender bir unvan veya bir tarih bile kişiyi ele verebilir.
- **Redaksiyon:** Belgedeki hassas kısımları karala, gizle. AI sadece kalan kısmı görsün. Metnin üstü siyah kutuyla örtülmüş değil, gerçekten silinmiş olsun.
- **Sanitizasyon:** Veriyi arındır. PII, IP adresi, parola, API anahtarı, token. Hiçbiri kalmasın.

{{< alert level="tip" >}}
AI'ye göndermeden önce belgeyi bir kez oku. İsim var mı? Kimlik no var mı? Müşteri bilgisi var mı? Varsa maskele, anonimleştir veya redakte et. Yapamıyorsan, gönderme.
{{< /alert >}}

## 53.6 STRIDE ile Shadow IT Tehdit Modellemesi

STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) çerçevesini Shadow IT'ye uygulayalım:

- **Spoofing (kimlik taklidi):** Çalışanın kurduğu resmi olmayan e-posta sunucusuyla, şirket içine güvenilir görünen sahte e-postalar gönderilir.
- **Tampering:** Bir çalışan, crack'li yazılım kurarak farkında olmadan sistemi değiştirir.
- **Repudiation:** Resmi olmayan mesajlaşma uygulamasında yapılan işlemler, resmi kayıt olmadığı için inkar edilebilir.
- **Information Disclosure:** Resmi olmayan ekran görüntüsü paylaşım aracıyla hassas bilgiler sızdırılır.
- **Denial of Service:** Resmi olmayan bir ağ yapılandırması, kurum ağını kilitleyebilir.
- **Elevation of Privilege:** Resmi olmayan bir araç üzerinden yetki yükseltme (privilege escalation) yapılabilir.

## 53.7 PASTA ile Shadow IT

PASTA'nın adımlarını Shadow IT'ye uygulayalım. Senaryo: Şirkette yöneticilere yönelik bir oltalama (Whaling) saldırısı.

- **Saldırı senaryosu:** Çalışanın kurduğu resmi olmayan e-posta sunucusu üzerinden şirkete sahte e-postalar gönderilir.
- **Tehdit ağacı (threat tree):** Oltalama öncelikle yöneticilere (Whaling) yönelir. Yönetici üzerinden bankaya sahte ödeme talebi gönderilir.
- **Saldırı sıralaması:** Whaling en yıkıcı senaryodur. Yönetici talimatı verirse, alt kademe sorgusuz uygular.
- **Zayıflık:** Yöneticiler "bana saldıramazlar" düşüncesiyle daha çabuk oltaya gelir.
- **Risk değerlendirmesi:** Sahte ödeme talebi → finansal kayıp + operasyonel aksama + yasal ceza.
- **Karşı tedbir:** Tüm kademelere düzenli bilgi güvenliği farkındalığı eğitimi. Özellikle yöneticiler için. Ayrıca bir kural: olağandışı her ödeme talebi, bilinen numaradan telefonla doğrulanır.

{{< alert level="tip" >}}
STRIDE tehditleri bulur, PASTA saldırı senaryosunu baştan sona işler. İkisini birlikte kullanmak, Shadow IT'nin gerçek riskini ortaya çıkarır.
{{< /alert >}}

## 53.8 Yönetim Stratejileri

Shadow IT'yi yok edemezsin ama yönetebilirsin:

- **Tanımla ve izle:** Kurumdaki tüm BT varlıklarının envanterini çıkar. İzleme sistemleri kurarak Shadow IT kullanımını tespit et. İzleme yapacaksan bunu ve nedenini çalışanlara önceden bildir.
- **Politika ve eğitim:** Açık BT politikaları belirle. Çalışanlara Shadow IT risklerini anlat. Çözümleri BT'ye bildirmeyi kolaylaştır.
- **Tespit ve engelle:** İzinsiz uygulamalara erişimi engelleyen teknolojik çözümler kullan.
- **Güvenlik değerlendirmesi:** Shadow IT çözümlerini periyodik olarak güvenlik açısından değerlendir.
- **Alternatif sun:** Çalışanların ihtiyaçlarına cevap verecek resmi BT çözümleri sağla; onaylı ve sözleşmeli bir AI aracı da buna dahil. İhtiyacı karşılanan çalışan başka yol aramaz.
- **İşbirliği:** BT ile diğer departmanlar arasında açık iletişim kültürü oluştur.

{{< dodont >}}
+ Varlık envanterini düzenli güncelle, ne kullanıldığını bil
+ Çalışanların ihtiyaçlarına resmi çözümler sun
+ Shadow IT risklerini eğitimlerle anlat
- "İşi yapsınlar da nasıl yaparlarsa yapsınlar" deme
- Shadow IT'yi alternatif sunmadan yasaklama
- Kişisel cihazları kontrolsüz kurum ağına bağlatma
{{< /dodont >}}

## 53.9 Bilgi Kontrolü

{{< accordion question="S13. Aşağıdakilerden hangisi Shadow IT kapsamına girer?" id="test-49-s13" >}}

a. Bir sebepten dolayı ofise gelen patron ya da yönetici çocuğunun canı sıkılmasın diye, tabletinin şirket ağına bağlanması.  
b. World of Tanks ya da CS:GO meraklısı patronun Rus sitelerinden otomatik nişan alma hilesi satın alıp şirket laptopuna kurması.  
c. Evden çalışan personelin bilgisayarına kurulu takip programını atlatıp çalışıyor gözükmek için tarayıcıya otomatik tıklama/doldurma eklentisi kurması.  
d. IT / BT Darknet'i. IT / BT departmanının şirketin resmi ağı ve araçları haricinde kendine kıyak geçmek için kurduğu ve kullandığı kuralsız, limitsiz IT / BT özel ağı ve araçları.  
e. **Hepsi ✓**

{{< /accordion >}}

## İlgili Bölümler

- [Risk Temelleri](/tr/risk-temelleri/)
- [STRIDE ve PASTA](/tr/stride-ve-pasta/)
- [KVKK: Teknik Tedbirler](/tr/kvkk-teknik-tedbirler/)
- [KVKK: İdari Tedbirler](/tr/kvkk-idari-tedbirler/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/)
- [Yapay Zekâyla Kod Yazarken Güvenlik](/tr/yapay-zekayla-kod-yazma/)
