---
title: 'STRIDE ve PASTA'
description: 'STRIDE metodolojisinin altı tehdit kategorisi, PASTA yedi adımlık risk odaklı süreci, tehdit ağacı ve saldırı ağacı farkı.'
lastmod: 2026-12-23
hero: '/img/hero/tehdit-santaj.webp'
---

STRIDE ve PASTA, tehdit modellemenin (threat modeling) iki ana çerçevesidir. STRIDE model odaklıdır; "neyi koruyorum ve ne yanlış gidebilir?" sorusuna cevap arar. PASTA risk odaklıdır; "saldırgan nasıl saldırır ve işimi nasıl etkiler?" sorusuna. İkisini birlikte kullanmak en kapsamlı sonucu verir.

**Özlü kural:** STRIDE ile tehditleri bul, PASTA ile önceliklendir ve savun.

## 51.1 STRIDE

STRIDE'ın her harfi bir tehdit kategorisini temsil eder. Her kategori, korumak istediğin bir özelliğin tersidir. Bunların üçü CIA üçlüsüdür (Gizlilik, Bütünlük, Erişilebilirlik), diğer üçü kimlik doğrulama (authentication), reddedilemezlik ve yetkilendirmedir. OWASP (Open Worldwide Application Security Project) da tehdit modelleme rehberlerinde STRIDE'a yer verir.

| Harf | Kategori | Neyi İhlal Eder |
|------|----------|-----------------|
| **S** | Spoofing (Kimlik Sahtekarlığı) | Kimlik doğrulama |
| **T** | Tampering (Veri Bozma) | Bütünlük |
| **R** | Repudiation (İnkar) | Reddedilemezlik |
| **I** | Information Disclosure (Bilgi Sızdırma) | Gizlilik |
| **D** | Denial of Service (Hizmet Engelleme) | Erişilebilirlik |
| **E** | Elevation of Privilege (Yetki Yükseltme) | Yetkilendirme |

**Spoofing:** Bir saldırganın meşru bir kullanıcının kimliğine bürünmesi. Sahte e-posta gönderme, sahte web sitesi kurma.

**Tampering:** Verinin yetkisiz bir kişi tarafından değiştirilmesi. API (Uygulama Programlama Arayüzü, İng. Application Programming Interface) manipülasyonu, veritabanına müdahale.

**Repudiation:** Birinin yaptığı işi inkar edebilmesi, çünkü onun yaptığını gösteren kanıt yok. Eksik veya silinmiş log kayıtları, ortak hesap kullanımı.

**Information Disclosure:** Bilginin yetkisiz kişilere sızdırılması. API yanıtında fazla veri dönme, loglarda şifresiz kart bilgisi.

**Denial of Service:** Bir kaynağın tükenmesi sonucu hizmete erişilememesi. DDoS (Dağıtık Hizmet Engelleme, İng. Distributed Denial of Service) saldırıları, kaynak tüketimi.

**Elevation of Privilege:** Sıradan bir kullanıcının daha yüksek yetkiler elde etmesi. Yönetici hesabını ele geçirme, SUID suistimali.

## 51.2 PASTA

PASTA (Process for Attack Simulation and Threat Analysis), risk odaklı yedi adımlı bir çerçevedir. İş hedefleriyle güvenlik arasında köprü kurar.

1. **Hedeflerin tanımlanması:** İş hedefleri ve uyumluluk gereksinimleri belirlenir.
2. **Teknik kapsamın tanımlanması:** Yazılım, donanım ve bağımlılıklar haritalanır.
3. **Ayrıştırma ve analiz:** Kullanım senaryoları, aktörler, veri akışları ve güven sınırları (trust boundary) belirlenir.
4. **Tehdit analizi:** Tehdit istihbaratına (threat intelligence) dayanarak kimin, nasıl saldırabileceği belirlenir.
5. **Zafiyet (vulnerability) analizi:** Tehditler güvenlik açıklarıyla eşleştirilir ve puanlanır.
6. **Saldırı modelleme:** Tehdit ve saldırı ağaçları oluşturulur, savunma mekanizmaları tasarlanır.
7. **Risk ve etki analizi:** Tüm veriler toplanır, varlıkların ve işin ne ölçüde etkileneceği hesaplanır.

## 51.3 Tehdit Ağacı ve Saldırı Ağacı

Bu iki kavram sık karıştırılır. PASTA'nın altıncı adımında birlikte kullanılırlar.

**Tehdit Ağacı (Threat Tree):** "Ne olabilir?" sorusuna odaklanır. Stratejik düzeyde risk tanımlama için kullanılır. Yöneticiler tehdit ağacıyla riskleri önceliklendirir.

**Saldırı Ağacı (Attack Tree):** "Nasıl yapılır?" sorusuna odaklanır. Saldırganın hedefine ulaşmak için izleyeceği somut teknik adımları detaylandırır. Teknik ekipler saldırı ağacıyla zafiyetleri kapatır.

{{< alert level="warning" >}}
Tehdit ağacı ile saldırı ağacı farklı şeylerdir. Tehdit ağacı stratejik çerçevedir; saldırı ağacı taktiksel savunma planıdır. Güçlü bir güvenlik analizi için ikisi birden gerekir.
{{< /alert >}}

{{< threat-tree-diagram >}}

{{< scenario label="Senaryo: Bankacılık - STRIDE" >}}

**Spoofing:** Sahte banka web siteleriyle müşteri hesap bilgileri çalınıyor.

**Tampering:** API manipülasyonuyla transfer miktarları değiştiriliyor.

**Repudiation:** Ortak hesap kullanımıyla işlemler sonradan inkar edilebiliyor; "ben yapmadım" savunması güçleniyor.

**Info Disclosure:** Geliştiriciye e-posta ile hesap numaraları ve bakiyeler gönderiliyor.

**Denial of Service:** Bayram kampanyasında anlık trafik artışı sistemi çökertiyor; müşteriler işlem yapamıyor.

**Elevation of Privilege:** Oltalama (phishing) ile başlayan saldırı, domain admin haklarına ulaşıyor.

{{< /scenario >}}

{{< scenario label="Senaryo: Bankacılık - PASTA (Kısa Örnek)" >}}

**Adım 1-2:** İş hedefi = kesintisiz müşteri deneyimi. Kapsam = mobil bankacılık uygulaması + API + veritabanı.

**Adım 3-4:** Müşteri girişi sırasında kimlik doğrulama zayıf; oltalama ve brute-force tehditleri tespit edildi.

**Adım 5-7:** MFA (Çok Faktörlü Doğrulama, İng. Multi-Factor Authentication) eksikliği bir zafiyet olarak puanlandı. Risk = yüksek (mali kayıp + itibar). Çözüm = MFA zorunlu hale getirildi, anormal giriş denemeleri yavaşlatılıyor ve uyarı üretiyor.

{{< /scenario >}}

{{< dodont >}}
+ STRIDE ile tehditleri kategorize et, sonra PASTA ile derinleş
+ Tehdit ağacı ve saldırı ağacını birlikte kullan
+ Her STRIDE kategorisini senin sistemine uyarla
- STRIDE ve PASTA'yı rakip olarak görme
- Tehdit ağacını saldırı ağacıyla karıştırma
{{< /dodont >}}

{{< checklist title="STRIDE ve PASTA Uygulama Listesi" >}}
- Her bileşen için STRIDE'ın altı kategorisini tek tek sor: "Burada kimlik sahtekarlığı olur mu?"
- Tehditleri bulduktan sonra PASTA ile önceliklendir, iş etkisini hesapla
- Tehdit ağacı ile "ne olabilir?", saldırı ağacı ile "nasıl yapılır?" sorularını ayır
- Her STRIDE kategorisini sistemine özel uyarla, genel kalıp olarak bırakma
- PASTA'nın yedi adımını sırayla uygula, adım atlama
- Sonuçları dokümante et ve geliştirme ekibiyle paylaş
{{< /checklist >}}

{{< checklist title="STRIDE/PASTA Tehdit Modelleme Kontrol Listesi" >}}
- Sistemin veri akış diyagramını çıkardım
- STRIDE'ın 6 kategorisinde tehditleri listeledim
- PASTA'nın 7 aşamasını sisteme uyguladım
- Tehdit ağacı / saldırı ağacı oluşturdum
- Her tehdit için azaltma tedbiri belirledim
- Tehditleri önceliklendirdim (olasılık ve etki)
- Sonuçları geliştirme/operasyon ekibiyle paylaştım
{{< /checklist >}}

## 51.4 Bilgi Kontrolü

{{< accordion question="S10. Tehdit Ağacı hangi metodolojide bulunur?" id="test-47-s9" >}}

a. SDL  
b. DREAD  
c. STRIDE  
d. **PASTA ✓**

{{< /accordion >}}

{{< accordion question="S11. CIA Triad (Confidentiality, Integrity & Availability / Gizlilik, Bütünlük & Erişilebilirlik) üçlüsünü tehdit kategorilerinde kapsayan model hangisidir?" id="test-47-s10" >}}

a. SDL  
b. DREAD  
c. **STRIDE ✓**  
d. PASTA

{{< /accordion >}}

{{< accordion question="S12. Uygulamadaki veya altyapıdaki tehditleri saldırgan bakış açısıyla modellemeyi tercih ettiğimizde aşağıdakilerden hangisini kullanırız?" id="test-47-s11" >}}

a. SQL  
b. DROID  
c. SPRITE  
d. **PASTA ✓**

{{< /accordion >}}

## İlgili Bölümler

- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [Tehdit Modelleme Pratiği](/tr/tehdit-modelleme-pratigi/)
- [Tehdit Modelleme](/tr/tehdit-modelleme/)
- [Shadow IT](/tr/shadow-it/)
