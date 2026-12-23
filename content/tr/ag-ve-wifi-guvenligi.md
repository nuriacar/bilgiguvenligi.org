---
title: 'Ağ, Wi-Fi ve Akıllı Cihaz Güvenliği'
description: 'Wi-Fi ağları, modem güvenliği, misafir ağı, VPN, kamuya açık ağ riskleri ve ev ağı korunma yöntemleri.'
lastmod: 2026-12-23
hero: '/img/hero/ag-ve-wifi-guvenligi.webp'
---

Eve geldin, telefonun otomatik olarak Wi-Fi'ye bağlandı. Kafede oturdun, parolasız ağa girdin. Otelde odana çıktın, otel Wi-Fi'sine bağlandın. Bu kadar basit. Ama her bağlandığın ağ, bir saldırgan için açık kapıdır. Wi-Fi, radyo dalgalarıyla yayın yapar. O dalgalar duvarlardan geçer, komşunun evine ulaşır, sokaktan geçen birinin cihazına kadar gider. Wi-Fi'ye bağlandığında tüm İnternet trafiğin o ağın içinden geçer. Ağ güvenli değilse, gönderdiğin mesajlar, girdiğin parolalar, banka bilgilerin başkasının eline geçebilir.

Evinde kendi modemin var. Ama o modemin fabrika ayarlarında kalan kullanıcı adı ve parolası, kutusunda yazan bilgilerdir. Kapıya bırakılan bir anahtar gibi. O anahtarı değiştirmeyen milyonlarca kişi var. Saldırgan için bu, "hoş geldin" davetiyesidir.

**Özlü kural:** Wi-Fi'n, evinin ön kapısıdır. Kapını nasıl kilitliyorsan, ağını da öyle koru.

{{< alert level="warning" >}}
Komşunla veya arkadaşınla Wi-Fi parolanı paylaşma. Aynı ağdan çıktıkları için İnternet üzerinde IP adresin aynıdır. Arkadaşının yaptığı yasa dışı bir indirme, tehdit veya dolandırıcılıkta IP adresi önce aboneye, yani sana çıkar. Ceza sorumluluğu şahsidir (TCK 20), başkasının suçundan ceza almazsın. Ama soruşturmada ifade vermek ve durumu açıklamak zorunda kalabilirsin. Misafirin için misafir ağı aç.
{{< /alert >}}

## 6.1 Modem ve Router Güvenliği

- **Yap:** Modemin yönetici parolasını (varsayılan admin parolasını) mutlaka değiştir. Modemin altında yazan kullanıcı adı ve parola herkesin görebileceği yerdir.
- **Yap:** Kablosuz ağ parolan en az 12 karakter, harf+rakam+özel karakter içersin. Doğum tarihi, soyad, "123456" kullanma.
- **Yap:** Modem arayüzüne sadece kablo ile bağlanarak gir. Kablosuzdan yönetici paneline erişimi kapat.
- **Yapma:** Modemin güncellemesini ihmal etme. Modem arayüzüne gir, güncelleme var mı kontrol et. Güncellenmeyen modem, saldırgana açık kapıdır.
- **Kural:** Modemlerin bilinen güvenlik açıkları İnternette yayınlanır. Modemini bilinen markalardan seç ve düzenli güncelle.
- **Yap:** Modemin yerleşik güvenlik duvarını (firewall) aç. Modem arayüzünden "Güvenlik" veya "Firewall" bölümünden aktifleştir. Çoğu modemde bu özellik kapalı gelir.
- **Yap:** İstersen cihazlarının MAC adreslerini modemde tanımla (MAC filtreleme). Bu yalnızca ek bir engeldir: MAC adresi kolayca taklit edilebilir. Asıl koruma güçlü parola ve WPA2/WPA3 şifrelemedir.
- **Yapma:** Modemin USB portuna disk takma. Yazıcı veya dosya paylaşımı için kullanıyorsan dikkat et: bilinmeyen güvenlik açıkları sayesinde diskin içeriğine uzaktan erişilebilir.

## 6.2 Kablosuz Ağ Şifreleme

- **Kural:** Modem ayarlarında şifreleme yöntemi WPA2 veya WPA3 olsun. WEP kullanma; bu yöntem dakikalar içinde kırılır.
- **Yap:** Modem ayarlarına gir, "Güvenlik" veya "Şifreleme" bölümünden WPA2'yi seç (mümkünse WPA3).
- **Yapma:** Ağ adını (SSID) gizleme. Gizli ağlar aslında daha çok dikkat çeker. Bunun yerine güçlü bir parola kullan.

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

- **Kural:** Evine gelen misafirler için ayrı bir misafir ağı (guest network) oluştur. Misafir ağı, ana ağındaki cihazlara erişemez.
- **Neden:** Misafirinin telefonunda casus yazılım (spyware) olabilir, o farkında olmasa bile. Misafirini değil, misafirinin telefonundaki riski düşün.
- **Yap:** Modem arayüzünden "Misafir Ağı" özelliğini aç. Ayrı bir parola belirle.
- **Akıllı ev cihazları (IoT):** Akıllı lamba, kamera, termostat, kahve makinesi gibi İnternete bağlı cihazları da misafir ağına bağla. Bu cihazların güvenliği genelde zayıftır. Saldırgan önce akıllı lambanı ele geçirip ordan bilgisayarına sızmaya çalışır.

**Örnek senaryo:** Saldırgan, bir otelin parolasız misafir ağına bağlanır. Aynı ağdaki bir iş insanına sahte bir "güncelleme" sayfası gösterir. Kişi güncellemeyi yükler, cihazına casus yazılım bulaşır. İş yazışmaları ve e-postaları çalınır. Saldırganın işini kolaylaştıran şey, ağın parolasız ve şifrelemesiz olmasıdır. Misafir ağı bile olsa parola ve şifreleme şart.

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
- **Yapma:** Tanımadığın ücretsiz VPN'i kullanma. Çoğu verini satar veya kendisi casusluk yapar. ProtonVPN'in ücretsiz sürümü sayılı istisnalardandır. Ücretli tarafta ProtonVPN ve Mullvad güvenilir seçeneklerdir.
- **Yap:** VPN'in "Bağlantı Kesici" özelliğini aç. VPN koptuğunda İnternet erişimini otomatik kessin.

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

**Benzetme:** Wi-Fi ağın, evinin bahçe kapısıdır. O kapıdan giren herkes önce bahçeye girer, sonra eve. Misafir ağı, bahçede ayrı bir oturma alanıdır. Misafirler orada oturur, eve girmez. VPN ise bahçe kapısından geçerken üzerine geçirilen bir görünmezlik örtüsüdür. Kimse sana ne taşıdığını görmez.

{{< accordion question="Ev Wi-Fi'ıma dışarıdan biri bağlanabilir mi?" id="ev-Wi-Fi-dis-erisim" >}}
Evet, özellikle zayıf parola veya eski şifreleme kullanıyorsan. Saldırgan evinin dışından bile sinyalini alabilir. WPA2 veya WPA3 şifreleme ve güçlü bir parola (12+ karakter, harf+rakam+özel karakter) kullanıyorsan kırılması pratik olarak çok zordur. Ama WEP kullanıyorsan dakikalar içinde kırılır. Modemin yönetici parolasını da mutlaka değiştir, yoksa ağına giren biri modem arayüzünü açıp ayarlarını değiştirebilir.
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

Akıllı lambalar, kameralar, termostatlar, kapı zilleri, sesli asistanlar, akıllı TV'ler — hepsi İnternete bağlı. "Nesnelerin İnterneti" (Internet of Things, IoT) olarak bilinen bu cihazların güvenliği çoğu zaman çok zayıftır. Klasik bilgisayarlar kadar güçlü işlemcileri yok, üretici firmware güncellemesi yapmıyor, varsayılan parolalar değiştirilmiyor.

**Gerçek olay:** 2016'da Mirai botnet, dünya çapında yüz binlerce IoT cihazını (çoğu güvenlik kamerası) varsayılan parolaları ile ele geçirdi. Bu cihazları kullanarak Dyn DNS servisini çökertti — Twitter, Netflix, Reddit, Spotify gibi dünyanın en büyük siteleri saatlerce ulaşılamaz oldu. Saldırgan karmaşık bir açık kullanmadı; sadece herkesin değiştirmediği "admin/admin" parolalarını denedi.

**Neden riskli?**

- **Varsayılan parolalar:** Üretici "admin/admin" bırakır, kullanıcı değiştirmez
- **Güncelleme yok:** Çoğu IoT cihazına firmware güncellemesi gelmez
- **Açık portlar:** UPnP (cihazların modemde kendiliğinden kapı açması, İng. Universal Plug and Play) ile İnternete otomatik açılan portlar
- **Zayıf veya hiç olmayan şifreleme:** Bazıları hâlâ kırılmış WEP'i ya da hiç şifrelemeyen Telnet'i kullanıyor
- **Sabit (hardcoded) parola:** Cihaza gömülü parola, değiştirilemiyor

**Savunma:**

- **IoT cihazlarını misafir ağına bağla:** Ana ağın (telefon, bilgisayar) dışında tut. Cihaz ele geçse bile bilgisayarına geçemez.
- **Parolaları değiştir:** Kurulumun ilk adımı varsayılan parolayı değiştirmek.
- **Gereksiz özellikleri kapat:** Cihaz İnternet'ten erişilebilir olmasın; yerel ağdan kullan.
- **Güncelleme varsa yap:** Cihazın mobil uygulamasından firmware güncelleme kontrol et.
- **Marka seç:** Bilinen markalar (güvenlik geçmişi iyi olan) tercih et. "En ucuz" IoT cihazı çoğu zaman en riskli olanıdır.
- **Bebek monitörü, kapı kamerası:** Özellikle hassas. Yalnızca yerel ağda kullan, bulut erişimini kapat.

Akıllı cihazlar hayatı kolaylaştırır ama eve birer "arka kapı" olabilir. Bir akıllı kamera, ele geçirilirse saldırgana evinin içini izleme imkanı verir. Misafir ağı + parola değişimi + güncelleme = temel koruma.

## İlgili Bölümler

- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Güvenli Veri ve Dosya Paylaşımı](/tr/veri-paylasimi/)
- [Seyahat ve Sınır Güvenliği](/tr/seyahat-sinir/)
- [Aile Güvenliği](/tr/aile-guvenlik/)
