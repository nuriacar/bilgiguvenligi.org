---
title: 'Eklenti ve Uygulama İzinleri'
description: 'Uygulama izinleri, Android/iOS gizlilik ayarları, eklenti güvenliği, sideload riskleri ve izin denetimi.'
lastmod: 2026-12-23
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

Bir uygulama indirdin. Yüklerken "Bu uygulama kamerana, rehberine, konumuna, mikrofona ve fotoğraflarına erişmek istiyor" yazıyor. Ne yapıyorsun? "Kabul et" diyorsun. Çünkü kullanmak istiyorsun, başka seçeneğin yok gibi geliyor. Oysa var. Her uygulamanın her şeye erişmesi gerekmez. Bir fener uygulaması neden rehberine baksın? Bir oyun neden mikrofona erişsin? Bir duvar kağıdı uygulaması neden konumunu bilsin?

Uygulama izinleri, cihazının kapılarıdır. Her uygulamaya tüm kapıları açarsan, hangisinin içeri kötü bir şey soktuğunu bilemezsin.

**Özlü kural:** Bir uygulamanın ne istediğini ve neden istediğini bilmiyorsan, izin verme.

## 10.1 İzin Nedir, Neden Önemlidir?

- **Ne demek:** Uygulama izni, bir uygulamanın telefonunun belirli bir özelliğine erişmesine izin vermektir. Kamera, mikrofon, konum, rehber, fotoğraflar, SMS, arama kaydı...
- **Neden önemli:** Zararsız görünen bir uygulama, gizlice kameranı açıp seni izleyebilir, konumunu takip edebilir, rehberindeki herkesi toplayabilir.
- **Kural:** En az yetki (least privilege) ilkesi: bir uygulama ne kadar az yetkiye sahipse o kadar güvenli.

## 10.2 Android Uygulama İzinleri

- **Nereden bakılır:** Ayarlar > Uygulamalar > [Uygulama adı] > İzinler. Hepsini türüne göre görmek için gizlilik ayarlarındaki İzin yöneticisi'ni aç. Menü adları markaya göre biraz değişir.
- **Nasıl kontrol edilir:**
  - Her uygulamanın izin listesine gir
  - "Yalnızca uygulamayı kullanırken izin ver" veya "Her zaman sor" seçeneğini tercih et
  - Gereksiz izinleri "Reddet" veya "İzin verme"
- **Dikkat edilecek izinler:** Kamera, mikrofon, konum, rehber, SMS, arama kaydı, telefon ve erişilebilirlik. Erişilebilirlik izni alan uygulama ekranını okuyabilir, senin yerine dokunabilir; sahte banka uygulamaları en çok bunu ister.

{{< alert level="warning" >}}
Bir uygulama sürekli arka planda konumunu takip ediyorsa bu şüphelidir. İzin yöneticisi'nde Konum'a gir, hangi uygulamalara "her zaman" izin verdiğine bak. Buna çok az uygulamanın ihtiyacı vardır: aile konumu veya cihaz bulma uygulaması olabilir, oyun veya alışveriş uygulaması olamaz.
{{< /alert >}}

## 10.3 iPhone (iOS) Uygulama İzinleri

- **Nereden bakılır:** Ayarlar > Gizlilik ve Güvenlik
- **Her izin türü ayrı listelenir:** Konum, Kamera, Mikrofon, Fotoğraflar, Rehber, Bluetooth, Yerel Ağ...
- **Konum ayarı:** Bir uygulamanın konumuna erişmesi için "Uygulamayı Kullanırken" seçeneğini tercih et, "Her Zaman" seçme.
- **Fotoğraflar ayarı:** "Sınırlı Erişim" seçeneği ile sadece belirli fotoğrafları paylaş, tüm arşivini değil.
- **Kamera/Mikrofon:** Bir uygulama kamerayı kullanırken ekranın üstünde yeşil, yalnızca mikrofonu kullanırken turuncu nokta yanar. Beklemediğin anda nokta görürsen Denetim Merkezi'ni aç, hangi uygulama olduğu orada yazar.

{{< dodont >}}
+ [asgari] Her uygulamanın izinlerini düzenli kontrol et
+ Konum için "Kullanırken" seçeneğini tercih et
+ Sadece gerekli izinlere izin ver
+ [en iyisi] Fotoğraflar için "Sınırlı Erişim" kullan
- Tüm izinleri açıp kullanmaya başlama
- Her uygulamaya arka plan konum izni verme
- Bilinmeyen kaynaklardan uygulama yükleme
{{< /dodont >}}

## 10.4 Hangi İzinler Riskli?

<table>
<caption>Eklenti ve Uygulama İzinleri — Özet Tablo</caption>
<thead>
<tr><th scope="col">İzin</th><th scope="col">Risk</th><th scope="col">Ne Zaman Verilmeli</th></tr>
</thead>
<tbody>
<tr><td>KAMERA</td><td>Uygulama gizlice fotoğraf/video çekebilir</td><td>Sadece fotoğraf/video çeken uygulamalar (Instagram, WhatsApp, Kamera)</td></tr>
<tr><td>MİKROFON</td><td>Uygulama konuşmalarını kaydedebilir</td><td>Sadece sesli arama/mesaj uygulamaları (WhatsApp, Signal, Ses Kaydedici)</td></tr>
<tr><td>KONUM</td><td>Uygulama her an nerede olduğunu bilir</td><td>Sadece harita/navigasyon için, "Her zaman" değil "Kullanırken"</td></tr>
<tr><td>REHBER</td><td>Uygulama tüm kişi listeni toplar</td><td>Sadece mesajlaşma uygulamaları (WhatsApp, Signal)</td></tr>
<tr><td>FOTOĞRAFLAR</td><td>Tüm fotoğraflarına erişebilir</td><td>"Sınırlı erişim" ile, tüm arşiv değil</td></tr>
<tr><td>SMS</td><td>Giriş kodların dahil mesajlarını okuyabilir</td><td>Mesaj uygulaman dışında neredeyse hiçbir zaman</td></tr>
</tbody>
</table>

## 10.5 Bilinmeyen Kaynaklardan Uygulama Yükleme (Sideload)

- **Kural:** Sadece resmi uygulama mağazalarından (App Store, Google Play) uygulama indir.
- **Neden:** Resmi mağazalar uygulamaları güvenlik taramasından geçirir. Kusursuz değiller, ama bir siteden veya mesajdan gelen dosyayı hiç kimse denetlememiş olabilir.
- **Android:** "Bilinmeyen kaynaklar" ayarını kapalı tut. Bir uygulamayı APK (Android kurulum dosyası, İng. Android Package) dosyası olarak indirip kurmak çok risklidir. Sahte banka ve kargo uygulamaları tam da böyle yayılır.
- **iPhone:** Sadece App Store'dan indir. "Kurumsal Uygulama" profillerine dikkat et; biri seni bilmediğin bir profili yüklemeye ikna ediyorsa bu bir saldırı olabilir.

## 10.6 Tarayıcı Eklentileri (Uzantılar) İzinleri

Tarayıcı eklentileri de birer uygulamadır. Onların da izinleri vardır:
- **Yap:** Eklenti yüklemeden önce hangi izinleri istediğini oku. "Tüm sitelerdeki verilerine eriş" istiyorsa şüphelen. Reklam engelleyici veya parola yöneticisi bunu haklı olarak ister, duvar kağıdı veya kupon eklentisi istemez.
- **Yapma:** Az bilinen eklentilere "Okuma ve değiştirme" izni verme.
- **Yap:** Kullanmadığın eklentileri kaldır. Eklenti sayısını az tut.

## 10.7 Yeni Uygulama Yükleme Kontrol Listesi

{{< checklist title="Yeni Uygulama Yükleme Kontrol Listesi" >}}
- Uygulama resmi mağazadan indiriliyor mu?
- Geliştirici adı güvenilir mi?
- İndirme sayısı yüksek mi (10.000+)?
- Yorumlar inandırıcı mı? (Hepsi 5 yıldız ve bozuk Türkçeyse bot olabilir)
- Uygulama hangi izinleri istiyor, mantıklı mı?
- Kamera, mikrofon, konum izinleri gerçekten gerekli mi?
{{< /checklist >}}

**Örnek senaryo:** Çok indirilen bir "fener" uygulaması, kullanıcıların konumunu, rehberini ve cihaz bilgilerini toplayıp reklam şirketlerine satar. Kimse bir fenerin neden rehber izni istediğini sormaz. Uygulama mağazadan kaldırılır ama veriler çoktan gitmiştir. Ders: küçük bir uygulama büyük bir veri hırsızı olabilir.

**Benzetme:** Uygulama izinleri, evine gelen bir misafire verdiğin yetkiler gibidir. Birine evinin anahtarını verirsen her an gelebilir. Birine sadece zili çalmasına izin verirsen sadece kapıda durur. Her uygulamaya evinin anahtarını verme.

{{< scenario label="Senaryo: El Feneri Uygulaması" >}}
Telefonuna bir el feneri uygulaması indirdin. Kurarken "Kamera, rehber, konum ve mikrofon erişimi istiyor" uyarısı çıktı. "Kabul et" dedin, çünkü feneri kullanmak istiyordun. Oysa bir fener uygulamasının bunların hiçbirine ihtiyacı yok, güncel telefonlarda ışığı yakmak için kamera izni bile gerekmez. Rehberine neden baksın? Konumunu neden bilsin? Uygulama arka planda rehberini alıp bir sunucuya gönderiyor, senin haberin olmadan. Ayarlara gir, izinlerin hepsini kapat. Daha iyisi uygulamayı sil: telefonunun kendi feneri var. Gereksiz izin isteyen uygulama, şüpheye değer.
{{< /scenario >}}

{{< accordion question="Bir uygulamanın izinlerini nasıl geri alırım?" id="izin-geri-al" >}}
Ayarlar > Uygulamalar > [Uygulama adı] > İzinler yolunu izle (iPhone'da Ayarlar > Uygulamalar > [Uygulama adı] veya Ayarlar > Gizlilik ve Güvenlik). Oradan her izni tek tek kapatabilir veya "Yalnızca uygulamayı kullanırken izin ver" seçeneğine geçebilirsin. Bir izni kapatınca uygulamanın bir özelliği çalışmazsa, o iznin gerçekten gerekli olup olmadığını düşün. Fener uygulaması rehber izni olmadan da çalışmalıdır. Çalışmıyorsa izin başka bir amaca hizmet ediyordur; uygulamayı sil.
{{< /accordion >}}

{{< accordion question="Tarayıcı eklentilerini nasıl denetlerim?" id="eklenti-denetim" >}}
Chrome'da `chrome://extensions`, Firefox'ta `about:addons` adresine git. Yüklü tüm eklentileri görürsün. Her eklentinin hangi izinleri istediğini kontrol et. "Tüm sitelerdeki verilerime eriş" isteyen bir eklenti, gördüğün her şeyi okuyabilir: banka parolan, mesajların, e-posta içeriğin. Kullanmadığın eklentiyi kaldır. Eklenti sayın ne kadar azsa o kadar güvendesin.
{{< /accordion >}}

{{< accordion question="Bir uygulama çok fazla izin istiyorsa ne yapayım?" id="fazla-izin" >}}
İzinleri reddet. Uygulama çalışmak için o izinlere gerçekten ihtiyaç duyuyorsa, neden ihtiyaç duyduğunu açıkça belirtir. Açıklama yoksa veya mantıksızsa, uygulama yerine alternatif ara. Android'de her bir izni tek tek kapatabilirsin. iOS'ta "Ayarlar > Gizlilik ve Güvenlik" üzerinden kontrol et.
{{< /accordion >}}

{{< accordion question="Tarayıcı eklentilerinde nelere dikkat etmeliyim?" id="eklenti-guvenlik" >}}
Sadece tanınmış geliştiricilerin eklentilerini yükle. Eklenti sayısını minimal tut. Eklentiler tarayıcıdaki tüm sayfalara erişebilir; parolan, kredi kartın, gezdiğin siteler hepsi görünür. Düzenli olarak kullanmadığın eklentileri kaldır. Eklenti mağazasında düşük puanlı veya kim olduğu belirsiz geliştiricilerden uzak dur. Yıllardır kullandığın bir eklenti birden yeni izin isterse de dikkat et: başkasına satılmış olabilir.
{{< /accordion >}}

## İlgili Bölümler

- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [İnternet Tarayıcı Güvenliği](/tr/internet-tarayici-guvenligi/)
- [Haftalık Kontrol Listesi](/tr/haftalik-kontrol/)
- [Aile Güvenliği](/tr/aile-guvenlik/)
