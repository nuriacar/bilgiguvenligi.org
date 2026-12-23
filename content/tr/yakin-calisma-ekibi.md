---
title: 'Yakın Çalışma Ekibi Güvenliği'
description: 'Parola devretme yasağı, rol tabanlı yetki yönetimi, personel ayrılma protokolü ve ekip iletişim kuralları.'
lastmod: 2026-12-23
hero: '/img/hero/yakin-calisma-ekibi.webp'
---

Bir siyasetçinin en büyük gücü, ekibidir. Ama en büyük zafiyeti de ekibidir. Danışman, yakın çalışma ekibi, sekreter... Bu kişilerin her biri, siyasetçinin dijital dünyasının bir anahtarına sahiptir. O anahtarlardan biri koptu mu, tüm bina tehlikeye girer. Bir danışmanın telefonu ele geçirildiğinde, siyasetçinin programı, konumu, stratejileri ve özel yazışmaları anında saldırganın eline geçer.

**Saldırı zinciri:** Ekip üzerinden gelen saldırı en tehlikeli saldırı türlerinden biridir. Saldırgan önce yetkili bir hesap çalar, sonra rehberi ve mesajları tarayarak kimin kimle bağlantılı olduğunu keşfeder, ardından çaldığı hesap üzerinden başkalarına senin adına mesaj atar. Bu zincir böyle büyür: bir kişinin hesabı ele geçirilir, tüm ekip tehdit altına girer. En zayıf halka genelde siyasetçi değil, en az korunan ekip üyesidir.

**Hızlı ipucu:** 30 saniyede yap: Personel listeni gözden geçir. Ayrılan var mı? Hesapları hâlâ aktif mi? Her ayrılan kişinin yetkilerini derhal geri al.

## 31.1 Parola Devretme Yasağı

- **Kural:** Yakın çalışma ekibi, danışman veya sekreter siyasetçinin kişisel e-posta, e-Devlet veya sosyal medya hesaplarının ana parolasını bilmez.
- **İstisna:** Acil durumda geçici erişim verildiyse, iş bitiminde parola anında değiştirilir. Bu kural ihlal edildiğinde sıfır tolerans uygulanır.

{{< dodont >}}
+ Acil durumda geçici erişim ver, iş bitince parolayı değiştir
+ Sosyal medya için Business Manager (Meta) ve yetki devri (X) kullan
+ Personel ayrılınca yetkileri tek tıkla geri al
- Siyasetçinin hesap parolasını yakın çalışma ekibine verme
- Sosyal medya parolasını danışmanlarla paylaşma
- Ayrılan personelin yetkilerini açık bırakma
{{< /dodont >}}

## 31.2 Rol Tabanlı Yetki Yönetimi

- **Kural:** Sosyal medya hesaplarını yönetecek danışmanlara parola verilmez. Bunun yerine platformların resmi araçları kullanılır:
  - **Facebook / Instagram:** Business Manager (yeni adıyla Meta işletme portföyü) üzerinden kısmi erişim (yalnızca gereken görevler).
  - **X (Twitter):** Yetki devri (Delegate) özelliği.
- **Avantaj:** Danışman ayrıldığında yetkisi tek tıkla geri alınır. Parola değiştirmeye gerek kalmaz.
- **Kural:** Önemli sayfalarda tam kontrol en az iki güvenilir kişide olsun. Tek kişideyse kaybolan bir telefon herkesi dışarıda bırakabilir.

{{< accordion question="Yetki matrisi" id="auth-matrix" >}}
**Sosyal Medya Yetki Matrisi:**
- **Facebook / Instagram:** Business Manager üzerinden kısmi erişim verilir. Danışman parolayı bilmeden içerik yönetebilir. Sayfayı silmeye kadar her şeye izin veren tam kontrolü en az kişide tut.
- **X (Twitter):** Yetki devri (Delegate) ile üye davet edilir, yalnızca ihtiyacı olan rol verilir.
- **Diğer platformlar:** Benzer rol tabanlı erişim araçları kullanılır. Ana parola asla paylaşılmaz.
- **Ayrılma anında:** Tüm roller tek tıkla kaldırılır, parola değişikliğine gerek kalmaz.
{{< /accordion >}}

## 31.3 Ekibin Cihaz Güvenliği

- **Kural:** Siyasetçinin yanındaki tüm ekibin telefonları en az siyasetçinin telefonu kadar korunur.
- **Neden:** Danışmanın telefonu ele geçirilirse siyasetçinin programı, konumu, mesajlaşmaları ve stratejileri sızar.
- **Kural:** Mümkünse ekibe iş telefonu ver. Kişisel telefonda asgari kurallar isteyebilirsin ama telefonu karıştıramazsın. Kuralları işe başlamadan yazılı konuş.

{{< checklist title="Ekip Cihaz Denetim Kontrol Listesi" >}}
- Ekibin tüm telefonlarında ekran kilidi aktif
- WhatsApp ve Signal'de bağlı cihazlar her ay kontrol ediliyor
- Hassas sohbetlerde otomatik silme açık (yazışmayı saklama yükümlülüğü yoksa)
- Sohbet yedekleri kapalı veya uçtan uca şifreli
- Telefon kaybolursa kimin aranacağını herkes biliyor
- Ekibin sosyal medya hesaplarında iki adımlı doğrulama aktif
- Danışman cihazları düzenli güvenlik güncellemesi alıyor
{{< /checklist >}}

## 31.4 Personel Ayrılma Protokolü

- **Kural:** Ekipten ayrılan her personel için derhal şu adımlar atılır:
  1. Tüm sosyal medya hesaplarındaki yetkileri kaldırılır (Business Manager, X yetki devri).
  2. Paylaşılan e-posta gruplarından, WhatsApp gruplarından çıkarılır.
  3. Ortak belge depolarına (Google Drive, Dropbox vb.) erişimi kesilir.
  4. Kendi iş hesabı kapatılır, açık oturumları sonlandırılır.
  5. Bildiği veya bilebileceği tüm parolalar derhal değiştirilir (Wi-Fi parolası ve alarm kodu dahil).
  6. Fiziksel erişim (ofis anahtarı, araç, vb.) geri alınır.
- **Kural:** Kuruma ait cihaz iade edilir. Saklanması gereken veri alınır, sonra cihaz sıfırlanır. Kötüye kullanım şüphesi varsa sıfırlama: önce avukata ve adli bilişim uzmanına danış, yoksa kanıt gider.
- **Kural:** Kişisel telefondan yalnızca iş verisi ve iş hesapları, kişiyle birlikte kaldırılır. Onun telefonunu sıfırlamaya hakkın yok.
- **Yapma:** "Güvenilir" biri ayrılıyor diye bu adımlar atlanmaz. Mesele güvensizlik değil: kimsenin bakmadığı eski bir hesap, parolayı bulan herkese açık kapıdır.

{{< alert level="warning" >}}Personel ayrılma protokolü uygulaması geciktirildiğinde, ayrılan kişi tüm kurumsal hesaplara, belgelere ve iletişim kanallarına erişimini sürdürür. Sızıntı bazen bilerek olur, bazen de unutulan hesabı başkası ele geçirdiği için.{{< /alert >}}

## 31.5 Ekip İletişim Protokolü

- **Kural:** Siyasetçi ve ekip arasında "kim ne zaman hangi kanaldan iletişim kurar" bellidir:
  - **Acil:** Telefonla arama (tanıdık numara).
  - **Strateji:** Signal / kaybolan mesaj.
  - **Genel bilgi:** İş e-postası.
  - **Sosyal medya:** Yalnızca Business Manager ve X yetki devri üzerinden.
- **Kural:** Siyasetçi her konuda "acil" diye rahatsız edilmez. Aciliyet derecesini belirleyen bir filtre mekanizması (yakın çalışma ekibi) zorunludur.
- **Kural:** Alışılmadık istek ikinci bir yoldan doğrulanır. Para, parola, kod, IBAN değişikliği, ani program değişikliği: bildiğin numaradan geri ara. Mesaj patrondan geliyor görünse bile, ses ve görüntü taklit edilebilir. Doğruladığı için kimseye kızılmaz.

{{< scenario label="Senaryo: Ayrılan Personel" >}}
Ekipte iki yıldır çalışan danışman ayrılıyor. Ayrılış anında: Business Manager'dan Facebook/Instagram yetkileri kaldırılıyor, X'teki devredilmiş yetkisi siliniyor. Tüm WhatsApp gruplarından çıkarılıyor. Google Drive ortak klasör erişimi kesiliyor. Danışmanın bildiği tüm parolalar değiştiriliyor. Ofis anahtarı ve araç teslim alınıyor. İş telefonu yedeklenip sıfırlanıyor. Kendi telefonundan iş hesabını birlikte kaldırıyorsunuz.
{{< /scenario >}}

**Örnek senaryo:** Bir kampanyadan ayrılan çalışan, eski parolasıyla e-posta sistemine girmeye devam ediyor. Aylarca strateji belgelerini rakip ekibe sızdırıyor. Durum ancak bir güvenlik denetiminde, eski hesabın kapatılmadığı fark edilince ortaya çıkıyor. Ayrılma protokolü bu yüzden "güvenilir" kişiler için bile atlanmaz.

**Benzetme:** Ekip güvenliği, bir kalenin surları gibidir. En yüksek kuleyi yaparsın ama surun dibindeki küçük bir delikten düşman içeri girer. O delik, zayıf korunan bir danışmanın telefonudur.

## İlgili Bölümler

- [Çift Telefon Sistemi](/tr/cift-telefon/)
- [Mesajlaşma Güvenliği](/tr/mesajlasma/)
- [Aile Üyelerinin Hedef Alınması](/tr/aile-guvenlik/)
