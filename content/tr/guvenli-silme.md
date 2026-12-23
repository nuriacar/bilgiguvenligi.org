---
title: 'Güvenli Silme ve Cihaz Devri'
description: 'Telefon, tablet veya bilgisayarı satmadan, vermeden veya bağışlamadan önce verilerini güvenli şekilde temizleme.'
lastmod: 2026-12-23
hero: '/img/hero/guvenli-silme.webp'
---

Telefonunu satacaksın. Ya da çocuğuna vereceksin. Belki iş yerindeki eski bilgisayarları topluca bağışlayacaksın. İçinde fotoğrafların, mesajların, banka uygulamaların var. "Sildim, tamam" deme. Silmekle temizlemek aynı şey değil.

**Hızlı ipucu:** Telefonu satmadan önce kendine sor: "Bu cihazı ikinci el alsaydım, eski sahibinin verilerini kurtarabilir miydim?" Cevabın "hayır" olmalı.

## 20.1 Telefonu Satmadan veya Vermeden Önce

Üç adım, unutma:

1. **İçindekileri yedekle.** Fotoğraflar, rehber, notlar. Buluta veya bilgisayarına al. Bir daha göremeyeceğini varsay.

2. **Hesabından çıkış yap.** iPhone'da "iPhone'umu Bul"u kapat, Android'de Google hesabını kaldır. Unutursan yeni sahibi telefonu açamaz, sana geri getirmek zorunda kalır.

3. **Fabrika ayarlarına döndür.** iPhone: Ayarlar > Genel > Aktar veya Sıfırla > Tüm İçerikleri ve Ayarları Sil. Android: Ayarlar > Sistem > Sıfırla > Fabrika ayarlarına sıfırla.

Telefon kutusundan çıkmış gibi "Merhaba" ekranı gösteriyorsa tamamdır.

{{< dodont >}}
+ Hesaptan çıkış yap, sonra fabrika ayarlarına döndür
+ İkinci ele satmadan önce mutlaka sıfırla
- Yalnızca dosyaları silmekle yetinme
- iPhone'umu Bul özelliğini veya Google hesabını açık bırakma
{{< /dodont >}}

## 20.2 Bilgisayarı Satmadan veya Vermeden Önce

1. **Hesabından çıkış yap.** Windows: Microsoft hesabını kaldır. Mac: iCloud'dan çıkış yap.

2. **Disk şifrelemeyi kapatma.** BitLocker (Windows) veya FileVault (Mac) açıksa öyle kalsın. Şifreli disk sıfırlanınca eski verilerin okunması çok zorlaşır, yeni sahibi de bilgisayarı sorunsuz kullanır.

3. **Sıfırla.** Windows 11: Ayarlar > Sistem > Kurtarma > Bu bilgisayarı sıfırla > Her şeyi kaldır. Ayarları değiştir deyip veri temizleme seçeneğini aç. Mac (Apple silikon veya T2 çipli, macOS 12 ve sonrası): Sistem Ayarları > Genel > Aktar veya Sıfırla > Tüm İçerikleri ve Ayarları Sil. Eski Intel Mac: açılırken Command+R basılı tut > Disk Yardımcı Programı > diski seç > Sil.

Bilgisayar ilk açılışta "Bölge Seçin" ekranına geliyorsa tamamdır.

## 20.3 Eski Telefonu Çocuğuna Verirken

Aynı üç adımı uygula (yedek, çıkış, sıfırla). Ardından:

4. **Çocuğuna kendi hesabını aç.** iPhone'da Aile Paylaşımı ile 13 yaş altı Apple ID'si oluşturabilirsin. Android'de Google Family Link ile çocuk hesabı aç.

5. **Kısıtlama koy.** Ekran süresi, uygulama izinleri, satın alma onayı. iPhone'da "Ekran Süresi", Android'de "Family Link" üzerinden ayarlayabilirsin.

{{< alert level="tip" >}}Çocuğuna verdiğin telefonda kendi fotoğraflarının, mesajlarının veya banka uygulamalarının kalıntısı kalmadığından emin ol. Sıfırlama sonrası telefonu kurmadan önce depolamada dosya kalıntısı var mı kontrol edebilirsin.{{< /alert >}}

## 20.4 "Sildim, Yine de Kurtarılır mı?"

Kafan rahat olsun diye:

- **Telefon ve tablette** fabrika ayarlarına döndürmek yeterli. Veriler şifrelenir ve anahtar atılır. Profesyonel kurtarma firmaları bile okuyamaz.

- **Bilgisayarda** sadece "Çöp Kutusu"nu boşaltmak yetmez. Ama "Bu bilgisayarı sıfırla" derken veri temizleme (sürücüyü temizle) seçeneğini de açarsan evdeki kullanım için yeterlidir.

- **SSD'li bilgisayarlar** (2015 sonrası çoğu bilgisayar): Disk şifreliyse sıfırlamak yeterli. Şifreli değilse sıfırlarken veri temizleme seçeneğini mutlaka aç.

- **HDD'li eski bilgisayarlar** (2015 öncesi): Yalnızca sıfırlamak yetmez, veri temizleme seçeneğini aç. Çok özel verin varsa ücretsiz bir programla (Eraser) bir kere üzerine sıfır yazdırabilirsin.

{{< alert level="warning" >}}Gerçekçi ol: Senin bilgisayarını hedef alıp özel ekipmanla veri kurtarma yapacak biri, ancak devlet sırrı taşıyorsan gelir. Çoğu kişi için yukarıdaki adımlar yeterli. Yüksek risk altındaysan veya kurumun gizli verisini taşıyorsan diski fiziksel olarak imha ettir.{{< /alert >}}

## 20.5 İş Yerinde Toplu Cihaz Devri

Bu bölüm özellikle **kamu görevlileri** için:

Kurum eski bilgisayarları bağışlıyor veya satıyorsa:

1. **Kurumsal profili kaldır.** Cihazda "Bu cihaz kurum tarafından yönetiliyor" uyarısı kalırsa yeni sahibi kullanamaz. BT birimi MDM (Mobil Cihaz Yönetimi, İng. Mobile Device Management) profilini kaldırmalı.

2. **Her cihazı tek tek sıfırla.** Toplu sıfırlama yapacak yazılım varsa kullan, yoksa tek tek yap. Atlanan cihaz olmasın.

3. **Envanter tut.** Hangi cihaz kime gitti, seri numarası ne, silme işlemi yapıldı mı? Bir tabloya yazmak yeterli.

4. **Çok gizli veri varsa depolamayı fiziksel imha et.** Harddiski söküp deldirmek veya kırdırmak en kesin yöntem. Sertifikalı e-atık firmaları bu hizmeti verir.

{{< scenario label="Senaryo: İkinci El Telefonda Kalıntı" >}}
Telefonunu İnternette sattın. Alıcı geldi, telefona baktı, parasını verdi, gitti. Bir hafta sonra alıcıdan mesaj: "Telefonda eski fotoğrafların duruyor." Nasıl? Çünkü telefonu sıfırlamamış, yalnızca birkaç uygulamayı silmiştin. Galerideki klasörlerden biri gözünden kaçmıştı. Alıcı senin aile fotoğraflarını gördü. Çözüm basitti: yedekle, hesaptan çıkış yap, sonra fabrika ayarlarına dön. Sıra önemli.
{{< /scenario >}}

{{< accordion question="Telefonu satmadan önce sadece 'tüm verileri sil' yeterli mi?" id="sadece-sil" >}}
Ayarlardaki "Tüm verileri sil (fabrika ayarlarına sıfırla)" seçeneği yeterli, çünkü fabrika sıfırlaması budur. Modern telefonlarda veriler zaten şifrelidir, sıfırlama anahtarı yok eder ve veriler okunamaz hale gelir. Dosyaları veya uygulamaları tek tek silmek ise yetmez. Sıfırlamadan önce hesaplardan çıkış yapmayı unutma.
{{< /accordion >}}

{{< accordion question="Eski bilgisayarın harddiskini nasıl yok etmeliyim?" id="disk-imha" >}}
Eğer bilgisayarda çok hassas veri varsa ve sıfırlamaya güvenmiyorsan, fiziksel imha en garantili yöntemdir. Harddiski sök, plakalarını birkaç yerinden del veya kır. Evdeki mıknatıslar işe yaramaz; manyetik silme (degaussing) özel cihaz gerektirir. SSD'lerde manyetik silme işe yaramaz; fiziksel kırmak veya sertifikalı e-atık firmasına vermek gerekir. Şirket ortamında sertifikalı imha belgesi düzenleyen firmaları kullan.
{{< /accordion >}}

{{< accordion question="Çocuğuma verdiğim telefonda kendi verilerim nasıl kalmasın?" id="cocuk-telefon" >}}
Telefonu fabrika ayarlarına döndür. Ardından çocuğun için yeni bir hesap oluştur (Apple Aile Paylaşımı veya Google Family Link). Kendi hesabınla giriş yapma. Eğer çocuğun senin hesabını kullanması gerekiyorsa, en azından banka uygulamalarını, e-postayı ve özel fotoğrafları sil. Ebeveyn kontrolü ile çocuğun bu uygulamaları açmasını engelle.
{{< /accordion >}}

{{< checklist title="Cihaz Devri Güvenlik Kontrol Listesi" >}}
- Veriler yedeklendi
- Hesaplardan çıkış yapıldı (Apple ID, Google, Microsoft)
- iPhone'umu Bul / Cihazımı Bul kapatıldı
- Fabrika ayarlarına dönüldü
- Cihaz ilk açılışta "Merhaba" ekranını gösteriyor
- (Çocuğa verilirse) Ebeveyn kontrolü kuruldu
- (Kurumsal) MDM profili kaldırıldı
{{< /checklist >}}

## İlgili Bölümler

- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Emanet Güvenliği](/tr/emanet-guvenligi/)
- [Çalıntı veya Kayıp Telefon](/tr/calinti-kayip/)
- [Yakın Çalışma Ekibi Güvenliği](/tr/yakin-calisma-ekibi/)
- [Yedekleme ve Veri Kurtarma](/tr/yedekleme-ve-veri-kurtarma/)
