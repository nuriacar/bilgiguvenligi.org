---
title: 'Tehdit Modelleme Çerçeveleri'
description: 'Microsoft SDL, DREAD ve tehdit modelleme çerçevelerine genel bakış. Hangi çerçeveyi ne zaman seçmelisin?'
lastmod: 2026-12-23
hero: '/img/hero/tehdit-modelleme.webp'
---

Tehdit modelleme, bir sistemi diyagramlarla görselleştirerek riskleri nesnelleştirme sürecidir. Risk yönetimini kağıt üzerinde yapar; tehditleri somut hale getirir. Risk yönetiminden farkı şudur: risk yönetimi soyut sayılarla çalışır, tehdit modelleme görsel diyagramlarla.

{{< alert level="info" >}}
Tehdit modellemenin temelleri (dört soru, tehdit aktörleri, kişisel tehdit profili) için <a href="/tr/tehdit-modelleme/" class="link">Tehdit Modelleme</a> bölümüne bak. Bu bölüm kurumsal çerçevelere odaklanır.
{{< /alert >}}

**Özlü kural:** Tehdit modelleme yapmak için pahalı bir araca değil, kağıt ve kaleme ihtiyacın var. Önemli olan disiplin ve süreçtir.

## 50.1 Neden Çerçeveye İhtiyacın Var?

Tehdit modelleme (threat modeling) yaparken "neye bakmalıyım?" sorusu kritiktir. Çerçeveler bu soruya sistematik cevap verir. Çerçevesiz tehdit modelleme, rastgele beyin fırtınası olur; önemli tehditler gözden kaçar.

Başlıca çerçeveler:

| Çerçeve | Yaklaşım | Kim üretti |
|---------|----------|------------|
| SDL | Geliştirme yaşam döngüsü | Microsoft |
| STRIDE | Model odaklı (CIA) | Microsoft |
| PASTA | Risk odaklı (saldırgan bakışı) | Bağımsız |
| DREAD | Risk puanlama | Microsoft (terk etti) |

## 50.2 Microsoft SDL

SDL (Security Development Lifecycle), geliştirmenin her aşamasında güvenliği savunan bir çerçevedir. Temel parçalarından biri tehdit modellemedir. Microsoft tehdit modellemeyi beş adımda anlatır; adımlar döngüsel olarak tekrar eder:

1. **Tanımla (Define):** Programın güvenlik gereksinimlerini ve kapsamını belirle.
2. **Diyagramla (Diagram):** Uygulamanın veri akış diyagramını çıkar. Sınırları ve güven seviyelerini netleştir.
3. **Tespit et (Identify):** Diyagram üzerinden tehditleri tanımla. STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) veya PASTA kullan.
4. **Azalt (Mitigate):** Tespit edilen tehditler için savunma planı yap.
5. **Doğrula (Validate):** Tüm önlemlerin uygulandığını ve tehditlerin hafifletildiğini teyit et.

{{< alert level="tip" >}}
SDL, yeni bir sistem geliştiriyorsan en iyi başlangıçtır. Tasarım aşamasından itibaren güvenliği dahil eder; sonradan ekleme zorunluluğunu ortadan kaldırır.
{{< /alert >}}

{{< dfd-diagram >}}

## 50.3 DREAD

DREAD (Damage, Reproducibility, Exploitability, Affected Users, Discoverability), her tehdidi beş kritere göre puanlayan bir değerlendirme modelidir:

- **Damage (Zarar):** Saldırı gerçekleşirse ne kadar zarar olur?
- **Reproducibility (Tekrarlanabilirlik):** Saldırıyı tekrarlamak ne kadar kolay?
- **Exploitability (Sömürülebilirlik):** Saldırıyı gerçekleştirmek ne kadar teknik bilgi gerektirir?
- **Affected Users (Etkilenen Kullanıcılar):** Kaç kişi etkilenir?
- **Discoverability (Keşfedilebilirlik):** Saldırı yüzeyi (attack surface) ne kadar görünür?

{{< alert level="warning" >}}
DREAD, 2008'den beri Microsoft tarafından resmi olarak terk edilmiştir. Verdiği risk değerlendirmesi tutarlı ve objektif değildir. Endüstride hala kullanılır, ancak tek başına güvenilir bir ölçüt değildir. STRIDE veya PASTA ile birlikte kullanılması önerilir.
{{< /alert >}}

## 50.4 Hangi Çerçeveyi Seçmeli?

- **Yeni geliştirme yapıyorsan:** SDL ile başla. Tasarım aşamasında güvenliği göm.
- **Var olan sistemi inceliyorsan ve tehdit modellemede yeniysen:** STRIDE kullan. Basit, yapılandırılmış, öğrenmesi kolay.
- **Var olan sistemi inceliyorsan ve kompetansın yüksekse:** PASTA kullan. Risk odaklı, saldırgan bakış açısıyla, daha derin analiz.

{{< dodont >}}
+ Tasarım aşamasında tehdit modellemeye başla, sonraya bırakma
+ Birden fazla çerçeveyi birlikte kullan (SDL + STRIDE gibi)
+ Ekipten farklı rolleri dahil et; tek başına yapma
- DREAD sonuçlarını tek başına karar için kullanma
- Pahalı bir araca ihtiyacın olduğunu düşünme
- Tehdit modelini bir kez yapıp rafa kaldırma
{{< /dodont >}}

{{< scenario label="Senaryo: E-Ticaret Sitesi Tehdit Modellemesi" >}}
Bir e-ticaret sitesi geliştiriyorsun. Ödeme alıyorsun, kullanıcı bilgileri tutuyorsun. SDL'nin beş tehdit modelleme adımı: 1) Tanımla: Korumam gereken veriler ödeme bilgileri ve kişisel bilgiler. 2) Diyagramla: Kullanıcı, Web sunucusu, Veritabanı ve ödeme ağ geçidi. 3) Tespit et: STRIDE ile tehditleri çıkar. Sahtekarlık (kullanıcı taklidi), bilgi açığa çıkma (veritabanı sızması), hizmet dışı bırakma (DDoS). 4) Azalt: İki adımlı doğrulama (two-factor authentication, 2FA), şifreli veritabanı, DDoS (Dağıtık Hizmet Engelleme, İng. Distributed Denial of Service) koruması. 5) Doğrula: Sızma testi ile tüm önlemleri test et. Çerçeveler bu sistematik yaklaşımı sağlar.
{{< /scenario >}}

{{< checklist title="Tehdit Modelleme Çerçeve Kontrol Listesi" >}}
- Tehdit modellemeyi tasarım aşamasında başlattım
- Veri akış diyagramı (DFD) çıkardım
- Güven seviyelerini ve sınırları belirledim
- STRIDE veya PASTA ile tehditleri tespit ettim
- Her tehdit için bir azaltma stratejisi belirledim
- Farklı rollerden ekip üyelerini dahil ettim
- Modeli güncel tutmak için bir takvim belirledim
{{< /checklist >}}

{{< own-tool >}}
**[5GraphiTe](https://timurg.org/tr/products/5graphite): 5G ağları için tehdit modelleme**

Bankan, fabrikan, hastanen veya operatörün 5G ağı kullanıyorsa genel bir tehdit modeli yetmez. 5GraphiTe, PASTA yöntemini 5G'ye uyarlar:

- **Kurulumuna göre tehdit:** Ağın NSA mı SA mı, ona göre tehditleri süzer. Her tehdit ilgili 3GPP güvenlik belgesine dayanır.
- **Önce neyi kapatmalı:** Bir önlemi denediğinde saldırı olasılıklarını yeniden hesaplar, riskin ne kadar düştüğünü görürsün.
- **Denetim listesi:** Tehditleri DORA, NIS2, GDPR, NIST CSF ve ISO denetimleriyle eşler.

<a href="https://timurg.org/tr/products/5graphite" class="i-btn-link">5GraphiTe’yi incele</a>
{{< /own-tool >}}

## 50.5 Bilgi Kontrolü

{{< accordion question="S8. Tehdit Modelleme'nin alametifarikası nedir?" id="test-46-s8" >}}

a. Çakmak çakmak gözleri  
b. Ne inşa ettiğimizi ya da ne koruyacağımızı net olarak biliyor olmak  
c. Neyin yanlış gidebileceğini ve bu durumdan nasıl korunacağımızı biliyor olmak  
d. **Bir sistemin gerçek halini diyagramlarla görselleştirerek nesnelleştirmek ✓**

{{< /accordion >}}

{{< accordion question="S12. Geliştirme sürecinin her aşamasına güvenliği katan çerçeveyi, risk odaklı ve saldırgan bakışlı çerçeveyle birlikte kullanmak istiyorsun. Hangi ikiliyi seçersin?" id="test-46-s12" >}}

a. SDL - DREAD  
b. DREAD - STRIDE  
c. STRIDE - PASTA  
d. **SDL - PASTA ✓**

{{< /accordion >}}

## İlgili Bölümler

- [STRIDE ve PASTA](/tr/stride-ve-pasta/)
- [Tehdit Modelleme Pratiği](/tr/tehdit-modelleme-pratigi/)
- [Tehdit Modelleme](/tr/tehdit-modelleme/)
- [Risk Kategorileri ve Değerlendirme](/tr/risk-kategorileri-ve-degerlendirme/)
- [Güvenli Kodlama Temelleri](/tr/guvenli-kodlama-temelleri/)
