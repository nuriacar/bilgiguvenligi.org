---
title: 'Emanet Güvenliği'
description: 'Telefonunu başkasına verirken veya devrederken alman gereken güvenlik önlemleri.'
lastmod: 2026-12-23
hero: '/img/hero/emanet-guvenligi.webp'
---

Bir arkadaşın sana telefonunu uzatıyor: "Şu numarayı arar mısın, ellerim dolu." Ne yaparsın? İçgüdüsel olarak alırsın. Oysa o telefonda neler var? Galeri, banka uygulamaları, mesajlar, fotoğraflar... Sana güvenen birinin telefonu, senin elinde bir an için bile olsa, içindeki her şeye açılan bir kapıdır. Peki ya sen telefonunu birine verdiğinde? O kişi sadece bir arama mı yapıyor, yoksa 30 saniyede birkaç fotoğrafını kopyalıyor, bir uygulama yüklüyor veya mesajlarını okuyor olabilir mi?

**Özlü kural:** Telefonunu birine veriyorsan, ona yalnızca bir ekran ödünç vermek istiyorsun. Gerisine ulaşamayacağından emin ol.

{{< alert level="critical" >}}Kilidi açık telefonunu asla gözünden ayırma. 30 saniye yeter: biri fotoğraflarını kendine gönderebilir, casus yazılım yüklemeye başlayabilir, mesajlarını okuyabilir.{{< /alert >}}

## 18.1 Kısa Süreli Verme (Arama, şarkı açma, harita)

Birisi telefonunu istediğinde ekran sabitleme özelliğini kullan. Sadece izin verdiğin ekran görünür, diğer uygulamalara geçiş yapılamaz.

**Android: Ekran Sabitleme**
1. Ayarlar'da "sabitle" diye ara (genelde güvenlik ayarlarının gelişmiş bölümündedir)
2. Uygulama sabitlemeyi ve "sabitlemeyi kaldırmadan önce PIN sor" seçeneğini aç
3. Son kullanılanlar ekranını aç, uygulama simgesine dokun, "Sabitle" seç
4. Sabitlemeyi kaldırmak için ekranı alttan yukarı kaydırıp basılı tut. Üç tuşlu telefonda Geri + Son kullanılanlar tuşlarını birlikte basılı tut

**iPhone: Kılavuzlu Erişim**
1. Ayarlar > Erişilebilirlik > Kılavuzlu Erişim (aç)
2. Parola ayarla (farklı bir parola kullan)
3. Kullanmadan önce: istediğin uygulamayı aç, Yan tuşuna üç kez bas, "Başla" de
4. Kılavuzlu erişimi bitirmek için Yan tuşuna üç kez bas, parolayı gir

## 18.2 Tam Teslim (Satış, tamir, devir)

Telefonu tamamen başka birine vereceksen sıfırlama öncesi bu adımları izle:

1. Tüm fotoğraflarını yedekle (bulut veya bilgisayar)
2. Google, Apple ID, e-Devlet, banka uygulamalarından çıkış yap
3. SIM kartı ve hafıza kartını çıkar. eSIM kullanıyorsan önce yeni telefonuna taşı
4. Fabrika ayarlarına döndür (sadece dosya silmek yetmez, cihaz tamamen sıfırlanacak)
5. Hafıza kartını da telefonla veriyorsan biçimlendir

{{< checklist title="Vermeden Önce Kontrol Listesi" >}}
- Galeri yedeğini aldın mı?
- Google / Apple ID çıkışını yaptın mı?
- e-Devlet uygulamalarından çıkış yaptın mı?
- Banka uygulamalarından çıkış yaptın mı?
- SIM kartı çıkardın veya eSIM'i taşıdın mı?
- Hafıza kartını çıkardın mı?
- Fabrika ayarlarına döndürdün mü?
{{< /checklist >}}

## 18.3 Geri Alınca Ne Yapılır?

Geri aldığın telefonun güvenilir olduğundan emin olana kadar hassas uygulamalara (banka, e-posta, sosyal medya) girmeyi ertele. Önce tüm kontrolleri tamamla, sonra normal kullanıma dön. Sıradan bir şüphen varsa şüpheli uygulamanın ekran görüntüsünü al, kaldır ve tara; düzelmezse sıfırla. Hedef alındığını veya eşin, partnerin gibi bir yakınının telefona bir şey yüklediğini düşünüyorsan hiçbir şeyi silme, sıfırlama; [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/) bölümündeki protokolü uygula.

1. Yeni uygulama kurulmuş mu diye bak: Ayarlar > Uygulamalar listesini tara
2. Pil kullanımında şüpheli artış var mı: Ayarlar > Pil > Pil kullanımı
3. Veri kullanımında anomali var mı: Ayarlar > Ağ ve İnternet > Veri kullanımı
4. Şüpheli bir şey görürsen [Casus Yazılım](/tr/casus-yazilim/) bölümüne git

{{< dodont >}}
+ Ekran sabitleme aç, sonra telefonu ver
+ Vermeden önce çıkış yap ve SIM kartı çıkar
+ Geri alınca uygulama listesini kontrol et
- Telefonu gözünden ayırma
- Fabrika ayarlarına dönmüş olsa bile kontrolleri atlama
- Kilit ekranı açıkken telefonu herhangi birine verme
{{< /dodont >}}

{{< scenario label="Senaryo: Bir Öğleden Sonralığına Ödünç Verdin" >}}
Arkadaşınla gezidesin, onun telefonunun şarjı bitti. Oteli bulmak için haritaya ve mesajlaşmaya ihtiyacı var, seninkini istiyor. Ekran sabitleme burada yetmez, çünkü birden fazla uygulama gerekiyor. Daha iyisi: taşınabilir şarj cihazını ver veya yolu bir kâğıda yaz. Yine de verdiysen, geri alınca uygulama listesine, mesajlaşma uygulamalarındaki bağlı cihazlara ve pil kullanımına bak. Şüpheli bir şey görürsen [Casus Yazılım](/tr/casus-yazilim/) bölümüne git.
{{< /scenario >}}

## 18.4 Telefon Tamircisine Verirken

Telefon tamircisi, cihazının içine de dışına da tam erişir. Bu erişim, casus yazılım (spyware) yüklemek, verilerini kopyalamak veya donanıma izleme cihazı yerleştirmek için yeterlidir. Tamircilerin çoğu bunu asla yapmaz, ama işi şansa bırakma.

{{< scenario label="Senaryo: Ekranın Kırıldı, Tamirciye Vereceksin" >}}
Telefonunun ekranı kırıldı, tamirciye vermen gerekiyor. "Dokunmatiği denemek için" ekran parolanı isterlerse verme. Önce tüm fotoğraflarını ve önemli belgelerini bilgisayara yedekle. Google ve Apple ID'den çıkış yap. SIM kartı ve hafıza kartını çıkar. Fabrika ayarlarına döndür. Tamirciye temiz bir cihaz ver. Tamir bittiğinde telefonu geri al ama eski yedeği doğrudan geri yükleme. Yeni bir kurulum yap, uygulamalarını tek tek güncel kaynaklardan yükle. Eski yedekten sadece fotoğrafları seçici olarak aktar.
{{< /scenario >}}

**Tamirciye vermeden önce:**

1. Tüm fotoğraflarını ve önemli belgelerini yedekle (bilgisayar veya bulut)
2. Google, Apple ID, e-Devlet ve banka uygulamalarından çıkış yap
3. SIM kartı ve hafıza kartını çıkar
4. Fabrika ayarlarına döndür (tüm verileri sil)

**Sıfırlayamıyorsan:** Yeni telefonların çoğunda, tamir sırasında verilerini gizleyen bir mod var. Samsung'da adı Bakım modu, Google Pixel'de Onarım modu. Telefonu vermeden önce kendin aç, ekran parolanı tamir formuna yazma. Sıfırlamak yine de daha güvenlidir.

**Tamir bitince:**

1. Ayarlardan yeni uygulama kurulup kurulmadığını kontrol et
2. Pil kullanımında şüpheli artış var mı bak
3. Şüpheli bir şey yoksa önlem olarak fabrika ayarlarına bir kez daha dön ve sıfırdan kur
4. Uygulamalarını tek tek, güncel kaynaklardan yükle
5. Eski yedekten sadece fotoğrafları seçici olarak aktar, sistem yedeğini geri yükleme

**Örnek senaryo:** Bir teknisyen, ekran değişimi sırasında müşterinin telefonuna gizlice casus yazılım kuruyor. Haftalarca mesajlarını, fotoğraflarını ve arama kayıtlarını izliyor. Müşteri, beklenmedik pil tüketimini fark edene kadar izlendiğini anlamıyor. Telefonu vermeden önce fabrika ayarlarına döndürmek ve tamir sonrası temiz kurulum yapmak bu yüzden önemlidir.

{{< accordion question="Cihazına fiziksel müdahale yapıldığını nasıl anlarsın?" id="physical-tamper-signs" >}}
Telefonun bir süre başkasının elinde kaldıysa (tamir, kargo, devir) şu belirtilere bak:

**Yazılım belirtileri:** Bilmediğin bir uygulama kurulmuş olabilir. Ayarlar > Uygulamalar listesini tara. Pil kullanımında normalden yüksek bir uygulama var mı kontrol et. Veri kullanımında beklenmedik artış var mı bak. Telefon normalden yavaş çalışıyor mu?

**Fiziksel belirtiler:** Telefon kapağında açılma izi var mı? Vida yerlerinde çizik var mı? Ekran koruyucu yeniden takılmış gibi duruyor mu? SIM kart tepsisi yerinden oynamış mı?

**Ne yapmalısın:** O telefonda hassas işlem yapmayı bırak. Hedef alındığını, bir yakınının seni izlediğini veya cihazın açıldığını düşünüyorsan silme, güncelleme ve sıfırlama yapma; temiz bir cihazdan uzmana ulaş. Sıfırlama, donanıma yerleştirilmiş bir cihazı zaten temizlemez. Sadece sıradan bir zararlı uygulama gördüysen ekran görüntüsünü al, kaldır, tara; düzelmezse sıfırla. Eski yedekten sadece fotoğraf ve belgeleri seçerek al.
{{< /accordion >}}

**Saldırı zinciri:** Cihaz emanet edildiğinde saldırgan genellikle üç yol dener. Birincisi: cihaza casus yazılım yüklemek. İkincisi: ekran kilidi desenini, parolayı veya PIN'i gözlemlemek (shoulder surfing). Üçüncüsü: cihazdaki verileri kopyalamak veya fotoğraflamak. En etkili korunma yöntemi: cihazını asla gözetimsiz bırakmamak. Bırakmak zorundaysan tamamen kapat: kapatılıp henüz kilidi açılmamış bir telefona girmek çok daha zordur. Fiziksel güvenlik, siber güvenliğin ilk ve en önemli katmanıdır.

**Benzetme:** Telefonunu birine vermek, cüzdanını bir yabancıya açmaya benzer. Cüzdanı verirken içinde ne olduğunu bilirsin. Telefonu verirken içinde neler olduğunu biliyor musun?

## İlgili Bölümler

- [Casus Yazılım](/tr/casus-yazilim/)
- [Çalıntı veya Kayıp Telefon](/tr/calinti-kayip/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Güvenli Silme ve Cihaz Devri](/tr/guvenli-silme/)
