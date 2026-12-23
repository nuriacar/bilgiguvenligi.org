---
title: 'Kurumsal Dijital Güvenlik'
description: 'BT yöneticileri, sistem uzmanları, KVKK sorumluları ve karar vericiler için IT risk yönetimi, tehdit modelleme, KVKK uyumu ve kurumsal güvenlik yönetişimi.'
lastmod: 2026-12-23
---

Kurumunda binlerce kişisel veri işleniyor. Müşteri kimlikleri, çalışan kayıtları, sözleşmeler, finansal veriler. Bir gün bir çalışan, "kargonuzu takip edin" başlıklı bir e-postadaki linke tıklıyor. Tek tıklama. O tıklama, tüm ağa zararlı yazılım (malware) sızdıran bir kapı açıyor. Veriler karaborsada satılıyor. Kişisel Verileri Koruma Kurumu kapında. Gazetelerde kurumunun adı. Müşteriler güvenini kaybediyor. Bu sahne bir örnek, ama benzerleri sürekli yaşanıyor.

**Özlü kural:** Kurumsal güvenlik bir BT projesi değil, yönetişim meselesidir. Yazılım ve donanım, insan ve süreç olmadan hiçbir şey ifade etmez.

{{< alert level="info" >}}
Bu sayfa, BT ve kurumsal güvenlik sorumluluğu taşıyan herkes için role özgü rehberdir. Risk yönetimi, tehdit modelleme ve KVKK'nın ayrıntılı anlatımı ana kılavuz bölümlerinde bulunur (KVKK: 43-44, risk, olay müdahalesi ve tehdit modelleme: 46-55).
{{< /alert >}}

## Tehdit Profilin

Bir kurumun saldırıya açık yüzü, tek bir kişininkinden çok daha geniştir. Sadece senin cihazların değil, yüzlerce çalışanın cihazları, sunucular, bulut servisleri, üçüncü taraf tedarikçiler, hatta çalışanların kişisel telefonları birer saldırı vektörüdür (attack vector).

**İç tehdit (insider threat):** Kötü niyetli bir çalışan veri sızdırabilir. Daha yaygın olanı, iyi niyetli bir çalışanın hatasıdır: parolasını paylaşır, onaysız bir bulut servisi kullanır (Shadow IT), şüpheli bir e-postaya tıklar. Suçu ona yıkma. İnsan hata yapar; düzeni öyle kur ki tek bir hata her şeyi devirmesin.

**Dışsal saldırılar:** Fidye yazılımı (ransomware), tedarik zinciri saldırıları, kimlik avı kampanyaları, DDoS (Dağıtık Hizmet Engelleme, İng. Distributed Denial of Service) saldırıları. Kurumların finansal kaynakları ve veri miktarı, onları saldırganlar için cazip hedef yapar.

**Yasal ve düzenleyici tehditler:** KVKK (Kişisel Verilerin Korunması Kanunu) uyumsuzluğu, idari para cezaları, itibar kaybı, lisans iptali. Teknik bir güvenlik açığı kadar, yasal bir boşluk da kurumu yıkabilir.

**Shadow IT:** Çalışanların BT departmanından habersiz kullandığı bulut servisleri, uygulamalar ve araçlar. Gölge BT, kurumun göremediği ve denetleyemediği alanlar yaratır. Detaylı bilgi: [Shadow IT](/tr/shadow-it/)

## Kimler Bu Kategoride?

<table>
<caption>Kurumsal Dijital Güvenlik — Özet Tablo</caption>
<thead>
<tr><th scope="col">Rol</th><th scope="col">Sorumluluk</th><th scope="col">Risk seviyesi</th></tr>
</thead>
<tbody>
<tr><td><strong>BT Yöneticisi</strong></td><td>Altyapı güvenliği, erişim yönetimi, yedekleme</td><td>Yüksek</td></tr>
<tr><td><strong>Sistem/Network Uzmanı</strong></td><td>Güvenlik duvarı, izleme, yama yönetimi</td><td>Yüksek</td></tr>
<tr><td><strong>KVKK Uyum Sorumlusu / İrtibat Kişisi</strong></td><td>Uyum süreci, VERBİS kaydı, ihlal bildirimi</td><td>Kritik (yasal)</td></tr>
<tr><td><strong>Karar Verici (Yönetim Kurulu, GM)</strong></td><td>Bütçe, politika onayı, risk kabulü</td><td>Stratejik</td></tr>
<tr><td><strong>Departman Yöneticisi</strong></td><td>Ekibin güvenlik bilinci, erişim talepleri</td><td>Orta</td></tr>
</tbody>
</table>

## Kurumsal Güvenlik Yönetişimi

### Güvenlik Bir BT Departmanı İşidir Yanılgısı

En yaygın hata: güvenliği sadece BT departmanının sorunu olarak görmek. Oysa güvenliğin üç ayağı vardır:

1. **İnsan:** Çalışan eğitimi, güvenlik bilinci, rol bazlı yetkilendirme (authorization)
2. **Süreç:** Politika, olay müdahale (incident response) planı, denetim, iyileştirme döngüsü
3. **Teknoloji:** Güvenlik duvarı, EDR (Uç Nokta Tehdit Tespiti ve Yanıtı, İng. Endpoint Detection and Response), DLP (Veri Kaybı Önleme, İng. Data Loss Prevention), log toplama, yedekleme

Üçünden biri eksikse, diğer ikisi ne kadar güçlü olursa olsun güvenlik çöker.

{{< alert level="warning" >}}
KVKK Madde 12(5): Kişisel veri ihlalini (data breach) en kısa sürede Kurula ve ilgili kişilere bildirmek zorunludur. Kurul kararına göre Kurula bildirim için süre, ihlali öğrendiğin andan itibaren en geç 72 saattir. Bildirim sürecini önceden tanımlamamış bir kurum kriz anında gecikir ve cezayla karşılaşabilir.
{{< /alert >}}

### Olay Müdahale Planı

Bir güvenlik olayı olduğunda panik yapmamak için önceden bir planın olsun:

1. **Tespit:** İzleme sistemlerinden (SIEM, EDR) veya bir çalışanın haber vermesiyle anormal durumu fark et
2. **Kontrol:** Sızıntıyı durdur, etkilenen sistemleri ağdan ayır. Kayıtları ve kanıtı koru
3. **Kurtarma:** Sebebi ortadan kaldır, sistemleri güvenli hale getir, temiz yedekten dön
4. **Bildirim:** Kurtarmanın bitmesini bekleme, aynı anda yürüt. Kişisel veri ihlalini en geç 72 saat içinde Kurula, makul olan en kısa sürede ilgili kişilere bildir. 7545 sayılı Siber Güvenlik Kanunu kapsamındaysan siber olayı gecikmeden Siber Güvenlik Başkanlığı'na da bildir. Gerekirse kamuyu bilgilendir
5. **Sonuç Çıkarma:** Olay sonrası analiz, kök neden (root cause) tespiti, iyileştirme

Detaylı bilgi: [Olay Müdahalesi](/tr/olay-mudahalesi/), [KVKK: İdari Tedbirler](/tr/kvkk-idari-tedbirler/) ve [KVKK: Teknik Tedbirler](/tr/kvkk-teknik-tedbirler/)

## KVKK Uyumunda Kritik Noktalar

KVKK uyumu tek seferlik bir proje değil, sürekli bir süreçtir. İşte kritik başlıklar:

{{< accordion question="VERBİS kaydı ne zaman yapılmalı?" id="verbis-kayit" >}}
Kural olarak veri işlemeye başlamadan önce VERBİS'e (Veri Sorumluları Sicil Bilgi Sistemi) kaydolmak gerekir. Kurul bazı veri sorumlularını (data controller) kayıttan istisna tutar. Kapsamda olup olmadığını kvkk.gov.tr'deki güncel ölçütlerden kontrol et. Yükümlüysen kaydolmamanın idari para cezası vardır. Detaylı bilgi: [KVKK: İdari Tedbirler](/tr/kvkk-idari-tedbirler/)
{{< /accordion >}}

{{< accordion question="Özel nitelikli kişisel veri nedir ve nasıl korunur?" id="ozel-nitelikli" >}}
Irk, etnik köken, siyasi düşünce, felsefi inanç, din, mezhep veya diğer inançlar, kılık ve kıyafet, dernek, vakıf veya sendika üyeliği, sağlık, cinsel hayat, ceza mahkûmiyeti ve güvenlik tedbirleri ile biyometrik ve genetik veriler özel nitelikli veridir. Bu veriler KVKK Madde 6 kapsamında ek koruma gerektirir. Kural olarak işlenmesi yasaktır. Ancak kanunda sayılan şartlardan biri varsa ve Kurulun belirlediği yeterli önlemler alınmışsa işlenebilir. Detaylı bilgi: [KVKK: Teknik Tedbirler](/tr/kvkk-teknik-tedbirler/)
{{< /accordion >}}

{{< accordion question="İdari para cezaları ne kadar?" id="cezalar" >}}
KVKK ihlallerine uygulanan idari para cezaları her yıl 1 Ocak'ta yeniden belirlenir. 2026'da ihlalin türüne göre 85.437 TL ile 17.092.242 TL arasındadır. Güncel tutarları Kişisel Verileri Koruma Kurumu'nun resmi sitesinden takip et. Ceza miktarı, ihlalin niteliğine ve kurumun kusuruna göre değişir.
{{< /accordion >}}

## Risk Yönetimi Yaklaşımı

Kurumsal güvenliğin temeli risk yönetimidir. Tüm riskleri sıfıra indirmek imkansızdır; ama riskleri tanımlayıp önceliklendirmek ve kabul edilebilir seviyeye indirmek mümkündür.

Süreç şöyle işler:

1. **Varlık envanteri:** Korunacak veriyi ve sistemleri tanımla
2. **Tehdit tanımlama:** Bu varlıklara kim, nasıl saldırabilir?
3. **Risk değerlendirme:** Her riskin olasılığı ve etkisini ölç
4. **Risk yanıtı:** Kabul et, azalt, devret, kaçın
5. **İzleme ve güncelleme:** Riskler statik değildir, düzenli güncelle

Detaylı bilgi: [Risk Temelleri](/tr/risk-temelleri/), [Risk Kategorileri](/tr/risk-kategorileri-ve-degerlendirme/), [Risk Yanıtları](/tr/risk-yanitlari-ve-izleme/)

## Tehdit Modelleme

Kurumsal tehdit modelleme (threat modeling), bireysel tehdit modellemeden farklıdır. Sistem mimarisini, veri akışını, güven sınırlarını ve çoklu aktörleri kapsar. DFD (Veri Akış Diyagramı) çizerek sistemi görselleştir, STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) veya PASTA çerçeveleriyle tehditleri sınıflandır.

Temel tehdit modelleme kavramları için: [Tehdit Modelleme](/tr/tehdit-modelleme/). Kurumsal çerçeveler için: [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/) ve [STRIDE ve PASTA](/tr/stride-ve-pasta/).

{{< dodont >}}
+ Risk değerlendirmesini yılda en az bir kez güncelle
+ Çalışanlara düzenli güvenlik farkındalık eğitimi ver
+ Erişim yetkilerini rol bazlı ve en az yetki ilkesiyle yapılandır
+ Olay müdahale planını düzenli tatbikatla sına
- Güvenliği sadece BT departmanının sorunu olarak görme
- KVKK uyumunu tek seferlik proje olarak ele alma
- Çalışanların kullandığı gölge BT servislerini görmezden gelme
- Geri yükleme testini atlama
{{< /dodont >}}

{{< checklist title="Kurumsal Güvenlik Temel Kontrol Listesi" >}}
- Varlık envanteri güncel
- Risk değerlendirmesi son bir yıl içinde güncellendi
- VERBİS kaydı tamam veya istisna kapsamında olduğumuz doğrulandı
- Veri ihlali bildirim süreci tanımlı, 72 saat kuralı biliniyor
- Erişim yetkileri rol bazlı, ayrılan çalışanların yetkileri hemen geri alınıyor
- E-posta, uzaktan erişim ve yönetici hesaplarında çok faktörlü doğrulama (MFA) açık
- Yedekleme çalışıyor, geri yükleme testi yapıldı
- Çalışan güvenlik eğitimi son bir yıl içinde yapıldı
- Shadow IT taraması yapıldı
- Tehdit modelleme çalışması yapıldı
- Güvenlik duvarı, EDR ve log toplama aktif
{{< /checklist >}}

## Başlaman Gereken Bölümler

Tüm bölümler bu kılavuzda herkes için geçerlidir. BT ve kurumsal güvenlik için kritik öncelik sırası:

1. **[KVKK: İdari Tedbirler →](/tr/kvkk-idari-tedbirler/)**: VERBİS, süreçler, politika, ihlal bildirimi
2. **[KVKK: Teknik Tedbirler →](/tr/kvkk-teknik-tedbirler/)**: Şifreleme, erişim kontrolü, log, yedekleme
3. **[Risk Temelleri →](/tr/risk-temelleri/)**: Risk yönetimi kavramları, varlık-envanter yaklaşımı
4. **[Risk Kategorileri ve Değerlendirme →](/tr/risk-kategorileri-ve-degerlendirme/)**: Risk sınıflandırma, değerlendirme yöntemleri
5. **[Risk Yanıtları ve İzleme →](/tr/risk-yanitlari-ve-izleme/)**: Risk yanıtı stratejileri, sürekli izleme
6. **[Tehdit Modelleme Çerçeveleri →](/tr/tehdit-modelleme-cerceveleri/)**: Kurumsal çerçeveler (SDL, DREAD)
7. **[STRIDE ve PASTA →](/tr/stride-ve-pasta/)**: Uygulamalı tehdit sınıflandırma
8. **[Tehdit Modelleme Pratiği →](/tr/tehdit-modelleme-pratigi/)**: Oturum planlama, uygulama
9. **[Shadow IT →](/tr/shadow-it/)**: Gölge BT tespiti ve yönetimi
10. **[Kurumsal Kontrol Kartları →](/tr/kurumsal-kontrol-kartlari/)**: Hazır kontrol şablonları
11. **[Güvenli Kodlama Temelleri →](/tr/guvenli-kodlama-temelleri/)**: SDLC, sola kaydırma, güvenli tasarım prensipleri
12. **[Enjeksiyon Saldırıları ve Savunma →](/tr/enjeksiyon-saldirilari/)**: SQL injection, XSS, CSRF ve Python kod örnekleri
13. **[Kimlik Doğrulama ve Oturum Yönetimi →](/tr/kimlik-dogrulama-ve-yetkilendirme/)**: bcrypt, JWT, OAuth, MFA mimarisi
14. **[Erişim Kontrolü ve API Güvenliği →](/tr/erisim-kontrolu-ve-api-guvenligi/)**: RBAC, IDOR, CORS, rate limiting
15. **[Kriptografi ve Secret Yönetimi →](/tr/kriptografi-ve-secret-yonetimi/)**: AES, Fernet, Vault, anahtar rotasyonu
16. **[Güvenlik Testi ve DevSecOps →](/tr/guvenlik-testi-ve-devsecops/)**: SAST, DAST, SCA, CI/CD pipeline

Bireysel güvenlik bölümleri (1-42) de tüm çalışanlar için geçerlidir. Kurumunu korumak için önce kendini ve ekibini koru.

## İlgili Kaynaklar

- [Kurumsal Kontrol Kartları →](/tr/kurumsal-kontrol-kartlari/): Yazdırılabilir kontrol kartları
- [Tehdit Modelleme →](/tr/tehdit-modelleme/): Bireysel tehdit modelleme temelleri
- [Temel Kavramlar →](/tr/temel-kavramlar/): CIA üçgeni, temel güvenlik kavramları
- [Kriz Karar Ağacı →](/tr/kriz/): Acil durum protokolü
- [Sözlük →](/tr/sozluk/): Dijital güvenlik terimleri
- [Güvenlik Eğitimleri →](/tr/egitim/): Kurumsal güvenlik için ek kaynaklar
- [Esnaf ve Küçük İşletme İçin Güvenlik →](/tr/kucuk-isletme/): BT ekibi olmayan iş yerleri için
- [DevSecOps Araçları →](/tr/devsecops-araclari/): Taramaları tek hatta toplayan araçlar
