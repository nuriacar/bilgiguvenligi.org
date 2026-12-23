---
title: 'Hesap ve Parola Güvenliği'
description: 'Parola kuralları, e-Devlet güvenliği, iki adımlı doğrulama, kurtarma seçenekleri, e-posta ve tarayıcı güvenliği.'
lastmod: 2026-12-23
hero: '/img/hero/hesap-parola.webp'
---

Kaç tane hesabın var? Bir sessizlik oluyor, saymaya başlıyorsun. E-posta, banka, e-Devlet, Instagram, X, WhatsApp, alışveriş siteleri, fatura ödeme, belediye, otopark, okul sistemi, iş yeri... Sayısı onlarca. Her birine ayrı bir parola. İnsan aklının kaldıramayacağı kadar çok. O yüzden çoğumuz aynı parolayı birkaç yerde kullanırız. "Bir şey olmaz" diye. Ta ki o parola bir yerden sızana kadar. Ve bir sabah uyanıp Instagram'ının başkası tarafından yönetildiğini görene kadar.

**Özlü kural:** Aynı parolayı iki yerde kullanıyorsan, aslında hiç parola kullanmıyorsun demektir.

## 7.1 Parolalar Nasıl Kırılır?

Doğru yapılmış bir web sitesi parolanı olduğu gibi saklamaz. Parolanı matematiksel bir işlemden geçirir ve sonucunu, buna **hash (özet)** denir, saklar. Hash tek yönlüdür: paroladan hash üretilir ama hash'den parolaya geri dönülemez. Bu yüzden "parolamı unuttum" denildiğinde site sana sıfırlama linki gönderir, parolanı geri gönderemez; çünkü parolanı o da bilmez.

Saldırı şu şekilde çalışır: Saldırgan elinde milyonlarca parola barındıran listelerle gelir. "123456", "qwerty", "parola123" gibi yaygın parolalar saniyeler içinde kırılır. İnternette daha önce sızdırılmış milyarlarca parola da bu listelerdedir. Parolan karmaşık görünse bile, bir sızıntıda ele geçtiyse listededir ve dakikalar içinde bulunur. Buna **sözlük saldırısı** denir.

Kısa bir parola, tüm olası karakter kombinasyonları sırayla denenerek (**deneme yanılma**, İng. *brute force*) dakikalar içinde kırılabilir. Rastgele seçilmiş 12 karakter ve üzeri bir parolayı bu yöntemle kırmak ise pratikte mümkün olmayacak kadar uzun sürer. Tahmin edilebilir bir parolayı (isim, tarih, "Ankara123456") uzunluk kurtarmaz. İşte "en az 12 karakter" kuralının sebebi budur. Şimdi kurallara geçelim.

## 7.2 Parola Kuralları

- **Yapma:** Aynı parolayı birden fazla yerde kullanma. E-Devlet, e-posta, sosyal medya parolaları birbirinden farklı olsun. Biri patlarsa hepsi gider.
- **Yap:** Parolaların en az 12 karakter, harf+rakam+özel karakter içersin.
- **Yap:** Parola yöneticisi (password manager) kullan (Bitwarden, 1Password vb.). Tek bir ana parola hatırla, gerisini o tutsun.

{{< dodont >}}
+ [asgari] Her hesap için farklı parola kullan
+ En az 12 karakter, harf+rakam+özel karakter kullan
+ [en iyisi] Parola yöneticisi kullan (Bitwarden, 1Password)
- Aynı parolayı birden fazla yerde kullanma
- Ad, soyad, doğum tarihi içeren parola belirleme
- Parolayı kağıda yazıp monitöre yapıştırma
{{< /dodont >}}

## 7.3 E-Devlet Güvenliği

- **Kural:** E-Devlet parolanı kimseye verme. Sekreter, yardımcı, aile fark etmez.
- **İstisna:** Vermek zorunda kaldıysan, iş bittiği an hemen parolayı değiştir.
- **Yap:** E-Devlet üzerinde iki adımlı doğrulama (two-factor authentication, 2FA) aç. Parolanı bilseler bile telefonuna kod gelmeden giremezler.

{{< alert level="warning" >}}
E-Devlet parolanı kimseye verme. Sekreter, yardımcı, aile fark etmez. Vermek zorunda kaldıysan iş bittiği an hemen değiştir.
{{< /alert >}}

## 7.4 İki Aşamalı Doğrulama

- **Ne demek:** Parolandan sonra telefonuna bir onay kodu gelir. O kodu girmeden kimse hesabına giremez.
- **Yap:** Google, Facebook, X (Twitter), Instagram, WhatsApp, e-Devlet üzerinde iki adımlı doğrulamayı hemen aç.
- **Yöntem:** SMS yerine mümkünse "doğrulayıcı uygulaması" (authenticator app) tercih et (Google Authenticator, Authy vb.). Numaran başka bir SIM karta taşınırsa SMS kodları saldırgana gider; doğrulayıcı uygulaması daha güvenlidir.

### Nasıl Yapılır: İki Aşamalı Doğrulama Açma

**Google Hesabı:**
1. myaccount.google.com > Güvenlik
2. "İki adımlı doğrulama" > Başla
3. Telefon numarasını gir, SMS veya arama ile doğrula
4. (Tercihen) "Doğrulayıcı uygulaması" ekle: Google Authenticator ile tara

**Instagram:**
1. Profil > Menü (üç çizgi) > Hesaplar Merkezi
2. Parola ve güvenlik > İki faktörlü kimlik doğrulama > hesabını seç
3. "Kimlik doğrulama uygulaması" seç (SMS veya WhatsApp yerine)
4. Google Authenticator ile QR kodu tara

**WhatsApp:**
1. Ayarlar > Hesap > İki adımlı doğrulama
2. "Etkinleştir" > istenen PIN'i veya parolayı belirle
3. Kurtarma e-postası ekle (unutursan)

**X (Twitter):**
1. Ayarlar ve destek > Ayarlar ve gizlilik > Güvenlik ve hesap erişimi
2. Güvenlik > İki adımlı doğrulama
3. "Doğrulayıcı uygulaması" seç

{{< checklist title="İki Aşamalı Doğrulama Açma" >}}
- Google hesabında iki adımlı doğrulama açıldı
- Instagram'da doğrulayıcı uygulaması aktif
- WhatsApp iki adımlı doğrulama aktif
- X (Twitter) doğrulayıcı uygulaması aktif
- E-Devlet iki adımlı doğrulama açık
- E-posta hesabında iki adımlı doğrulama açık
- Kurtarma kodları güvenli yere kaydedildi
{{< /checklist >}}

## 7.5 Kurtarma Seçenekleri

- **Yap:** Hesaplarına kurtarma telefon numarası ve yedek e-posta ekle.
- **Yapma:** Kurtarma kodlarını (recovery codes) telefonda not olarak tutma.
- **Yap:** Kurtarma kodlarını kağıda yaz, kasa gibi güvenli bir yere koy.

{{< scenario label="Senaryo: Parolamı Unuttum Dolandırıcılığı" >}}
Birisi seni arar: "Ben Google destek ekibinden arıyorum, hesabında şüpheli giriş tespit ettik, parolanı sıfırlamak için sana bir kod gönderiyoruz, lütfen kodu söyle." Aslında saldırgan senin hesabına giriş yapmaya çalışıyor, Google sana doğrulama kodu gönderiyor. Saldırgan bu kodu istiyor. SMS ile gelen kodu asla kimseye söyleme.
{{< /scenario >}}

## 7.6 E-Posta Güvenliği

- **Kural:** E-posta hesabın tüm dijital hayatının anahtarıdır. E-postanı ele geçiren, tüm hesaplarını sıfırlayıp ele geçirir (parola sıfırlama linkleri e-postana gelir).
- **Yap:** E-posta parolan en güçlü parolan olsun. Diğer hiçbir hesapta aynı parolayı kullanma.
- **Yap:** E-postada iki adımlı doğrulama mutlaka açık olsun.
- **Yapma:** E-postana gelen "Hesabın askıya alındı, tıklayın" gibi maillerdeki linklere tıklama. Doğru olabileceğini düşünüyorsan siteye adresini kendin yazarak gir ve oradan kontrol et.
- **Yap:** Gelen kutunu düzenli kontrol et. Tanımadığın göndericilerden gelen ekleri (özellikle .exe, .zip, .pdf) indirme.

## 7.7 Tarayıcı ve Otomatik Giriş Güvenliği

- **Kural:** Tarayıcıda (Chrome, Safari vb.) "Parolayı hatırla / otomatik doldur" özelliğini kapat. Bilgisayarı başkası açtığında tüm hesaplarına doğrudan girer.
- **Yap:** Tarayıcıda kayıtlı parolaların varsa sil. Parola yöneticisi kullan.
- **Yap:** "Giriş yapıldı" / "Oturum açık" bırakılan hesaplardan çıkış yap. Sadece tarayıcıyı kapatmak yetmez.

{{< accordion question="Parola yöneticisi karşılaştırma" id="pwd-mgr" >}}
**Ücretsiz seçenekler:**
- **Bitwarden:** Açık kaynak, ücretsiz plan yeterli, tüm cihazlarda senkronize. Bağımsız denetimlerden geçiyor.
- **KeePassXC:** Yerel depolama, bulut kullanmaz. Tam kontrol isteyenler için. USB bellekte taşınabilir.

**Ücretli seçenekler:**
- **1Password:** Kullanıcı dostu arayüz, aile planı var, seyahat modu (hassas verileri geçici olarak gizler).
- **Dashlane:** VPN (Sanal Özel Ağ, İng. Virtual Private Network) ve karanlık web izleme dahil.

**Tavsiye:** Ücretsiz başlamak için Bitwarden, bütçe varsa 1Password tercih edilebilir. En büyük risk, hiç parola yöneticisi kullanmamaktır.
{{< /accordion >}}

**Örnek senaryo:** Bir gazetecinin Twitter hesabı ele geçirilir. Gazeteci, bir alışveriş sitesinden sızan parolasını başka sitelerde de kullanıyordur. Saldırgan bu parolayı elindeki listeye ekler. Ardından otomatik bir araçla farklı platformlarda dener (credential stuffing). Twitter'da denediğinde hesap açılır, çünkü parola aynıdır. Saldırgan hemen parolayı değiştirir, iki adımlı doğrulama ekler ve gazeteciyi hesabından tamamen kilitler. Gazeteci takipçilerini ve yılların birikimini bir anda kaybeder. Hesabı geri almak haftalar sürer. Sebep basit: aynı parolayı birden fazla yerde kullanmak.

**Saldırı zinciri:** Saldırgan önce parolanı tahmin eder veya İnternette sızdırılmış parola listelerinden bulur. Parolanı ele geçirdikten sonra hesabına normal bir kullanıcı gibi girer. Giriş yaptıktan sonra oturum çerezlerini (session cookies) çalarak başka bir cihazdan hesabında kalıcı olur. Parolanı sonradan değiştirsen bile bazı oturumlar açık kalabilir. Bu yüzden parolayı değiştirince "Tüm cihazlardan çıkış yap" de. İki adımlı doğrulama açıksa saldırgan parolayı bilse bile çoğu zaman ikinci adımda takılır.

**Gerçek olay:** 2019'da güvenlik şirketi UpGuard, üçüncü taraf uygulamalardan kalma 540 milyondan fazla Facebook kaydını açıkta buldu. Bunlar parola değil; yorum, beğeni ve hesap adı gibi kayıtlardı. Ama aynı anda bulunan daha küçük bir dosyada, eski bir uygulamanın yaklaşık 22.000 parolası düz metin olarak duruyordu. Uyarı şuydu: o parolayı başka yerde de kullananlar risk altındaydı.

**Benzetme:** Parola yöneticisi kullanmak, üzerinde her kapının ayrı anahtarı olan bir anahtarlığa benzer. Tek bir anahtarla o anahtarlığı açarsın, içinden her kapıya uygun anahtarı alırsın. Anahtarlık kullanmazsan her kapıya aynı anahtarı takarsın; biri kırıldı mı tüm kapılar açılır.

Bir sabah uyanıp hesabının çalındığını görmektense, bugün bir parola yöneticisi kurmak daha iyidir.

## İlgili Bölümler

- [Cihaz Güvenliği](/tr/cihaz-guvenligi/)
- [Hesap Çalındığında Acil Protokol](/tr/hesap-calma/)
- [Sosyal Mühendislik](/tr/sosyal-muhendislik/)
- [Güvenli Ödeme ve Alışveriş](/tr/guvenli-odeme/)
- [Kimlik Doğrulama ve Oturum Yönetimi](/tr/kimlik-dogrulama-ve-yetkilendirme/)
- [Eşin veya Eski Sevgilin Seni Takip Ediyorsa](/tr/takip-edilmek/)
