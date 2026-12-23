---
title: 'Yedekleme ve Veri Kurtarma'
description: 'Veri yedekleme yöntemleri, 3-2-1 kuralı, bulut ve fiziksel yedek, veri kurtarma ve geri yükleme.'
lastmod: 2026-12-23
hero: '/img/hero/yedekleme-ve-veri-kurtarma.webp'
---

Telefonun bir sabah açılmıyor. Ekran karardı, siyah bir levha gibi duruyor. Ya da bir mesaj geldi: "Dosyalarına erişim engellendi, 500 dolar Bitcoin gönder." Belki de telefonunu düşürdün, cam kırıldı, bir daha açılmadı. O an aklına gelen ilk şey: "Fotoğraflarım, mesajlarım, notlarım, rehberim... Hepsi gitti mi?"

Evet, hepsi gidebilir. Ama gitmek zorunda değil. Çalışan bir yedeğin varsa kaybettiğin yalnızca bir telefon olur. Yedekleme, dijital hayatının sigortasıdır. Bir kere kurarsın, unutursun. Değerini ancak kaza olunca anlarsın.

**Özlü kural:** Yedeği olmayan veri, kaybolmayı bekleyen veridir.

## 19.1 3-2-1 Yedekleme Kuralı

- **Kural:** 3 kopya, 2 farklı ortam, 1 kopya farklı konumda.
- **Nasıl:** Verinin 3 kopyası olsun (1 orijinal + 2 yedek). Bu kopyalar 2 farklı ortamda bulunsun (örneğin telefon + bilgisayar + harici disk). Ve 1 kopya fiziksel olarak farklı bir yerde olsun (örneğin bulut).
- **Örnek:** Telefonundaki fotoğrafların:
  1. Telefonunda (orijinal)
  2. Bilgisayarında (1. yedek - farklı ortam)
  3. Bulutta (2. yedek - farklı konum)

{{< dodont >}}
+ [en iyisi] 3-2-1 kuralını uygula: 3 kopya, 2 ortam, 1 farklı konum
+ Haftada bir otomatik yedekleme ayarla
+ Yedeklerin çalıştığını ayda bir kontrol et
+ Yedekleri şifreli tut (parola veya şifreleme ile)
- Verilerini yalnızca telefonda tutma
- Yedeklemeyi "bir gün yaparım" diye erteleme
{{< /dodont >}}

## 19.2 Telefon Yedekleme Yöntemleri

### iPhone Yedekleme

- **iCloud Yedekleme:** Ayarlar > [Adın] > iCloud > iCloud Yedekleme > Aç. Otomatik yedek alır. Kolay ama bulut riski var: hesabın ele geçirilirse yedeğine de ulaşabilirler. Daha sağlamını istersen iCloud ayarlarında "Gelişmiş Veri Koruma"yı aç: yedeklerini senden başkası açamaz. Ama kurtarma yöntemlerini kaybedersen Apple da yardım edemez.
- **Bilgisayara Yedekleme (Finder/iTunes):** Telefonu bilgisayara bağla, Finder'da telefonu seç, "Bu bilgisayara yedekle" seç. "Yerel yedeklemeyi şifrele" seçeneğini işaretle. En güvenlisi budur. Parolayı kaybetme: onsuz yedek açılmaz.

### Android Yedekleme

- **Google Yedekleme:** Ayarlar > Google > Tüm hizmetler > Yedekleme > Aç. Uygulama verileri, arama kayıtları, rehber, mesajlar ve ayarlar yedeklenir.
- **Google Fotoğraflar:** Fotoğrafların otomatik olarak buluta yedeklenir.
- **Harici Diske Yedekleme:** Telefonu bilgisayara bağla, dosyaları kopyala. Disk şifreliyse en güvenli yöntem budur.

{{< alert level="warning" >}}
Bulut yedekleme pratiktir ama risklidir. Hesabın ele geçirilirse tüm yedeğin sızabilir. Kamu görevlileri ve siyasetçiler için fiziksel, şifreli harici diske yedekleme daha güvenlidir.
{{< /alert >}}

## 19.3 Yedekleme Yöntemleri Karşılaştırması

<table>
<caption>Yedekleme ve Veri Kurtarma — Özet Tablo</caption>
<thead>
<tr><th scope="col">Yöntem</th><th scope="col">Kolaylık</th><th scope="col">Güvenlik</th><th scope="col">Risk</th></tr>
</thead>
<tbody>
<tr><td>iCloud yedekleme</td><td>Otomatik, kolay</td><td>Orta</td><td>Hesap ele geçirilirse arşiv sızar</td></tr>
<tr><td>iTunes/Finder yedekleme</td><td>Manuel işlem</td><td>Yüksek</td><td>Parola koymak şart</td></tr>
<tr><td>Google yedekleme</td><td>Otomatik</td><td>Orta</td><td>Google hesabına bağlı</td></tr>
<tr><td>Harici disk</td><td>Manuel</td><td>Çok yüksek (şifreliyse)</td><td>Kaybolabilir, çalınabilir, bozulabilir</td></tr>
<tr><td>Bulut (şifreli)</td><td>Karmaşık</td><td>Yüksek</td><td>Doğru araç gerek (Cryptomator)</td></tr>
</tbody>
</table>

## 19.4 Bilgisayar Yedekleme

- **Windows:** Başlat menüsünde "Dosya Geçmişi" diye ara, harici diski seç ve aç. Veya harici diske manuel kopyala.
- **Mac:** Time Machine ile harici diske düzenli yedekleme. Sistem Ayarları > Genel > Time Machine'den yedekleme diskini ekle, şifreleme seçeneğini işaretle.
- **Kural:** Bilgisayar yedeğini de şifrele. Şifresiz harici disk bulan herkes verilerine erişebilir.

## 19.5 Yedek Testi ve Geri Yükleme

- **Kural:** Yedek aldığını sanmak yetmez. Yedek bozuksa hiçbir işe yaramaz.
- **Yap:** Ayda bir yedeğin gerçekten çalıştığını kontrol et. Rastgele bir dosyayı yedekten geri yüklemeyi dene.
- **Yapma:** "Yedek aldım, tamam" deyip kontrol etmeden bırakma. Boş yedek, yedek değildir.

{{< scenario label="Senaryo: Telefonun Düştü ve Açılmıyor" >}}
Telefonun elinden kaydı, yere düştü. Ekran kırıldı, telefon açılmıyor. İçeride bir senelik fotoğrafların, çocuğunun ilk adımları, o anılar... Ama sen düzenli yedek alıyordun. Yeni telefon aldın, iCloud/Google yedeğinden geri yükledin. Tüm fotoğrafların, rehberin, mesajların geri geldi. O an "iyi ki yedeklemişim" diyorsun. İşte yedekleme böyle bir şey: kaza olana kadar kıymetini bilmezsin.
{{< /scenario >}}

## 19.6 Veri Kurtarma Araçları

- **Silinen dosyalar:** Cihazı kullanmayı hemen bırak. Birçok diskte silinen dosya, üzerine yeni veri yazılana kadar durur. Yeni telefonlarda ve SSD'lerde bu süre çok kısa olabilir, buna güvenme.
- **Android:** Önce Google Fotoğraflar'ın veya Galeri'nin çöp kutusuna bak. DiskDigger gibi uygulamalar silinen bazı fotoğrafları kurtarabilir. Köklenmemiş telefonda sonuç sınırlıdır; sırf bunun için telefonunu kökleme.
- **iPhone:** Silinen fotoğraflar "Son Silinenler" albümünde 30 gün kalır.
- **Bilgisayar:** Önce Çöp Kutusu'na, sonra bulut hizmetinin çöp klasörüne bak. Olmazsa Recuva (Windows) veya TestDisk ve PhotoRec bazı dosyaları kurtarabilir. Programı, kurtarmaya çalıştığın diske değil başka bir diske kur.
- **Kural:** Veri gerçekten önemliyse kendin denemeyi bırak, veri kurtarma firmasına git. Çok pahalı olabilir, önce fiyatı sor.

**Benzetme:** Yedekleme, bir kitabın fotokopisini çekip ayrı bir yerde saklamak gibidir. Kitap yanarsa, ıslanırsa veya kaybolursa fotokopiden tekrar başabilirsin. Fotokopi yoksa kitap gerçekten kaybolur.

{{< checklist title="Yedekleme Kontrol Listesi" >}}
- Telefonun otomatik bulut yedeklemesi açık
- Önemli fotoğraflar bilgisayara kopyalandı
- Harici disk şifreli
- Yedek ayda bir test edildi (geri yükleme denendi)
- 3-2-1 kuralı uygulandı (3 kopya, 2 ortam, 1 farklı konum)
- Bilgisayarda Time Machine / Dosya Geçmişi aktif
- Fidye yazılımına karşı çevrimdışı yedek var
- Bulut hesabı iki adımlı doğrulamalı
{{< /checklist >}}

{{< accordion question="Bulut yedek mi, harici disk yedek mi daha güvenli?" id="bulut-vs-disk" >}}
İkisinin de farklı riskleri var. Bulut kolay ama hesabın ele geçirilirse tüm yedeğin sızar. Harici disk güvenli ama fiziksel olarak çalınabilir veya bozulabilir. En iyisi her ikisi: önemli verilerini hem şifreli harici diske hem de buluta yedekle. Kamu görevlisi veya siyasetçiysen, bulut yerine fiziksel şifreli harici disk öncelikli olsun. Bulut yedeğinde mutlaka iki adımlı doğrulama (two-factor authentication, 2FA) kullan.
{{< /accordion >}}

{{< accordion question="Fidye yazılımı yedeğimi de şifreler mi?" id="fidye-yedek" >}}
Yedeklerin aynı bilgisayarda veya sürekli bağlı bir harici diskteyse, evet. Fidye yazılımı (ransomware) bağlı tüm sürücüleri şifreler. Bundan korunmak için: 1) Yedek diskin kullanmadığın zaman bilgisayardan ayrı olsun. 2) Bulut yedeklemeyi de kullan ama farklı bir hesapla ve sürüm geçmişi açık olsun (eski kopyaya dönebilmek için). 3) Çevrimdışı yedek her zaman en güvenli seçenektir. Saldırgan ulaşamadığı yedeğe dokunamaz.
{{< /accordion >}}

## İlgili Bölümler

- [Güvenli Silme ve Cihaz Devri](/tr/guvenli-silme/)
- [Çalıntı veya Kayıp Telefon](/tr/calinti-kayip/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Haftalık Kontrol Listesi](/tr/haftalik-kontrol/)
- [Virüs ve Kötü Amaçlı Yazılımlar](/tr/virus-ve-kotu-amacli-yazilimlar/)
- [Esnaf ve Küçük İşletme İçin Güvenlik](/tr/kucuk-isletme/)
