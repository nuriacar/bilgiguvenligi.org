---
title: 'Temel Kavramlar'
description: 'Bilgi güvenliğinin temel çerçevesi: CIA üçgeni, doğru bilinen yanlışlar, temel terimler ve günlük güvenlik alışkanlıkları.'
lastmod: 2026-12-23
hero: '/img/hero/temel-kavramlar.webp'
---

## 1.1 Bilgi Güvenliği Nedir?

Bilgi güvenliği, senin olanı korumaktır. Telefonundaki fotoğraflar, mesajlaşmalar, oyun hesapları, e-posta: hepsi senin bilgin. Bu sayfa, bu bilgileri kötü niyetli kişilerden nasıl koruyacağını anlatır.

**Peki hacker (korsan) ne demek?** Bir şeyi yapılma amacı dışında kullanan herkes. Kilitli kalan banyo kapısını bozuk parayla açtıysan, işte bu bir hacking. Telefonuna casus yazılım (spyware) yükleyen de bunu yapar. Biri merakından yapar, diğeri zarar vermek için. Bu sayfada hacking'in aslında ne kadar basit olduğunu göreceksin. Saldırganlar sihirbaz değil, fırsatçıdır.

## 1.2 CIA Üçgeni

Bilgi güvenliğinin üç temel sütunu vardır. Bu üç bileşen birlikte düşünüldüğünde "CIA üçgeni" olarak adlandırılır. Her güvenlik önlemi bu sütunlardan en az birini korur.

### Gizlilik (Confidentiality)

Bilgiye yalnızca yetkili kişilerin erişebilmesidir. Parolalar, ekran kilidi, şifreli mesajlaşma ve erişim kontrolleri gizliliği sağlayan yöntemlerdir. Gizlilik bozulduğunda kişisel veriler, ticari bilgiler veya devlet sırları yetkisiz ellere geçebilir.

Örnek: Telefonunda ekran kilidi olmazsa, telefonunu bulan her kişi mesajlarına, fotoğraflarına ve banka uygulamalarına erişebilir.

### Bütünlük (Integrity)

Bilginin değiştirilmediğinden ve orijinal halinde korunduğundan emin olmaktır. Bir belgeyi gönderdiğinde, alıcının o belgenin senin gönderdiğin sürümle aynı olduğunu doğrulayabilmesi bütünlüktür. Bütünlük bozulduğunda biri senin adına mesaj gönderebilir, bir belgeyi sessizce değiştirebilir veya bir işlem kaydını silebilir.

Örnek: Bir e-posta gönderdiğinde, yolda değiştirilmediğinden emin olmak bütünlük gereksinimidir.

### Erişilebilirlik (Availability)

Bilgiye ve sistemlere ihtiyaç duyulduğunda erişilebilmesidir. Sunucuların çalışır durumda kalması, yedeklemelerin düzenli yapılması ve felaket kurtarma planlarının olması erişilebilirliği sağlar. Erişilebilirlik bozulduğunda sistemler kullanılamaz hale gelir, hizmet kesintileri yaşanır.

Örnek: Bir web sitesine erişemediğinde bu bir erişilebilirlik sorunudur. Hizmet reddi saldırıları (DDoS) erişilebilirliği hedef alır.

{{< alert level="tip" >}}
CIA (Gizlilik, Bütünlük, Erişilebilirlik, İng. Confidentiality, Integrity, Availability) üçgenini şöyle hatırla: Bilgim gizli kalsın (Gizlilik), bilgim değişmesin (Bütünlük), bilgime her zaman ulaşabileyim (Erişilebilirlik).
{{< /alert >}}

**Saldırgan gözüyle:** Saldırgan olsan ne yapardın? Cevap basit: üçünden en zayıf olanı seçerdin. Kilitli bir kapıyı zorlamazsın, açık pencere ararsın. İnsanların en zayıf olduğu nokta genelde alışkanlıklarıdır (güncelleme erteleme, Bluetooth açık unutma). Güvenlik önlemleri ne kadar sağlamsa, saldırgan o kadar emek harcar. Amacın saldırganın işini zorlaştırmak. İmkansız hale getirmeyi kimse başaramaz.

## 1.3 Doğru Bilinen Yanlışlar

Bilgi güvenliği hakkında yaygın ama yanlış inanışlar seni tehlikeye atar. İşte en sık rastlanan beş yanlış bilgi.

{{< alert level="tip" >}}
**Yanlış:** "Benim telefonuma kimse sızmaz, önemli biri değilim." **Doğru:** Çoğu saldırgan kurbanını adıyla seçmez. Otomatik araçlar milyonlarca cihazı ve hesabı aynı anda tarar. Senin cihazın da listededir.
{{< /alert >}}

{{< alert level="tip" >}}
**Yanlış:** "Ücretsiz Wi-Fi kullanmak güvenlidir." **Doğru:** Çoğu site ve uygulama artık trafiğini şifreler. Ama açık ağı yöneten kişi hangi sitelere bağlandığını görebilir, şifresiz giden her şeyi okuyabilir ve seni sahte giriş sayfalarına yönlendirebilir. Banka ve parola işlerinde mobil verini ya da güvendiğin bir VPN'i (Sanal Özel Ağ, İng. Virtual Private Network) kullan.
{{< /alert >}}

{{< alert level="tip" >}}
**Yanlış:** "Güvenlik yazılımı yükledim, artık güvendeyim." **Doğru:** Hiçbir yazılım tam koruma sağlamaz. Yazılım senin dikkatinin yerini tutmaz. Güvenlik yazılımı bir katmandır, tek başına yeterli değildir.
{{< /alert >}}

{{< alert level="tip" >}}
**Yanlış:** "Parolam çok uzun, kimse bulamaz." **Doğru:** Saldırganlar parolayı nadiren tahmin eder, çoğu zaman çalar. Oltalama, veri sızıntısı ve klavye kaydedici (keylogger) ile parolan ne kadar uzun olursa olsun ele geçirilebilir. İki adımlı doğrulama (two-factor authentication, 2FA) kullan.
{{< /alert >}}

{{< alert level="tip" >}}
**Yanlış:** "Güncelleme yapmasam da olur, telefon zaten çalışıyor." **Doğru:** Güncellemeler yalnızca yeni özellik getirmez, güvenlik açıklarını da kapatır. Ertelediğin her gün, saldırganların bildiği bir açıkla dolaşırsın.
{{< /alert >}}

**Özlü kural:** Güvenlik yazılımı, kask takmak gibidir. Kask kazayı önlemez, hasarı azaltır. Sen dikkat etmezsen kaskın da bir anlamı kalmaz.

## 1.4 Temel Terimler

Bilgi güvenliğinde sıkça karşılaşacağın temel kavramları tanıman, kendini korumanın ilk adımıdır.

**Hızlı ipucu:** Şu an yapabileceğin en etkili tek şey: telefonunda "Kullanmadığın uygulamaları sil." Fazladan her uygulama, saldırgan için fazladan bir kapıdır.

{{< accordion question="Tehdit nedir?" id="tehdit" >}}
Tehdit, bir sistemi veya bilgiyi tehlikeye atabilecek herhangi bir olay veya kişidir. Tehditler kasıtlı (hacker saldırısı, casus yazılım) veya kasıtsız (doğal afet, insan hatası) olabilir. Önemli olan, tehdidin gerçekleşme olasılığını ve etkisini değerlendirmektir.
{{< /accordion >}}

{{< accordion question="Zafiyet nedir?" id="zafiyet" >}}
Zafiyet (vulnerability), bir sistemdeki zayıf nokta veya açıktır. Güncellenmemiş bir yazılım, zayıf bir parola, kısıtlamasız Bluetooth veya eksik güvenlik ayarı birer zafiyettir. Saldırganlar bu zayıf noktaları kullanarak sisteme sızar. Zafiyetleri kapatmak, güvenliğin en temel adımıdır.
{{< /accordion >}}

{{< accordion question="Risk nedir?" id="risk" >}}
Risk, bir tehdidin zafiyeti kullanarak yaratacağı olası zararın büyüklüğüdür. Risk = Tehdit x Zafiyet x Etki formülüyle düşünülebilir. Yüksek riskli durumları önce azaltmak gerekir. Örneğin, güçlü bir parola kullanmamak yüksek risk, eski bir fotoğraf uygulamasını güncellememek orta risk taşıyabilir.
{{< /accordion >}}

{{< accordion question="Saldırı vektörü nedir?" id="saldiri-vektor" >}}
Saldırı vektörü (attack vector), bir saldırganın hedefine ulaşmak için kullandığı yöntem veya yoldur. Oltalama e-postası, sahte web sitesi, kötü amaçlı dosya eki, açık Wi-Fi ağı veya fiziksel erişim birer saldırı vektörüdür. Her vektörün kendine göre savunma yöntemi vardır. Vektörleri tanımak, korunmanın ilk koşuludur.
{{< /accordion >}}

{{< accordion question="Oltalama (phishing) nedir?" id="oltalama" >}}
Oltalama, saldırganın güvenilir bir kaynaktan geliyormuş gibi görünerek seni kandırmaya çalışmasıdır. Sahte banka mesajı, "hesabın kapatılacak" içerikli e-posta veya tanıdığını taklit eden sosyal medya mesajı oltalama örnekleridir. Amacı parolalarını, kişisel bilgilerini veya finansal verilerini ele geçirmektir. Her zaman gönderenin adresini kontrol et ve şüpheli bağlantılara tıklama.
{{< /accordion >}}

{{< accordion question="Fidye yazılımı (ransomware) nedir?" id="fidye-yazilim" >}}
Fidye yazılımı, cihazındaki dosyaları şifreleyip seni kilitleyen ve karşılığında para talep eden kötü amaçlı yazılımdır (malware). Dosyalarını geri almak için genellikle kripto para istenir. Ödeme yapsan bile dosyaların açılacağı garanti değildir. En etkili savunma düzenli yedek almak ve en az bir kopyayı bilgisayara takılı olmadan saklamaktır.
{{< /accordion >}}

{{< accordion question="Casus yazılım (spyware) nedir?" id="casus-yazilim" >}}
Casus yazılım, cihazına sızıp senin haberin olmadan faaliyetlerini izleyen, kaydeden ve saldırgana gönderen yazılımdır. Neler yapabilir:

- Ekran görüntüsü alabilir
- Tuş vuruşlarını kaydedebilir
- Konumunu takip edebilir
- Mikrofonunu veya kameranı açabilir

Genellikle sahte bir uygulama veya kötü amaçlı bağlantıyla bulaşır ya da telefonunu eline alan biri tarafından kurulur. Korunmak için uygulama izinlerini kontrol et, bilinmeyen kaynaklardan uygulama yükleme, telefonunu kilitli tut.
{{< /accordion >}}

{{< accordion question="Şifre ile parola aynı şey mi?" id="sifre-parola" >}}
Hayır. Günlük dilde karıştırılsa da bilgi güvenliğinde ikisi farklıdır. **Parola** (password): seni sisteme tanıtan gizli kelime/koddur. E-Devlet'e girerken yazdığın şey paroladır. **Şifreleme** (encryption): veriyi okunamaz hale çevirme işlemidir. Mesajlaşma uygulamasındaki "uçtan uca şifreleme" bu yüzden parola değildir, veriyi koruma yöntemidir. Kısaca: parola **giriş anahtarı**, şifreleme **koruma yöntemidir**. Bu kılavuzda doğru terim kullanılır: parola (giriş için), şifreleme (koruma için).
{{< /accordion >}}

## 1.5 Pozitif Alışkanlıklar

Güvenlik tek seferlik bir işlem değil, günlük bir alışkanlıktır. Her gün uygulayabileceğin temel güvenlik rutini aşağıdadır.

- **Sabah:** Telefonunu aç, bildirimleri kontrol et. Beklenmedik bir mesaj veya giriş uyarısı varsa hemen incele.
- **Gün boyu:** Her bağlantıya tıklamadan önce göndereni doğrula. Parolayı kimseyle paylaşma. Herkese açık Wi-Fi ağlarında hassas işlem yapma.
- **Akşam:** Uygulama güncellemelerini kontrol et. Kullanmadığın Bluetooth ve konum servislerini kapat.
- **Haftada bir:** Uygulama izinlerini gözden geçir. Yedekleme al. Hesap etkinlik geçmişini kontrol et.
- **Ayda bir:** Parolalarını gözden geçir, zayıf, tekrar kullanılmış veya sızmış olanları değiştir. İki adımlı doğrulama açılmamış hesapları tespit et ve aç.

## 1.6 Tehlikeli Alışkanlıklar

En sık yapılan ve güvenliği ciddi biçimde tehlikeye atan yaygın hatalar:

1. Aynı parolayı birden fazla hesapta kullanmak. Bir hesap sızdırıldığında tüm hesapların risk altına girer.
2. İki adımlı doğrulama (2FA) kullanmamak. Parolan çalındığında saldırganın önündeki tek engel iki adımlı doğrulamadır.
3. Herkese açık Wi-Fi ağlarında bankacılık veya alışveriş yapmak. Sahte bir ağ seni sahte bir sayfaya götürebilir.
4. Gelen e-posta ve mesajlardaki bağlantılara göndereni kontrol etmeden tıklamak. Oltalama saldırılarının bir numaralı yolu budur.
5. Telefonu kilitsiz bırakmak veya tahmin edilmesi kolay parola kullanmak.
6. Uygulama izinlerini okumadan kabul etmek. Fener uygulaması rehberine erişmek istiyorsa sor var demektir.
7. İşletim sistemi ve uygulama güncellemelerini ertelemek. Bir açık duyulduğunda saldırganlar onu henüz kapatmamış cihazları aramaya başlar.
8. Bilinmeyen kaynaklardan uygulama yüklemek. Resmi mağaza dışından gelen her uygulama risktir.
9. Bluetooth ve konum hizmetlerini sürekli açık bırakmak. Yakın mesafeli saldırılara zemin hazırlar.
10. Yedekleme yapmamak. Cihazın kaybolduğunda veya fidye yazılımı bulaştığında tüm verilerin gider.
11. Korsan (çakma) yazılım ve içerik siteleri. Korsan Windows, crackli uygulama, bedava film izlenen/indirilen siteler risk taşır. Bu siteler rengarenk reklamlar, bannerlar, bahis butonlarıyla doludur; kötü amaçlı yönlendirme içerebilirler. Sadece dosya indirmek değil, bu sitelere girmek de tehlikelidir: tarayıcıdaki bir açık üzerinden cihazına casus yazılım bulaşabilir, tarayıcına kayıtlı parola ve kredi kartı bilgilerin çalınabilir.

## 1.7 Güvenlik Alışkanlıklarına Genel Bakış

{{< dodont >}}
+ Her hesap için benzersiz parola kullan
+ İki adımlı doğrulama (2FA) aç
+ Güncellemeleri 24 saat içinde yükle
+ Herkese açık Wi-Fi ağında VPN kullan veya mobil veriye geç
+ Düzenli yedekleme al
+ Uygulama izinlerini gözden geçir
- Aynı parolayı birden fazla yerde kullanma
- Gelen bağlantılara göndereni kontrol etmeden tıklama
- Bilinmeyen kaynaklardan uygulama yükleme
- Bluetooth ve konumu sürekli açık bırakma
- Güncellemeleri erteleme
- Ekran kilidi olmadan telefonu bırakma
{{< /dodont >}}

{{< checklist title="Günlük Güvenlik Kontrol Listesi" >}}
- Beklenmedik bildirim veya giriş uyarısı var mı bak
- Bağlantılara tıklamadan önce göndereni doğrula
- Parolalarını yalnızca kendin bil
- Hassas işlemleri mobil veriyle veya kendi ağından yap
- Bluetooth ve konum servislerini kapat (kullanmıyorsan)
- Uygulama güncellemelerini kontrol et
{{< /checklist >}}

**Gerçek olay:** 2017'de dünyayı sarsan WannaCry fidye yazılımı saldırısı, temel önlemler atlanınca neler olabileceğini gösterdi. Saldırı, 150'den fazla ülkede 200.000'den fazla bilgisayarı etkiledi. İngiltere'de Ulusal Sağlık Sistemi (NHS) ağır etkilendi: binlerce randevu ve ameliyat iptal edildi (erişilebilirlik ihlali). Dosyalar şifrelendi ve değiştirildi (bütünlük ihlali). Saldırının yayılma nedeni: açığı kapatan yama (patch) yaklaşık 2 ay önce yayınlandığı halde pek çok sistem güncellenmemişti. Yani çözüm hazırdı ama ertelendi. Güvenlik teknoloji kadar alışkanlık işidir.

**Saldırı zinciri:** WannaCry üç adımda çalıştı. Birinci adımda saldırganlar ABD Ulusal Güvenlik Ajansı'nın (NSA) geliştirdiği, sonradan sızan EternalBlue adlı aracı kullandı; bu araç Windows'un dosya paylaşım protokolündeki bir açığı hedef alıyordu. İkinci adımda açık sayesinde sisteme sızan fidye yazılımı dosyaları şifreledi ve güncellenmemiş başka bilgisayarlar aradı. Üçüncü adımda şifrelenen dosyaları geri almak için 300 dolar Bitcoin istendi, ödeme yapılmazsa dosyaların silineceği söylendi; yazılım bilgisayardaki yerel yedekleri de siliyordu. Ders: güncellemeyi hemen yükle ve bir yedeğini bilgisayara bağlı olmadan sakla.

{{< scenario label="Senaryo: Güvenlik alışkanlığı kazanmak" >}}
Sabah işe gidiyorsun. Telefonunda bir bildirim var: "Google hesabına yeni bir cihazdan giriş yapıldı." Ne yaparsın? Temel kavramları bilen biri şöyle düşünür: "Bu bir tehdit işareti. Zafiyet: parolam sızmış olabilir. Risk: hesabım ele geçirilebilir. Bildirimdeki linke dokunmadan hesap ayarlarımı kendim açarım. Parolamı değiştirir, tüm cihazlardan çıkış yapar, iki adımlı doğrulamayı açar, son girişleri kontrol ederim." İşte bilgi güvenliğinin temel kavramları bu şekilde günlük hayatta karşına çıkar. Kavramları bilirsen, ne zaman harekete geçmen gerektiğini anlarsın.
{{< /scenario >}}

**Benzetme:** Bilgi güvenliği, gece yatarken kapını kilitlemek gibidir. Mahallen sakin olabilir, iki saniyelik iştir, ama kilitlediğini bilince rahat uyursun. Kilit, sadece hırsızı değil, senin içindeki şüpheyi de uzak tutar.

## İlgili Bölümler

- [Sosyal Mühendislik](/tr/sosyal-muhendislik/)
- [Tehdit Modelleme](/tr/tehdit-modelleme/)
- [Risk Temelleri](/tr/risk-temelleri/)
- [Sözlük](/tr/sozluk/)
- [Hesap ve Parola](/tr/hesap-parola/)
