---
title: 'Casus Yazılım'
description: 'Casus yazılımlara karşı korunma yöntemleri, Android/iOS güvenlik ayarları ve mobil tehditler.'
lastmod: 2026-12-23
hero: '/img/hero/casus-yazilim.webp'
---

Telefonun geceleri ısınıyor. Şarjı su gibi bitiyor. Ekran kendi kendine açılıp kapanıyor. Tanımadığın mesaj izleri görüyorsun. İlk akla gelen: "Yazılım güncellemesi kötü çıktı" veya "Pil eskidi." Ama bazen cevap daha rahatsız edicidir: birisi telefonunun içinde. O sessizce oturuyor, yaptıklarını kaydediyor, duyduklarını dinliyor. Casus yazılımların belirtileri çoğu zaman masum sorunlara benzer. Ama birkaç işaret bir araya geldiğinde, şüphe etmek için yeterli sebebin var demektir.

{{< scenario label="Senaryo: Telefonum garip davranıyor" >}}
<strong>"Telefonum garip davranıyor."</strong> Geceleri sıcak, şarjın su gibi bitiyor, ekran kendi kendine açılıyor ve bazen tanımadığın mesaj izleri görüyorsun. Birisi telefonuna sızdı mı, yoksa sadece eski bir pil mi? Bu bölümde farkı nasıl anlayacağını öğreneceksin.
{{< /scenario >}}

Telefonda casus yazılım olduğunu gösteren tek bir kesin kanıt yoktur. Ama birkaç belirti bir araya gelirse ciddi şüphe duyman gerekir. Aşağıdaki tablo en yaygın belirtileri ve arkasında ne olabileceğini özetliyor.

**Hızlı ipucu:** 10 saniyede yap: Telefonunun pil kullanımına bak. Ayarlar > Pil. En çok pili hangi uygulama harcıyor? Tanımadığın bir uygulama varsa bu bir uyarı işaretidir.

## 26.1 Hızlı Teşhis: Belirti Tablosu

<table>
<caption>Casus yazılım belirtileri ve açıklamaları</caption>
<thead>
<tr>
  <th scope="col">Belirti</th>
  <th scope="col">Ne Oluyor</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Aşırı ısınma</strong></td>
  <td>Hiç dokunmamışken telefon sıcak. Arkada bir yazılım mikrofonu dinliyor, konum gönderiyor veya ekran görüntüsü alıyor olabilir.</td>
</tr>
<tr>
  <td><strong>Batarya hızlı bitiyor</strong></td>
  <td>Şarjın su gibi gidiyorsa ve yoğun kullanmadıysan, arkada sürekli çalışan bir şey olabilir.</td>
</tr>
<tr>
  <td><strong>Ekran kendi kendine açılıyor</strong></td>
  <td>Kilit ekranı durup dururken açılıyorsa uzaktan bir kumanda etkin olabilir.</td>
</tr>
<tr>
  <td><strong>Kamera veya mikrofon ışığı yanıp sönüyor</strong></td>
  <td>Yeşil veya turuncu nokta sen bir şey yapmazken yanıyorsa kamera ya da mikrofon arka planda aktif.</td>
</tr>
<tr>
  <td><strong>İnternet kotası hızlı eriyor</strong></td>
  <td>Casus yazılım (spyware) topladığı verileri kendi sunucusuna yükler. Veri kullanım ayarlarını kontrol et.</td>
</tr>
<tr>
  <td><strong>Telefon yavaşlıyor, takılıyor</strong></td>
  <td>Klavyede harfler arkadan geliyorsa, uygulamalar donuyorsa bir klavye kaydedici (keylogger) her parolanı kaydediyor olabilir. Klavye kaydediciler yüklü olarak kalabileceği gibi, hiç iz bırakmadan yalnızca bellekte (RAM) çalışan taşınabilir (portable) versiyonları da vardır.</td>
</tr>
<tr>
  <td><strong>Bilgisayarda fare tıklamalarında ekran titremesi</strong></td>
  <td>Ekran görüntüsü kaydedici (screenlogger) aktif olabilir. Bu tür yazılımlar fareyle her tıklamada ekran görüntüsü alır. Özellikle bankaların sanal klavyelerine tıkladığın yerleri kaydetmek için kullanılır.</td>
</tr>
<tr>
  <td><strong>Kapat aç sonrası da tuhaf davranıyor</strong></td>
  <td>Bazı casus yazılımlar telefon kapatılıp açılsa bile cihazda kalıcı (persistent) olabilir. Bazıları ise kapatınca silinir ama telefona yeniden bulaştırılabilir. Sorun tekrar ediyorsa üst düzey casus yazılım şüphesi var.</td>
</tr>
<tr>
  <td><strong>Bilinmeyen mesajlar ve aramalar</strong></td>
  <td>WhatsApp'tan açmadığın halde arama kaydında tanımadığın numaralar varsa, veya gelen kutusunda silinmiş garip mesaj izleri varsa, sıfır tıklama (zero-click) saldırısı gerçekleşmiş olabilir.</td>
</tr>
</tbody>
</table>

**Bu belirtilerin üç veya daha fazlası bir arada görülüyorsa** casus yazılım ihtimalini ciddiye al. Ama bu belirtiler eski pil veya hatalı bir güncellemeden de kaynaklanabilir. Aşağıdaki kontroller sana fikir verir. Hedefli bir saldırıdan şüpheleniyorsan hiçbir şeyi silmeden önce 26.3 bölümüne geç.

## 26.2 Kendi Kendine Kontrol

{{< alert level="critical" >}}**Seni izleyen eşin, eski sevgilin veya aynı evde yaşadığın biri olabilirse buradan başlama.** Bu telefonda ne aradığını, neyi değiştirdiğini veya sildiğini görebilir. Onun hiç dokunmadığı bir cihaz bul ve hiçbir şeyi kontrol etmeden, değiştirmeden önce destek al: ALO 183, tehlikedeysen 112. Adım adım plan: [Eşin veya Eski Sevgilin Seni Takip Ediyorsa](/tr/takip-edilmek/){{< /alert >}}

Belirtileri fark ettikten sonra telefonunu detaylıca incele. Menü adları marka ve sürüme göre biraz değişir. Bulamazsan Ayarlar'ın üstündeki arama kutusunu kullan. Hem Android hem iPhone için adımlar aşağıda.

### Android

1. **Ayarlar > Uygulamalar** listesini aç. Tanımadığın, isimsiz veya garip ikonlu uygulamalar var mı bak.
2. **Ayarlar > Güvenlik > Cihaz yöneticileri** (veya Cihaz yönetimi) bölümüne gir. Burada tanımadığın bir yönetici uygulaması listeleniyorsa casus yazılım kendine özel yetki almış olabilir.
3. **Ayarlar > Uygulamalar > Özel erişim > Tüm dosyalara erişim** kısmını kontrol et. Sonra hangi uygulamaların **Erişilebilirlik** izni olduğuna bak: takip yazılımları bu izni çok kullanır. Şüpheli bir uygulama varsa ekranı başka bir cihazla fotoğrafla ve not et.
4. **Veri kullanımı** ayarlarını aç. Hangi uygulama ne kadar veri tüketiyor listele. Beklenmeyen yüksek veri tüketimi olan uygulamaları not al.
5. **Google Play Protect**'in açık olduğundan emin ol. Play Store'u aç, profil resmine dokun, Play Protect'i seç ve cihazı tara.
6. **Bildirim geçmişi**ni kontrol et. Silinmiş veya gizlenmiş bildirimler var mı bak.

### iPhone

1. **Ayarlar > Gizlilik ve Güvenlik > Uygulama Gizlilik Raporu**'nu aç. Hangi uygulama ne zaman sensörlere, kameraya veya mikrofona erişmiş detaylıca gör.
2. **Ayarlar > Genel > VPN ve Cihaz Yönetimi** kısmına gir. Tanımadığın bir yapılandırma profili varsa casus yazılım göstergesi olabilir.
3. **Ayarlar > Pil** bölümünde son 24 saat ve 10 günlük pil kullanımını incele. Beklenmeyen yüksek tüketim kaynağını ara.
4. **Ayarlar > Gizlilik ve Güvenlik > Güvenlik Denetimi** (Safety Check) ekranında bilgilerini kimlerin ve hangi uygulamaların görebildiğine bak. Bir paylaşımı kapatırsan karşı tarafın bunu fark edebileceğini unutma.
5. Aynı menüdeki **Analitik ve İyileştirmeler** kayıtlarını bir uzman için sakla. Uzman değilsen bunları okumak zordur.
6. iOS güncellemesinin en son sürümde olduğundan emin ol. Apple güvenlik yamalarını düzenli olarak yayımlar. Ama ciddi bir casus yazılım şüphen varsa güncellemeden önce uzmana danış: kanıt kaybolabilir.

{{< accordion question="Telefonda casus yazılım taraması yapan bir uygulama kullanabilir miyim?" id="tarama-uygulamasi" >}}
Evet ama dikkatli ol. Malwarebytes, Certo ve benzeri uygulamalar temel bir tarama yapabilir. Ancak Pegasus ve Predator gibi üst düzey casus yazılımlar bu taramalardan gizlenmek için tasarlanır. Güvenilir bir tarama sonucu "temiz" çıktığında bile %100 güvende olduğun anlamına gelmez. Ciddi bir şüphen varsa [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/) bölümündeki protokole geç.
{{< /accordion >}}

{{< accordion question="Eşim veya partnerim casus yazılım yükleyebilir mi?" id="yakin-cevresi" >}}
Maalesef evet. "Stalkerware" (takip yazılımı) adı verilen bu casus yazılımlar, yakın çevreden birinin fiziksel erişimle telefonuna yüklediği yazılımlardır. İlişki kontrolü veya şüphe amacıyla kullanılır. Bu tür yazılımlar genellikle "Sistem Servisi" gibi masum isimlerle gizlenir. Ekran kilidini bilen veya Apple ya da Google hesabını seninle paylaşan birinin uygulamaya ihtiyacı bile olmayabilir. Eğer telefonuna fiziksel erişimi olan biri varsa ve yukarıdaki belirtileri görüyorsan, bu ihtimali de göz önünde bulundur. Uygulamayı hemen kaldırma: takip eden kişi bunu fark edip sana zarar verebilir. Önce kendi güvenliğini planla, güvendiğin birinden başka bir telefonla destek iste. Tehlikedeysen 112'yi ara. Adım adım plan: [Eşin veya Eski Sevgilin Seni Takip Ediyorsa](/tr/takip-edilmek/)
{{< /accordion >}}

## 26.3 Şüphelendiğinde Ne Yapma

{{< alert level="warning" >}}Fabrika ayarlarına dönme düğmesine hemen basma. Fabrika ayarlarına dönmek birçok casus yazılımı temizleyebilir ama üst düzey yazılımlarda (Pegasus, Predator, Paragon) tek başına güvence vermez. Ayrıca kanıtları yok eder. Aynı nedenle uygulama silme ve güncelleme de yapma. Önce kanıtları koru, sonra harekete geç.{{< /alert >}}

Casus yazılımdan şüphelendiğinde izlemen gereken adımlar:

1. **Panik yapma, sakin davran.** Aceleyle verilen kararlar çoğu zaman yanlış çıkar.
2. **O telefonda hassas iş yapmayı bırak.** Hassas konuşma, yazışma ve bankacılık işlemi yapma. Telefonu toplantı odasından ve hassas ortamlardan uzak tut.
3. **Kanıtları koru.** Uygulama silme, güncelleme yapma, fabrika ayarlarına dönme. Pil ve veri kullanım ekranlarını, şüpheli uygulama listesini başka bir cihazla fotoğrafla.
4. **Temiz, başka bir cihazdan uzmana ulaş.** Gazeteci veya sivil toplum çalışanıysan [Access Now Dijital Güvenlik Yardım Hattı](https://www.accessnow.org/help/)'na, değilsen güvenilir bir adli bilişim (digital forensics) uzmanına başvur. Telefonu kapatma, yeniden başlatma ve yedek alma kararını uzmanla birlikte ver.
5. **Parolalarını temiz cihazdan değiştir.** Şüphelendiğin telefondan giriş yapma. Önce e-posta ve banka hesaplarını hallet, tüm oturumları kapat, iki adımlı doğrulamayı (two-factor authentication, 2FA) aç. Şüphelendiğin kişi eşin veya aynı evde yaşadığın biriyse önce güvenlik planı yap: ani değişiklikler ona bildiğini belli eder.
6. **Casus Yazılım Teşhis bölümüne geç.** Üst düzey casus yazılım (Pegasus, Predator) şüphesi varsa [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/) bölümündeki "Sızıldığından Şüpheleniyorsan" protokolünü uygula.

{{< dodont >}}
+ Şüpheli uygulama listesini başka bir cihazla fotoğrafla
+ Pil ve veri kullanım ekranlarını da aynı şekilde kaydet
+ E-posta ve banka parolalarını güvenilir başka cihazdan değiştir
+ İki adımlı doğrulamanın açık olduğundan emin ol
+ Temiz bir cihazdan uzmana ulaş, sonraki adımlara onunla karar ver
- Uygulama silme, güncelleme yapma, fabrika ayarlarına dönme: kanıt kaybolur
- Parolalarını şüpheli telefondan değiştirme
- "Casus yazılım temizleyici" uygulamalara güvenip yükleme
- Şüpheni o telefondan yazma, o telefonun yanında konuşma
{{< /dodont >}}

{{< checklist title="Casus Yazılım Şüphesi Kontrol Listesi" >}}
- Pil kullanımı kontrol edildi (beklenmeyen hızlı tüketim var mı?)
- Veri kullanımı kontrol edildi (şüpheli yüksek tüketim var mı?)
- Şüpheli uygulama listesi kontrol edildi
- Arka planda çalışan uygulamalar kontrol edildi
- Son yüklenen uygulamalar kontrol edildi
- Profil yönetimi kontrol edildi (iPhone: Ayarlar > Genel > VPN ve Cihaz Yönetimi)
{{< /checklist >}}

**Gerçek olay:** 2016'da Birleşik Arap Emirlikleri'nde yaşayan insan hakları aktivisti Ahmed Mansoor, iPhone'una bağlantı içeren iki SMS aldı. Mesajlar, hapishanelerdeki işkenceyle ilgili "yeni sırlar" vaat ediyordu. Mansoor bağlantıya tıklamadı, mesajları Citizen Lab araştırmacılarına iletti. İncelemede, bağlantının telefona Pegasus casus yazılımını kuracak bir açık zincirine gittiği ortaya çıktı. Apple bu açıkları kapatan bir güncelleme yayımladı. Ders açık: şüpheli bağlantıya tıklama, bir uzmana ilet.

**Nasıl çalışır:** Casus yazılım önce hedefin telefonuna bir şekilde yüklenir: sahte bir uygulama, oltalama (phishing) linki veya sıfır tıklama açığı ile. Yüklendikten sonra ekran görüntüleri, mesajlar, arama kayıtları, konum verisi ve mikrofon kayıtları sürekli toplanır. Toplanan veriler sıkıştırılarak arka planda saldırganın sunucusuna gönderilir, kurban hiçbir şey fark etmez. Bu yüzden ilk bakılacak yerlerden biri veri kullanımıdır. Ama üst düzey casus yazılım o kadar az veri gönderir ki orada göremeyebilirsin.

**Benzetme:** Casus yazılım, evine gizlice giren bir misafir gibidir. Sen evde olduğunu sanırsın ama o, sen yokken gelip gitmiştir. Tek farkı: o misafir hâlâ içeride.

## İlgili Bölümler

- [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Haftalık Kontrol](/tr/haftalik-kontrol/)
- [Sosyal Mühendislik](/tr/sosyal-muhendislik/)
- [Emanet Güvenliği](/tr/emanet-guvenligi/)
- [Virüs ve Kötü Amaçlı Yazılımlar](/tr/virus-ve-kotu-amacli-yazilimlar/)
- [Çocukların Dijital Güvenliği](/tr/cocuk-dijital-guvenlik/)
- [Seyahat ve Sınır Güvenliği](/tr/seyahat-sinir/)
- [Eşin veya Eski Sevgilin Seni Takip Ediyorsa](/tr/takip-edilmek/)
