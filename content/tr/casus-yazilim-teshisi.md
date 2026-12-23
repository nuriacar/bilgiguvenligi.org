---
title: 'Casus Yazılım Teşhis ve Temizlik'
description: 'Devlet düzeyinde casus yazılımlar (Pegasus, Predator), korunma yöntemleri, teşhis protokolü ve cihaz temizliği.'
lastmod: 2026-12-23
hero: '/img/hero/casus-yazilim-teshisi.webp'
---

Telefonunda öyle bir casus yazılım olabilir ki onu asla fark etmezsin. Belirti göstermez, pil tüketmez, sıcaklık yapmaz. Sessizce oturur, yazdıklarını okur, konuştuklarını dinler, nereye gittiğini izler. Bu yazılımlar sıradan antivirüslerin göremediği açıkları kullanır. Milyonlarca dolarlık bu araçlar, sadece devletlerin ve istihbarat servislerinin kullanımına sunulur. Seni hedef aldılarsa, tespit edemeyebilirsin. Ama korunabilirsin.

**Hızlı ipucu:** Devlet düzeyinde casus yazılımları tespit edemezsin. Ama korunabilirsin: telefonunu arada sırada (şüphelenmesen bile) kapatıp açmak, yalnızca bellekte duran birçok bulaşmayı temizler. Bunu alışkanlık haline getir, mesela haftada bir. Ama ciddi bir şüphen varsa kapatmadan önce uzmana sor: kanıt kaybolabilir.

## 27.1 Nedir?

Devlet düzeyinde ticari casus yazılımlar, özel şirketler tarafından geliştirilen ve yalnızca devletlere, istihbarat servislerine ve kolluk kuvvetlerine satılan gözetim araçlarıdır. Sıradan antivirüs programları bunları tespit edemez. Çünkü bu yazılımlar, henüz keşfedilmemiş veya henüz kapatılmamış sistem açıklarını (sıfırıncı gün / 0-day exploit) kullanır. Milyonlarca dolarlık yazılımlardır ve belirli hedeflere yönelik kullanılır.

## 27.2 Bilinen Örnekler

<table>
<caption>Bilinen devlet düzeyinde ticari casus yazılımlar</caption>
<thead>
<tr>
  <th scope="col">Yazılım</th>
  <th scope="col">Üretici</th>
  <th scope="col">Sızma Yöntemi</th>
  <th scope="col">Öne Çıkan Özellik</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Pegasus</strong></td>
  <td>NSO Group (İsrail)</td>
  <td>Sıfır tıklama (zero-click). 2019'da WhatsApp aramasındaki bir açıkla, kurban aramayı açmasa bile sızdı. O açık kapatıldı, sonraki saldırılarda iMessage gibi başka yollar kullanıldı.</td>
  <td>Tüm fotoğraflar, şifreli mesajlar (Signal, WhatsApp dahil), anlık konum ve ortam dinlemesi doğrudan saldırgan paneline düşer.</td>
</tr>
<tr>
  <td><strong>Predator</strong></td>
  <td>Cytrox / Intellexa (Kuzey Makedonya / Yunanistan)</td>
  <td>Tek tıklama (one-click). Çok inandırıcı kargo takip linki, haber linki veya kurumsal e-posta ile sızar. Linke tıklandığı an arka planda yüklenir.</td>
  <td>Telefon kapatılıp açılsa bile cihazda kalıcı olabilir. Yunanistan'da siyasetçi ve gazeteci dinleme skandalıyla ortaya çıktı.</td>
</tr>
<tr>
  <td><strong>Graphite</strong></td>
  <td>Paragon (İsrail)</td>
  <td>Sıfır tıklama (zero-click). Citizen Lab 2025'te Avrupa'daki gazetecilerin iPhone'larına bulaştığını doğruladı.</td>
  <td>Apple, kullanılan açığı iOS 18.3.1 ile kapattı. Güncellemeleri yüklemek için iyi bir sebep.</td>
</tr>
<tr>
  <td><strong>FinFisher (FinSpy)</strong></td>
  <td>FinFisher (Almanya)</td>
  <td>Sahte uygulama dosyaları (.apk), sahte web siteleri (oltalama). 2017 Türkiye'de Adalet Yürüyüşü sırasında yürüyüş için hazırlanmış gibi görünen bir Android uygulaması ve sahte sitelerle muhalif isimlerin telefonları hedef alındı.</td>
  <td>Mikrofonu açar, kamerayı izler, WhatsApp yazışmalarını ekrandan okur. Şirket, ihracatıyla ilgili ceza soruşturması sürerken 2022'de iflas başvurusu yaptı.</td>
</tr>
<tr>
  <td><strong>Galileo (RCS)</strong></td>
  <td>Hacking Team (İtalya)</td>
  <td>Oltalama (phishing) linkleri ve sahte güncelleme bildirimleri.</td>
  <td>2015 yılında şirketin kendisi hacklendi; tüm müşteri listeleri ve kaynak kodları İnternete sızdırıldı.</td>
</tr>
<tr>
  <td><strong>Subzero / Knotweed</strong></td>
  <td>DSIRF (Avusturya)</td>
  <td>Windows sıfırıncı gün (zero-day) açıklarını kullanarak kurumlara sızar.</td>
  <td>Sadece telefonları değil, Windows işletim sistemli bilgisayarları da hedef alır. Kurumsal belge hırsızlığı yapar.</td>
</tr>
</tbody>
</table>

**Gerçek olay:** NSO Group'un Pegasus casus yazılımı dünya genelinde gazeteci, aktivist ve siyasetçileri hedef aldı. 2021'de 50.000'den fazla telefon numarasını içeren bir listenin sızdırılmasıyla skandal büyüdü. Listede olmak, telefona casus yazılım bulaştığı anlamına gelmez. Pegasus, kurban hiçbir yere tıklamadan (sıfır tıklama) telefona bulaşabiliyor. 2018'de Amazon kurucusu Jeff Bezos'un telefonuna, Suudi Arabistan veliaht prensi Mohammed bin Salman'ın WhatsApp üzerinden gönderdiği bir video dosyası aracılığıyla casus yazılım bulaştığı iddia edildi. İnceleme telefonda zararlı yazılımın (malware) kendisini bulamadı, NSO Group ve Suudi yetkililer iddiayı reddetti. Yine de ders aynı: tanıdığın birinden gelen dosya da risk taşıyabilir.

## 27.3 Türkiye'den Bilinen Vakalar

- **2017 - FinFisher / Adalet Yürüyüşü:** Muhalif isimlere sahte Twitter hesapları üzerinden sahte bir yürüyüş sitesi tanıtıldı. Site, yürüyüşle ilgiliymiş gibi görünen bir Android uygulaması (.apk dosyası) indirtiyordu. Access Now'ın 2018 raporuna göre uygulama aslında FinFisher'dı: bu yazılım mikrofona, kameraya ve mesajlara erişebilir.
- **Bu vakadan çıkan ders:** Siyasi gerginlik ve toplumsal olaylar döneminde, "destekleyin", "katılım sağlayın", "takip edin" gibi söylemlerle gelen linklere ve dosyalara karşı özellikle dikkatli olunmalıdır.

{{< scenario label="Senaryo: Yürüyüş Uygulaması" >}}
Cumartesi günü büyük bir yürüyüş var. Hareketin logosunu taşıyan yeni bir hesap sana yazıyor: "Canlı güzergâh ve hukuki yardım için uygulamamızı indir." Bağlantı düzgün görünen bir siteye ve bir uygulama dosyasına gidiyor, App Store veya Google Play'e değil. Destek gibi görünüyor ama 2017'deki gibi casus yazılım da olabilir. Yükleme. Düzenleyenlere önceden bildiğin bir kanaldan sor ve adlarının kullanıldığını haber ver.
{{< /scenario >}}

## 27.4 Korunma Yöntemleri

- **Arada sırada telefonu kapatıp aç (şüphelenmesen bile):** Bu tür yazılımların çoğu yalnızca telefonun belleğinde (RAM) yaşar. Kapatıp açınca silinir, saldırgan baştan sızmak zorunda kalır. Her yeni deneme ona pahalıya patlar ve yakalanma ihtimalini artırır. Bu bir korunma alışkanlığıdır, tedavi değil: bazı casus yazılımlar kapat-açtan sonra da kalır. Ciddi bir şüphen varsa önce uzmana sor, çünkü yeniden başlatmak kanıtı silebilir.
- **iPhone Kilit Modu (Lockdown Mode):** Yüksek risk altındaysan (siyasetçi, gazeteci, aktivist gibi) Ayarlar > Gizlilik ve Güvenlik > Kilit Modu'nu aç. Bu mod:
  - Mesajlardaki çoğu ek türünü ve bağlantıları engeller
  - Yakın zamanda iletişim kurmadığın kişilerden gelen FaceTime aramalarını engeller
  - Bilinen sızma yollarını tıkar

{{< alert level="critical" >}}

**Yüksek risk altındaysan Kilit Modu'nu (Lockdown Mode) zorunlu say.** Ayarlar > Gizlilik ve Güvenlik > Kilit Modu'nu aç. Bu mod mesajlardaki çoğu eki, tanımadığın kişilerden gelen FaceTime aramalarını ve bilinen sızma yollarını engeller. Kilit Modu aktifken bile arada sırada (şüphelenmesen bile) telefonu kapatıp açmayı ihmal etme.

{{< /alert >}}
- **Android'de Gelişmiş Koruma (Advanced Protection):** Android 16 ve sonrasında benzer bir düğme var: Ayarlar > Güvenlik ve gizlilik > Gelişmiş Koruma (bazı telefonlarda "Diğer ayarlar" altında). Google'ın en güçlü korumalarını birlikte açar ve bilinmeyen kaynaklardan uygulama yüklenmesini engeller.
- **iPhone'da iMessage ve FaceTime'ı kapatmayı düşün:** İkisi de varsayılan olarak açık gelir ve Pegasus gibi yazılımlar iMessage'ı giriş yolu olarak kullandı. Kaspersky GReAT ekibinin eski direktörü Costin Raiu, Pegasus senin için gerçek bir tehditse kapatmanı öneriyor. Bir bedeli var: Signal gibi bir uygulama kullanmazsan mesajların şifresiz SMS olarak gider. Kilit Modu orta yoldur.
- **Alternatif tarayıcı kullan (Firefox Focus):** Bazı saldırılar telefonla gelen tarayıcıya göre yazılır, Firefox Focus gibi başka tarayıcılarda düzgün çalışmaz. iPhone'da neredeyse bütün tarayıcılar aynı motoru (WebKit) kullandığı için faydası küçüktür. Asıl korumanın yerine koyma.
- **Android: Google Play Koruması (Play Protect):** Play Store'u aç, profil resmine dokun ve Play Protect'in açık olduğundan emin ol. Düzenli tarama yaptır.
- **Sıfırıncı gün açıklarına karşı en güçlü önlem:** İşletim sistemini güncel tutmak (Cihaz Güvenliği bölümü) ve Kilit Modu'nu ya da Android'de Gelişmiş Koruma'yı açmaktır. Bu yazılımların kullandığı açıkların çoğu, Apple ve Google'ın yayınladığı güncellemelerle kapatılır. Pek çok iOS exploit kiti zaten yamalanmış açıkları hedefler; güncellemeyi ertelersen riskin büyür.
- **Kaynağı belirsiz hiçbir dosyayı indirme:** Özellikle .apk (Android uygulama dosyası) ve bilinmeyen kaynaklardan gelen kurulum dosyaları. Bu dosyalar FinFisher gibi yazılımların en yaygın bulaşma yoludur.
- **Android'de bilinmeyen kaynaklardan yükleme kapalı olmalı:** Ayarlar'da "Bilinmeyen uygulamaları yükle" diye ara, hiçbir uygulamada bu iznin açık olmadığından emin ol. Sadece Google Play Store veya App Store'dan uygulama indirilmeli.
- **Oltalama sayfalarına karşı dikkat:** "CHP üye girişi", "Parti içi anket", "Yürüyüş takibi" gibi sahte web siteleri en çok siyasi dönemlerde kullanılır. Parolanı sadece resmi uygulama veya adreste gir. Adres çubuğunu her zaman kontrol et.
- **Sahte İnternet adresi (domain) taktiklerini tanı:** Gelişmiş tehdit grupları (APT), gerçek kurumların İnternet adreslerine çok benzeyen sahte adresler kaydeder. Örnekler:
  - `gov.hu` (Macar Hükümeti) yerine `qov.hu.com`
  - `gov.pl` (Polonya Hükümeti) yerine `q0v.pl` (gerçek saldırıda: `poczta.mon.q0v.pl`)
  - `standartnews.com` (Bulgar haber sitesi) yerine `standartnevvs.com` (iki tane v harfi)
  - `kavkazcenter.com` (haber ajansı) yerine `kavkazcentr.info`
  - `osce.org` (AGİT) yerine `login-osce.org`
  - Bu taktik, adres çubuğuna hızlıca göz atan kurbanı kandırmak için tasarlanmıştır. Giriş yapmadan önce adresi harf harf kontrol et.
- **Sanal özel ağ (VPN, İng. Virtual Private Network) seçimine dikkat:** Bazı exploitler, GSM operatörü aradaki adam saldırısı (MitM), DNS (Alan Adı Sistemi, İng. Domain Name System) ele geçirme (hijack) veya HTTP sitelerde gezinirken bulaştırılır. VPN bunlardan korur ama her VPN güvenli değildir:
  - Ücretsiz VPN kullanılmamalı
  - Senden az kişisel bilgi isteyen ve bağımsız uzmanlara denetim yaptıran sağlayıcı seçilmeli
  - WireGuard veya OpenVPN gibi açık kaynaklı teknoloji kullanılmalı
  - Yeni değil, geçmişi olan köklü VPN sağlayıcıları seçilmeli
- **Ayda bir şifreli yedek al:** iPhone'da Finder veya iTunes ile ayda bir şifreli yedek al. Şüphe doğarsa bir uzman bu yedekte Mobil Doğrulama Aracı (MVT) ile Pegasus ve benzeri yazılımların izini arayabilir. MVT uzmanlar içindir, kendi kendine teşhis için yapılmadı. Temiz çıkan sonuç da telefonun temiz olduğunu kanıtlamaz.
- **Sistem tanılama çalıştır ve harici diske yedekle:** iPhone'da Ses Yukarı + Ses Aşağı + Güç tuşuna aynı anda 1-1,5 saniye basıp bırakırsan telefon bir sistem tanılama dosyası (sysdiagnose) oluşturur. Dosya birkaç dakika sonra Ayarlar > Gizlilik ve Güvenlik > Analitik ve İyileştirmeler altındaki analiz verilerinde çıkar. İleride işe yarayan bir kanıt olabilir. Harici bir diske kopyala ve yalnızca güvendiğin bir uzmana ver, içinde özel bilgilerin var.
- **Apple'ın tehdit bildirimini ciddiye al:** Apple, paralı casus yazılımla hedef alındığını düşündüğü kişileri uyarır. Uyarıyı doğrulamak için account.apple.com adresini kendin yazıp giriş yap, gerçekse sayfanın üstünde görünür. Gerçek bildirim senden bağlantıya tıklamanı, bir şey yüklemeni, parola veya kod vermeni istemez. Aldıysan aşağıdaki 27.5 adımlarını izle.
- **İşletim sistemi değiştirmeyi düşün:** iOS kullanıyorsan bir süre Android'e, Android kullanıyorsan iOS'a geçmeyi düşün. Bazı tehdit aktörleri yalnızca belirli bir işletim sistemi için geliştirilmiş exploit sistemi satın alır. İşletim sistemi değiştirmek saldırganın planını bozar.
- **İkincil güvenli cihaz edin:** Çok yüksek risk altındaysan GrapheneOS (güvenliği sertleştirilmiş Android) çalıştıran ikinci bir telefon düşün. Onu yalnızca en hassas işlerin için kullan, bilinen numarana bağlama. Session gibi telefon numarası istemeyen bir mesajlaşma uygulaması seç. Session 2026'da kapanma noktasına geldi, hâlâ güncellendiğini kontrol et ([Mesajlaşma Güvenliği](/tr/mesajlasma/)). Numaranı bilen bir saldırgan, o numaraya bağlı her uygulamadan sana ulaşmayı deneyebilir. Ayrıntı: [Çift Telefon Sistemi](/tr/cift-telefon/)

{{< dodont >}}
+ Arada sırada telefonu kapatıp aç (şüphelenmesen bile)
+ Kilit Modu'nu (iPhone) veya Gelişmiş Koruma'yı (Android) aç
+ Google Play Koruması açık tut (Android)
+ Dosyaları yalnızca kaynağını doğruladıktan sonra indir
+ Ayda bir yedek al, şüphe varsa bir uzmana MVT ile tarat
+ Güncellemeleri çıkar çıkmaz yükle
- Bilinmeyen kaynaklardan uygulama yükleme
- Yüksek risk altındaysan iMessage ve FaceTime'ı açık bırakma
- Ücretsiz VPN kullanma
- Şüpheli linklere tıklama
- Adres çubuğunu kontrol etmeden giriş yapma
{{< /dodont >}}

## 27.5 Sızıldığından Şüpheleniyorsan

1. **O telefonda hassas konuşma ve işlem yapmayı bırak.** Telefonu hassas ortamlardan uzak tut.
2. **Kanıtı koru.** Uygulama silme, güncelleme yapma, fabrika ayarlarına dönme.
3. **Temiz, başka bir cihazdan uzmana ulaş.** Gazeteci veya sivil toplum çalışanıysan [Access Now Dijital Güvenlik Yardım Hattı](https://www.accessnow.org/help/)'na (ücretsizdir, İngilizce yazabilirsin), değilsen güvenilir bir adli bilişim (digital forensics) uzmanına başvur. Suç duyurusu için Cumhuriyet Başsavcılığına git. Şüphelendiğin resmî makamların kendisiyse önce bir avukatla konuş.
4. **Kapatma, yeniden başlatma ve yedek alma kararını uzmanla birlikte ver.** İnceleme için telefonun yedeği gerekebilir; kapatmak ise kanıt silebilir.
5. **Parolalarını temiz cihazdan değiştir,** tüm oturumları kapat.
6. **İnceleme bittikten sonra** uzmanın önerisiyle telefonu sıfırla veya değiştir. Eski yedekten uygulama ve ayar geri yükleme.

**Seni izleyen eşin, eski sevgilin veya bir yakınınsa** önce güvenliğini planla. Parola değiştirmek ve telefonu bırakmak da ona bildiğini belli edebilir: [Eşin veya Eski Sevgilin Seni Takip Ediyorsa](/tr/takip-edilmek/)

{{< checklist title="Sızıldığından Şüpheleniyorsan" >}}
- O telefonda hassas konuşma ve işlem bırakıldı
- Kanıt korundu: uygulama silinmedi, güncelleme ve sıfırlama yapılmadı
- Temiz bir cihazdan uzmana ulaşıldı
- Kapatma ve yedek alma kararı uzmanla birlikte verildi
- Tüm hesap parolaları temiz cihazdan değiştirildi
- Uzman gözetiminde MVT taraması yapıldı
- SIM kartı değiştirme konusu uzmana soruldu
{{< /checklist >}}

## 27.6 Cihaza Casus Yazılım Bulaştığı Kesinleştiyse Ne Yapılır?

Bir uzman telefonuna Pegasus, Predator veya benzeri üst düzey bir casus yazılım bulaştığını doğruladıysa, o telefon artık **radyoaktif atıktır.** Sıradan temizlik yöntemleri yetmez. Bu adımlara uzman incelemesi bittikten sonra geç:

1. **Telefonu fiziksel olarak kullanımdan kaldır:** Fabrika ayarlarına döndürmek bile kesin çözüm olmayabilir. Predator gibi yazılımlar telefon kapatılıp açılsa bile cihazda kalıcı olabilir. Telefonu önce güvenilir bir adli bilişim laboratuvarına incelet. Kanıt alındıktan sonra uzmanın önerisiyle sıfırla veya imha et.
2. **SIM kartı değiştir:** Eski SIM kartı kullanımdan kaldır, operatörden yeni SIM kart çıkar.
3. **Yeni telefona eski yedekten hiçbir veri aktarma:** Özellikle eski uygulamalar, ayarlar ve sistem dosyaları yeni telefona kesinlikle taşınmamalı. Her şeye sıfırdan başlanmalı.
4. **Tüm hesap parolalarını değiştir:** Eski parolalar artık güvensiz. Temiz bir cihazdan yeni, güçlü ve benzersiz parolalar belirle.
5. **Mobil Doğrulama Aracı (MVT) taraması:** Uluslararası Af Örgütü'nün geliştirdiği açık kaynaklı Mobil Doğrulama Aracı (MVT - Mobile Verification Toolkit) ile telefonun yedeklemesi alınarak Pegasus, Predator ve benzeri yazılımların izi taranabilir. Bu tarama birinci adımdaki incelemenin parçasıdır. Sıfırlamadan önce güvenilir bir uzmana yaptır.
6. **Çevrendekileri uyar:** Ailen, arkadaşların, iş arkadaşların ve kaynakların da açığa çıkmış olabilir. Güvenli bir yoldan haber ver ki kendilerini korusunlar ve telefonlarına baktırsınlar.

{{< accordion question="Spyware karşılaştırma tablosu" id="spyware-compare" >}}

<table>
<thead>
<tr><th>Yazılım</th><th>Üretici</th><th>Sızma Yöntemi</th><th>Kalıcılık</th><th>Kapsam</th></tr>
</thead>
<tbody>
<tr><td><strong>Pegasus</strong></td><td>NSO Group (İsrail)</td><td>Sıfır tıklama (zero-click)</td><td>Çoğunlukla RAM'de çalışır, kapat-aç ile silinebilir ama yeniden bulaşabilir</td><td>Fotoğraflar, mesajlar, konum, ortam dinleme</td></tr>
<tr><td><strong>Predator</strong></td><td>Cytrox / Intellexa</td><td>Tek tıklama (one-click)</td><td>Cihazda kalıcı olabilir</td><td>Mikrofon, kamera, mesajlar</td></tr>
<tr><td><strong>Graphite</strong></td><td>Paragon (İsrail)</td><td>Sıfır tıklama (zero-click)</td><td>Hakkında az şey biliniyor</td><td>Sohbet uygulamalarındaki mesajlar</td></tr>
<tr><td><strong>FinFisher</strong></td><td>FinFisher (Almanya)</td><td>Sahte APK, oltalama</td><td>Kalıcı</td><td>Mikrofon, kamera, WhatsApp okuma</td></tr>
<tr><td><strong>Galileo</strong></td><td>Hacking Team (İtalya)</td><td>Oltalama, sahte güncelleme</td><td>Orta düzey</td><td>Kapsamlı gözetim</td></tr>
<tr><td><strong>Subzero</strong></td><td>DSIRF (Avusturya)</td><td>Windows sıfırıncı gün açıkları</td><td>Kurumsal</td><td>Windows bilgisayarlar, belge hırsızlığı</td></tr>
</tbody>
</table>

{{< /accordion >}}

**Saldırı zinciri:** Paralı casus yazılım saldırıları genellikle üç aşamalıdır:

1. **İlk aşama:** Hedefe sıfır tıklama (zero-click) veya tek tıklama yöntemiyle casus yazılım bulaştırılır (uygulamalardaki bir açık veya özel hazırlanmış bir mesaj).
2. **İkinci aşama:** Casus yazılım hedef cihazın tüm sensörlerine erişir: mikrofon, kamera, GPS, mesajlar, arama kayıtları, WhatsApp ve Signal verisi.
3. **Üçüncü aşama:** Toplanan veriler şifrelenerek saldırganın sunucusuna gönderilir.

Bu saldırı türünü kendi başına tespit etmek çok zordur çünkü geride çok az iz bırakır. İzleri ancak MVT gibi araçlarla çalışan bir uzman bulabilir. Korunma yolu:

- Düzenli güvenlik güncellemeleri
- Gereksiz uygulamaları kaldırma
- Riskli kişilerden gelen bağlantıları açmamak

**Benzetme:** Devlet düzeyinde casus yazılımlar, evine anahtarını kopyalayıp giren bir hırsız gibidir. Kapını kırmaz, iz bırakmaz, sen yokken gelir gider. Ama kapına iyi bir kilit takarsan, anahtarı kopyalaması zorlaşır.

## İlgili Bölümler

- [Casus Yazılım](/tr/casus-yazilim/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Haftalık Kontrol](/tr/haftalik-kontrol/)
- [Virüs ve Kötü Amaçlı Yazılımlar](/tr/virus-ve-kotu-amacli-yazilimlar/)
- [Eşin veya Eski Sevgilin Seni Takip Ediyorsa](/tr/takip-edilmek/)
