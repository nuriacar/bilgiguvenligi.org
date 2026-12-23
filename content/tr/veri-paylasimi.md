---
title: 'Güvenli Veri ve Dosya Paylaşımı'
description: 'Kaybolan mesajlar, dosya güvenliği, VPN, şifreli dosya paylaşım araçları ve güvenli iletişim protokolleri.'
lastmod: 2026-12-23
hero: '/img/hero/veri-paylasimi.webp'
---

{{< alert level="critical" >}}Tanımadığın ücretsiz VPN'i kullanma. Ücretsiz VPN uygulamalarının çoğu, tarama geçmişini ve kişisel verilerini üçüncü taraflara satabilir. Bazıları trafiğini izleyerek hangi sitelere girdiğini kaydeder. ProtonVPN'in ücretsiz sürümü gibi sayılı istisna vardır.{{< /alert >}}

Bir seçim stratejisi belgesi hazırladığını düşün. Anket sonuçları, aday listeleri, bütçe planlaması... Bu belgeyi ekibine göndermen gerekiyor. Dosyayı e-postaya ekliyor, "Acildir" notuyla yolluyorsun. Basit, hızlı, pratik. Ama o e-posta, herkesin okuyabileceği bir kartpostal gibidir. Gönderdiğin andan itibaren kaç el değiştirdiğini, kaç sunucuda kopyalandığını, kimlerin okuduğunu bilmezsin.

Mesajlaşma ve dosya paylaşımı, siyasetçinin günlük işleyişinin merkezindedir. Strateji belgeleri, anket sonuçları, aday belirleme listeleri ve iç yazışmalar sürekli el değiştirir. Bu bölümde, mesajlarını ve dosyalarını nasıl koruyacağını adım adım göreceksin.

**Saldırı zinciri:** Güvenli mesajlaşma uygulamaları (Signal, WhatsApp) uçtan uca şifreli olsa da, saldırganlar bu korumayı aşmak için insanı hedef alır. Önce sahte bir profil oluşturup kendilerini tanıdığın biri gibi tanıtırlar. Sohbet ilerledikçe güvenini kazanırlar. Bir gün "Şu dosyaya bakar mısın?" diye link gelir. Tıklarsın, cihazına casus yazılım (spyware) iner. Casus yazılım şifreli mesajları okumaz, okumasına gerek yoktur. Sadece ekran görüntüsü alır, tuş vuruşlarını kaydeder. Şifreleme bile bu noktada işe yaramaz. Çünkü zayıf halka protokol değil, insandır.

**Saldırgan gözüyle:** Şifreleme kırmakla uğraşmayız. O kadar uğraşacağımıza senin ekranını görüntülemek daha kolay. En sağlam kasa bile içindekini fotoğraflayana kadar dayanır. Unutma: sistem değil, insan zayıf halkadır.

## 11.1 Kaybolan Mesajlar

Hassas siyasi karar, strateji veya kişisel veri içeren tüm mesajlaşmalarda "kaybolan mesaj" özelliğini aç. Böylece telefon çalınsa veya ele geçirilse bile saldırgan geriye dönük bir arşiv bulamaz. Yasal olarak saklaman gereken kayıtları ve bir soruşturmaya konu olabilecek mesajları silme; bunları ayrı ve güvenli bir yerde tut.

### Signal'de kaybolan mesaj ayarı

1. Sohbet ekranına gir, üstteki kişi veya grup adına dokun
2. "Kaybolan mesajlar" seçeneğine dokun
3. Süreyi seç: bireysel sohbetlerde "1 gün" veya "1 hafta", strateji sohbetlerinde "1 saat" tercih et
4. Ayar her iki taraf için de geçerli olur

### WhatsApp'ta kaybolan mesaj ayarı

1. Sohbet ekranına gir, üstteki kişi veya grup adına dokun
2. "Kaybolan mesajlar" seçeneğine dokun ve aç
3. Süreyi seç: 24 saat, 7 gün veya 90 gün. Hassas sohbetlerde 24 saati tercih et
4. Grup sohbetlerinde bu ayarı varsayılan olarak herkes değiştirebilir; yönetici, grup ayarlarından bunu yalnızca yöneticilere bırakabilir

{{< alert level="tip" >}}Kaybolan mesajlar, ekran görüntüsü almayı engellemez. Karşı taraf ekran görüntüsü alabilir. Bu nedenle mesaj içeriğinde bile en az bilgi paylaş; kritik detayları yüz yüze veya şifreli sesli aramayla aktar.{{< /alert >}}

{{< accordion question="Kaybolan mesajlar yedeklemelerde görünür mü?" id="faq-kaybolan-yedek" >}}
Signal'de yedekleme varsayılan olarak kapalıdır; Signal'in güvenli yedeklemesini açarsan yalnızca bir kez görüntülenen medya ve 24 saat içinde kaybolacak mesajlar dışarıda kalır. Daha uzun süreli kaybolan mesajlar yedeğe girebilir. WhatsApp'ta durum daha karmaşıktır: yerel yedekleme zamanlamasına göre kaybolan mesajlar kısa süreliğine yedekte yer alabilir. Uçtan uca şifrelenmiş (end-to-end encryption) bulut yedeklemesi kullanmıyorsan, yedek dosyasındaki mesajlar açık metin olarak durabilir. Güvenlik açısından WhatsApp bulut yedeklemesini uçtan uca şifreli hale getir.
{{< /accordion >}}

## 11.2 Ekran Görüntüsü Koruması

Mesajların güvenliğini sağlasan bile, karşı tarafın ekran görüntüsü alması tüm önlemleri etkisiz kılar. Bu, dijital mesajlaşmanın temel zayıflığıdır ve tam çözümü yoktur. Ama riski azaltabilirsin.

**Signal "bir kez görüntüle" (View Once) modu:**

1. Sohbette fotoğraf veya video paylaşırken, mesaj kutusunun yanındaki "1" simgesine dokun
2. İçerik karşı tarafta bir kez görüntülenir ve sonra silinir
3. Karşı taraf yine de ekranın görüntüsünü alabilir ve Signal sana bildirim göndermez

**Telegram "Gizli Sohbet" modu:** Telegram'ı hassas iletişim için önermiyoruz. Kullanmak zorundaysan yalnızca bu modu kullan.

1. Kişinin profiline gir, "Gizli Sohbet Başlat" seçeneğini seç
2. Gizli sohbetler cihazdan cihaza taşınmaz, yalnızca o telefonda kalır
3. Ekran görüntüsü alımı engellenir (Android'de tamamen, iOS'ta kısmen)
4. Mesajlara otomatik silme süresi eklenebilir

{{< alert level="warning" >}}Hiçbir uygulama ekran görüntüsünü yüzde yüz engelleyemez. Karşı tarafın başka bir telefonla fotoğraf çekmesi, ekran kaydı alması veya bilgisayar ekranından görüntü yakalaması her zaman mümkündür. Bu nedenle en hassas bilgileri dijital mesajla değil, yüz yüze paylaş.{{< /alert >}}

## 11.3 Dosya ve Belge Güvenliği

Strateji belgeleri, anket sonuçları, aday belirleme listeleri gibi hassas dosyalar parolalı olarak paylaşılır. Parola, dosyanın gönderildiği kanaldan ayrı bir kanalla iletilir.

### PDF dosyasına parola koyma

**Adobe Acrobat ile:**

1. PDF dosyasını Adobe Acrobat'ta aç
2. "Dosya" menüsünden "Parola ile Koru" seçeneğini seç
3. Güçlü bir parola belirle (en az 12 karakter, büyük/küçük harf, rakam ve özel karakter içeren)
4. Parolayı kaydet ve dosyayı kaydet

**LibreOffice ile:**

1. PDF olarak dışa aktarma penceresinde "Güvenlik" sekmesine geç
2. "Parolaları ayarla"ya tıkla, açma parolasını gir ve onayla
3. Dosyayı kaydet

**macOS Önizleme ile:**

1. PDF dosyasını Önizleme uygulamasında aç
2. "Dosya" menüsünden "Dışa Aktar" seçeneğini seç
3. "İzinler"e tıkla, belgeyi açmak için parola isteyen kutuyu işaretle ve parolayı gir
4. Dosyayı kaydet

{{< alert level="tip" >}}Parolayı dosyayı gönderdiğin kanaldan ayrı bir kanal üzerinden ilet. Dosyayı e-postayla gönderiyorsan parolayı Signal veya SMS ile ilet. Dosyayı Signal ile gönderiyorsan parolayı telefonla sesli olarak aktar.{{< /alert >}}

**Bulut depolama paylaşım kuralları:**

Google Drive veya Dropbox paylaşım linklerinde "yalnızca belirli kişiler" seçeneğini kullan. "Linki bilen herkes" seçeneğini kullanma. İşin bitince erişimi kaldır, dosyalarına kimlerin erişebildiğine ara sıra bak.

## 11.4 VPN ve İnternet Trafiği Güvenliği

Siyasetçi ve ekip, ofis dışından İnternete bağlanırken sanal özel ağ (VPN) kullanır. VPN, İnternet trafiğini şifreler; İnternet servis sağlayıcısı ve ağdaki diğer kişiler hangi sitelere girildiğini göremez. VPN sağlayıcısı ise görebilir, bu yüzden güvenilir birini seç. Güvenmediğin her ağda VPN kullan: otel, kafe, havalimanı, komşu Wi-Fi'si, apartman ortak ağı. VPN yoksa mobil verini kullan.

VPN seni görünmez yapmaz, oltalamayı ve zararlı yazılımı da durdurmaz. Bazı ülkeler VPN'i kısıtlar veya yasaklar, seyahatten önce kontrol et.

### Adım adım VPN kurulumu

**1. Güvenilir VPN sağlayıcısı seç:**

Güvenilir VPN sağlayıcıları bağımsız güvenlik denetimlerinden geçmiş, kayıt tutmadığını belgelemiş ve şeffaflık raporu yayımlayan firmalardır.

**2. Hesap oluştur ve uygulamayı kur:**

- Mullvad: hesap oluştur, 16 haneli hesap numarası verilir, e-posta gerektirmez
- ProtonVPN: Proton hesabıyla kaydol, ücretsiz plan sınırlı sunucular sunar ama güvenlidir
- Uygulamayı telefonun resmi uygulama mağazasından (App Store veya Google Play) indir

**3. Güvenmediğin ağda VPN'i aç:**

- Uygulamayı aç, en yakın sunucuya bağlan
- Telefon ayarlarından VPN bağlantısını yönet
- Güvenmediğin bir ağa bağlandığında VPN'i açmayı alışkanlık haline getir

**4. Bağlantı kesiciyi etkinleştir:**

- VPN uygulamasının ayarlarına gir, "Bağlantı Kesici" seçeneğini aç
- Bağlantı kesici, VPN bağlantısı koptuğunda İnternet erişimini otomatik olarak keser
- Böylece VPN'siz durumda farkında olmadan gezinmenin önüne geçilir

{{< accordion question="VPN hızımı düşürür mü?" id="faq-vpn-hiz" >}}
Evet, VPN trafiği şifrelediği ve başka bir sunucudan yönlendirdiği için bağlantı hızı bir miktar düşebilir. Yakın bir sunucu seçerek bu kaybı minimize edebilirsin. Güncel protokoller düşük gecikme süresi sunar. Güvenlik için biraz hızdan vazgeçmeye değer.
{{< /accordion >}}

## 11.5 Şifreli Dosya Paylaşım Araçları

Hassas dosyaları paylaşmanın güvenli yolları vardır. Hem dosyanın kendisi hem de iletim kanalı şifreli olmalıdır.

**Signal ile dosya paylaşımı:**

Signal, mesajlaşmanın yanı sıra dosya paylaşımı için de güvenli bir kanaldır. Tüm dosyalar uçtan uca şifrelenir. Dosya boyutu sınırı 100 MB'dır. Kaybolan mesaj özelliğiyle birlikte kullanıldığında, dosya belirlenen süre sonra iki taraftaki sohbetten de silinir. Karşı tarafın telefonuna kaydettiği kopya kalır.

**Bitwarden Send ile güvenli paylaşım:**

Bitwarden, parola yöneticisi (password manager) olmasının yanı sıra "Send" özelliğiyle şifreli metin ve dosya paylaşımı sunar.

1. Bitwarden uygulamasını veya web arayüzünü aç
2. "Send" bölümüne gir, yeni bir paylaşım oluştur
3. Dosyayı yükle. Ücretsiz planla yalnızca metin gönderebilirsin; dosya için ücretli plan gerekir (dosya başına en fazla 500 MB, mobilde 100 MB)
4. Paylaşım süresi belirle: 1 gün, 7 gün veya özel tarih
5. Erişim parolası ekle
6. Oluşturulan linki alıcıya ilet; parolayı ayrı bir kanaldan gönder
7. Süre dolduğunda veya istersen elinle sildiğinde dosya erişilemez olur

{{< scenario label="Senaryo: Strateji belgesini ekibe gönderiyorsun" >}}
Seçim stratejisi belgesini hazırladın ve beş danışmanına göndermen gerekiyor. Belgeyi önce PDF olarak dışa aktar ve parola ile koru. Parolayı Signal üzerinden tek tek herkese gönder. Parolalı PDF dosyasını ise Bitwarden Send ile (ücretli plan gerekir) 24 saatlik süreyle paylaş. Linki parolayla aynı kanaldan gönderme; e-postayla ilet. Her danışman belgeyi indirdikten sonra Bitwarden Send linkini süresi dolmadan önce sil. Böylece hem dosya hem iletim kanalı korunmuş olur.
{{< /scenario >}}

{{< dodont >}}
+ Kaybolan mesajları tüm hassas sohbetlerde etkinleştir
+ Hassas yazışmalar için Signal kullan
+ PDF ve Office belgelerine parola koy
+ Parolayı dosyayı gönderdiğin kanaldan ayrı bir kanal ile ilet
+ VPN kullanarak İnternete bağlan, bağlantı kesiciyi etkinleştir
+ Bitwarden Send gibi şifreli paylaşım araçları tercih et
- Hassas dosyaları WhatsApp grubunda korumasız paylaşma
- Google Drive linkini "linki bilen herkes" olarak ayarlama
- Tanımadığın ücretsiz VPN uygulamalarını kullanma
- Otel veya kafe kablosuz ağında VPN'siz gezinme
- Hassas bilgileri normal mesajla, kaybolan mesajı açmadan gönderme
- Parolayı dosyayla aynı mesajda iletme
{{< /dodont >}}

{{< checklist title="Güvenli Veri ve Dosya Paylaşımı Kontrol Listesi" >}}
- Signal'de kaybolan mesajlar açık
- VPN bağlı ve bağlantı kesici etkin
- Hassas dosyalar parolalı olarak paylaşıldı
- Kimin ekran görüntüsü alabileceği düşünüldü
- Grup ayarları ve katılımcıları kontrol edildi
- İki adımlı doğrulama tüm hesaplarda açık
{{< /checklist >}}

**Örnek senaryo:** Bir gazeteci, suç örgütleri hakkında haber yapar. Kaynaklarıyla tüm yazışmasını şifresiz SMS üzerinden yürütür. Örgüt, telefon operatöründeki bir açıktan yararlanıp SMS trafiğine erişir. Gazetecinin kaynakları, konumları ve haber planları ele geçer. Signal gibi uçtan uca şifreli bir mesajlaşma uygulaması kullansaydı, operatör düzeyindeki bu müdahale işe yaramazdı çünkü mesaj içerikleri yalnızca gönderen ve alıcıda çözülebilir.

**Benzetme:** Şifreli mesajlaşma, kapalı bir zarf içinde mektup göndermeye benzer. Şifresiz mesajlaşma ise açık bir kartpostala yazı yazmak gibidir. Gönderdiğine pişman olacağın bir şey varsa, kartpostal kullanma.

## İlgili Bölümler

- [Mesajlaşma Güvenliği](/tr/mesajlasma/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Hesap ve Parola Güvenliği](/tr/hesap-parola/)
- [Ağ ve Wi-Fi Güvenliği](/tr/ag-ve-wifi-guvenligi/)
