---
title: 'Yapay Zekâ Tehditleri'
description: 'AI destekli phishing, ses klonlama dolandırıcılığı, ChatGPT veri sızıntısı, yapay zekâ ile güçlendirilmiş sosyal mühendislik ve savunma stratejileri.'
lastmod: 2026-12-23
hero: '/img/hero/obje-maske.webp'
---

Telefonun çalıyor. Arayan numara oğlunun numarası. "Baba, başım dertte, birine borcum var, hemen para göndermezsem başımı belaya sokacak." Ses birebir oğlunun sesi — aynı tonlama, aynı şive. Panikle parayı gönderirsin. Sonra oğlunu ararsın, her şey yolundadır. O ses oğlunun değildi; yapay zekâ ile kısa bir ses kaydından kopyalanmıştı.

Bu senaryo artık hayal ürünü değil. Yapay zekâ (AI), hayatımızı kolaylaştırırken saldırganların eline de benzeri görülmemiş bir güç veriyor. Deepfake videoları, klonlanmış sesler, otomatik oltalama mesajları — hepsi birkaç dakika içinde üretilebiliyor.

Yapay zekâ tehditleri iki kategoride toplanır: (1) AI ile güçlendirilmiş saldırılar (kişiselleştirilmiş phishing (oltalama), ses/video klonlama, otomatik sosyal mühendislik), (2) AI araçlarını kullanırken veri sızıntısı (ChatGPT'ye gizli kod/parola yazma). Her ikisi için de temel savunma: şüpheci ol, doğrulama yap, gizli veriyi AI'a verme.

## 15.1 AI ile Güçlendirilmiş Saldırılar

### Ses Klonlama Dolandırıcılığı

Birkaç saniyelik bir ses kaydı, bir kişinin sesini inandırıcı biçimde kopyalamaya yetebilir. Sosyal medyadaki videolar, podcast'ler, konuşmalar — hepsi kaynak. Saldırgan bu sesi kullanarak aileni, arkadaşını veya iş yerini arayıp para, bilgi veya yetki istiyor. Ekranda görünen numara da kanıt değildir, onu da taklit edebilirler.

**Örnek senaryo:** Telefonda "avukatın" konuşuyor, acil para istiyor. Ses tanıdık. Oysa avukatının sesi, internetteki bir videosundan klonlanmış.

**Gerçek olay:** 2024'te mühendislik şirketi Arup'un Hong Kong ofisinde bir çalışan, yaklaşık 25 milyon doları dolandırıcılara gönderdi. Görüntülü toplantıda finans direktörünü ve iş arkadaşlarını gördüğünü sanıyordu. Hepsi deepfake'ti.

{{< alert level="warning" >}}
Ses klonlama artık yüksek teknoloji değil. Ücretsiz araçlarla 5 dakikada yapılabilir. Telefonda tanıdık bir ses duymak doğrulama için yeterli değildir.
{{< /alert >}}

### AI ile Kişiselleştirilmiş Phishing

Eskiden dolandırıcılar binlerce kişiye aynı kötü yazılmış e-posta atardı. Artık saldırgan, senin sosyal medyanı tarıyor, LinkedIn'deki pozisyonunu, Twitter'daki son paylaşımını, GitHub'daki projeni analiz ediyor ve sana özel, kusursuz Türkçe ile yazılmış bir oltalama e-postası üretiyor.

Eski phishing: "Sevgili müşterimiz, hesap bilgilerinizi güncelleyin..."

Yeni AI phishing: "Merhaba Ahmet Bey, dün görüştüğümüz KVKK projesi için sizin de bahsettiğiniz yedekleme politikası taslağını ekte bulacaksınız. Acil değerlendirmenizi rica ederim. Saygılarımla, [yöneticinizin adı]"

İkincisine tıklamak çok daha olası.

### Otomatik Sosyal Mühendislik Botları

AI chatbot'lar (LLM'ler) saatlerce seninle yazışabilir. Bir romantik dolandırıcılık senaryosunda, bot aylarca seninle mesajlaşıp güven kazanır. "Yatırım danışmanı" kılığındaki bir bot, yüksek getiri vaadiyle kripto dolandırıcılığı yapar. Bunlar artık binlerce kurbanla eş zamanlı çalışabilir; insan dolandırıcı aynı anda ancak birkaç kurbanla ilgilenebilirdi.

## 15.2 AI Araçlarını Kullanırken Veri Sızıntısı

İkinci tehdit daha sinsi: sen AI araçlarını kullanırken gizli veriyi sızdırıyorsun.

{{< scenario label="ChatGPT'ye Kod Yapıştırdın" >}}
Şirketin iç kredi sistemini geliştiriyorsun. Bir hatayı ayıklamak için 200 satırlık Python kodunu (içinde veritabanı bağlantı string'i, API anahtarları, müşteri şema bilgisi) kopyaladın ve ChatGPT'ye "bu kod neden çalışmıyor?" diye yapıştırdın. Kod artık OpenAI'ın sunucularında. Şirket verisi üçüncü taraf bir kuruluşa sızmış oldu. 2023'te Samsung mühendisleri aynı şeyi yaptı; şirket ChatGPT'yi yasakladı.
{{< /scenario >}}

Bu sadece kod değil:
- Müşteri listesini "analiz et" diye Claude'a yapıştırmak
- KVKK (Kişisel Verilerin Korunması Kanunu) kapsamındaki kişisel veriyi "temizle" diye Gemini'a vermek
- Stratejik belgeleri "özet çıkar" diye AI'a göndermek
- Hastane kayıtlarını teşhis amaçlı AI'a yüklemek

Hepsi veri sızıntısı olabilir. Başkasının kişisel verisiyse KVKK'yı da ihlal edebilirsin. Verine orada ne olduğunu bilmeden gizli bir şey gönderme.

**Ayarlara bak:** Bazı sohbet botları, sen kapatmadıkça konuşmalarını modelini eğitmek için kullanabilir. ChatGPT'de bu ayar Ayarlar > Veri kontrolleri altındadır, diğer araçlarda da benzerini ara. Kapatman, konuşmanın hiç saklanmadığı anlamına gelmez.

## 15.3 Deepfake ve İçerik Üretimi

[Derin Sahte (Deepfake) →](/tr/deepfake/) bölümünde video deepfake'leri detaylı işledik. Burada AI ile üretilmiş diğer içeriklere odaklanıyoruz:

- **AI üretilmiş fotoğraf:** Profil fotoğrafı olarak kullanılan sahte yüzler, sahte kimlik belgeleri
- **AI üretilmiş makale:** SEO amaçlı sahte içerik çiftlikleri, dezenformasyon (disinformation)
- **AI üretilmiş ses kaydı:** "Kanıt" olarak sunulan sahte telefon görüşmesi kayıtları
- **AI üretilmiş yorum:** Ürün/hizmet değerlendirmelerini manipüle eden binlerce sahte yorum

[Dezenformasyon →](/tr/dezenformasyon/) ve [Bilgi Savaşı →](/tr/bilgi-savasi/) bölümlerinde bu içeriklerin toplumsal etkisi var.

## 15.4 Savunma Stratejileri

{{< dodont >}}
+ **Sesli aramada doğrulama:** Tanıdık biri para/bilgi istediğinde kapat, o kişiyi rehberindeki numarasından sen ara
+ **Güvenli kelime (safe word):** Ailenle acil durumlar için özel bir kelime belirle; para göndermeden önce bu kelimeyi sor
+ **AI'a vermeden önce temizle:** Metindeki isim, parola, API anahtarı ve müşteri bilgisini çıkar
+ **Şüpheci ol:** Harika yazılmış, kişiselleştirilmiş bir e-posta, AI ile yazılmış olabilir; göndereni farklı kanaldan doğrula
+ **İçeriğin kaynak bilgisine bak:** Bazı AI araçları içeriğe imzalı kaynak bilgisi ekler (C2PA standardı). Bu bilgi silinebilir; olmaması içeriğin gerçek olduğunu göstermez
+ **Kurumsal AI politikası:** Şirketin hangi verilerin AI'a verilebileceğini yazılı bir politika ile belirlesin
- Sesini tanıdın diye telefonla gelen para talebine hemen uyma
- Şirket kodunu, müşteri verisini, parolayı, API anahtarını, gizli belgeyi ChatGPT/Claude/Gemini'a "hızlı çözüm" için yapıştırma
- LinkedIn'den gelen, sana çok özel görünen iş tekliflerini doğrulamadan yanıtlama
- Sana gösterilen ses/video "kanıtını" doğrulamadan gerçek kabul etme
- "Bu çok iyi yazılmış, gerçek olmalı" diye düşünme, AI kusursuz yazabiliyor
{{< /dodont >}}

{{< checklist title="AI Tehditlerine Karşı Kontrol Listesi" >}}
- Ailenle bir "güvenli kelime" (safe word) belirledin
- Telefonla para/bilgi istenince kapatıp kişiyi kayıtlı numarasından geri arıyorsun
- ChatGPT/Claude/Gemini gibi araçlara şirket kodu, parola, müşteri verisi göndermiyorsun
- Kullandığın AI araçlarının eğitim ve gizlilik ayarlarına baktın
- Kişiselleştirilmiş e-postalarda göndereni doğruluyorsun
- Kurumda AI kullanım politikası var (kurumsal)
- AI ile üretilen içeriklerin kaynağını sorguluyorsun
- Tanıdığın birinin sesini duymak sana doğrulama için yetmiyor
- Gizli belgeleri AI özet araçlarına yüklemiyorsun
{{< /checklist >}}

**Benzetme:** AI tehditlerini bir "saldırgan fabrikası" olarak düşün. Eskiden bir dolandırıcı günde 10 kişiyi arayabiliyordu, kötü Türkçeyle. Şimdi o dolandırıcının fabrikasında 10.000 AI çalışanı var; her biri mükemmel Türkçe konuşuyor, her kurbanın sosyal medyasını önceden okumuş, sesini kopyalayabiliyor, saatlerce yazışabiliyor. Sen o fabrikanın hedeflerinden birisin.

Ama fabrikanın bir zayıf noktası var: senin başka bir kanaldan yaptığın doğrulama. "Avukatınım" diyen aramayı kapatıp avukatının bildiğin numarasını kendin ararsan oyun bozulur.

## İlgili Bölümler

- [Derin Sahte (Deepfake) →](/tr/deepfake/) — AI ile üretilen videolar
- [Sosyal Mühendislik →](/tr/sosyal-muhendislik/) — İnsan psikolojisi sömürüsü
- [Çevrimiçi Dolandırıcılık →](/tr/cevrimici-dolandiricilik/) — Dolandırıcılık senaryoları
- [Bilgi Savaşı →](/tr/bilgi-savasi/) — AI ile üretilmiş dezenformasyon
- [Dezenformasyon →](/tr/dezenformasyon/) — Sahte içerik tespiti
- [LLM ve AI Güvenliği →](/tr/llm-ve-ai-guvenligi/) — Geliştiriciler için prompt injection
- [Anne Babana Anlat: Buzdolabı Sayfası →](/tr/anne-babana-anlat/) — Anne baban için yazdırılabilir kart

{{< accordion question="AI ile klonlanan sesi nasıl ayırt ederim?" id="ai-ses-ayirt" >}}
Kulağınla güvenilir biçimde ayırt edemezsin. Güncel araçlar nefesi, duraksamayı ve vurguyu da taklit edebiliyor. Ses doğal geliyorsa bile güvenme. Şüphelenince: (1) Kapat ve kişiyi bildiğin numarasından kendin ara veya yüz yüze doğrula. (2) Sadece ikinizin bildiği ve sosyal medyada olmayan bir detayı sor ("geçen hafta ne yemiştik?"). (3) Ailenle önceden bir "güvenli kelime" belirle ve acil para taleplerinde bu kelimeyi sor.
{{< /accordion >}}

{{< accordion question="Hangi verileri ChatGPT'ye güvenle verebilirim?" id="ai-veri-guvenli" >}}
Genel kural: yayınlayamayacağın bir şeyi AI'a da verme. Kişisel notların, açık kaynak projeler, genel bilgi soruları güvenli. Şirket kodu, müşteri verisi, parola, API (Uygulama Programlama Arayüzü, İng. Application Programming Interface) anahtarı, stratejik belge, KVKK kapsamındaki veri — hiçbiri güvenli değil. Kurumsal kullanım için şirketinin AI politikasını kontrol et. Bazı "Enterprise" planlar verinin eğitimde kullanılmayacağını taahhüt eder, ama gizli veriyi göndermeden önce yine de sözleşmeyi ve politikayı oku.
{{< /accordion >}}

{{< accordion question="AI dolandırıcılığına kurban gittim, ne yapmalıyım?" id="ai-dolandiricilik" >}}
1) Parayı gönderdiğin bankayı hemen ara ve "dolandırıcılık" diyerek işlemi geri almaya çalış (ne kadar erken ararsan şansın o kadar yüksek). 2) Parolanı veya kodunu da paylaştıysan [Hesap Çalındığında Acil Protokol →](/tr/hesap-calma/) bölümündeki adımları izle. 3) Karşı tarafın "kanıt" olarak sunduğu ses ve video dosyasını, mesajları ve telefon numaralarını sakla. Bunlar delildir. 4) Cumhuriyet Başsavcılığı'na veya en yakın karakola suç duyurusunda bulun ([Siber Suçlarla Mücadele](https://www.egm.gov.tr/siber)). Zararlı bir link varsa ayrıca [USOM](https://www.usom.gov.tr)’a ihbar et. 5) KVKK kapsamında veri sızıntısı olduysa önce veriyi sızdıran kuruma, sonuç alamazsan [Kişisel Verileri Koruma Kurulu'na](https://www.kvkk.gov.tr) başvur.
{{< /accordion >}}
