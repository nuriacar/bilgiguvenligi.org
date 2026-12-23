---
title: 'Virüs ve Kötü Amaçlı Yazılımlar'
description: 'Virüs, trojan, fidye yazılımı, rootkit, malware bulaşma yolları, korunma ve temizlik yöntemleri.'
lastmod: 2026-12-23
hero: '/img/hero/virus-ve-kotu-amacli-yazilimlar.webp'
---

Bir gün bilgisayarını açtın, ekranda bir uyarı var: "Dosyaların şifrelendi. 500 dolar Bitcoin gönder." Bütün fotoğrafların, belgelerin, her şey kilitli. Ya da telefonunda pil normalden hızlı bitiyor, sürekli ısınıyor, bir şeyler indiriyor ama sen hiçbir şey yapmıyorsun. Bunlar kötü amaçlı yazılımların eseridir.

Kötü amaçlı yazılım (malware), bilgisayarına veya telefonuna zarar vermek, verini çalmak veya seni gözetlemek için yazılmış yazılımlardır. Her şekli ve boyutu vardır. Kimisi saklanır, kimisi kendini gösterir. Ama hepsi aynı amaca hizmet eder: sana zarar vermek.

**Özlü kural:** Telefonunda veya bilgisayarında bir şeyler ters gidiyorsa, dinle. Genelde bir şeyler söylemeye çalışıyordur.

## 25.1 Kötü Amaçlı Yazılım Türleri

### Virüs
Bilgisayardaki dosyalara bulaşır, onları değiştirir ve kendini kopyalar. Genelde bir dosyayı açınca etkinleşir. Günümüzde eski tip virüsler azaldı ama hâlâ var.

### Fidye Yazılımı (Ransomware)
- **Ne yapar:** Dosyalarını şifreler ve "para verirsen açarım" der. Birçok grup önce dosyaların kopyasını çalar, sonra yayınlamakla tehdit eder.
- **En iyi korunma:** Düzenli yedekleme. Yedeğin varsa fidye yazılımı sadece sinir bozucu bir duruma dönüşür.
- **Yapma:** Ödeme yapma. Ödeme yapmak saldırganı cesaretlendirir ve dosyalarının açılacağı garanti değildir.

**Gerçek olay:** 2017'de WannaCry adlı fidye yazılımı, 150 ülkede 200.000'den fazla bilgisayarı etkiledi. İngiltere'de Ulusal Sağlık Sistemi'ne (NHS) bağlı hastaneler binlerce randevuyu ve ameliyatı iptal etti, bazı acil servisler hasta kabul edemedi. Sebebi, iki ay önce yayımlanan bir güvenlik güncellemesinin o bilgisayarlara yüklenmemesiydi. Yani çözüm vardı ama uygulanmamıştı.

### Trojan (Truva Atı)
Kendini faydalı bir uygulama gibi gösterir ama içinde zehir taşır. "Ücretsiz oyun", "Hızlı indir", "Video player" gibi şeylere ve paralı programların kırılmış sürümlerine dikkat et. Yeni trojanların çoğu bilgi hırsızıdır (infostealer): kayıtlı parolalarını ve açık oturumlarını saniyeler içinde toplayıp gönderir.

### Rootkit
İşletim sisteminin en derin seviyesine yerleşir. Antivirüs programları tarafından bile tespit edilmesi çok zordur. Genelde devlet düzeyinde casus yazılımlarla (spyware) birlikte kullanılır.

### Reklam Yazılımı (Adware)
Çok sık rastlanır. Sürekli reklam açar, tarayıcını yönlendirir, bilgisayarını yavaşlatır. Can sıkıcıdır ama genelde veri toplamak içindir.

## 25.2 Nasıl Bulaşır?

- **E-posta ekleri:** Tanımadığın birinden gelen .exe, .zip, .docm dosyaları
- **Sahte bağlantılar:** "Bedava", "İndirim", "Şok haber" vaadiyle gönderilen linkler
- **Sahte "robot değilim" sayfaları:** Site senden birkaç tuşa basmanı ve komut penceresine bir şey yapıştırmanı ister. Gerçek hiçbir doğrulama bunu istemez
- **USB bellek:** Masada bulduğun, tanımadığın bir USB belleği bilgisayarına takma
- **Resmi olmayan uygulamalar:** Ücretsiz oyun, crack, keygen gibi yazılımlar
- **Sahte reklamlar:** Güvendiğin bir sitede bile kötü amaçlı reklam olabilir
- **Güncellenmemiş yazılımlar:** Açığı bilinen bir programı güncellemezsen, saldırgan o açıktan içeri girer

{{< alert level="critical" >}}
Bilinmeyen bir kaynaktan gelen dosyayı asla indirme ve açma. "Ücretsiz", "Bedava", "Hemen indir" vaatleri genelde tuzaktır. Tek bir tık, telefonunun veya bilgisayarının ele geçirilmesi için yeterlidir.
{{< /alert >}}

## 25.3 Belirtiler: Telefonunda/Bilgisayarında Bir Şeyler Ters mi?

- Pilin normalden hızlı bitiyor
- Telefonun ısınıyor, sebepsiz yere
- İnternet kotan hızlı eriyor (arka planda veri gönderiyor olabilir)
- Birden fazla reklam çıkıyor, tarayıcı yönlendiriliyor
- Bilgisayarın yavaşladı, programlar geç açılıyor
- Dosyalarına erişemiyorsun, "şifreli" uyarısı alıyorsun
- Bilmediğin uygulamalar yüklenmiş veya tarayıcı eklentileri eklenmiş

## 25.4 Korunma Yöntemleri

- **Güncelle:** İşletim sistemini ve tüm uygulamaları güncel tut. Çoğu saldırı bilinen açıklardan girer.
- **Antivirüs kullan:** Windows'un kendi antivirüsü (Microsoft Defender, eski adıyla Windows Defender) yeterlidir. Ek antivirüs gerekmez.
- **Dikkatli ol:** En iyi antivirüs, senin dikkatindir. Şüpheli bir şeye tıklamamak en güçlü korumadır.
- **Doğru yerden indir:** Uygulamaları sadece resmi mağazalardan (App Store, Google Play) veya geliştiricinin kendi sitesinden indir.
- **Yedekle:** Düzenli yedek al. Fidye yazılımına karşı tek gerçek çözüm yedektir. Yedekleme yazılımının lisanslı ve güvenilir olduğundan emin ol; korsan yedekleme yazılımı, yedeğin içinde zararlıyı gizleyebilir.

{{< dodont >}}
+ [asgari] İşletim sistemini ve uygulamaları güncel tut
+ Microsoft Defender kullan, yeterlidir
+ [en iyisi] Düzenli yedekleme al (fidye yazılımına karşı)
+ Şüpheli bağlantılara tıklamadan önce düşün
- Gereksiz ücretsiz antivirüs programları yükleme
- Bilinmeyen kaynaktan uygulama indirme
- Masada bulduğun USB belleği bilgisayarına takma
- Fidye yazılımında ödeme yapma
{{< /dodont >}}

## 25.5 Temizlik: Kötü Amaçlı Yazılımdan Kurtulma

Bu adımlar sıradan zararlı yazılımlar içindir. Hedef alındığını düşünüyorsan (gazeteci, siyasetçi, aktivist gibi) hiçbir şeyi silme, önce [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/) bölümündeki protokolü uygula.

- **Adım 1 - İnterneti kes:** Telefonunun veya bilgisayarının İnternet bağlantısını kes. Böylece veri sızıntısı durur.
- **Adım 2 - Güvenli mod:** Bilgisayarı güvenli modda aç (Windows: Shift'e basılı tutup "Yeniden başlat"a tıkla. Intel Mac: açılışta Shift'e basılı tut. Apple silikonlu Mac: güç düğmesini basılı tut, diski seç, Shift ile "Güvenli Modda Sürdür"e tıkla). Böylece çoğu kötü amaçlı yazılım çalışmaz.
- **Adım 3 - Antivirüs tarat:** Microsoft Defender ile tam tarama yap.
- **Adım 4 - Şüpheli uygulamaları kaldır:** Önce ekran görüntüsünü al. Sonra bilmediğin, son zamanlarda yüklediğin uygulamaları sil.
- **Adım 5 - Parolaları değiştir:** Tüm parolalarını temiz, başka bir cihazdan değiştir, açık oturumları kapat.
- **Adım 6 - Yedekten geri yükle (son çare):** Temizlik imkansızsa, fabrika ayarlarına dön ve yedekten geri yükle. Yedek de bulaşık olabilir, sorun başlamadan önceki bir yedeği seç.

{{< alert level="warning" >}}
**Fidye yazılımına yakalandıysan ilk iş yayılmasını durdurmak:** ağ kablosunu çek, Wi-Fi'ı kapat, takılı yedek diskleri ve USB'leri çıkar. Ekrandaki notun fotoğrafını çek. Ödeme yapma, dosyalarının geri geleceğinin garantisi yok. Hiçbir şeyi silmeden bir siber güvenlik uzmanına danış, savcılığa veya karakola bildir. Yedeği ancak bilgisayar temizlendikten sonra tak ve geri yükle.
{{< /alert >}}

## 25.6 Antivirüs Programı Gerekli mi?

- **Windows:** Microsoft Defender varsayılan olarak yeterlidir. Aktif olduğundan emin ol. Ayrıca antivirüs gerekmez. Ücretsiz antivirüsler (Avast, AVG) gereksiz yere kaynak tüketir.
- **Mac:** macOS entegre koruması (XProtect) yeterlidir. Ek antivirüs gerekmez.
- **Telefon:** Android'de Google Play Koruması (Play Protect) açık olmalı. iPhone'da ek antivirüs gerekmez.
- **Kural:** Hiçbir antivirüs senin dikkatinin yerini tutamaz. Şüpheli bağlantıya tıklamamak en iyi antivirüstür.

**Benzetme:** Kötü amaçlı yazılım, evine gizlice giren bir hırsıza benzer. Kimisi kapının kilidini açar (trojan), kimisi duvarı deler (exploit), kimisi içeri girdikten sonra dolabı kilitler ve senden para ister (ransomware). Ama hepsi için aynı kural geçerlidir: kapını kilitle (güncelle), tanımadığına kapını açma (dikkatli ol), değerli eşyalarının fotokopisini çek (yedekle).

{{< scenario label="Senaryo: Fidye Yazılımı" >}}
Salı sabahı ofise geldin. Tüm bilgisayarlar açık ama hiçbiri çalışmıyor. Ekranda kırmızı bir uyarı: "Tüm dosyalarınız şifrelendi. 48 saat içinde 500 dolar Bitcoin göndermezseniz tüm veriler silinecek." Panik. Yılların projesi, müşteri dosyaları, sözleşmeler hepsi kilitli. BT ekibi çağrılıyor. Çözüm: düzenli yedekleme. Eğer yedekler güncelse, fidye yazılımı bir sinir bozucusundan ibaret kalır. Bilgisayarları sıfırlarsın, yedekten geri yüklersin, işine devam edersin. Yedek yoksa, ödesen bile dosyaların açılacağı garanti değil. O bilgisayarlarda müşteri verisi varsa ihlali öğrendikten sonra en geç 72 saat içinde Kişisel Verileri Koruma Kurulu'na bildirmen de gerekebilir.
{{< /scenario >}}

{{< accordion question="Telefonuma virüs bulaştı, ne yapayım?" id="phone-virus" >}}
Önce panik yapma. Telefonda gerçek virüs nadirdir (iPhone'da neredeyse yoktur, Android'de Google Play dışından uygulama yüklediysen olası). Adımlar: 1) Şüpheli uygulamanın ekran görüntüsünü al, sonra uygulamayı sil. 2) Android'de Google Play Koruması ile tara, telefonu güncelle. 3) Tüm parolaları başka bir cihazdan değiştir. 4) Sorun devam ederse fabrika ayarlarına dön (eski yedekten yalnızca fotoğraf ve belgeleri al). Hedef alındığını düşünüyorsan hiçbir şeyi silmeden [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/) bölümüne geç.
{{< /accordion >}}

{{< accordion question="Antivirüs programları virüs buldu diyor, inanalım mı?" id="fake-antivirus" >}}
Uyarı kendi kurduğun antivirüsten veya Microsoft Defender'dan geliyorsa ciddiye al. Ama tarayıcıda ya da tanımadığın bir programda "Virüs bulduk, satın al" ya da "Microsoft destek hattını ara" uyarısı çıkıyorsa inanma: tuzak, uyarının kendisi. Tarayıcıyı kapat, numarayı arama, kimsenin bilgisayarına bağlanmasına izin verme. Microsoft Defender kullanıyorsan ekstra antivirüse ihtiyacın yok. Tanımadığın programı kaldır, Microsoft Defender'ı aç.
{{< /accordion >}}

{{< accordion question="Fidye yazılımına ödeme yapmalı mıyım?" id="ransom-pay" >}}
Hayır. Ödeme yapman dosyalarının açılacağını garanti etmez. Saldırgan parayı alır ve kaybolur. Ayrıca ödeme yaparak saldırgana "bu yöntem işe yarıyor" mesajı verirsin, diğer kurbanları hedef almaya devam eder. Yedeğin varsa yedekten geri yükle. Yedeğin yoksa bir siber güvenlik uzmanına danış. Bazı fidye yazılımlarının ücretsiz çözüm araçları vardır (nomoreransom.org gibi). Bugün çözüm yoksa şifrelenmiş dosyaları yine de sakla, sonradan çıkabilir.
{{< /accordion >}}

{{< checklist title="Kötü Amaçlı Yazılımdan Korunma Kontrol Listesi" >}}
- İşletim sistemi güncellemeleri otomatik
- Microsoft Defender / Play Protect aktif
- Uygulamalar sadece resmi mağazalardan indiriliyor
- Düzenli yedekleme yapılıyor (fidye yazılımına karşı)
- Tanımadığın e-posta ekleri açılmıyor
- Tanımadığın USB bellek bilgisayara takılmıyor
- Tarayıcıda pop-up engelleyici aktif
{{< /checklist >}}

## İlgili Bölümler

- [Casus Yazılım](/tr/casus-yazilim/)
- [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Hesap Çalındığında Acil Protokol](/tr/hesap-calma/)
- [Haftalık Kontrol Listesi](/tr/haftalik-kontrol/)
- [Yedekleme ve Veri Kurtarma](/tr/yedekleme-ve-veri-kurtarma/)
