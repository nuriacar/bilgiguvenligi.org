---
title: 'Sosyal Medya Güvenliği'
description: 'Oltalama tuzakları, giriş yapılan cihazlar, gizlilik ayarları, sahte hesaplar, konum paylaşımı ve fotoğraf meta verisi güvenliği.'
lastmod: 2026-12-23
hero: '/img/hero/sosyal-medya.webp'
---

Bir sabah uyanıp kendi yüzünü tanımadığın bir hesapta görmek... Instagram'da gezinirken karşına çıkıyor. Aynı fotoğraflar, aynı isim, hatta aynı profil yazısı. Ama o hesabı sen açmadın. Biri, senin kimliğini kopyalamış. Arkadaşlarına mesaj atıyor, adına bir şeyler paylaşıyor. O an midene bir ağrı saplanıyor: "Ben değilim" diyorsun ama kanıtlaması sana düşüyor.

Veya daha basit bir senaryo: Geçen yıl tatile gittiğin bir fotoğrafı paylaştın. Tatildeydin, yani evde yoktun. Paylaşımlarına şöyle bir bakıp evinin önünü, arabanı, çocuğunun okul kıyafetini gören biri, senin hakkında senin bilmediğin kadar çok şey biliyor olabilir.

Bu sadece siyasetçiler için değil. Kritik bir kurumda çalışıyorsan, yani kamu görevlisi, hakim, savcı, polis, diplomat veya hastane çalışanı, sosyal medyadaki tek bir fotoğraf bile saldırgana nerede çalıştığını, sana nasıl ulaşacağını, hangi saatlerde evde olmadığını söyleyebilir. En masum paylaşım bile bir saldırgan için ipucudur.

**Özlü kural:** Sosyal medyada paylaştığın her şey, bir gün sana karşı kullanılabilir. Paylaşmadan önce dur ve düşün: "Bunu bir yabancı görse ne olurdu?"

## 12.1 Oltalama (Phishing) Tuzakları

- **Senaryo:** "Hesabın askıya alındı, giriş yapın" veya "Şok gelişme, tıklayın" şeklinde sahte sayfalar.
- **Kural:** Sosyal medya uygulamaları dışından, tarayıcıdan seni giriş yapmaya zorlayan hiçbir sayfaya inanma. Parolanı sadece resmi uygulamadan gir.
- **Yap:** İnternet adresini (URL) kontrol et. facebook.com yerine faceb00k.com, faceboook.com gibi sahte adresler kullanılır.
- **Sahte adreslerin yaygın taktikleri:**
  - Harf değiştirme: `standartnews` → `standartnevvs` (w yerine iki v)
  - O yerine sıfır: `gov` → `g0v`
  - Benzer harf: `gov` → `qov`
  - Fazla ek: `osce.org` → `login-osce.org`
  - Farklı uzantı: `ornekhaber.com` → `ornekhaber.info`
- **Tetikleyici kelimelere dikkat:** "acil", "skandal", "ücretsiz", "ifşa", "en iyiler" gibi kelimeler tıklama dürtüsü yaratmak için özel seçilir. Bu kelimelerle gelen mesaj ve linklere karşı ekstra dikkatli ol.
- **Otomatik çevrilmiş mesajlar:** Tanımadığın birinden dil bilgisi bozuk, otomatik çevrilmiş gibi görünen "Filana sayfa bıraktı, görmek için tıkla" tarzı mesajlar gelirse bunlar bot hesaplardan gönderilen oltalamadır. Tıklama. Düzgün Türkçe de güvence değildir: yapay zekâ kusursuz dolandırıcılık mesajı yazar.
- **Kural:** Giriş yapmadan önce adres çubuğunu harf harf oku. Mobilde ekran küçük olduğunda sahte adresleri fark etmek zordur. Mümkünse masaüstü bilgisayarda kontrol et.
- **Daha fazla örnek ve detay için [İnternet Tarayıcı Güvenliği →](/tr/internet-tarayici-guvenligi/).**

{{< alert level="warning" >}}
Sosyal medya hesabın için tarayıcıdan giriş yapmaya zorlayan sayfalara asla inanma. URL'yi harf harf kontrol et. facebook.com yerine faceb00k.com, faceboook.com gibi sahte adresler kullanılır.
{{< /alert >}}

## 12.2 Giriş Yapılan Cihazları Kontrol Etme

- **Yap:** Haftada bir, kullandığın tüm platformlarda "Giriş yapılan cihazlar" / "Aktif oturumlar" listesine bak.
- **Nasıl:**
  - **Facebook/Instagram:** Ayarlar > Hesaplar Merkezi > Parola ve güvenlik > Giriş yaptığın yerler
  - **X (Twitter):** Ayarlar > Güvenlik ve hesap erişimi > Uygulamalar ve oturumlar
  - **Google:** myaccount.google.com > Güvenlik > Cihazlar
- **Kural:** Tanımadığın şehir, cihaz veya tarayıcı görürsen "Tüm cihazlardan çıkış yap" de ve parolanı değiştir. Görünen şehir tahminidir, cihaza ve saate de bak.

## 12.3 Gizlilik Ayarları

- **Yap:** Profilini "özel" yap. Sadece takipçilerin içeriklerini görsün.
- **Yap:** Telefon numaranı profilinde gizli tut. Numara üzerinden hesabın bulunabilir.
- **Yapma:** Adres, günlük rutin, konum etiketi ile nerede olduğunu paylaşma.

{{< dodont >}}
+ Profilini "özel" yap, sadece takipçilerin görsün
+ Telefon numaranı profilinde gizli tut
+ Konum etiketlemeyi kapat
- Adres, günlük rutin, konum etiketi paylaşma
- Herkesin profilini ve gönderilerini görmesine izin verme
- Telefon numaranı herkese açık bırakma
{{< /dodont >}}

**Gerçek olay:** 2018'de ortaya çıkan Cambridge Analytica skandalında, 87 milyon Facebook kullanıcısının kişisel verisi izinsiz olarak toplandı. Verilerin, siyasi kampanyalarda seçmenleri hedefli reklamlarla etkilemek için kullanıldığı ortaya kondu ve büyük tartışma yarattı. Facebook, verilerin üçüncü taraf uygulamalar aracılığıyla sızdırıldığını kabul etti. Bu olay, sosyal medyada paylaştığın bilgilerin siyasi manipülasyon aracına dönüşebileceğini gösterdi. Gizlilik ayarlarını kontrol etmenin nedeni sadece meraklı gözlerden korunmak değil, aynı zamanda verinin toplu kullanımına karşı savunma yapmaktır.

## 12.4 Sahte Hesap ve Klonlama

- **Senaryo:** Birisi senin adına, fotoğrafınla sahte hesap açar. Arkadaşlarına, akrabalarına "Benim, eski hesabım kapandı" diyerek eklenir ve para ister ya da bilgi toplar.
- **Yap:** Kendi adına açılmış sahte hesapları düzenli ara. Adını ve soyadını arama motorunda ve sosyal medyada arat.
- **Yapma:** "Eski hesabım kapandı" diyen birinden gelen mesajlara hemen inanma. Telefonda veya yüz yüze teyit et.
- **Yap:** Sahte hesap bulursan profil adresini ve ekran görüntüsünü kaydet, platforma "kimliğe bürünme" olarak bildir ve çevreni uyar.

{{< scenario label="Senaryo: Sahte Hesap Klonlama" >}}
Birisi senin adına, fotoğrafınla sahte hesap açar. Arkadaşlarına "Benim, eski hesabım kapandı" diyerek eklenir ve para ister ya da bilgi toplar. Seçim dönemlerinde aynı yöntem adaylar için de kullanılabilir: aday adına sahte hesap açılır, "Seçim ofisi için acil kaynak gerekiyor" diyerek bağış istenir. Kendi adına açılmış sahte hesapları düzenli ara.
{{< /scenario >}}

## 12.5 Konum Paylaşımı ve Takip

- **Kural:** Sosyal medyadan anlık konumunu paylaşma. "Şu an buradayım" paylaşımı senin evde olmadığını, nerede olduğunu ifşa eder. Fotoğrafı oradan ayrıldıktan sonra paylaş.
- **Yap:** Konum etiketlemeyi kapat. Fotoğraf paylaşırken konum ekleme.
- **Yapma:** Google Maps, WhatsApp gibi uygulamalarda "Canlı Konum" paylaşımını unutup açık bırakma.
- **Siyasetçi için detaylı konum güvenliği: [Tehdit ve Şantaj](/tr/tehdit-santaj/).**

## 12.6 Fotoğraf ve Video Meta Verisi

- **Kural:** Çektiğin her fotoğraf ve videoda konum, tarih, saat, cihaz bilgisi gibi gizli veriler (üst veri, EXIF) saklanır.
- **Yap:** Fotoğrafı sosyal medyaya atmadan önce üst verileri (metadata) temizle. Bazı platformlar bunu otomatik yapar, ama mesajla gönderirken yapmaz.
- **Dikkat:** WhatsApp'ta fotoğrafı "Belge" olarak gönderirsen konum dahil tüm üst veriler karşı tarafa gider. Normal fotoğraf olarak gönderince çoğu silinir, ama buna güvenme. En sağlamı konum bilgisini göndermeden önce telefonunda kaldırmaktır.
- **Fotoğrafın kendisine de bak:** Sokak tabelası, pencereden görünen manzara, yaka kartı veya uçak biletin de üst veri kadar bilgi verir.

{{< checklist title="Hesap Güvenlik Kontrol Listesi" >}}
- Tüm sosyal medya hesaplarında iki adımlı doğrulama açık
- Giriş yapılan cihazlar kontrol edildi, tanınmayan yok
- Profil gizlilik ayarları "özel" olarak ayarlandı
- Telefon numarası profilde gizli
- Konum etiketleme kapalı
- Kendi adına sahte hesap araması yapıldı
- Fotoğraf üst verileri paylaşmadan önce temizleniyor
{{< /checklist >}}

{{< accordion question="Platform bazlı gizlilik adımları" id="platform-privacy" >}}
Menüler sık değişir. Bulamazsan uygulama ayarlarındaki arama kutusunu kullan.

**Instagram:**
1. Ayarlar ve gizlilik > Hesap gizliliği > "Hesabı gizli yap" aç
2. Hesaplar Merkezi > Parola ve güvenlik > İki faktörlü kimlik doğrulama > Kimlik doğrulama uygulaması seç
3. Ayarlar ve gizlilik > Mesajlar bölümünden tanımadığın kişilerin mesaj isteklerini sınırla

**X (Twitter):**
1. Ayarlar ve gizlilik > Güvenlik ve hesap erişimi > İki adımlı doğrulama aç
2. Ayarlar ve gizlilik > Gizlilik ve güvenlik > "Hesabını koru" açık
3. Ayarlar ve gizlilik > Gizlilik ve güvenlik > Konum bilgisi kapalı

**Facebook:**
1. Ayarlar > Hesaplar Merkezi > Parola ve güvenlik > İki faktörlü kimlik doğrulama aç
2. Ayarlar ve gizlilik > Hedef kitle ve görünürlük > Gönderiler > varsayılan hedef kitleni "Arkadaşlar" yap
3. Aynı bölümde profil bilgilerini ve insanların seni nasıl bulduğunu kontrol et, telefon numaranı kimin görebileceğini ve numarandan seni kimin bulabileceğini sınırla
{{< /accordion >}}

**Saldırı zinciri:** Saldırgan senin profilini klonlayarak arkadaşlarına "Bu fotoğrafa baktın mı?" diye doğrudan mesaj gönderir. Mesajdaki link tıklandığında sosyal medya giriş sayfasına benzer sahte bir sayfaya yönlendirilirler ve parolalarını oraya girerler. Hesabı ele geçiren saldırgan, iz bırakmamak için oltalama mesajlarını konuşmadan siler. Linke tıklamadan önce göndereni ayrı bir kanaldan doğrula.

**Benzetme:** Sosyal medya, bir vitrine benzer. Vitrine ne koyarsan herkes onu görür. Ama vitrindekiler sadece senin seçtiklerin değildir; arka planda görünenler de vardır. O arka planda ne bıraktığına dikkat et.

Güzel bir fotoğraf paylaşmadan önce şunu sor: "Bu fotoğraf bir yabancının elinde bana karşı kullanılabilir mi?" Cevap "evet" ise paylaşma.

## İlgili Bölümler

- [Sosyal Mühendislik](/tr/sosyal-muhendislik/)
- [Derin Sahte (Deepfake)](/tr/deepfake/)
- [Bot Hesaplar](/tr/bot-hesaplar/)
- [Dezenformasyon](/tr/dezenformasyon/)
- [Hesap ve Parola Güvenliği](/tr/hesap-parola/)
- [Dijital Ayak İzi ve Mahremiyet](/tr/dijital-ayak-izi-ve-mahremiyet/)
- [Siber Zorbalık ve Dijital Şiddet](/tr/siber-zorbalik-ve-dijital-siddet/)
