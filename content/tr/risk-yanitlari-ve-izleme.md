---
title: 'Risk Yanıtları ve İzleme'
description: 'Dört risk yanıtı kategorisi, kalıntı risk, risk kütüğü, izleme ve kontrol yöntemleri, risk yönetiminin başarısızlık nedenleri.'
lastmod: 2026-12-23
hero: '/img/hero/sss.webp'
---

Riskleri tanımladın, değerlendirdin. Şimdi ne yapacaksın? Karar vermen gereken an: bu riski nasıl karşılayacaksın? Dört seçenek var ve her risk için doğru olanı seçmek, elindeki sınırlı kaynakları en verimli kullanmak demek.

**Özlü kural:** Her riske aynı tepkiyi veren, kaynağını israf eder. Ölçülü davranmayan, ya çok harcar ya çok savunmasız kalır.

## 48.1 Dört Risk Yanıtı

Bir riskle karşılaştığında yapabileceğin dört şey vardır:

- **Kaçınma:** Riskin kaynağından kurtulmak. Sineği öldürmek yerine bataklığı kurutmak. Güvenlik veya regülasyon açısından riskli bir bulut hizmetini hiç kullanmamak gibi.
- **Kabul Etme:** Skoru düşük olan bir risk için aksiyon almamak. Riskin gerçekleşmesi durumunda sonuçlarını kabul ettiğini biliyor olman gerekir.
- **Hafifletme:** Riskin etkisini veya olasılığını azaltmak. Tüm personele düzenli bilgi güvenliği eğitimi vermek, sızma testleri (penetration test) yaptırmak gibi.
- **Transfer Etme:** Riski üçüncü tarafa aktarmak. Sigorta yaptırmak veya güvenliği dışarıdan uzman bir firmaya devretmek gibi.

{{< alert level="info" >}}
Bu dört yanıtı tek tek değil, bir arada kullanabilirsin. Önce hafiflet, kalan kısmı sigortala (transfer), en düşük seviyeyi kabul et. Buna birleştirilmiş risk karşılama denir. Örneğin: Veri merkezi sel riskine karşı cihazları yerden yüksekte kur (hafiflet), kalan hasarı sigortala (transfer), çok küçük olasılığı göze al (kabul).
{{< /alert >}}

## 48.2 Kalıntı Risk

Bir riski hafiflettiğinde veya transfer ettiğinde, tamamen ortadan kalkmaz. Geriye kalan kısma **kalıntı risk** denir.

**Kalıntı Risk = Risk - Risk Savunması Sonuçları**

{{< alert level="warning" >}}
Önlemini aldın diye risk bitti sanma. Kalıntı risk her zaman vardır. Önemli olan, kalıntı riskin kabul edilebilir seviyede olmasıdır.
{{< /alert >}}

## 48.3 Risk Kütüğü

Risk kütüğü (risk register), tüm risklerin, durumlarının ve karşı önlemlerin (countermeasure) kaydedildiği bir depodur. Özel bir yazılım gerekmez; bir Excel dosyası başlangıç için yeter.

Risk kütüğü veriyi tek bir yerde tutar. Farklı ekiplerin elindeki dağınık bilgiyi birleştirir. Yönetim kuruluna okunmayacak e-posta raporları yerine tek bir tablo sunar. Tüm risklerin büyük resmini tek panelden görmeni sağlar.

İyi bir risk kütüğü şunları içerir:

{{< checklist title="Risk Kütüğü İçeriği" >}}
- Risk tanımı ve kategorisi
- Olasılık ve etki değerlendirmesi
- Risk skoru (öncelik)
- Seçilen yanıt stratejisi (kaçın/kabul/hafiflet/transfer)
- Sorumlu kişi ve departman
- Durum (açık, kapalı, izleniyor)
- Hedef kapanış tarihi
{{< /checklist >}}

## 48.4 İzleme ve Kontrol

Riski kütüğe eklemek yetmez. İzleme ve kontrol şarttır. İki temel yöntem:

**Sürekli İzleme**
- Rutin iş operasyonlarının parçasıdır
- Personel toplantıları, operasyonel incelemeler
- Risk komitesi toplantıları (aylık veya üç aylık)
- Anahtar risk göstergeleri (KRI) takibi

**Ayrı Değerlendirme**
- Belirli zamanlarda veya yapısal değişikliklerde yapılır
- Organizasyon dışı inceleme (üçüncü taraf denetim)
- İç inceleme (kendi ekibinle)
- Eş inceleme (iç ve dış ekipler birlikte)

**İzleme Araçları**
- Risk kütüğü Excel dosyaları: Giriş seviyesi, ekstra masraf yok
- Veri analitiği ve görselleştirme panelleri: Veri kaynağından otomatik arayüz üretir
- Kurumsal risk yönetimi yazılımları: Pahalıdır, panel ve analizi içinde barındırır

## 48.5 Neden Başarısız Olur?

Risk yönetimi iyi kurulmuş bile olsa başarısız olabilir. En yaygın nedenler:

- **Risk kültürünün olmaması:** Risk bildirmenin değil, bildirmemenin sorun çıkardığı bir ortam yoksa, insanlar konuşmaz.
- **Direnen insanlar:** "Eski köye yeni adet getirmeyin" zihniyeti. Bunlar plan yapmana bile engel olur; en büyük risk kendileridir.
- **Tepe yönetimin kayıtsızlığı:** Yönetim kurulu siber güvenliğe önem vermiyorsa, bütçe ve kaynak gelmez. Olay olduktan sonra ise üç katı parayı üç günde öderler.
- **İletişim eksikliği:** Risk yönetim planı kurumda paylaşılmazsa, her departman kendi başına hareket eder.
- **Stratejiye dahil etmemek:** Risk yönetimi ayrı bir süreç olarak duruyorsa, iş stratejisiyle bütünleşmez. Yeni riskler oluşmaya devam eder.

{{< alert level="info" >}}
Birçok kurum risk yönetimini başlatır ama sonuna kadar götüremez. Süreci düzenli işleten kurum ise krizlere daha hazırlıklı girer ve rakiplerinin önüne geçer.
{{< /alert >}}

{{< dodont >}}
+ Risk kütüğünü düzenli güncelle, sorumlu kişileri takip et
+ Kalıntı riskin seviyesini bil ve kabul edilebilir sınırlarda tut
+ Tepe yönetimi risk kültürüne dahil et
- Risk kütüğünü bir kez yazıp unutma
- Yalnızca teknik önlemlere güvenme, süreci ve insanı atlama
- Önlem almayı olay sonrasına bırakma
{{< /dodont >}}

{{< scenario label="Senaryo: İç Tehdit ve Eksik İzleme" >}}
Bir çalışan ayrılma sürecinde, müşteri veritabanını kişisel bulut depolamasına kopyalıyor. Bunu fark ettiğinde risk çoktan sorun olmuş durumda. Risk kütüğüne bakıyorsun: "İç tehdit - veri sızdırma" riski yazılı ama yanıt stratejisi boş. Departman müdürü bu çalışanın erişim yetkilerini revize etmemiş. Şimdi kriz yönetiyorsun: hukuk süreci, KVKK (Kişisel Verilerin Korunması Kanunu) ihlal bildirimi, müşteri bilgilendirmesi. Oysa doğru yanıt stratejisi uygulanmış olsaydı, ayrılan personelin erişimi aynı gün kapatılır (hafifletme), log izleme kurulurdu (izleme). Kalıntı risk her zaman vardır ama doğru yanıt seçimi, krizi baştan önler.
{{< /scenario >}}

{{< scenario label="Senaryo: Risk Kabul mu, Azaltma mı?" >}}
Kurumda eski bir HR sistemi var. Destek süresi doldu, güncelleme almıyor. Zafiyet (vulnerability) değerlendirmesinde kritik açıklar çıktı. Niceliksel hesap: sistemde 5.000 çalışan verisi var, tek seferlik kayıp riski 200.000 TL. Yıllık olasılık %30. YKB = 60.000 TL. Çözüm: yama desteği olan yeni sisteme geçiş 150.000 TL (tek seferlik). Riski kabul etmek mi daha ucuz? Kısa vadede evet. Ama KVKK ihlali durumunda idari para cezası bu rakamın çok üstüne çıkabilir. Risk kabul etme kararı sadece maliyete değil, yasal ve itibari etkiye de bakmalı.
{{< /scenario >}}

## 48.6 Bilgi Kontrolü

{{< accordion question="S4. Aşağıdakilerden hangisi vakit alan, pahalı ve utanç verici bir süreçtir?" id="test-45-s4" >}}

a. Risk Yönetimi  
b. **Kriz Yönetimi ✓**  
c. Zaman Yönetimi  
d. Gayrimenkul alarak vatandaşlık edinimi

{{< /accordion >}}

{{< accordion question="S7. Aşağıdakilerden hangisi risk hafifletme değildir?" id="test-45-s7" >}}

a. **Kur korumalı TL vadeli mevduat ✓**  
b. Evlilik sözleşmesi  
c. Yedek anahtar  
d. Halt yedikten sonra kutsal mekanlarda poz verip medyaya servis etme

{{< /accordion >}}

## 48.7 Siber Sigorta ve Risk Transferi

Risk "transferi" yanıtı, mali yükü üçüncü tarafa kaydırmaktır. En yaygın araç: **siber sigorta**. 2020'lerden itibaren siber sigorta pazarı hızla büyüyor; Türkiye'de de siber sigorta ürünü sunan şirketler var.

**Siber sigorta neyi kapsar?**

**First-party (kendi zararın):**
- İhlal sonrası müdahale maliyeti (IR firması, forensik)
- İş durması kaybı (business interruption)
- Veri geri yükleme maliyeti
- Müşteri bilgilendirme maliyeti (KVKK zorunlu)

**Third-party (başkasının zararı):**
- Müşteri davaları
- Regülatör cezaları (KVKK, GDPR): kapsamı poliçeye ve ülke hukukuna göre değişir, mutlaka sor
- Sözleşmesel tazminat

**Neleri kapsamıyor (genelde)?**
- Önceden bilinen açıklar
- Savaş, terörizm
- Fidye ödemesi (bazı poliçeler öder, bazıları ödemez)
- Kripto varlık kaybı
- İçeriden kasıtlı sızma

**Underwriting süreci:**

Sigorta şirketi poliçe vermeden önce sizin güvenlik olgunluğunuzu değerlendirir. Zayıfsa: poliçe pahalı veya verilmez. Güçlüyse: prim düşük, kapsam geniş. Tipik sorular:
- MFA (Çok Faktörlü Doğrulama, İng. Multi-Factor Authentication) zorunlu mu?
- Yedekler çevrimdışı mı?
- IR planı var mı?
- Çalışan eğitimi düzenli mi?
- EDR/SIEM kurulu mu?

Sigorta, aynı zamanda bir "güvenlik denetimi" görevi görür. İyi not almak için iyi güvenlik gerek.

**İhlal anında:**

Poliçede belirlenen IR firmasıyla çalışmak zorunda kalabilirsiniz. Sigorta şirketine hemen haber verin — onaysız masraflar karşılanmayabilir. Tüm iletişim yazılı (e-posta), gecikme kayıt altında.

{{< alert level="info" >}}
Siber sigorta bir "güvenlik" değildir; "mali risk azaltma"dır. Tek başına yeterli değil — IR planı, yedekleme, eğitimle birlikte kullanılır. Sigorta şirketinin "siz zaten koruyamadınız" diyerek ödemeyi reddetmesi (ihmal iddiası) görülebilir; bu yüzden iyi dokümantasyon şart.
{{< /alert >}}

## İlgili Bölümler

- [Risk Temelleri](/tr/risk-temelleri/)
- [Risk Kategorileri ve Değerlendirme](/tr/risk-kategorileri-ve-degerlendirme/)
- [KVKK: Teknik Tedbirler](/tr/kvkk-teknik-tedbirler/)
- [Haftalık Kontrol Listesi](/tr/haftalik-kontrol/)
- [Kurumsal Kontrol Kartları](/tr/kurumsal-kontrol-kartlari/)
