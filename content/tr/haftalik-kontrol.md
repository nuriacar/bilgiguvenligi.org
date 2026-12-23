---
title: 'Haftalık Kontrol Listesi'
description: 'Şüphe olmasa bile haftada bir yapılması gereken güvenlik kontrol listesi.'
lastmod: 2026-12-23
hero: '/img/hero/haftalik-kontrol.webp'
---

{{< alert level="warning" >}}En iyisi haftada bir kontrol yapmak. Ama ayda bir bile yapsan hiç yapmamaktan iyidir, önemli olan düzenli olmak.{{< /alert >}}

Haftalık kontrol, dijital güvenliğin temel taşıdır. Neden haftada bir? Çünkü saldırganlar haftalar içinde yavaşça sızar. Pazartesi yüklenen bir casus yazılım cumaya kadar bir sürü veri toplamış olabilir. Ayda bir yapılan kontrol, bu tür bir saldırıyı ancak 30 gün sonra fark eder. Bu süre zarfında parolalar, mesajlar, fotoğraflar çoktan ele geçirilmiş olur. Hiç kontrol yapmamak ise kapısı açık bir evde yaşamak gibidir.

Dijital tehditler sabit kalmaz. Her hafta yeni bir güvenlik açığı keşfedilir, yeni bir oltalama (phishing) yöntemi ortaya çıkar. Haftalık kontrol, bu değişen tehdit ortamında güvende kalmanın en pratik yoludur. Beş dakika süren bir kontrol, haftalarca süren bir temizlik sürecinden kurtulmanı sağlar. Düzenli kontrol alışkanlığı, farkındalığını da artırır. Neyin normal, neyin şüpheli olduğunu her hafta gözden geçirdikçe algılama yeteneğin keskinleşir.

**Hızlı ipucu:** 5 dakikanı ayır. Telefonunu al ve şu üç yere bak:

1. Bağlı cihazlar listesi
2. Son giriş yapılan cihazlar
3. Bilinmeyen uygulama listesi

Üçü temizse iyi bir işaret, ama kesin güvence değil: gelişmiş casus yazılımlar bu listelerde görünmez.

**Benzetme:** Haftalık kontrol, evin önünü süpürmek gibidir. Aksatırsan kir birikir, davetsiz misafirin ayak izini de kimse fark etmez.

Şüphe yoksa bile haftada bir yap:

## 16.1 Bağlı Cihazlar

- WhatsApp / Signal > Ayarlar > Bağlı Cihazlar, Telegram > Ayarlar > Cihazlar
- Tanımadığın bir cihaz aktif mi?
- Varsa: Oturumunu hemen kapat, sonra iki adımlı doğrulamanı kontrol et.

## 16.2 Erişilebilirlik İzinleri (Android)

- Ayarlar > Erişilebilirlik
- Senin yüklemediğin veya şüpheli görünen hiçbir uygulama "Açık" olmamalı.
- Tanımadığın sıradan bir uygulamaysa: ekran görüntüsünü al, iznini kapat, uygulamayı sil.
- Hedefli bir casus yazılımdan şüpheleniyorsan silme: kanıt kaybolur. Temiz bir cihazdan uzmana ulaş. (bkz. [Casus Yazılım Teşhis ve Temizlik](/tr/casus-yazilim-teshisi/))
- Telefonunu yakının (eş, partner) takip ediyor olabilirse, uygulamayı kaldırmak onu uyarabilir. Önce kendi güvenliğini planla, yardımı onun ulaşamadığı bir cihazdan ara.

## 16.3 Bilinmeyen Profiller (iPhone)

- Ayarlar > Genel > VPN ve Cihaz Yönetimi
- Şirket veya şahıs adı taşıyan tanımadığın bir profil varsa cihaz tehlikede olabilir. İş yerinin yüklediği profil normaldir; emin değilsen sor.
- Önce ekran görüntüsünü al. Hedefli bir saldırıdan şüpheleniyorsan profili silmeden ve cihazı sıfırlamadan uzmana ulaş. Şüphe yoksa profili kaldır.

## 16.4 Hesap Giriş Geçmişi

- Google: myaccount.google.com > Güvenlik > Cihazlar
- iCloud: account.apple.com > Cihazlar
- Sen İstanbul'dayken İzmir'den veya yurtdışından biri giriş yapmış mı? Konum tahminidir, cihaza ve saate de bak.
- Tanımadığın bir giriş varsa: Parolayı derhal değiştir, iki adımlı doğrulama (two-factor authentication, 2FA) aç, tüm cihazlardan çıkış yap.

## 16.5 Uygulama Listesi Kontrolü

- Ayarlar > Uygulamalar listesine göz at.
- Tanımadığın, yüklemediğini hatırlamadığın bir uygulama var mı?
- Varsa: Adını İnternette araştır, ekran görüntüsünü al, sonra sil. Hedef alındığını düşünüyorsan silmeden önce uzmana sor. Casus yazılımlar (spyware) kendini "Sistem Servisi", "Güncelleme" gibi isimlerle gizleyebilir.
- Hazır buradayken bekleyen güncellemeleri yükle. Kontrolün en faydalı dakikası budur. (Casus yazılımdan ciddi olarak şüpheleniyorsan güncelleme, önce uzmana sor.)

## 16.6 Konum ve Hareket Geçmişi

- Telefonda Google Haritalar > profil fotoğrafın > Zaman Çizelgesi (kayıtlar artık telefonda tutulur, bilgisayardan açılmaz)
- Kullanmıyorsan Zaman Çizelgesi kapalı mı? Bulut yedeği açık mı, istiyor musun?
- iPhone'da Bul uygulamasını, Android'de Google Haritalar'daki konum paylaşımını aç: konumunu kimler görebiliyor?

## 16.7 Parola Gözden Geçirme Takvimi

- **Kural:** Parolayı takvimle değil, sebep olunca değiştir: sızıntı, şüpheli giriş, zayıf veya tekrar kullanılan parola. Sık zorunlu değişim insanı tahmin edilebilir parolalara iter; NIST (ABD Ulusal Standartlar ve Teknoloji Enstitüsü, İng. National Institute of Standards and Technology) de artık önermiyor.
- **Yap:** 90 günde bir kritik hesaplarını gözden geçir: parola benzersiz mi, sızıntı listesinde mi, iki adımlı doğrulama açık mı?
- **Kural:** Herhangi bir şüpheli durumda (bilinmeyen giriş, tuhaf mesaj, cihaz tuhaflığı) beklemeden ilgili parolaları temiz bir cihazdan değiştir.

{{< scenario label="Senaryo: Cuma akşamı haftalık kontrol" >}}
Cuma akşamı geldin. Yorgunsun, kanepede dizi izlemek istiyorsun. Ama telefonunda bir haftalık risk birikti. Ayarlara giriyorsun: önce WhatsApp bağlı cihazlar. Listede tanımadığın bir bilgisayar var, oturumunu hemen kapatıyorsun. Sonra Google hesap girişleri. Dün Ankara'dan, sana ait olmayan bir cihazla giriş yapılmış. Parolayı değiştiriyorsun, tüm cihazlardan çıkış yapıyorsun, iki adımlı doğrulamayı açıyorsun. Birkaç dakika sürüyor. Eğer bu kontrolü yapmasaydın, saldırgan bir hafta boyunca hesabında dolaşmaya devam edecekti.
{{< /scenario >}}

{{< dodont >}}
+ Hedef haftada bir kontrol, en az ayda bir
+ Haftalık kontrolleri belirli bir güne ve saate planla
+ Her kontrol sonucunu not al ve değişiklikleri takip et
+ Kontrol sırasında şüpheli bir şey bulduğunda sakin davran
+ Bağlı cihaz ve hesap girişlerini her hafta sırasıyla kontrol et
- Kontrolü bir hafta atlayıp sonraya bırakma
- Kontrolü yalnızca şüphelendiğin zamana bırakma
- Kontrol listesine hızlıca göz atıp detayları atlama
- Şüpheli bir uygulama veya giriş bulunca görmezden gelme
{{< /dodont >}}

{{< checklist title="Haftalık Kontrol Listesi" >}}
- Bağlı cihazlar kontrol edildi (WhatsApp, Telegram, Signal)
- Erişilebilirlik izinleri kontrol edildi (Android)
- Bilinmeyen profiller kontrol edildi (iPhone)
- Hesap giriş geçmişi kontrol edildi (Google, iCloud)
- Uygulama listesi kontrol edildi
- Güncellemeler yüklendi
- Konum ve hareket geçmişi kontrol edildi
- Zayıf, tekrar kullanılan veya sızmış parola olmadığı kontrol edildi
{{< /checklist >}}

**Saldırı deseni:** Casus yazılımlar, telefonuna girdikten sonra fark edilmemek için gizlenir. Kendini sistem uygulaması gibi gösterir. Bildirim göndermez. Pil ve veri kullanımını normal seviyede tutar. Haftalık kontrolün amacı, fark edilmeden cihazında duran böyle bir uygulamayı erken yakalama şansını artırmaktır. Bir kontrol yaptığında "Bu uygulamayı ben yüklemedim ki?" diye fark edebilirsin. Oysa haftada bir kontrol etmeseydin, o casus aylarca veri toplamaya devam ederdi.

{{< accordion question="Her kontrol detayı" id="weekly-detail" >}}

**Bağlı cihazlar:** WhatsApp ve Signal ayarlarında "Bağlı Cihazlar", Telegram'da "Cihazlar" bölümünü aç. Sadece senin bilgisayarların ve tabletlerin görünmeli. Yabancı cihaz varsa oturumunu hemen kapat.

**Erişilebilirlik (Android):** Ayarlar > Erişilebilirlik yolunu izle. Senin yüklemediğin hiçbir uygulama açık olmamalı. Şüpheli bir şey varsa önce ekran görüntüsünü al. Hedefli saldırı şüphesinde silmeden uzmana danış.

**Bilinmeyen profiller (iPhone):** Ayarlar > Genel > VPN ve Cihaz Yönetimi'ni kontrol et. Tanımadığın bir profil varsa cihaz tehlikede olabilir.

**Hesap girişleri:** Google ve iCloud hesaplarında son giriş yapılan cihazları ve konumları incele. Tanımadığın bir giriş varsa parolayı derhal değiştir.

**Uygulama listesi:** Ayarlar > Uygulamalar listesini karıştır. "Sistem Servisi", "Güncelleme" gibi gizlenmiş casus yazılımlara dikkat et. Windows bilgisayarda ise nedenini bilmediğin PowerShell veya WMI süreçleri dosyasız saldırı (LotL) belirtisi olabilir.

**Konum geçmişi:** Google Haritalar'da Zaman Çizelgesi açık mı, bulut yedeği var mı kontrol et.

**Parola takvimi:** Kritik hesaplarında zayıf, tekrar kullanılan veya sızmış parola var mı? Şüpheli bir durumda beklemeden parolayı değiştir ve tüm oturumları kapat.

{{< /accordion >}}

**Örnek senaryo:** Bir çalışan, ofis bilgisayarını haftalarca güncellemez. Bir gün açtığı e-posta ekindeki casus yazılım, kapatılmamış bir açıktan sisteme sızar. Kimse kontrol yapmadığı için yazılım aylarca e-postaları, belgeleri ve iç yazışmaları dışarı gönderir. Kurum bunu çok sonra fark eder. Basit bir haftalık kontrol alışkanlığı (güncelleme, belirti taraması, oturum kontrolü) bu saldırıyı durdurabilir veya çok daha erken ortaya çıkarabilirdi.

## İlgili Bölümler

- [Casus Yazılım](/tr/casus-yazilim/)
- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Casus Yazılım Teşhisi](/tr/casus-yazilim-teshisi/)
- [Hesap ve Parola](/tr/hesap-parola/)
