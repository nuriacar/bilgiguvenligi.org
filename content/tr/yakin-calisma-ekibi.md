---
title: 'Yakın Çalışma Ekibi Güvenliği'
description: 'Parola devretme yasağı, rol tabanlı yetki yönetimi, personel ayrılma protokolü ve ekip iletişim kuralları.'
lastmod: 2026-12-23
hero: '/img/hero/yakin-calisma-ekibi.webp'
---

Bir siyasetçinin en büyük gücü, ekibidir. Ama en büyük zafiyeti de ekibidir. Danışman, yakın çalışma ekibi, sekreter... Bu kişilerin her biri, siyasetçinin dijital dünyasının bir anahtarına sahiptir. O anahtarlardan biri koptu mu, tüm bina tehlikeye girer. Bir danışmanın telefonu ele geçirildiğinde, siyasetçinin programı, konumu, stratejileri ve özel yazışmaları anında saldırganın eline geçer. Zayıf halka siyasetçi değil, en az korunan ekip üyesidir.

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
  - **Facebook / Instagram:** Business Manager üzerinden kısmi erişim (yalnızca gereken görevler).
  - **X (Twitter):** Yetki devri (Delegate) özelliği.
- **Avantaj:** Danışman ayrıldığında yetkisi tek tıkla geri alınır. Parola değiştirmeye gerek kalmaz.

{{< accordion question="Yetki matrisi" id="auth-matrix" >}}
**Sosyal Medya Yetki Matrisi:**
- **Facebook / Instagram:** Business Manager üzerinden kısmi erişim verilir. Danışman parolayı bilmeden içerik yönetebilir. Sayfayı silmeye kadar her şeye izin veren tam kontrolü en az kişide tut.
- **X (Twitter):** Yetki devri (Delegate) ile üye davet edilir, yalnızca ihtiyacı olan rol verilir.
- **Diğer platformlar:** Benzer rol tabanlı erişim araçları kullanılır. Ana parola asla paylaşılmaz.
- **Ayrılma anında:** Tüm roller tek tıkla kaldırılır, parola değişikliğine gerek kalmaz.
{{< /accordion >}}

## 31.3 Ekibin Cihaz Güvenliği

- **Kural:** Siyasetçinin yanındaki tüm ekibin telefonları en az siyasetçinin telefonu kadar korunur.
- **Neden:** Danışmanın telefonu ele geçirilirse siyasetçinin programı, konumu, mesajlaşmaları ve stratejileri sızar. Zayıf halka siyasetçi değil, ekibidir.

{{< checklist title="Ekip Cihaz Denetim Kontrol Listesi" >}}
- Ekibin tüm telefonlarında ekran kilidi aktif
- Danışman telefonlarında casus yazılım taraması yapıldı
- WhatsApp ve Signal mesajlaşmalarında otomatik silme açık
- Ekip cihazlarında bulut yedekleme kapatıldı
- Ekibin sosyal medya hesaplarında iki adımlı doğrulama aktif
- Danışman cihazları düzenli güvenlik güncellemesi alıyor
{{< /checklist >}}

## 31.4 Personel Ayrılma Protokolü

- **Kural:** Ekipten ayrılan her personel için derhal şu adımlar atılır:
  1. Tüm sosyal medya hesaplarındaki yetkileri kaldırılır (Business Manager, X yetki devri).
  2. Paylaşılan e-posta gruplarından, WhatsApp gruplarından çıkarılır.
  3. Ortak belge depolarına (Google Drive, Dropbox vb.) erişimi kesilir.
  4. Bildiği veya bilebileceği tüm parolalar derhal değiştirilir.
  5. Fiziksel erişim (ofis anahtarı, araç, vb.) geri alınır.
- **Kural:** Ayrılan personelin cihazı kurum verileriyle doluysa, cihaz kuruma iade edilir ve fabrika ayarlarına döndürülür.
- **Yapma:** "Güvenilir" biri ayrılıyor diye bu adımlar atlanmaz. En zararlı sızıntılar çoğu zaman ayrılan eski çalışanlardan gelir.

{{< alert level="warning" >}}Personel ayrılma protokolü uygulaması geciktirildiğinde, ayrılan kişi tüm kurumsal hesaplara, belgelere ve iletişim kanallarına erişimini sürdürür. En zararlı sızıntılar çoğu zaman ayrılan eski çalışanlardan gelir.{{< /alert >}}

## 31.5 Ekip İletişim Protokolü

- **Kural:** Siyasetçi ve ekip arasında "kim ne zaman hangi kanaldan iletişim kurar" bellidir:
  - **Acil:** Telefonla arama (tanıdık numara).
  - **Strateji:** Signal / kaybolan mesaj.
  - **Genel bilgi:** İş e-postası.
  - **Sosyal medya:** Yalnızca Business Manager ve X yetki devri üzerinden.
- **Kural:** Siyasetçi her konuda "acil" diye rahatsız edilmez. Aciliyet derecesini belirleyen bir filtre mekanizması (yakın çalışma ekibi) zorunludur.

{{< scenario label="Senaryo: Ayrılan Personel" >}}
Ekipte iki yıldır çalışan danışman ayrılıyor. Ayrılış anında: Business Manager'dan Facebook/Instagram yetkileri kaldırılıyor, X'teki devredilmiş yetkisi siliniyor. Tüm WhatsApp gruplarından çıkarılıyor. Google Drive ortak klasör erişimi kesiliyor. Danışmanın bildiği tüm parolalar değiştiriliyor. Ofis anahtarı ve araç teslim alınıyor. Danışmanın telefonu kurum verilerini içeriyorsa fabrika ayarlarına döndürülüyor.
{{< /scenario >}}

**Örnek senaryo:** Bir kampanyadan ayrılan çalışan, eski parolasıyla e-posta sistemine girmeye devam ediyor. Aylarca strateji belgelerini rakip ekibe sızdırıyor. Durum ancak bir güvenlik denetiminde, eski hesabın kapatılmadığı fark edilince ortaya çıkıyor. Ayrılma protokolü bu yüzden "güvenilir" kişiler için bile atlanmaz.

**Benzetme:** Ekip güvenliği, bir kalenin surları gibidir. En yüksek kuleyi yaparsın ama surun dibindeki küçük bir delikten düşman içeri girer. O delik, zayıf korunan bir danışmanın telefonudur.

## İlgili Bölümler

- [Çift Telefon Sistemi](/tr/cift-telefon/)
- [Mesajlaşma Güvenliği](/tr/mesajlasma/)
- [Aile Üyelerinin Hedef Alınması](/tr/aile-guvenlik/)
