---
title: 'Risk Kategorileri ve Değerlendirme'
description: 'BT risk kategorileri, risk tanımlama yöntemleri, niteliksel ve niceliksel risk değerlendirme.'
lastmod: 2026-12-23
hero: '/img/hero/acil-durum-karti.webp'
---

Riskleri tanımladın. Şimdi sıra onları sıralamada. Her risk aynı önceliği taşımaz. Bütçesi sınırlı, zamanı kısıtlı bir kurumun her riski aynı ciddiyetle ele alması imkansızdır. Ölçemiyorsan yönetemezsin.

**Özlü kural:** Kaynak sınırlı, risk sonsuz. Önceliklendirmeyen, her yere yarım dokunur.

## 47.1 Risk Kategorileri

BT risklerini kategorize etmek, gözden kaçanı önler. Başlıca kategoriler:

{{< accordion question="Bütçe riskleri" id="kat-butce" >}}
BT güvenliğine ayrılan bütçenin yetersiz olması. Ucuza kaçılan güvenlik çözümleri, ciddi açıklar bırakır.
{{< /accordion >}}

{{< accordion question="Bilgi güvenliği riskleri" id="kat-bg" >}}
Sosyal mühendislik (social engineering), iç tehdit, kurumsal casusluk, dış saldırganlar. En bilinen ama en hafife alınan kategori.
{{< /accordion >}}

{{< accordion question="Operasyonel riskler" id="kat-op" >}}
Süreçlerin, personelin ve günlük işleyişin yarattığı riskler. Mutsuz bir çalışan, bakımsız bir sistem, eksik bir prosedür.
{{< /accordion >}}

{{< accordion question="Organizasyonel riskler" id="kat-org" >}}
Yapısal değişiklikler, yönetici dönüşümleri, rol belirsizlikleri. Yeni gelen CISO'nun (Bilgi Güvenliği Yöneticisi, İng. Chief Information Security Officer) farklı bir iş yapış kültürü getirmesi bile risktir.
{{< /accordion >}}

{{< accordion question="Regülasyonel riskler" id="kat-reg" >}}
KVKK (Kişisel Verilerin Korunması Kanunu), GDPR (AB Genel Veri Koruma Tüzüğü, İng. General Data Protection Regulation) gibi düzenlemelere uyum sağlayamama. Mevzuat değiştikçe sistemlerin güncellenmemesi.
{{< /accordion >}}

{{< accordion question="Kaynaksal riskler" id="kaynak" >}}
Çip krizi, personel açığı, kaliteli eleman kaybı. İhtiyaç duyulan teknolojiye veya insana zamanında ulaşamama.
{{< /accordion >}}

{{< accordion question="Takvimsel riskler" id="takvim" >}}
Proje takviminden sapmalar. Bir projenin gecikmesi, bağlı diğer projeleri ve bütçeyi zincirleme etkiler.
{{< /accordion >}}

{{< accordion question="Stratejik riskler" id="strateji" >}}
Kurumun hedeflerine ulaşmasını engelleyebilecek yanlış kararlar. Değişen ortama uyum sağlayamama.
{{< /accordion >}}

{{< accordion question="Tedarik zinciri riskleri" id="tedarik" >}}
Üçüncü parti yazılım ve hizmetlerin yarattığı riskler. Kullanılan bir bileşen hacklenirse, sen de hacklenmiş olursun.
{{< /accordion >}}

{{< accordion question="Teknolojik riskler" id="teknoloji" >}}
Eski altyapılar, modernize edilemeyen sistemler. Sorunsuz çalışan ama güncellenemez hale gelmiş miras sistemler.
{{< /accordion >}}

## 47.2 Risk Tanımlama Yöntemleri

Riskleri tespit etmek için kullanılan başlıca yöntemler:

- **Zafiyet (vulnerability) değerlendirmesi:** Nessus, OpenVAS gibi araçlarla aktif tarama. Sistemlerdeki açık noktalar belirlenir ama içeri girilmeye çalışılmaz. Yine de planlı yap: eski veya hassas sistemler taramadan etkilenebilir.
- **Sızma testi (penetration test):** Bulunan zafiyetlerin gerçekten sömürülebilir olduğunu kanıtlama. Bilgi toplama, tarama, sömürme, raporlama adımlarından oluşur. Yazılı izin ve belirlenmiş bir kapsam olmadan yapılmaz.
- **Red teaming:** Gerçek bir saldırgan gibi davranarak sisteme sızma. Doğaçlama ve TTP (Taktik, Teknik ve Prosedürler, İng. Tactics, Techniques and Procedures) simülasyonu içerir.
- **Güvenlik değerlendirmesi:** Tüm kaynaklardan kapsamlı değerlendirme alma.
- **BT denetimleri:** GRC (Governance, Risk, Compliance) ekiplerince yürütülen denetimler.
- **SWOT analizi (İng. Strengths, Weaknesses, Opportunities, Threats):** Güçlü yanlar, zayıflıklar, fırsatlar, tehditler. İşe bütün olarak bakar.
- **İş etkisi analizi:** Bir risk gerçekleşirse iş süreçleri ne kadar etkilenir?

{{< alert level="warning" >}}
Riskler tek başına oluşmaz; bir risk diğerlerini doğurur. Buluta geçiş bir fırsattır ama beraberinde personel eğitimi, kontrol eksikliği, gizlilik ve uyumluluk sorunlarını getirir. Bir riski değerlendirirken "bu hangi riskleri tetikler?" sorusunu sor.
{{< /alert >}}

## 47.3 Niteliksel ve Niceliksel Değerlendirme

İki farklı değerlendirme yöntemi vardır:

**Niteliksel (Qualitative)**

Etki ve olasılık matrisi kullanır. Tahmine dayalı, öznel ama uygulaması kolaydır.

**Risk Skoru = Olasılık × Etki**

Düşük-orta-yüksek etiketleriyle hızlı önceliklendirme yapılır. Basit bir matris şöyledir:

| Olasılık ↓ / Etki → | Düşük | Orta | Yüksek |
|---------------------|-------|------|--------|
| **Yüksek** | Orta | Yüksek | Kritik |
| **Orta** | Düşük | Orta | Yüksek |
| **Düşük** | Düşük | Düşük | Orta |

**Niceliksel (Quantitative)**

Veri ve formüller kullanır. Daha nesneldir ama uygulaması zordur, sonuç da girdiğin rakamlar kadar doğrudur. Beş temel değişken (parantezde İngilizce kısaltması):

- **Varlık Değeri (VD, İng. AV):** Varlığın parasal değeri
- **Maruz Kalma Faktörü (MKF, İng. EF):** Risk gerçekleştiğinde oluşacak kayıp oranı
- **Solo Kayıp Beklentisi (SKB, İng. SLE):** Tek olayda beklenen kayıp = VD × MKF
- **Yıllık Meydana Gelme Sıklığı (YMGS, İng. ARO):** Bir yıl içinde gerçekleşme sıklığı
- **Yıllık Kayıp Beklentisi (YKB, İng. ALE):** Yıllık beklenen kayıp = SKB × YMGS

{{< alert level="tip" >}}
Örnek: Değeri 100.000 TL olan bir sunucunun bulunduğu binayı yaklaşık 10 yılda bir sel basıyor. Sel olursa sunucu değerinin %40'ını kaybediyor.

- VD = 100.000 TL
- MKF = 0,40
- SKB = VD × MKF = 100.000 × 0,40 = 40.000 TL
- YMGS = 0,1 (10 yılda bir)
- YKB = SKB × YMGS = 40.000 × 0,1 = 4.000 TL

Yıllık kayıp beklentin 4.000 TL. Koruma çözümü yıllık 8.000 TL'ye mal oluyorsa, riski kabul etmek mantıklı. 2.000 TL'ye mal oluyor ve riskin çoğunu gideriyorsa, korumak mantıklı. Hesap kitap yapmadan karar verme. Formülün dışında kalanı da unutma: çalışamadığın günler, kaybolan veri, hukuki dertler.
{{< /alert >}}

{{< dodont >}}
+ Risk kategorilerini gözden geçir, eksik kategori olmasın
+ Niteliksel ve niceliksel yöntemleri birlikte kullan
+ Risk bağımlılıklarını düşün: bir risk diğerlerini tetikler
- Sadece teknik araçlarla riski tam olarak ölçtüğünü sanma
- İştah ve tolerans seviyelerini belirlemeden hareket etme
{{< /dodont >}}

{{< scenario label="Senaryo: Buluta Geçiş Risk Değerlendirmesi" >}}
Kurumun veri merkezini buluta taşımayı planlıyor. Risk kategorilerini sistematik olarak değerlendiriyorsun: Teknolojik risk (mevcut uygulamalar bulut uyumlu mu?), Regülasyonel risk (KVKK'ya uygun yurt dışı aktarım dayanağı var mı?), Operasyonel risk (ekip bulut yönetimi bilmiyor), Tedarik zinciri riski (bulut sağlayıcısının kesintisi), Bütçe riski (gizli maliyetler). Niteliksel matrisle önceliklendiriyorsun: en yüksek etki ve en yüksek olasılık önce çözülür. Niceliksel hesapla: bulut geçişinin yıllık risk maliyeti nedir? Mevcut sistemin risk maliyetiyle karşılaştır. Karar veriye dayalı olur, hislere değil.
{{< /scenario >}}

{{< checklist title="Risk Değerlendirme Kontrol Listesi" >}}
- Tüm risk kategorilerini gözden geçirdim
- Zafiyet değerlendirmesi ve sızma testi yaptırdım
- Niteliksel risk matrisi oluşturdum
- Niceliksel yıllık kayıp beklentisi (YKB) hesapladım
- Risk bağımlılıklarını değerlendirdim
- Risk önceliklendirme tablosu oluşturdum
- Sonuçları yönetime sundum
{{< /checklist >}}

## 47.4 Bilgi Kontrolü

{{< accordion question="S3. Asgari ücretten hallice maaş verdiğiniz personele zam yapmak yerine, lüks otellerde şirket eğlencesi düzenlemek aşağıdaki risk kategorilerinden hangisine girmez?" id="test-44-s3" >}}

a. Operasyonel Risk  
b. Kaynaksal Risk  
c. Takvimsel Risk  
d. **Taktiksel Risk ✓**

Mutsuz çalışan hata yapar (operasyonel), iyi eleman gider (kaynaksal), projeler sarkar (takvimsel). "Taktiksel risk" ise bu bölümdeki kategorilerden biri değil.

{{< /accordion >}}

{{< accordion question="S4. Aşağıdakilerden hangisi Anası - Danası (Parent - Child) bağımlılığı taşımaz?" id="test-44-s5" >}}

a. Adalet mülkün temelidir. (Hz. Ömer)  
b. Anasına bak, kızını al; tarağına bak, bezini al.  
c. **Faiz sebep, enflasyon neticedir. ✓**  
d. Sakın bir çiviyi küçümseme! Bir çivi bir nalı, nal bir atı, at bir komutanı, komutan bir orduyu, ordu koca bir ülkeyi kurtarır! (Cengiz Han)

{{< /accordion >}}

{{< accordion question="S5. Keyfimize göre değil de hesap kitap yaparak değerleme yaptığımız risk değerlendirme tipi hangisidir?" id="test-44-s6" >}}

a. Tipitip  
b. Niteliksel  
c. **Niceliksel ✓**  
d. Matematiksel

{{< /accordion >}}

## İlgili Bölümler

- [Risk Temelleri](/tr/risk-temelleri/)
- [Risk Yanıtları ve İzleme](/tr/risk-yanitlari-ve-izleme/)
- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [KVKK: İdari Tedbirler](/tr/kvkk-idari-tedbirler/)
