---
title: 'Ağ, Wi-Fi ve Akıllı Cihaz Güvenliği'
description: 'Wi-Fi ağları, modem güvenliği, misafir ağı, VPN, kamuya açık ağ riskleri ve ev ağı korunma yöntemleri.'
lastmod: 2026-12-23
hero: '/img/hero/ag-ve-wifi-guvenligi.webp'
---

Eve geldin, telefonun otomatik olarak Wi-Fi'ye bağlandı. Kafede oturdun, parolasız ağa girdin. Otelde odana çıktın, otel Wi-Fi'sine bağlandın. Bu kadar basit. Ama Wi-Fi, radyo dalgalarıyla yayın yapar. O dalgalar duvarlardan geçer, komşunun evine ulaşır, sokaktan geçen birinin cihazına kadar gider. Wi-Fi'ye bağlandığında tüm İnternet trafiğin o ağın içinden geçer. Bugün bu trafiğin çoğu şifrelidir. Yine de ağı elinde tutan kişi nereye bağlandığını görebilir, şifresiz gideni okuyabilir ve seni sahte bir sayfaya göndermeyi deneyebilir.

Evinde kendi modemin var. Ama o modemin fabrika ayarlarında kalan kullanıcı adı ve parolası, çoğu zaman altındaki etikette yazar ya da İnternette bulunur. Kapıya bırakılan bir anahtar gibi. O anahtarı değiştirmeyen milyonlarca kişi var. Saldırgan için bu, "hoş geldin" davetiyesidir.

**Özlü kural:** Wi-Fi'n, evinin ön kapısıdır. Kapını nasıl kilitliyorsan, ağını da öyle koru.

{{< alert level="warning" >}}
Komşunla veya arkadaşınla Wi-Fi parolanı paylaşma. Aynı ağdan çıktıkları için İnternet üzerinde IP adresin aynıdır. Arkadaşının yaptığı yasa dışı bir indirme, tehdit veya dolandırıcılıkta IP adresi önce aboneye, yani sana çıkar. Ceza sorumluluğu şahsidir (TCK 20), başkasının suçundan ceza almazsın. Ama soruşturmada ifade vermek ve durumu açıklamak zorunda kalabilirsin. Misafirin için misafir ağı aç.
{{< /alert >}}

## 6.1 Modem ve Router Güvenliği

- **Yap:** Modemin yönetici parolasını (varsayılan admin parolasını) mutlaka değiştir. Bu, Wi-Fi parolan değil, ayar sayfasının parolasıdır. Fabrika parolası modemin altında yazar veya İnternette yayınlıdır.
- **Yap:** Kablosuz ağ parolan en az 12 karakter, harf+rakam+özel karakter içersin. Rastgele birkaç kelimelik bir cümle de olur. Doğum tarihi, soyad, "12345678" kullanma.
- **Yap:** Uzaktan yönetimi kapat, ayar sayfası İnternetten açılmasın. Modemin izin veriyorsa ayar sayfasına yalnızca kabloyla girilsin.
- **Yapma:** Modemin güncellemesini ihmal etme. Modem arayüzüne gir, güncelleme var mı kontrol et. Güncellenmeyen modem, saldırgana açık kapıdır.
- **Kural:** Modemlerin bilinen güvenlik açıkları İnternette yayınlanır. Güncelleme yayınlamayı sürdüren bir marka seç, artık güncelleme almayan modemi değiştir. Modemi İnternet sağlayıcın verdiyse güncellemeyi kimin yaptığını sor.
- **Yap:** Modemin yerleşik güvenlik duvarını (firewall) aç. Modem arayüzünden "Güvenlik" veya "Firewall" bölümünden açık olduğunu kontrol et.
- **Yap:** WPS'i (cihazları tuşla veya PIN'le bağlayan özellik) kapat, çünkü PIN yöntemi kırılabilir. Kullandığın bir şey gerektirmiyorsa UPnP'yi de kapat; bu özellik cihazların İnternete kendiliğinden kapı açmasına izin verir.
- **Yap:** İstersen cihazlarının MAC adreslerini modemde tanımla (MAC filtreleme). Bu yalnızca ek bir engeldir: MAC adresi kolayca taklit edilebilir. Asıl koruma güçlü parola ve WPA2/WPA3 şifrelemedir.
- **Yapma:** Modemin USB girişine önemli dosyaların olduğu bir disk takma. Modemdeki bir açık, diskin uzaktan okunmasına yol açabilir.

## 6.2 Kablosuz Ağ Şifreleme

- **Kural:** Modem ayarlarında şifreleme yöntemi WPA2 veya WPA3 olsun. WEP kullanma; bu yöntem dakikalar içinde kırılır.
- **Yap:** Modem ayarlarına gir, "Güvenlik" veya "Şifreleme" bölümünden WPA2'yi seç (mümkünse WPA3).
- **Yapma:** Ağ adını (SSID) gizleme. Gizli ağ yine de kolayca bulunur, üstelik cihazların gittiğin her yerde o ağın adını aramaya devam eder. Bunun yerine güçlü bir parola kullan. Ağ adında soyadın, adresin veya modem modeli geçmesin.

{{< dodont >}}
+ [asgari] Modem yönetici parolasını değiştir (varsayılanı kullanma)
+ Kablosuz ağ parolanı en az 12 karakter belirle
+ WPA2 veya WPA3 şifreleme kullan
+ Modemi düzenli güncelle
+ Modemin firewall özelliğini aç
+ WPS özelliğini kapat
- Wi-Fi parolanı komşunla paylaşma
- Varsayılan kullanıcı adı ve parolayı kullanma (admin/admin)
- WEP şifreleme kullanma - dakikalar içinde kırılır
- Doğum tarihi, soyad, 123456 gibi parola belirleme
{{< /dodont >}}

## 6.3 Misafir Ağı

- **Kural:** Evine gelen misafirler için ayrı bir misafir ağı (guest network) oluştur. Çoğu modemde misafir ağındaki cihazlar ana ağındakilere erişemez.
- **Neden:** Misafirinin telefonunda casus yazılım (spyware) olabilir, o farkında olmasa bile. Misafirini değil, misafirinin telefonundaki riski düşün.
- **Yap:** Modem arayüzünden "Misafir Ağı" özelliğini aç. Ayrı bir parola belirle.
- **Akıllı ev cihazları (IoT):** Akıllı lamba, kamera, termostat, kahve makinesi gibi İnternete bağlı cihazları da misafir ağına bağla. Bu cihazların güvenliği genelde zayıftır. Akıllı lambanı ele geçiren biri oradan bilgisayarına geçmeyi deneyebilir.

**Örnek senaryo:** Saldırgan, bir otelin parolasız misafir ağına bağlanır. Aynı ağdaki bir iş insanına sahte bir "güncelleme" sayfası gösterir. Kişi güncellemeyi yükler, cihazına casus yazılım bulaşır. İş yazışmaları ve e-postaları çalınır. Saldırganın işini kolaylaştıran şey, ağın parolasız ve şifrelemesiz olmasıdır. Misafir ağı bile olsa parola ve şifreleme şart. Misafir sensen, bir Wi-Fi sayfasının önerdiği güncellemeyi asla yükleme.

## 6.4 Kamuya Açık Wi-Fi Riskleri

- **Kural:** Kafe, havalimanı, otel, AVM, otobüs gibi yerlerdeki açık Wi-Fi ağlarına bağlanırken çok dikkatli ol.
- **Neden:** Saldırgan aynı ağdaysa, şifrelenmemiş trafiğini okuyabilir veya seni sahte giriş sayfalarına yönlendirebilir.
- **Saldırı yöntemi - "Sahte Ağ" (Evil Twin):** Saldırgan, kafenin Wi-Fi'si ile aynı isimde sahte bir açık ağ kurar. Sen "Hangi ağa bağlansam?" diye düşünürken ikisini ayırt edemezsin. Yanlış olanı seçersen, tüm İnternet trafiğin saldırganın üzerinden geçer. Seni sahte bir giriş sayfasına yönlendirirse, oraya girdiğin parola ve banka bilgileri eline geçer. Sertifika uyarısı görürsen asla devam etme.
- **Yap:** Mobil verini kullan. VPN'in (Sanal Özel Ağ, İng. Virtual Private Network) yoksa kamuya açık Wi-Fi'ye bağlanma.
- **Yap:** VPN kullan. VPN, trafiğini aynı ağdaki kişilerden gizler. (bkz. Cihaz Güvenliği bölümü 5.7)
- **Yap:** Bağlandığın kamuya açık ağı işin bitince telefondan sil ("Bu ağı unut"). Silmezsen telefon bir sonraki seferde otomatik bağlanır ve saldırgan aynı isimle sahte ağ kurduğunda farkına varmazsın.

{{< alert level="warning" >}}
Kamuya açık Wi-Fi ağlarına VPN'siz bağlanma. Kafe, havalimanı, otel Wi-Fi'sinde saldırgan aynı ağdaysa şifresiz trafiğini dinleyebilir, seni sahte sayfalara yönlendirmeyi deneyebilir. VPN yoksa mobil verini kullan.
{{< /alert >}}

## 6.5 VPN Kullanımı

- **Ne işe yarar:** VPN, telefonunla İnternet arasında şifreli bir tünel açar. İnternet servis sağlayıcın, kafe Wi-Fi'si veya saldırgan hangi sitelere girdiğini göremez. Ama VPN sağlayıcın görebilir; bu yüzden güvenilir birini seç.
- **Yap:** VPN'i kamuya açık tüm ağlarda aç. Sadece kafe değil, otel, havalimanı, arkadaşının evi, apartman ortak ağı da aynı riski taşır.
- **Yapma:** Tanımadığın ücretsiz VPN'i kullanma. Çoğu verini satar veya kendisi casusluk yapar. ProtonVPN'in ücretsiz sürümü sayılı istisnalardandır. Ücretli tarafta ProtonVPN ve Mullvad güvenilir seçeneklerdir. Türkiye'de bazı VPN servislerine erişim engellenebiliyor: seninki bağlanmazsa sağlayıcının resmî destek sayfasına bak, adını duymadığın bir VPN'e geçme.
- **Yap:** VPN'in bağlantı kesici (kill switch) özelliğini aç. VPN koptuğunda İnternet erişimini otomatik kessin.

{{< scenario label="Senaryo: Kafede VPN'siz Gezinme" >}}
Bir kafede oturuyorsun, kahveni içiyorsun. Telefonunda kafenin Wi-Fi'sine bağlısın. Kafede senden başka 15 kişi daha var. Bunlardan biri saldırgan. Banka uygulaması ve büyük siteler trafiği zaten şifreler (HTTPS), yani parolanı havadan okuyamaz. Ama hangi sitelere bağlandığını görebilir, şifresiz sitelerdeki verini okuyabilir ve seni sahte bir giriş sayfasına yönlendirebilir. Korunmak için VPN aç veya mobil verine geç, sertifika uyarılarını da asla geçme.
{{< /scenario >}}

## 6.6 Ev Ağı Güvenlik Kontrolü

{{< checklist title="Ev Ağı Güvenlik Kontrol Listesi" >}}
- Modem yönetici parolası değiştirildi
- Kablosuz ağ parolası 12+ karakter
- Şifreleme WPA2 veya WPA3
- Misafir ağı oluşturuldu
- Akıllı ev cihazları misafir ağında
- Modem firewall'ı açık
- Modem güncellemesi kontrol edildi
- WPS özelliği kapatıldı
- Uzaktan yönetici erişimi kapatıldı
{{< /checklist >}}

**Benzetme:** Wi-Fi ağın, evinin bahçe kapısıdır. O kapıdan giren herkes önce bahçeye girer, sonra eve. Misafir ağı, bahçede ayrı bir oturma alanıdır. Misafirler orada oturur, eve girmez. VPN ise bahçe kapısından geçerken üzerine geçirilen bir görünmezlik örtüsüdür. Sokaktakiler ne taşıdığını ve nereye gittiğini göremez.

{{< accordion question="Ev Wi-Fi'ıma dışarıdan biri bağlanabilir mi?" id="ev-Wi-Fi-dis-erisim" >}}
Evet, özellikle zayıf parola veya eski şifreleme kullanıyorsan. Saldırgan evinin dışından bile sinyalini alabilir. WPA2 veya WPA3 şifreleme ve güçlü bir parola (12+ karakter, harf+rakam+özel karakter) kullanıyorsan kırılması pratik olarak çok zordur. Ama WEP kullanıyorsan dakikalar içinde kırılır. Modemin yönetici parolasını da mutlaka değiştir, yoksa ağına giren biri modem arayüzünü açıp ayarlarını değiştirebilir. Kimlerin bağlı olduğunu modem arayüzündeki cihaz listesinden görebilirsin; tanımadığın biri varsa Wi-Fi parolasını değiştir.
{{< /accordion >}}

{{< accordion question="Ücretsiz VPN güvenli mi?" id="ucretsiz-vpn-guvenli" >}}
Çoğu değil. Ücretsiz VPN'lerin çoğu para kazanmak için ya seni takip edip verini satar ya da trafiğine reklam ve takip kodu ekler. ProtonVPN'in ücretsiz sürümü gibi sayılı istisna vardır. Güvenilir seçenekler: ProtonVPN, Mullvad, IVPN. Adını hiç duymadığın "bedava VPN" uygulamalarından uzak dur.
{{< /accordion >}}

{{< accordion question="Kahvehanedeki Wi-Fi'ya bağlanmak riskli mi?" id="kahve-Wi-Fi" >}}
Evet, ama abartmaya gerek yok. Bugün çoğu site HTTPS kullanır, içerik şifreli gider. Asıl risk şifresiz siteler, sahte ağlar ve tarayıcı uyarısını geçmektir. Bankacılık, e-posta veya parola girişi yapma. Mecbursan VPN kullan veya mobil verine geç. "Benim elimden ne gelir?" diyorsan, en azından banka ve e-Devlet gibi hassas işleri evde kendi ağınla yap.
{{< /accordion >}}

{{< accordion question="Evimdeki Wi-Fi yönlendiricisi nasıl güvenli hale getirilir?" id="router-guvenlik" >}}
Üç temel adım: 1) Yönlendiricinin yönetici parolasını değiştir (fabrika parolası "admin/admin" kalmasın). 2) WPA3 veya WPA2 şifrelemesi açık olsun, WPS kapalı olsun. 3) Firmware güncellemelerini düzenli kontrol et. Misafir ağı özelliği varsa, ziyaretçilere ana parolanı verme, misafir ağını kullan.
{{< /accordion >}}

## 6.7 Akıllı Cihaz (IoT) Güvenliği

Akıllı lambalar, kameralar, termostatlar, kapı zilleri, sesli asistanlar, akıllı TV'ler: hepsi İnternete bağlı. "Nesnelerin İnterneti" (Internet of Things, IoT) olarak bilinen bu cihazların güvenliği çoğu zaman çok zayıftır. Klasik bilgisayarlar kadar güçlü işlemcileri yok, çoğu üretici güncellemeyi erken kesiyor, varsayılan parolayı da kimse değiştirmiyor.

**Gerçek olay:** 2016'da Mirai botnet, dünya çapında yüz binlerce IoT cihazını (çoğu güvenlik kamerası) varsayılan parolaları ile ele geçirdi. Bu cihazları kullanarak Dyn DNS servisini çökertti. Twitter, Netflix, Reddit, Spotify gibi büyük siteler birçok kullanıcı için saatlerce açılmadı. Saldırgan karmaşık bir açık kullanmadı; kimsenin değiştirmeye üşendiği "admin/admin" türü yaklaşık 60 varsayılan parolayı denedi.

**Neden riskli?**

- **Varsayılan parolalar:** Üretici "admin/admin" bırakır, kullanıcı değiştirmez
- **Güncelleme yok:** Çoğu IoT cihazına firmware güncellemesi çok az gelir ya da hiç gelmez
- **Açık portlar:** UPnP (cihazların modemde kendiliğinden kapı açması, İng. Universal Plug and Play) ile İnternete otomatik açılan portlar
- **Zayıf veya hiç olmayan şifreleme:** Bazıları hâlâ her şeyi açık metin gönderen Telnet gibi eski yöntemleri kullanıyor
- **Sabit (hardcoded) parola:** Cihaza gömülü parola, değiştirilemiyor

**Savunma:**

- **IoT cihazlarını misafir ağına bağla:** Ana ağın (telefon, bilgisayar) dışında tut. Cihaz ele geçse bile oradan bilgisayarına geçmek çok zorlaşır.
- **Parolaları değiştir:** Kurulumun ilk adımı bu olsun. Cihaz bir İnternet hesabı kullanıyorsa ona özel bir parola ver, iki adımlı doğrulamayı aç.
- **Gereksiz özellikleri kapat:** Cihaz İnternetten erişilebilir olmasın; yerel ağdan kullan.
- **Güncelleme varsa yap:** Cihazın mobil uygulamasından firmware güncelleme kontrol et.
- **Marka seç:** Almadan önce cihazın kaç yıl güvenlik güncellemesi alacağına bak. "En ucuz" IoT cihazı çoğu zaman en riskli olanıdır.
- **Bebek monitörü, kapı kamerası:** Özellikle hassas. Cihaz izin veriyorsa yalnızca yerel ağda kullan, bulut erişimini kapat. Buluta mecbursa hesabı özel parola ve iki adımlı doğrulamayla koru. Yatak odasına ve banyoya kamera koyma.
- **Satmadan veya vermeden önce:** Fabrika ayarlarına döndür, kendi hesabından kaldır.

Akıllı cihazlar hayatı kolaylaştırır ama eve birer "arka kapı" olabilir. Bir akıllı kamera, ele geçirilirse saldırgana evinin içini izleme imkanı verir. Misafir ağı + parola değişimi + güncelleme = temel koruma.

## İlgili Bölümler

- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Güvenli Veri ve Dosya Paylaşımı](/tr/veri-paylasimi/)
- [Seyahat ve Sınır Güvenliği](/tr/seyahat-sinir/)
- [Aile Güvenliği](/tr/aile-guvenlik/)
