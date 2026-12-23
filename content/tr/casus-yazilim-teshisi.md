---
title: 'Casus Yazılım Teşhis ve Temizlik'
description: 'Devlet düzeyinde casus yazılımlar (Pegasus, Predator), korunma yöntemleri, teşhis protokolü ve cihaz temizliği.'
lastmod: 2026-12-23
hero: '/img/hero/casus-yazilim-teshisi.webp'
---

Telefonunda öyle bir casus yazılım olabilir ki onu asla fark etmezsin. Belirti göstermez, pil tüketmez, sıcaklık yapmaz. Sessizce oturur, yazdıklarını okur, konuştuklarını dinler, nereye gittiğini izler. Bu yazılımlar sıradan antivirüslerin göremediği açıkları kullanır. Milyonlarca dolarlık bu araçlar, sadece devletlerin ve istihbarat servislerinin kullanımına sunulur. Seni hedef aldılarsa, tespit edemeyebilirsin. Ama korunabilirsin.

**Hızlı ipucu:** Devlet düzeyinde casus yazılımları tespit edemezsin. Ama korunabilirsin: telefonunu arada sırada (şüphelenmesen bile) kapatıp açmak birçok sıfır tıklama açığını etkisiz hale getirir. Bunu alışkanlık haline getir. Ama ciddi bir şüphen varsa kapatmadan önce uzmana sor: kanıt kaybolabilir.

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
  <td><strong>FinFisher (FinSpy)</strong></td>
  <td>FinFisher (Almanya)</td>
  <td>Sahte uygulama dosyaları (.apk), sahte web siteleri (oltalama). 2017 Türkiye'de Adalet Yürüyüşü sırasında yürüyüş için hazırlanmış gibi görünen bir Android uygulaması ve sahte sitelerle muhalif isimlerin telefonları hedef alındı.</td>
  <td>Mikrofonu açar, kamerayı izler, WhatsApp yazışmalarını ekrandan okur. Şirket yasa dışı ihracat soruşturmaları sonucu kapatıldı.</td>
</tr>
<tr>
  <td><strong>Galileo (RCSI)</strong></td>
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

{{< scenario label="Senaryo: Adalet Yürüyüşü Vakası" >}}
2017 yılında muhalif isimlere sahte Twitter hesapları üzerinden yürüyüşle ilgili görünen bir uygulama indirtilmeye çalışıldı. Kurbana göre bu destek amaçlı bir uygulamaydı; gerçekte ise FinFisher casus yazılımını yüklüyordu. Toplumsal olaylar döneminde duygusal söylemlerle gelen tüm link ve dosyalara şüpheyle yaklaş.
{{< /scenario >}}

## 27.4 Korunma Yöntemleri

- **Arada sırada telefonu kapatıp aç (şüphelenmesen bile):** Bu tür yazılımlar telefon hafızasında (RAM) canlı kalır. Kapatıp açmak aktif saldırıyı kırar. Saldırgan tekrar sızmak zorunda kalır. Zaman zaman kapat-aç yapılırsa, saldırgan tekrar tekrar sızmak zorunda kalır ve bu da yakalanma ihtimalini artırır. Bazı vakalarda saldırganlar pes edip bırakmıştır. Bu bir korunma alışkanlığıdır. Ciddi bir şüphen varsa önce uzmana sor, çünkü yeniden başlatmak kanıtı silebilir.
- **iPhone Kilit Modu (Lockdown Mode):** Yüksek risk altındaki siyasiler için Ayarlar > Gizlilik ve Güvenlik > Kilit Modu açılır. Bu mod:
  - Mesajlardaki çoğu ek türünü ve bağlantıları engeller
  - Yakın zamanda iletişim kurmadığın kişilerden gelen FaceTime aramalarını engeller
  - Bilinen sızma yollarını tıkar

{{< alert level="critical" >}}

**Kilit Modu (Lockdown Mode) yüksek riskli siyasiler için zorunludur.** Ayarlar > Gizlilik ve Güvenlik > Kilit Modu'nu aç. Bu mod mesajlardaki çoğu eki, tanımadığın kişilerden gelen FaceTime aramalarını ve bilinen sızma yollarını engeller. Kilit Modu aktifken bile arada sırada (şüphelenmesen bile) telefonu kapatıp açmayı ihmal etme.

{{< /alert >}}
- **iPhone'da iMessage ve FaceTime'ı kapat:** iMessage, iOS'ta varsayılan olarak açık gelir ve Pegasus gibi yazılımların birincil sızma vektörüdür. Kaspersky GReAT ekibinin eski direktörü Costin Raiu'ya göre, iMessage'ı kapatmak Pegasus'a karşı en etkili önlemlerden biridir. Yüksek risk altındaki siyasiler bunu bir ödünleşim olarak kabul etmeli ve kapatmalıdır.
- **Alternatif tarayıcı kullan (Firefox Focus):** iOS'taki tüm tarayıcılar aynı WebKit motorunu kullansa da, bazı exploitler Firefox Focus gibi alternatif tarayıcılarda düzgün çalışmaz. Varsayılan tarayıcı yerine Firefox Focus tercih edilmeli.
- **Android: Google Play Koruması (Play Protect):** Ayarlar > Google > Güvenlik > Play Protect açık olmalı. Düzenli tarama yaptır.
- **Sıfırıncı gün açıklarına karşı en güçlü önlem:** İşletim sistemini güncel tutmak (Cihaz Güvenliği bölümü) ve iPhone'da Kilit Modu açmaktır. Bu yazılımların kullandığı açıkların çoğu, Apple ve Google'ın yayınladığı güncellemelerle kapatılır. Pek çok iOS exploit kiti zaten yamalanmış açıkları hedefler; güncellemeyi ertelersen riskin büyür.
- **Kaynağı belirsiz hiçbir dosyayı indirme:** Özellikle .apk (Android uygulama dosyası) ve bilinmeyen kaynaklardan gelen kurulum dosyaları. Bu dosyalar FinFisher gibi yazılımların en yaygın bulaşma yoludur.
- **Android'de "Bilinmeyen Kaynaklar" kapalı olmalı:** Ayarlar > Güvenlik > Bilinmeyen kaynaklardan uygulama yüklemeyi kapat. Sadece Google Play Store veya App Store'dan uygulama indirilmeli.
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
  - Kripto varlıklarla ödeme kabul eden, kayıt bilgisi gerektirmeyen VPN'ler tercih edilmeli
  - VPN uygulaması yerine WireGuard veya OpenVPN gibi açık kaynaklı araçlarla VPN profili kullanılmalı
  - Yeni değil, geçmişi olan köklü VPN sağlayıcıları seçilmeli
- **Ayda bir yedek al:** iPhone'da iTunes/Finder yedeklemesi ayda bir alınmalı. Şüphe doğarsa bir uzman bu yedekte Mobil Doğrulama Aracı (MVT) ile Pegasus ve benzeri yazılımların izini arayabilir. MVT uzmanlar içindir, kendi kendine teşhis için yapılmadı. Temiz çıkan sonuç da telefonun temiz olduğunu kanıtlamaz.
- **Sistem tanılama çalıştır ve harici diske yedekle:** iPhone'da Ses Yukarı + Ses Aşağı + Güç tuşuna aynı anda 1-1,5 saniye basıp bırakarak sistem tanılama (sysdiagnose) oluşturulur. Bu dosya, ileride forensik analiz gerektiğinde kanıt niteliği taşır. Harici bir diske kopyalanmalı.
- **Jailbreak kontrolü yapan uygulama kullan:** Saldırgan, tekrar tekrar kapat-aç nedeniyle usanmışsa sonunda kalıcılık (persistence) oluşturmak için cihazı jailbreak yapacaktır. Bu, saldırganın yakalanma olasılığının en yüksek olduğu andır. Jailbreak tespiti yapan bir uygulama kur.
- **İşletim sistemi değiştirmeyi düşün:** iOS kullanıyorsan bir süre Android'e, Android kullanıyorsan iOS'a geçmeyi düşün. Bazı tehdit aktörleri yalnızca belirli bir işletim sistemi için geliştirilmiş exploit sistemi satın alır. İşletim sistemi değiştirmek saldırganın planını bozar.
- **İkincil güvenli cihaz edin:** Yüksek risk altındaki siyasiler, GrapheneOS (güvenlikle sertleştirilmiş Android) çalıştıran ikincil bir cihaz edinmeli. İçine ön ödemeli SIM kart takılmalı veya yalnızca uçak modundayken kablosuz ağ (Wi-Fi) ve Tor ile bağlanılmalı. Telefon numarasına bağlı olmayan Session gibi mesajlaşma uygulamaları tercih edilmeli. Çünkü saldırgan telefon numaranı ele geçirirse WhatsApp, Signal, Telegram gibi tüm uygulamalardan seni hedefleyebilir.

{{< dodont >}}
+ Arada sırada telefonu kapatıp aç (şüphelenmesen bile)
+ iPhone Kilit Modu (Lockdown Mode) aç
+ İşletim sistemini güncel tut
+ Firefox Focus gibi alternatif tarayıcı kullan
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
3. **Temiz, başka bir cihazdan uzmana ulaş.** Gazeteci veya sivil toplum çalışanıysan [Access Now Dijital Güvenlik Yardım Hattı](https://www.accessnow.org/help/)'na (İngilizce yazabilirsin), değilsen güvenilir bir adli bilişim (digital forensics) uzmanına başvur. Suç duyurusu için Cumhuriyet Başsavcılığına git.
4. **Kapatma, yeniden başlatma ve yedek alma kararını uzmanla birlikte ver.** İnceleme için telefonun yedeği gerekebilir; kapatmak ise kanıt silebilir.
5. **Parolalarını temiz cihazdan değiştir,** tüm oturumları kapat.
6. **İnceleme bittikten sonra** uzmanın önerisiyle telefonu sıfırla veya değiştir. Eski yedekten uygulama ve ayar geri yükleme.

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

Eğer bir siyasetçinin telefonuna Pegasus, Predator veya benzeri üst düzey bir casus yazılım bulaştığı kesinleştiyse, o telefon artık **radyoaktif atıktır.** Sıradan temizlik yöntemleri yetmez. Bu adımlara uzman incelemesi bittikten sonra geç:

1. **Telefonu fiziksel olarak kullanımdan kaldır:** Fabrika ayarlarına döndürmek bile kesin çözüm olmayabilir. Predator gibi yazılımlar telefon kapatılıp açılsa bile cihazda kalıcı olabilir. Telefonu önce güvenilir bir adli bilişim laboratuvarına incelet. Kanıt alındıktan sonra uzmanın önerisiyle sıfırla veya imha et.
2. **SIM kartı değiştir:** Eski SIM kartı kullanımdan kaldır, operatörden yeni SIM kart çıkar.
3. **Yeni telefona eski yedekten hiçbir veri aktarma:** Özellikle eski uygulamalar, ayarlar ve sistem dosyaları yeni telefona kesinlikle taşınmamalı. Her şeye sıfırdan başlanmalı.
4. **Tüm hesap parolalarını değiştir:** Eski parolalar artık güvensiz. Yeni, güçlü ve benzersiz parolalar belirle.
5. **Mobil Doğrulama Aracı (MVT) taraması:** Uluslararası Af Örgütü'nün geliştirdiği açık kaynaklı Mobil Doğrulama Aracı (MVT - Mobile Verification Toolkit) ile telefonun yedeklemesi alınarak Pegasus, Predator ve benzeri yazılımların izi taranabilir. Bu tarama birinci adımdaki incelemenin parçasıdır. Sıfırlamadan önce güvenilir bir uzmana yaptır.

{{< accordion question="Spyware karşılaştırma tablosu" id="spyware-compare" >}}

<table>
<thead>
<tr><th>Yazılım</th><th>Üretici</th><th>Sızma Yöntemi</th><th>Kalıcılık</th><th>Kapsam</th></tr>
</thead>
<tbody>
<tr><td><strong>Pegasus</strong></td><td>NSO Group (İsrail)</td><td>Sıfır tıklama (zero-click)</td><td>Çoğunlukla RAM'de çalışır, kapat-aç ile silinebilir ama yeniden bulaşabilir</td><td>Fotoğraflar, mesajlar, konum, ortam dinleme</td></tr>
<tr><td><strong>Predator</strong></td><td>Cytrox / Intellexa</td><td>Tek tıklama (one-click)</td><td>Cihazda kalıcı olabilir</td><td>Mikrofon, kamera, mesajlar</td></tr>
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
