---
title: 'Tehdit Modelleme Pratiği'
description: 'Ücretsiz tehdit modelleme araçları, 5 kişilik ekiple 2 saatlik beyin fırtınası oturumu ve başarı kuralları.'
lastmod: 2026-12-23
hero: '/img/hero/kontrol-kartlari.webp'
---

Teoriyi öğrendin: STRIDE, PASTA, SDL (Güvenli Geliştirme Yaşam Döngüsü, İng. Security Development Lifecycle). Peki bunu yarın nasıl uygulayacaksın? Tehdit modelleme yapmak için pahalı araçlar veya aylar sürecek projeler gerekmez. Beş kişi, iki saat, bir oda ve kağıt kalem. Bu kadar.

**Özlü kural:** Hiç yapmamaktansa kağıt-kalemle sade bir başlangıç bile muhteşemdir. Önemli olan başlamak.

## 52.1 Ücretsiz Araçlar

Tehdit modellemek için özel yazılım şart değildir. Ama dijital araçlar kalıcı sonuç için faydalıdır.

{{< checklist title="Başlangıç Seviyesi" >}}
- Microsoft Threat Modeling Tool - Otomatik STRIDE analizi, yalnızca Windows
- IriusRisk Community Edition - Otomatik, kolay, web tabanlı
- Draw.io / Lucidchart - Hızlı veri akış diyagramı çizimi
{{< /checklist >}}

{{< checklist title="Profesyonel Seviye" >}}
- OWASP Threat Dragon - Görsel, açık kaynak; STRIDE, LINDDUN ve CIA gibi yöntemleri destekler
- Cairis - Akademik kökenli, açık kaynak; risk, gereksinim ve veri akışı modelleme
- PyTM - Threat-Model-as-Code, CI/CD pipeline entegrasyonu
{{< /checklist >}}

{{< alert level="tip" >}}
Öneri: Başlangıç için IriusRisk (otomatik, kolay). Profesyonel kullanım için OWASP Threat Dragon (esnek, açık kaynak). Tehdit modeli zayıf noktalarını ayrıntısıyla anlatır. Çevrimiçi bir araç kullanmadan önce verinin nerede durduğuna ve kimin görebildiğine bak.
{{< /alert >}}

## 52.2 2 Saatlik Pratik Oturum

Beş kişilik bir ekiple iki saatte somut, ölçülebilir bir tehdit modeli üretebilirsin.

**Kimler olmalı?**

- **Moderatör:** Güvenlik uzmanı, oturumu yönetir
- **Sistem mimarı:** Sistem iskeletini çizer
- **Yazılım mimarı:** Kodun derinliklerini bilir
- **İş analisti:** Parayı ve müşteriyi düşünür
- **Test uzmanı:** Sorun çıkarabilecek yerleri arar

**Zaman çizelgesi:**

| Dakika | Aktivite | Ne yapılır? |
|--------|----------|-------------|
| 0-15 | Hedef belirleme | "Bizi en çok ne korkutuyor?" Örn: kimlik hırsızlığı |
| 15-45 | Sistem diyagramı | Sistem mimarı akışı çizer. Hassas veriler nerede? |
| 45-75 | STRIDE analizi | Altı kategoriye göre tehditler sıralanır |
| 75-105 | Risk sıralama | PASTA ile önceliklendirme. En kritik tehditler seçilir |
| 105-120 | Çözüm üretimi | Her kritik tehdit için çözüm, sorumlu ve tarih atanır |

{{< alert level="warning" >}}
Oturum sonunda her çözüm için bir sorumlu ve tamamlanma tarihi atamak şarttır. Takip olmayan eylem, eylem değildir. Ölçemiyorsan yoktur.
{{< /alert >}}

## 52.3 Başarı Kuralları

Dört kural, oturumun başarısını belirler:

- **Eleştiri yok, fikir var:** Beyin fırtınası eleştiri meydanı değildir. Aptalca görünen sorular, ciddi sorunları ortaya çıkarabilir. Hiç kimse öyle düşünmemiş olabilir.
- **Teknik değil, insan dili:** "SQL injection" yerine "kötü niyetli kodla veritabanı çalınabilir" de. Herkes anlasın.
- **Stressiz ortam:** Her aşamayı 5 dakika erken bitir. Kalan vakitte çay iç. Beyin fırtınası stresle olmaz.
- **Araçları aktif kullan:** Threat Dragon'u ortak ekrana yansıt. Biri çizsin, herkes katkı versin.

{{< dodont >}}
+ 5 kişilik ekiple 2 saatlik oturumlarla başla
+ Rolleri net dağıt: moderatör, mimar, geliştirici, iş analisti, testçi
+ Oturum sonunda her çözüme sorumlu ve tarih ata
+ Eleştiri yok kuralını uygula; tüm fikirleri yaz
- Tehdit modellemeyi tek başına yapma
- Oturumda eleştiri kültürü yaratma, fikirleri engelleme
- Çözümlere sorumlu atamadan oturumu bitirme
- Teknik jargonla iş analistini ve karar vericileri dışarıda bırakma
{{< /dodont >}}

{{< scenario label="Senaryo: İlk Oturum" >}}
Beş kişilik ekip toplantı odasında toplandı. Hedef: müşteri kimlik doğrulama sisteminin tehdit modelini çıkarmak. İlk 15 dakikada herkes "bizi en çok ne korkutuyor" sorusuna cevap aradı. Sistem mimarı tahtaya veri akışını çizdi; yazılımcı hangi noktalarda dışarıdan girdi alındığını işaretledi. STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) analizinde, kimlik doğrulama uç noktasına yönelik sahtekarlık (spoofing) ve hizmet dışı bırakma riski ortaya çıktı. Oturum sonunda iki kritik tehdit için sorumlu ve iki haftalık teslim tarihi atandı. İlk oturum mükemmel değildi ama artık bir başlangıç noktası, çizilmiş bir diyagram ve sahiplenilmiş eylemler vardı.
{{< /scenario >}}

{{< accordion question="Tehdit modellemesini ne sıklıkla tekrarlamalıyım?" id="tm-siklik" >}}
Önemli bir sistem değişikliği olduğunda mutlaka. Yeni bir özellik eklendiğinde, dış bir bağımlılık (üçüncü parti API, kütüphane) devreye girdiğinde, mimari değiştiğinde veya büyük bir güvenlik olayı yaşandığında. Statik bir doküman olarak bir kenarda durmasın. Üç ayda bir gözden geçirme rutini oluşturman iyi bir başlangıçtır.
{{< /accordion >}}

{{< accordion question="Tehdit modelleme oturumunda kimlerin olması şart?" id="tm-katilimci" >}}
En azından sistemi bilen biri (mimarı), kodu yazan biri (geliştirici), sistemi kullananı temsil eden biri (iş analisti) ve oturumu yönetecek bir moderatör. Tek başına bir güvenlik uzmanı kapalı bir odada tehdit modeli üretemez; çünkü sistemin iş mantığını ve gerçek kullanım senaryolarını tam bilemez. Farklı bakış açıları oturumun temelidir.
{{< /accordion >}}

## İlgili Bölümler

- [STRIDE ve PASTA](/tr/stride-ve-pasta/)
- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [Haftalık Kontrol Listesi](/tr/haftalik-kontrol/)
- [Kurumsal Kontrol Kartları](/tr/kurumsal-kontrol-kartlari/)
