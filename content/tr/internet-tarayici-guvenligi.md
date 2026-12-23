---
title: 'İnternet Tarayıcı Güvenliği'
description: 'Tarayıcı ayarları, eklentiler, çerezler, HTTPS, gizli sekme, reklam engelleyici ve tarama alışkanlıkları.'
lastmod: 2026-12-23
hero: '/img/hero/internet-tarayici-guvenligi.webp'
---

İnternette geziniyorsun. Bir site açtın, reklamlar fırladı, bir bildirim çıktı "İzin ver" yazıyordu, tıkladın. Bir eklenti kurdun "tarayıcını hızlandırıyor" diyordu. Bir haber okudun, sayfa arkada bir video açtı, telefonun ısındı. Bunların hepsi normal mi? Değil. Tarayıcın, İnternete açılan pencerendir. O pencereyi ne kadar açık bıraktığın, ne kadar koruduğun, başına gelecek dertleri belirler.

İnternet tarayıcısı (Chrome, Safari, Firefox, Edge) sadece web sayfası göstermez. Geçmişini kaydeder, parolalarını hatırlar, konumunu bilir, alışkanlıklarını öğrenir ve bunları sitelerle paylaşır. Çoğu kullanıcı bu ayarlara hiç girmez. Oysa birkaç dakikalık ayar, seni çoğu saldırıdan korur.

**Özlü kural:** Tarayıcını güncel tut, eklentiyle doldurma, bir şey yazmadan önce adresi oku.

## 8.1 Doğru Tarayıcı Seçimi

- **Öneri:** Firefox veya Brave kullan. Chrome yaygındır ve güvenlik düzeltmelerini hızlı alır, ama Google'a çok veri gönderir. Safari (iPhone/Mac) ikisinin arasındadır.
- **Neden:** Her tarayıcı senin hakkında veri toplar. Ama bazıları daha az toplar, bazıları reklam takibini varsayılan olarak engeller.
- **Yap:** Kullandığın tarayıcıyı güncel tut. Eski tarayıcılar bilinen açıklarla saldırıya uğrar.
- **Hızlı ve gizli aramalar için:** Firefox Focus (iOS/Android) takip kodlarını engeller, tek dokunuşla tüm oturumu siler.

## 8.2 HTTPS ve Kilit Simgesi

- **Kural:** Bir siteye girerken önce adres çubuğundaki site adını harf harf oku. Tarayıcı "Güvenli değil" diyorsa bilgini girme.
- **Dikkat:** Kilit simgesi yalnızca bağlantının şifreli olduğunu gösterir, sitenin gerçek olduğunu göstermez. Sahte sitelerin çoğunda da HTTPS var. Chrome bu yüzden kilit simgesini kaldırdı, yerine ayar simgesi koydu.
- **Neden:** HTTPS, siteyle arandaki bağlantıyı şifreler. HTTPS yoksa gönderdiğin bilgiler açık metin olarak gider.
- **Yap:** Banka, e-Devlet, alışveriş sitelerinde adres çubuğunu kontrol et. `https://` ile başlamıyorsa veya site adı farklıysa bilgini girme.
- **Yapma:** "Bu site güvenli değil" uyarısı alırsan "Devam et" deme. Hemen kapat.

{{< alert level="warning" >}}
"Bu site güvenli değil" uyarısı alıyorsan siteden hemen çık. Uyarı yoksa da yetmez: banka, e-Devlet ve alışveriş sitelerinde adresin doğru olduğunu harf harf kontrol et.
{{< /alert >}}

## 8.3 Tarayıcı Eklentileri (Uzantılar)

- **Kural:** Az eklenti, az risk. Her eklenti tarayıcına ekstra bir kapı açar.
- **Yap:** Sadece gerçekten ihtiyacın olan eklentileri yükle. Eklenti sayısı 5'i geçmesin.
- **Yapma:** "Tarayıcını hızlandırır", "İndirim bulur", "Video indirir" gibi bilinmeyen eklentilere güvenme. Çoğu veri toplar veya reklam enjekte eder.
- **Yap:** Eklentileri düzenli kontrol et. Kullanmadıklarını kaldır. İyi bir eklenti başkasına satılıp kötüye dönebilir.
- **Önerilen eklentiler:** uBlock Origin (reklam engelleyici; Chrome artık desteklemiyor, orada uBlock Origin Lite kullan), Bitwarden (parola yöneticisi).
- **Yap:** Tarayıcının ayarlarından "Yalnızca HTTPS" / "Her zaman güvenli bağlantı kullan" seçeneğini aç. Bunun için artık eklenti gerekmez.

## 8.4 Çerezler ve Takip Koruması

- **Ne demek:** Çerezler (cookie), ziyaret ettiğin sitelerin tarayıcına bıraktığı küçük dosyalardır. Seni tanımak ve takip etmek için kullanılır.
- **Saldırı yöntemi:** Bir alışveriş sitesine girdin, ürünlere baktın. Sonra başka bir sitede o ürünlerin reklamlarını görmeye başladın. Bu çerezler sayesinde olur. Ama daha kötüsü: saldırgan çerezleri çalarsa, parolan olmadan hesabına girebilir.
- **Yap:** Tarayıcı ayarlarından "Üçüncü taraf çerezlerini engelle" seçeneğini aç.
- **Yap:** Tarayıcının "Takip Koruması" özelliğini aç (Firefox, Brave, Safari'de var).
- **Yapma:** Her sitenin çerez bildiriminde "Tüm çerezlere izin ver" deme. Sadece gerekli olanlara izin ver.

{{< dodont >}}
+ Güncel bir tarayıcı kullan (Firefox, Brave)
+ [asgari] Adres çubuğundaki site adını harf harf kontrol et
+ Eklenti sayısını 5 ile sınırla, güvenilir kaynaklardan yükle
+ [en iyisi] Reklam engelleyici kullan (uBlock Origin)
+ Üçüncü taraf çerezlerini engelle
- Bilinmeyen eklentiler yükleme
- Tüm çerezlere izin verme
- "Güvenli değil" uyarısı alınca devam etme
- Tarayıcıda parola kaydetme (parola yöneticisi kullan)
{{< /dodont >}}

## 8.5 Gizli Sekme ve Geçmiş Yönetimi

- **Gizli sekme:** Tarayıcının "gizli" modu, pencereyi kapattığında geçmişini ve çerezleri saklamaz. Ama seni tamamen görünmez yapmaz. İnternet servis sağlayıcın ve ziyaret ettiğin siteler seni yine görür.
- **Yap:** Ortak bilgisayar kullanıyorsan (kütüphane, iş yeri, sandık) mutlaka gizli sekme kullan.
- **Yapma:** Gizli sekmenin seni tamamen koruduğunu sanma. Yalnızca o cihazdaki izi temizler, fazlasını yapmaz.
- **Yap:** Tarayıcı geçmişini düzenli temizle. Haftada bir eski kayıtları sil.

## 8.6 Reklam Engelleyici Kullanımı

- **Neden:** Reklamlar sadece can sıkıcı değil, tehlikelidir de. Bazı reklamlar virüs yayar, sahte indirme butonları gösterir, seni dolandırıcılık sitelerine yönlendirir. Arama motorunda gerçek sonuçların üstünde, bankan veya bilinen bir uygulama gibi görünen sahte reklamlar da çıkar.
- **Yap:** uBlock Origin eklentisini kur (Chrome'da uBlock Origin Lite). Bu eklenti reklamları, takip kodlarını ve kötü amaçlı içerikleri engeller.
- **Yap:** Mobil tarayıcında da reklam engelleyici kullan (Brave tarayıcıda varsayılan olarak var).
- **Yapma:** Bildirim göndermek isteyen siteye düşünmeden "İzin ver" deme. Sahte virüs uyarıları çoğu zaman bu yoldan gelir. Verdiysen tarayıcı ayarlarında Bildirimler bölümünden o siteyi kaldır.

## 8.7 Otomatik Doldurma ve Parola Yönetimi

- **Kural:** Tarayıcının "Parolaları kaydet" özelliğini kapat. Açık bilgisayarına erişen biri tüm parolalarını görebilir.
- **Yap:** Bunun yerine Bitwarden gibi bir parola yöneticisi (password manager) kullan. (bkz. Hesap ve Parola Güvenliği)
- **Yap:** Tarayıcıda kayıtlı eski parolaları temizle.
- **Yapma:** "Otomatik doldur" ile kredi kartı bilgilerini tarayıcıda saklama.
- **İşe yarayan bir uyarı:** Parola yöneticisi parolanı yalnızca kaydettiğin sitede doldurur. Bankana benzeyen bir sayfada sessiz kalıyorsa dur, adresi yeniden oku.

{{< scenario label="Senaryo: Ortak Bilgisayarda Girilen Hesap" >}}
Seçim günü sandıkta görevlisin. Sandık sonuçlarını girmek için okuldaki ortak bilgisayarı kullanman gerekiyor. Bilgisayarın tarayıcısında bir sürü kayıtlı parola var, önceki kullanıcılardan kalma. Sen kendi hesabına giriş yapıyorsun, işin bitiyor. Ama tarayıcı "Parolanı kaydedeyim mi?" diye soruyor. "Hayır" de. İşin bitince hem hesabından çıkış yap, hem de tarayıcının geçmişini temizle. Gizli sekme kullan: geçmiş ve çerezler tarayıcıda kalmaz. Ama bilgisayarda casus yazılım (spyware) varsa gizli sekme seni korumaz. Mümkünse kendi cihazını kullan.
{{< /scenario >}}

**Gerçek olay:** 2022'de güvenlik şirketi McAfee, toplam 1,4 milyon kez yüklenmiş beş zararlı Chrome eklentisi buldu. En çok yüklenenler "Netflix Party" adını taşıyordu. Eklentiler masum görünüyordu ama arka planda girilen siteleri izliyor ve alışverişlerden haksız komisyon almak için çerezlere müdahale ediyordu. Ders: Bilinmeyen eklentilere güvenme, eklenti sayısını az tut.

**Benzetme:** Tarayıcı, evinin penceresidir. Perdeyi ne kadar açarsan o kadar çok şey görürsün ama o kadar çok görünürsün. Eklentiler ise pencereye taktığın ekstra aksesuarlardır. Her biri bir işe yarar, ama fazlasını takarsan içeriyi kimin izlediğini göremezsin.

{{< checklist title="Tarayıcı Güvenliği Kontrol Listesi" >}}
- Tarayıcının en güncel sürümünü kullanıyorsun
- Üçüncü taraf çerezleri engellendi
- Takip koruması açık
- Reklam engelleyici (uBlock Origin) kurulu (Chrome'da uBlock Origin Lite)
- Tarayıcıda kayıtlı parola yok (parola yöneticisi kullanıyorsun)
- Eklenti sayısı 5 veya altında
- Kart bilgilerin otomatik doldurmada kayıtlı değil
- Tarayıcı geçmişi haftada bir temizleniyor
{{< /checklist >}}

{{< accordion question="Gizli sekme beni tamamen gizler mi?" id="gizli-sekme-gizler-mi" >}}
Hayır. Gizli sekme sadece senin cihazında geçmiş ve çerez kaydetmez. Ama İnternet servis sağlayıcın, bağlandığın Wi-Fi ağı ve ziyaret ettiğin siteler seni yine tanır. VPN (Sanal Özel Ağ, İng. Virtual Private Network), İnternet sağlayıcından ve Wi-Fi ağından gizler; ama giriş yaptığın siteler seni yine tanır. Gizli sekme, ortak bilgisayarda iz bırakmamak için iyidir ama İnternette görünmez olmak için değil.
{{< /accordion >}}

{{< accordion question="Tarayıcının parola kaydetme özelliği güvenli mi?" id="tarayici-sifre-kaydetme" >}}
Ayrı bir parola yöneticisi daha iyidir. Chrome, Safari veya Edge'ın yerleşik parola kaydetme özelliği, bilgisayarına fiziksel erişimi olan birine tüm parolalarını açar. Cihazının kilidi açıksa veya kilit parolanı biliyorsa kayıtlı parolaları görebilir ya da hesaplarına doğrudan girebilir. Bunun yerine Bitwarden gibi bağımsız bir parola yöneticisi kullan. Parola yöneticisi, parolalarını tek bir ana parola arkasında şifreli saklar ve birkaç dakika sonra kendini kilitleyebilir. Yine de cihazı yalnız sen kullanıyorsan tarayıcıya kaydetmek, her yerde aynı parolayı kullanmaktan çok daha güvenlidir.
{{< /accordion >}}

{{< accordion question="Hangi tarayıcıyı kullanmalıyım?" id="tarayici-secim" >}}
Gizlilik odaklı kullanım için Firefox veya Brave öneririz. İkisi de takip kodlarını varsayılan olarak engeller. Chrome hızlı ama Google'ın veri toplama politikaları var. Safari Apple ekosisteminde iyi bir seçim. Önemli olan: tarayıcını güncel tut ve gereksiz eklenti yükleme.
{{< /accordion >}}

## İlgili Bölümler

- [Hesap ve Parola Güvenliği](/tr/hesap-parola/)
- [Eklenti ve Uygulama İzinleri](/tr/eklenti-ve-uygulama-izinleri/)
- [Sosyal Mühendislik](/tr/sosyal-muhendislik/)
- [Güvenli Veri ve Dosya Paylaşımı](/tr/veri-paylasimi/)
- [Dijital Ayak İzi ve Mahremiyet](/tr/dijital-ayak-izi-ve-mahremiyet/)
