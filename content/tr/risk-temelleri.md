---
title: 'Risk Temelleri'
description: 'BT risk yönetiminin temelleri: risk, tehdit ve zafiyet kavramları, risk formülü, tehdit kategorileri ve güvenlik açıkları.'
lastmod: 2026-12-23
hero: '/img/hero/home.webp'
---

Bir kurumun en kritik sorusu: "Bize nasıl zarar verebilirler?" Cevabı bilen, sorunu yaşamadan önlem alır. Bilmeyen, olay olduktan sonra kriz yönetmek zorunda kalır. Aradaki fark: zaman, para ve itibardır.

**Özlü kural:** Riski tanımlamayan sorunu yaşar. Sorunu yaşayan kriz yönetir. Kriz yönetimi ise pahalı, yıpratıcı ve utanç vericidir.

## 46.1 Risk ve Sorun

**Risk**, gelecekte gerçekleşme ihtimali olan belirsiz bir durumdur. Olabilir de olmayabilir de. Her risk kötü değildir; organizasyonlar kendilerini geliştirmek için bilinçli risk alabilir. Yeni bir teknolojiye geçmek, yeni bir pazar hedeflemek birer pozitif risk örneğidir. Bunlar birer fırsattır.

**Sorun**, gerçekleşmiş veya şu anda gerçekleşen risktir. Artık belirsizlik yok; olan oldu.

{{< scenario label="Senaryo: Domain Düştü" >}}
Kurumsal domainin yenileme süresi dolmak üzere. Bu bir risktir. Yenilersen risk ortadan kalkar. Ama envanterin yok, domain takibi yapmıyorsun. Süre doldu, fark etmedin. Domain düştü, bir başkası tarafından kaydedildi. Şimdi tüm itibarın o kişinin elinde! Risk, sorun oldu. Şimdi kriz yönetiyorsun.
{{< /scenario >}}

## 46.2 Risk Yönetimi Nedir?

Riski tanımlama, değerlendirme, izleme ve kabul edilebilir düzeye çekme sürecine risk yönetimi denir. Bu, dört adımlı bir döngüdür:

1. **Tanımlama:** Riskleri bul ve kaydet
2. **Değerlendirme ve Değerleme:** Olasılık ve etki puanla, önceliklendir
3. **Risk Savunması Planlama:** Her riske bir yanıt seç (kabul, azaltma, transfer, kaçınma)
4. **İzleme ve Kontrol:** Yanıtları uygula, riskleri düzenli takip et

{{< alert level="info" >}}
Sınırsız bütçe yok. Risk yönetimi, korunacak çok şey varken sınırlı kaynakları en kritik yerlere harcamayı sağlar.
{{< /alert >}}

## 46.3 Riskin Formülü

Riski anlamak için dört kavram gerekir:

- **Varlık:** Değeri olan her şey. Personel, donanım, yazılım, veri, itibar, fikri mülkiyet.
- **Tehdit:** Bir varlığa zarar verebilecek şey. Saldırgan, kötü amaçlı yazılım (malware), doğal afet, insan hatası.
- **Zafiyet (vulnerability):** Bir varlığın sömürülmeye açık yanı. Güncellenmemiş yazılım, zayıf parola, eğitimsiz personel.
- **Sömürü:** Zafiyetten faydalanma eylemi. Tehdit, zafiyeti kullanır.

Bir tehdidin bir zafiyeti sömürmesi durumunda oluşabilecek potansiyel kayba risk denir:

**Risk = Tehdit × Zafiyet**

Bir hırsız (tehdit), açık kapıyı (zafiyet) sömürür ve evdeki değerli eşyaları (varlık) çalar. Ancak her tehdit zafiyet gerektirmez; deprem veya sel gibi doğal tehditler varlığı doğrudan etkiler.

Riskin büyüklüğünü ölçmek için olasılık ve etki devreye girer. Tehdit ve zafiyet, olasılığı belirlerken zaten hesaba katılır:

**Risk Skoru = Olasılık × Etki**

## 46.4 Risk İştahı ve Toleransı

Riskleri üç seviyede düşünmek pratik bir yoldur. İçten dışa doğru halkalar hayal et:

- **Risk İştahı (risk appetite):** Organizasyon için optimum, kabul edilebilir risk seviyesi. "Ne kadar risk göze alabiliriz?" sorusunun cevabıdır.
- **Risk Toleransı (risk tolerance):** İştahı aşan ama organizasyon kaynaklarıyla tolere edilebilen riskler. "Kabul edilemez ama yönetebiliriz."
- **Kritik Riskler:** Toleransı da aşan, derhal müdahale gerektiren riskler.

{{< alert level="info" >}}
İştah ve toleransın tanımı standarttan standarda değişir. Önemli olan kendininkini örnek ve rakamla yazman, yönetimin de imzalamasıdır. "İnternet mağazamız en fazla dört saat kapalı kalabilir" işe yarar. "Risk iştahımız düşük" yaramaz.
{{< /alert >}}

## 46.5 Varlık Türleri

Varlıklar ikiye ayrılır:

- **Fiziki varlıklar:** Nakit, bina, personel, bilgisayar, sunucu, ağ cihazları.
- **Fiziki olmayan varlıklar:** Patent, marka, ticari sır, yazılım kodu, müşteri veritabanı, itibar.

{{< alert level="tip" >}}
Çoğu kurum fiziki varlıkları korur ama fiziki olmayan varlıkları unutur. Oysa bir müşteri veritabanının veya ticari sırrın değeri, binadaki bilgisayarlardan çok daha yüksektir.
{{< /alert >}}

## 46.6 Tehdit Kategorileri

Tehditler üç ana kategoriye ayrılır:

**Doğal Tehditler**
- Deprem, orman yangını, sel, fırtına

**Kasıtsız Tehditler**
- İnsan hatası, kazalar
- Elektrik kesintisi, elektrik yangını, çevresel sorunlar
- Sistem veya yazılım hataları

**Kasıtlı Tehditler**
- İç tehdit (mutsuz çalışan, sızdırma)
- Kötü amaçlı yazılım
- Sosyal mühendislik (social engineering)
- Kurumsal casusluk
- Dış saldırganlar

{{< alert level="warning" >}}İç tehdit, en tehlikelilerden biridir. Güvenlik duvarı (firewall) iç tehdidi durduramaz; çünkü saldırgan zaten içeridedir ve erişimi vardır.{{< /alert >}}

## 46.7 BT Güvenlik Açıkları

Genel BT zafiyetleri altı kategoriye ayrılır:

- **Ağ zafiyetleri:** Yanlış yapılandırılmış güvenlik duvarı, açık portlar, şifresiz protokoller.
- **İşletim sistemi zafiyetleri:** Güncellenmemiş sistemler, varsayılan ayarlar, gereksiz hizmetler.
- **Protokol zafiyetleri:** Güvenlik tasarımında eksiklikler (eski protokoller, şifresiz iletişim).
- **Uygulama zafiyetleri:** Kod hataları, enjeksiyon açıkları, zayıf kimlik doğrulama (authentication).
- **Şifreleme zafiyetleri:** Zayıf algoritmalar, kısa anahtarlar, hatalı uygulama.
- **Süreç zafiyetleri:** Erişim politikası eksikliği, denetim kayıtlarının tutulmaması, personel eğitimsizliği.

{{< dodont >}}
+ Varlık envanterini çıkar: neyin değerli, nerede, kimin sorumluluğunda
+ Her varlık için olası tehdit ve zafiyetleri düşün
+ İç tehdidi dış tehditle aynı ciddiyetle ele al
- Teknik araçların yeterli olduğunu düşünme, insan faktörünü atlama
- Fiziki olmayan varlıkları envanter dışı bırakma
- Riski yalnızca BT departmanının sorunu olarak görme
{{< /dodont >}}

{{< checklist title="Risk Yönetimi Temel Kontrol Listesi" >}}
- Varlık envanterini çıkar: fiziki ve fiziki olmayan tüm varlıkları listele
- Her varlık için olası tehditleri ve zafiyetleri belirle
- Risk iştahını ve toleransını net tanımla, yönetimle paylaş
- Risk skorunu (olasılık × etki) hesapla
- İç tehditleri dış tehditlerle aynı ciddiyetle değerlendir
- Fiziki olmayan varlıkları (veri, itibar, ticari sır) envantere dahil et
- Riskleri tek bir kütükte topla, sorumluları ata
{{< /checklist >}}

## 46.8 Bilgi Kontrolü

{{< accordion question="S1. Risk ve sorunu birbirinden ayıran nedir?" id="test-43-s1" >}}

a. Kader  
b. **Gerçekleşme ✓**  
c. Zaman  
d. Meseleleri mesele etmemek

{{< /accordion >}}

{{< accordion question="S2. Bir tehdidin bir zafiyeti sömürmesi durumunda oluşabilecek potansiyel kayıp, zarar veya yıkıma ne denir?" id="test-43-s2" >}}

a. Geçmiş olsun  
b. Allah korusun  
c. **Risk ✓**  
d. Sorun

{{< /accordion >}}

{{< checklist title="Risk Yönetimi Öz Değerlendirme Listesi" >}}
- Varlık envanteri çıkardım (ne koruyorum?)
- Her varlık için değer ve kritiklik seviyesi belirledim
- Tehdit kategorilerini değerlendirdim
- Zafiyet taraması yaptırdım
- Risk iştahı ve tolerans seviyelerini tanımladım
- Risk önceliklendirme yaptım (olasılık × etki)
- Sonuçları yönetime sundum
{{< /checklist >}}

## İlgili Bölümler

- [Risk Kategorileri ve Değerlendirme](/tr/risk-kategorileri-ve-degerlendirme/)
- [Risk Yanıtları ve İzleme](/tr/risk-yanitlari-ve-izleme/)
- [Tehdit Modelleme](/tr/tehdit-modelleme/)
- [Temel Kavramlar](/tr/temel-kavramlar/)
- [KVKK: İdari Tedbirler](/tr/kvkk-idari-tedbirler/)
