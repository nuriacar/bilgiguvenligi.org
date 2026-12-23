---
title: 'KVKK: Teknik Tedbirler'
description: '6698 sayılı KVKK kapsamında alınması gereken teknik tedbirler. Güvenlik duvarı, şifreleme, erişim kontrolü, log izleme, zafiyet testleri, yedekleme ve bulut güvenliği.'
lastmod: 2026-12-23
hero: '/img/hero/yasal-haklar.webp'
---

KVKK'nın 12. maddesi teknik tedbirleri de zorunlu kılar. İdari tedbirler insan ve süreç odaklıdır; teknik tedbirler ise sistem ve teknoloji odaklıdır. İkisi birlikte çalışır. En güçlü güvenlik duvarı bile eğitimsiz bir çalışanla aşılır; en bilinçli çalışan bile parolasız bir veritabanıyla savunmasızdır.

**Özlü kural:** Teknik tedbirler bir kerelik kurulum değil, sürekli güncellenen canlı bir savunma hattıdır.

<a href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6698&MevzuatTur=1&MevzuatTertip=5" target="_blank" rel="noopener noreferrer" class="i-btn-link">6698 sayılı KVKK Tam Metni (Mevzuat Bilgi Sistemi) &#8599;</a>

## 44.1 Siber Güvenlik Temelleri

{{< checklist title="Temel Teknik Tedbirler" >}}
- Güvenlik duvarı (firewall) ile ağ trafiğini kontrol et
- İşletim sistemi ve uygulamaları güncel tut
- Erişim yetkilerini rol bazında tanımla (RBAC)
- Kötü amaçlı yazılım koruması (antivirüs/EDR) kur
- Güçlü parola politikası ve çok faktörlü doğrulama (MFA) uygula
- Kişisel verileri şifrele (bekleyen ve hareket halindeki veri)
- Saldırı tespit ve önleme sistemi (IDS/IPS) ile ağ trafiğini izle
- Veri kaybı önleme (DLP) çözümü ile yetkisiz veri aktarımını engelle
- Şifreleme anahtarlarını güvenli şekilde yönet (anahtar yönetimi)
{{< /checklist >}}

Kanun bu listeyi tek tek saymaz, riske uygun güvenlik düzeyi ister. İki kişilik bir muayenehaneye kurumsal IDS gerekmez. Ama güncelleme, çok faktörlü doğrulama, şifreli bilgisayar ve denenmiş yedek gerekir. Neyi neden seçtiğini yaz.

Kullanmadığın yazılım ve servisleri güncellemek yerine kaldır. Her yüklü uygulama, saldırgan için bir hedeftir.

### Şifreleme

Şifreleme, kişisel verilerin yetkisiz erişime karşı korunmasında en kritik tekniktir. Veriyi iki durumda da şifrele:

- **Bekleyen veri (data at rest):** Veritabanında, dosya sunucusunda, yedeklerde duran veri
- **Hareket halindeki veri (data in transit):** Ağ üzerinden iletilen veri (güncel sürüm TLS)

{{< alert level="warning" >}}
Özel nitelikli kişisel verileri (sağlık, biyometrik vb.) elektronik ortamda şifreleyerek sakla, anahtarları ayrı ve güvenli bir yerde tut. Bu bir tercih değil: Kurul'un 2018/10 sayılı kararı bunu yeterli önlemler arasında sayar.
{{< /alert >}}

## 44.2 Erişim Kontrolü

Erişim kontrolü, kişisel veriye kimin, ne zaman, hangi yetkiyle eriştiğini yönetir.

- **Rol bazlı erişim (RBAC):** Her rol sadece ihtiyaç duyduğu veriyi görür
- **En az yetki prensibi (Least Privilege):** Kimse ihtiyacından fazla yetkiye sahip olmamalı
- **Veri maskeleme:** Hassas alanlar (TCKN, kart no) test ve geliştirme ortamlarında maskelenmeli
- **Erişim logları:** Kim, ne zaman, hangi veriye erişti; hepsi kayıt altında
- **Düzenli yetki gözden geçirmesi:** İşten ayrılan, rol değiştiren personelin yetkileri derhal güncellenmeli

## 44.3 İzleme ve Loglama

Kişisel veri güvenliğinin takibi, ihlallerin tespit edilmesi için zorunludur.

- Sistem loglarını merkezi olarak topla (SIEM)
- Şüpheli erişim girişimlerini izle ve uyarı ver
- Log kayıtlarını değiştirilemez şekilde sakla
- Zafiyet (vulnerability) taramaları ve sızma testleri (penetration test) yap

{{< scenario label="Senaryo: Log Sayesinde" >}}
Kurum veritabanına yapılan şüpheli bir sorgu log sistemi tarafından tespit edildi. Erişim, hafta sonu normal olmayan saatlerde, farklı bir lokasyondan yapılmıştı. İhlal, veri sızmadan önce engellendi. Log olmasaydı, ihlal aylar sonra fark edilebilirdi.
{{< /scenario >}}

## 44.4 Bulut Güvenliği

Kişisel verilerin bulutta depolanması, KVKK (Kişisel Verilerin Korunması Kanunu) kapsamında özel dikkat gerektirir.

- Bulut hizmet sağlayıcısı ile **işleme sözleşmesi** imzala
- Verinin bulutta **nerede** saklandığını (data residency) bil. Sunucu yurt dışındaysa bu bir yurt dışı aktarımdır, Madde 9'daki şartlar aranır
- Bulut sağlayıcısının **sertifikalarını** (ISO 27001, SOC 2) doğrula
- Bulut ortamında da **şifreleme** ve **erişim kontrolü** uygula
- **Yedekleme stratejisini** bulut sağlayıcısına bırakma

## 44.5 Fiziksel Güvenlik ve Cihaz Yönetimi

Kişisel veri sadece siber saldırılarla değil, fiziksel erişimle de tehlikeye girer. Sunucunun çalınması, su basması, yangın veya yetkisiz birinin sunucu odasına girmesi de bir güvenlik ihlalidir.

- Kişisel veri içeren fiziksel arşivleri kilitli dolaplarda sakla
- Sunucu odalarına erişimi sınırlandır ve giriş-çıkışları logla
- Şahsi cihazların kurum ağına bağlanmasını engelle, gerekirse izole alan oluştur
- Kişisel veri içeren sistemlerde rol bazlı kısıtlama ve çoklu erişim kontrolü uygula

### Cihaz Bakım ve Onarımı

Arızalanan veya bakımı gelen cihazlar, kişisel veri içeriyorsa, üreticiye veya servis firmasına gönderilmeden önce **veri saklama ortamı (disk/SSD) sökülerek kurumda tutulmalıdır**. Sadece arızalı parça gönderilmelidir.

{{< scenario label="Senaryo: Servise Giden Disk" >}}
Bir hastanenin BT departmanı, bozulan bir MRI cihazının kontrol birimini tamir için yurt dışındaki üretici firmaya gönderdi. Cihazın sabit diskinde binlerce hastaya ait görüntüler vardı. Disk sökülmedi. Aylar sonra üretici firma, diski "veri kurtarma" adı altında üçüncü bir firmaya verdi. Hastane, KVKK ihlali nedeniyle Kurul'a bildirimde bulunmak zorunda kaldı ve idari para cezası ile karşılaştı. Disk sökülseydi, hiçbir veri kurumdan çıkmamış olacaktı.
{{< /scenario >}}

Bakım ve onarım amacıyla dışarıdan personel geliyorsa, kişisel verileri kopyalayıp kurum dışına çıkarmasını engellemek için gerekli önlemler alınmalı.

## 44.6 BT Sistemleri Yaşam Döngüsü

Kişisel veri güvenliği, sistemlerin tedarikinden kaldırılmasına kadar tüm yaşam döngüsünü kapsar.

- **Tedarik:** Güvenlik gereksinimleri sözleşmede tanımlı olmalı
- **Geliştirme:** Güvenli kodlama standartları (OWASP), kod incelemesi
- **Test:** Güvenlik testleri, sızma testleri
- **Bakım:** Güvenlik yamaları zamanında uygulanmalı
- **Kaldırma:** Eski sistemlerden kişisel veriler güvenli şekilde imha edilmeli

## 44.7 Yedekleme ve Olay Yönetimi

Yedekleme, veri kaybına karşı son savunma hattıdır.

- **3-2-1 kuralı:** 3 kopya, 2 farklı ortam, 1 off-site
- Yedekleri **düzenli test et** (geri yükleme denemesi yap)
- Yedekleri de **şifrele**
- En az bir kopyayı **ağ dışında tut** (sadece sistem yöneticisi erişebilmeli)
- **Fidye yazılımına karşı:** Ransomware (fidye yazılımı) hem canlı veriyi hem ağda duran yedekleri şifreleyebilir. Yedeklerin ağ dışında (offline) olması, son savunma hattıdır
- **Olay müdahale (incident response) planı:** İhlal durumunda kim, ne yapacak? Zaman çizelgesi net olmalı
- **İhlal bildirimi:** İhlali öğrendiğin andan itibaren en geç 72 saat içinde Kurula bildir. Etkilenen kişilere de makul olan en kısa sürede haber ver

{{< dodont >}}
+ Kişisel verileri hem bekleyen hem hareket halinde şifrele
+ Erişim loglarını merkezi topla ve düzenli incele
+ Yedekleri düzenli test et, geri yüklemeyi dene
+ Servise gönderilen cihazdan diski sök ve kurumda tut
+ Kullanılmayan yazılımı sil
- Antivirüs güncellemelerini ihmal etme
- Tüm personelle aynı admin parolasını paylaşma
- İhlal bildirimini "belki geçer" diye geciktirme
- Bütün yedeklerini canlı ağa bağlı bırakma
{{< /dodont >}}

{{< accordion question="DLP (Veri Kaybı Önleme) çözümü neden yeterli olmaz?" id="dlp-tek-basina" >}}
DLP, kişisel verinin kurum dışına izinsiz çıkmasını engellemeye yarar ama tek başına koruma sağlamaz. Yanlış kural tanımlandıysa, çok geniş istisnalar yapıldıysa veya yetkili bir personel veriyi USB'ye kopyalıyorsa DLP aşılır. DLP; erişim kontrolü, loglama, şifreleme ve eğitim ile birlikte çalıştığında anlamlıdır. Aracı kurmak seni güvende yapmaz; kural setini canlı tutmak ve uyarıları ciddiye almak şarttır.
{{< /accordion >}}

{{< accordion question="Yama yönetimi (patch management) KVKK açısından neden kritik?" id="yama-yonetimi" >}}
Bilinen bir zafiyetin yaması çıktıktan sonra kapatılmaması, "gerekli teknik tedbirin alınmaması" olarak değerlendirilebilir. 2017'deki Equifax ihlali, yaması Mart'ta çıkmış bir zafiyetin aylarca kapatılmamasından kaynaklandı. Kritiklik sırasına göre yama SLA'sı (Hizmet Seviyesi Anlaşması, İng. Service Level Agreement) tanımla, yamaların gerçekten uygulandığını kontrol et. Bir yamayı uygulayamıyorsan nedenini ve yerine ne yaptığını yaz. Bunu gösteremezsen "elimizden bir şey gelmezdi" savunması kimseyi ikna etmez.
{{< /accordion >}}

## İlgili Bölümler

- [KVKK: İdari Tedbirler](/tr/kvkk-idari-tedbirler/)
- [Risk Yanıtları ve İzleme](/tr/risk-yanitlari-ve-izleme/)
- [Shadow IT](/tr/shadow-it/)
- [Hesap ve Parola Güvenliği](/tr/hesap-parola/)
- [Ağ ve Wi-Fi Güvenliği](/tr/ag-ve-wifi-guvenligi/)
- [Kriptografi ve Secret Yönetimi](/tr/kriptografi-ve-secret-yonetimi/)
