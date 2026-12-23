---
title: 'Kamu Görevlileri İçin Dijital Güvenlik'
description: 'Kamu görevlileri, danışmanlar, ekipler ve saha çalışanları için erişim yönetimi, kampanya güvenliği, itibar koruma ve kriz iletişim planı.'
lastmod: 2026-12-23
hero: '/img/hero/kamu-gorevlileri.webp'
---

Bir kamu görevlisine en yakın kişi sensin. Danışmanı, özel kalemi, sekreteri, saha koordinatörü. Telefonunda görevin programı, özel yazışmaları, strateji belgeleri var. Saldırgan doğrudan kamu görevlisini hedeflemek yerine, senin gibi daha az korunan ekip üyelerini hedefler. Senin telefonun, kamu görevlisinin bilgilerine açılan kapıdır.

**Özlü kural:** Seni hedef almazlar, telefonunu hedeflerler. Ekip üyeleri genellikle en zayıf halkadır.

{{< alert level="info" >}}
Bu sayfa, bir kamu görevlisinin ekibinde çalışan herkes için role özgü güvenlik bilgilerini içerir. Temel bilgiler (parola, cihaz, mesajlaşma, kriz) ana kılavuz bölümlerinde anlatılır: bu sayfada onlara link bulacaksın.
{{< /alert >}}

## Tehdit Profilin

Bir kamu görevlisi veya ekibi olarak dört cepheden hedef alınırsın:

**Devlet destekli saldırılar:** Pegasus, Predator gibi casus yazılımlar kamu görevlilerini birincil hedef alır. Telefonundaki tüm mesajlar, aramalar, konum bilgisi izlenebilir. Detaylı bilgi: [Casus Yazılım Belirtileri →](/tr/casus-yazilim/)

**Hedef sen değilsin, erişimin hedef:** Saldırgan kamu görevlisine ulaşmak için önce sana ulaşır. Senin telefonun, senin e-postan, senin sosyal medya hesabın: bunlar açılan kapılardır.

**İtibar saldırıları:** Deepfake videolar, sahte ekran görüntüleri, uydurma yazışmalar. Özellikle seçim dönemlerinde itibarın hedef alınabilir. Detaylı bilgi: [Deepfake →](/tr/deepfake/)

**Fiziksel tehditler:** Cihaz ele geçirme, ofis baskını, sınırda inceleme. Detaylı bilgi: [Seyahat ve Sınır →](/tr/seyahat-sinir/)

{{< alert level="critical" >}}
Yaygın bir saldırı deseni: saldırgan önce bir ekip üyesinin hesabını çalar. Rehberi tarayarak bağlantı ağını keşfeder. Ardından çaldığı hesap üzerinden diğer ekip üyelerine mesaj atar. Zincirleme sızma böyle başlar.
{{< /alert >}}

### Kimler Bu Kategoride?

<table>
<caption>Kamu Görevlileri İçin Dijital Güvenlik: Özet Tablo</caption>
<thead>
<tr><th scope="col">Seviye</th><th scope="col">Kimdir?</th><th scope="col">Erişim</th><th scope="col">Risk</th></tr>
</thead>
<tbody>
<tr><td><strong>Üst düzey</strong></td><td>Seçilmiş veya atanmış kamu görevlisi, milletvekili, bakan</td><td>En yüksek</td><td>En kritik</td></tr>
<tr><td><strong>Yakın ekip</strong></td><td>Danışman, özel kalem, sekreter, kampanya direktörü</td><td>Yüksek</td><td>Erişim hedefi</td></tr>
<tr><td><strong>Parti çalışanı</strong></td><td>Genel merkez, il/ilçe ofisleri, gönüllü koordinatörü</td><td>Orta</td><td>Sosyal mühendislik hedefi</td></tr>
<tr><td><strong>Saha ekibi</strong></td><td>Miting organizatörü, stant görevlisi, seçim günü koordinatörü</td><td>Düşük</td><td>Fiziksel risk yüksek</td></tr>
</tbody>
</table>

Hepsinin ortak noktası: hassas veriye dokunuyorsun ama yeterince korunmuyorsun.

## Yetki ve Erişim Yönetimi

### En Az Yetki İlkesi

Her ekip üyesi sadece işini yapabilecek kadar yetkiye sahip olmalıdır. Strateji belgelerine herkesin erişimi olmamalıdır.

{{< checklist title="Yetki Denetim Listesi" >}}
- Hangi ekip üyesinin hangi belgelere erişimi olduğunu biliyorum
- Ayrılan veya görevi değişen kişinin yetkilerini geri aldım
- Kampanya içi hesaplar (sosyal medya, e-posta) için rol bazlı yetkilendirme var
- Acil durumda devralma protokolü tanımlı
{{< /checklist >}}

### Parola Devretme Yasağı

- Özel kalem, danışman veya sekreter kamu görevlisinin kişisel hesap parolalarını bilmez.
- Acil durumda geçici erişim verildiyse iş bitiminde parola anında değiştirilir.
- Sosyal medyayı ekip yönetecekse platformun kendi rol ve yetki özelliğini ya da bir yönetim aracını (Buffer, Hootsuite gibi) kullan. Parola paylaşma.

{{< dodont >}}
+ Her ekip üyesine sadece işi için gerekli yetkiyi ver
+ Ayrılan kişinin tüm yetkilerini derhal geri al
+ Saha ekibine acil durumda kullanacağı yedek iletişim kanalı ver
- Kamu görevlisinin parolalarını devralma, aynı hesabı kullanma
- Kampanya hesaplarında iki adımlı doğrulamayı kapatma
- Hassas bilgiyi SMS veya sıradan e-postayla gönderme
{{< /dodont >}}

{{< accordion question="Neden parola devretmek tehlikelidir?" id="password-sharing" >}}
Üç neden:

1. Parolayı bilen kişi sayısı arttıkça sızma riski katlanır.
2. Bir sızıntı olduğunda kimin sızdırdığını tespit edemezsin.
3. O parolayı bilen kişinin cihazı ele geçirilirse tüm hesaplar tehlikeye girer.
{{< /accordion >}}

## Kamu Görevlisini Koruma Bilinci

Ekip üyesi olarak görevin sadece kendini değil, kamu görevlisini de korumaktır:

1. **Verisini cihazında tutma:** Ses kaydını, fotoğrafını veya yazışmasını kişisel cihazlarında saklama. Bu veriler senin cihazından sızarsa kamu görevlisi zarar görür.
2. **Kozmik oda kuralına uy:** Hassas toplantıya telefonsuz gir. Senin telefonun dinleniyor olabilir.
3. **Şüpheli durumu hemen bildir:** Oltalama (phishing) mesajı aldıysan, telefonunda anormal davranış fark ettiysen, güvenlik danışmanına derhal haber ver. Hatasını bildiren kimse cezalandırılmamalı.
4. **Görevin bitince bağlantıyı kes:** İşten ayrıldığında, kampanya bittiğinde veya görevin sona erdiğinde tüm erişimlerini kapat. Hesapların açık kalırsa senden sonra sızdırılabilir.

Detaylı bilgi: [Özel Kalem ve Ekip Güvenliği →](/tr/yakin-calisma-ekibi/)

## Kampanya Operasyonel Güvenliği (OpSec)

### Kozmik Oda Kuralı

En hassas strateji konuşmalarını yaparken tüm elektronik cihazları odadan çıkar. Telefonlar, akıllı saatler, dizüstü bilgisayarlar: hepsi potansiyel bir dinleme cihazıdır. Çift telefon sistemi kullanıyorsan hassas toplantılara iş telefonunu bile sokma. Detaylı bilgi: [Çift Telefon Sistemi →](/tr/cift-telefon/)

{{< alert level="tip" >}}
Kozmik oda kuralını test et: bir toplantı öncesi ekip üyelerinin telefonlarını bir kasaya koydur. "Acil gelebilir" diyen kişiler, kuralın en çok uygulanması gerekenlerdir.
{{< /alert >}}

### Strateji Sırrı Yönetimi

- Kampanya stratejisi, anket sonuçları, bütçe bilgisi gibi hassas belgeleri asla kişisel cihazlarda veya bulut depolamada saklama.
- Hassas belgeler için şifreli harici disk kullan. Disk şifreleme: [Cihaz Güvenliği →](/tr/cihaz-guvenligi/)
- Seçmen verilerini içeren dosyaları şifrele ve erişimi rol bazlı sınırla.
- Kampanya içi iletişimde Signal kullan, kaybolan mesajları aktif et. Detaylı bilgi: [Güvenli Mesajlaşma →](/tr/mesajlasma/)

{{< alert level="warning" >}}
Kampanya işi ile kamu görevi aynı şey değildir. Kamu görevindeysen resmî yazışmalar için kayıt ve arşiv kuralları geçerli olabilir. Resmî işlerde kaybolan mesajları açmadan önce kurumunun hukuk veya yazı işleri birimine sor. Parti, özel ve resmî yazışmalarını ayrı hesaplarda tut.
{{< /alert >}}

### Ekip Güvenliği

Ekibin güçlü ama aynı zamanda savunmasız. Bir danışmanın telefonu ele geçirildiğinde stratejinin bir kısmı tehlikeye girer. Detaylı bilgi: [Özel Kalem ve Ekip Güvenliği →](/tr/yakin-calisma-ekibi/)

{{< dodont >}}
+ Hassas toplantılara telefonsuz gir, kozmik oda kuralını uygula
+ Kampanya belgelerini şifreli harici diskte sakla
+ Ekip üyelerine düzenli güvenlik eğitimi ver
- Kampanya stratejisini kişisel bulut depolamada (Drive, iCloud) saklama
- Aynı telefonu hem iş hem kişisel işler için kullanma
- Ekipten ayrılanların hesaplarını açık bırakma
{{< /dodont >}}

## Deepfake ve İtibar Saldırılarına Karşı Savunma

Deepfake teknolojisi, bir kamu görevlisinin ağzından hiç söylemediği sözler söyletebilir, hiç bulunmadığı ortamlarda gösterebilir. Savunma stratejisi:

**Önleyici:** Herkese açık konuşmalarının (miting, basın toplantısı, röportaj) kendi kaydını sakla. Özel görüşmeleri karşındakinin rızası olmadan kaydetme: bu suçtur (TCK 133). Kameralı ortamlarda bulunduğunda ne giydiğini, hangi arka planda olduğunu not et. Bu, sahte bir görüntüyü çürütmek için delil olur.

**Tepkisel:** Bir deepfake ile karşılaştığında:
1. Orijinal kaynağı bul, kendi kayıtlarınla hızla karşılaştır.
2. Sahte olduğu netleşince gecikmeden yalanla ve platformlardan kaldırılmasını iste.
3. Teknik analiz iste (gölge, göz kırpma, ses frekansı analizi).
4. Hukuki süreç başlat.

Gerçek bir kayda asla "deepfake" deme. Doğrusu ortaya çıkarsa bir sonraki yalanlamana kimse inanmaz.

Detaylı bilgi: [Derin Sahte (Deepfake) →](/tr/deepfake/) ve [Yalan Haber ve Dezenformasyon →](/tr/dezenformasyon/)

## Kriz İletişim Planı

Bir bilgi sızıntısı, şantaj girişimi veya deepfake saldırısı anında panik yapmamak için önceden bir kriz planın olsun:

1. **Kriz ekibini belirle:** Hukuk danışmanı, dijital güvenlik uzmanı, iletişim danışmanı. Her biri kriz anında ne yapacağını bilmeli.
2. **İletişim ağacı oluştur:** Kriz anında sırayla kime haber verileceği açık olsun.
3. **Önceden hazır açıklama metni:** "Hesabımız hedef alınmıştır, gerekli hukuki ve teknik önlemler alınmaktadır" gibi hazır şablonlar.
4. **Kriz sonrası analiz:** Ne oldu, nasıl oldu, nasıl önlenebilirdi?

Detaylı bilgi: [Kriz Karar Ağacı →](/tr/kriz/), [Hesap Çalındığında →](/tr/hesap-calma/), [Şantaj Durumunda →](/tr/tehdit-santaj/)

## Şantaj ve Kaset Kumpasından Korunma

{{< alert level="critical" >}}
Şantaj, bir kamu görevlisinin başına gelebilecek en yıkıcı saldırılardan biridir. Tek kural: şantaja boyun eğme. Boyun eğdiğin anda saldırganın eline sürekli kullanacağı bir koz vermiş olursun.
{{< /alert >}}

Şantaj anında yapılacaklar:
1. Asla para gönderme, talep edileni yapma.
2. Kanıtları kaydet: profil adresi, tüm yazışma, ekran görüntüsü, tarih. Mesajları silme.
3. İletişimi kes ve engelle.
4. Platforma ve savcılığa bildir, hukuki destek al. Mahrem görüntü varsa StopNCII.org'u kullan (görüntüdeki kişi 18 yaşından küçükse Take It Down).
5. Dijital güvenlik uzmanına danış.

Detaylı bilgi: [Tehdit ve Şantaj →](/tr/tehdit-santaj/) ve [Şantaj ve Kriz Yönetimi →](/tr/santaj-ve-kriz/)

## Saha Ekibi İçin Kurallar

Saha ekibi (miting organizatörü, stant görevlisi, seçim günü koordinatörü) için ek kurallar:

**Sahada iletişim:**
- Saha içi iletişim için Signal kullan, kaybolan mesajları aktif et.
- Seçim günü saha koordinasyonu için yedek iletişim kanalı belirle (örneğin: Signal çökerse ne kullanılacak?).
- Hassas anlarda telefonunu uçak moduna al. Baz istasyonlarına bağlanan telefon yaklaşık konum bilgisi verir.

**Fiziksel güvenlik:**
- Saha ekipmanlarını (tablet, telefon, şarj aleti) gözünden ayırma.
- Seçim günü sandık sonuçlarını iletirken şifreli kanal kullan. SMS'i ancak diğer kanallar çalışmıyorsa yedek olarak kullan.
- Kalabalık ortamlarda telefonunu kilitli tut. Parmak izi veya yüz kilidi, kodunu yazarken izlenmeni önler. Birinin seni zorla açtırma ihtimali varsa biyometrik kilidi önceden kapat.

Detaylı bilgi: [Seçim Günü Sahra Güvenliği →](/tr/secim-gunu/) ve [Cihaz Güvenliği →](/tr/cihaz-guvenligi/)

## Başlaman Gereken Bölümler

Tüm bölümler tüm roller için geçerlidir. Kamu görevlileri için kritik öncelik sırası:

1. **[Temel Kavramlar →](/tr/temel-kavramlar/)**: Bilgi güvenliği temelleri
2. **[Tehdit Modelleme →](/tr/tehdit-modelleme/)**: Kendi tehdit profilini oluştur
3. **[Cihaz Güvenliği →](/tr/cihaz-guvenligi/)**: Telefon ve bilgisayar temel koruması
4. **[Sosyal Mühendislik →](/tr/sosyal-muhendislik/)**: En yaygın saldırı tekniği, ekibini tanı
5. **[Çift Telefon Sistemi →](/tr/cift-telefon/)**: İş ve özel telefon ayrımı, kozmik oda
6. **[Özel Kalem ve Ekip Güvenliği →](/tr/yakin-calisma-ekibi/)**: Parola devretme yasağı, rol bazlı yetki
7. **[Güvenli Mesajlaşma →](/tr/mesajlasma/)**: Kampanya içi iletişim kuralları
8. **[Devlet Düzeyinde Casus Yazılımlar →](/tr/casus-yazilim/)**: Pegasus, Predator
9. **[Casus Yazılım Teşhis ve Temizlik →](/tr/casus-yazilim-teshisi/)**: Gelişmiş kontrol protokolü
10. **[Deepfake →](/tr/deepfake/)**: İtibar saldırılarına karşı savunma
11. **[Şantaj ve Kaset Kumpası →](/tr/tehdit-santaj/)**: Korunma ve kriz anı protokolü
12. **[Şantaj ve Kriz Yönetimi →](/tr/santaj-ve-kriz/)**: Kriz anında yapılacaklar
13. **[Aile Güvenliği →](/tr/aile-guvenlik/)**: Ailenin de korunması
14. **[Seçim Günü Sahra →](/tr/secim-gunu/)**: Saha ekibi için kritik
15. **[Seyahat ve Sınır →](/tr/seyahat-sinir/)**: Sınırda cihaz koruma
16. **[Haftalık Kontrol →](/tr/haftalik-kontrol/)**: Düzenli güvenlik taraması
17. **[Hesap Çalındığında →](/tr/hesap-calma/)**: Acil durum protokolü

## İlgili Kaynaklar

- [Kriz Karar Ağacı →](/tr/kriz/): Acil durumda ne yapacağını bilmiyorsan buradan başla
- [Sözlük →](/tr/sozluk/): Dijital güvenlik terimleri
- [Güvenlik Eğitimleri →](/tr/egitim/): Bireysel güvenlik için ek kaynaklar
