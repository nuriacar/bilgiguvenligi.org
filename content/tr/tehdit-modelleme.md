---
title: 'Tehdit Modelleme'
description: 'Seçim süreçlerinde tehdit modelleme nedir, dört temel soru, tehdit aktörleri, kişisel tehdit profili, STRIDE analizi ve eylem planı oluşturma.'
lastmod: 2026-12-23
hero: '/img/hero/tehdit-modelleme.webp'
---

Bir siyasetçisin. Telefonunda bir mesaj: "Miting saatini değiştirdik, yeni yer şurada." Mesajı gönderen, ekibinden biri gibi görünüyor. Ama aslında değil. Bu mesajın sahte olduğunu nasıl anlarsın? Daha önce bu senaryoyu hiç düşünmediysen, anlayamazsın. İşte tehdit modelleme budur: kimin, neden, nasıl sana saldırabileceğini önceden düşünmek.

**Özlü kural:** Tehdit modelleme paranoyak olmak değil, akıllı olmaktır. Şimdi beş dakika düşünmek, sonra aylarca pişman olmaktan iyidir.

{{< alert level="info" >}}
Bu bölüm, seçim dönemlerinde karşılaşabileceğin dijital tehditleri sistematik olarak analiz etmeni sağlar. Kendi tehdit profilini belirle, buna göre önlem al. Herkesin tehdit profili farklıdır; standart çözüm yoktur.
{{< /alert >}}

## 2.1 Tehdit Modelleme Nedir?

Tehdit modelleme (threat modeling), dijital güvenliğe sistemli bir şekilde yaklaşma yöntemidir. "Beni kim hedefleyebilir, hangi yollarla, neyi elde etmek ister?" sorularına önceden cevap arar. Seçim dönemlerinde dijital saldırılar artar. Hazırlıksız yakalanmamak için kendi tehdit modelini oluştur.

Tehdit modelleme, pahalı bir araç veya teknik bilgi gerektirmez. Kağıt kalem al, aşağıdaki soruları yanıtla ve buna göre hareket et. Amaç, korkmak değil, bilinçli hazırlanmaktır.

## 2.2 Dört Temel Soru

Tehdit modelini oluşturmak için şu dört soruyu yanıtla:

1. **Neyi korumak istiyorsun?** Hesapların, mesajların, fotoğrafların, kişi ve destekçi listeleri, parti içi iletişim, strateji belgeleri. Önce değerli olanı belirle.
2. **Kim hedefleyebilir?** Siyasi rakipler, organize suç grupları, devlet destekli aktörler, troll orduları, fırsatçı dolandırıcılar, seni tanıyan öfkeli biri. Senin rollerine göre tehdit aktörleri değişir.
3. **Nasıl saldırabilirler?** Hesap ele geçirme, kimlik avı, casus yazılım (spyware), sosyal mühendislik, deepfake, sızdırılan belgeler, DDoS (Dağıtık Hizmet Engelleme, İng. Distributed Denial of Service) saldırısı, fiziksel cihaz ele geçirme.
4. **Saldırı gerçekleşirse sonuç ne olur?** İtibar kaybı, seçim yenilgisi, yargı süreçleri, fiziksel tehlike, ailenin hedef olması, sır niteliğindeki bilgilerin açığa çıkması.

Bu dört soruyu net biçimde yanıtlayan kişi, gereksiz panik yapmadan hedefe yönelik önlemler alır.

## 2.3 Seçim Bağlamında Tehdit Aktörleri

Seçim dönemlerinde beş ana tehdit aktörü ile karşılaşırsın:

**Siyasi Rakipler**

Seçim yarışındaki doğal muhataplar ve danışmanları. Kampanya stratejilerini öğrenmek, iletişimi dinlemek, zararlı belge elde etmek isteyebilirler. Kaynakları sınırlıdır ama ne aradıklarını iyi bilirler.

**Organize Suç Grupları**

Seçime etki ederek kendi çıkarlarını korumak isteyen yerel ağlar. Siyasetçilerle ilgili bilgi toplar, şantaj malzemesi arar, yolsuzluk kanıtlarını kullanmak ister. Özellikle yerel seçimlerde etkili olabilirler.

**Devlet Destekli Aktörler**

Yabancı veya yerel istihbarat birimleri. Gelişmiş casus yazılımlar (Pegasus, Predator gibi) kullanabilir. Hedefleri genelde üst düzey siyasetçiler, gazeteciler ve muhalif isimlerdir. Teknik kapasiteleri yüksektir ama herkesi hedeflemezler.

**Saldırı desenleri:** Gelişmiş saldırganlar iki temel desen kullanır: hızlı saldırı (hemen veri topla ve sızdır) ve uzun vadeli sızma (aylarca sessizce keşif yap, en değerli hedefe ulaşana kadar bekle). İlkinde hedefe oltalama (phishing) ile girilir, değerli veri varsa hesapta kalıcılık sağlanır, yoksa hemen terk edilir. İkincisinde haftalar boyunca sessizce dolaşılır, diğer cihazlara yayılmaya çalışılır, en değerli bilgiye ulaşılana kadar beklenir.

**Troll Orduları**

Sosyal medyada organize biçimde hareket eden, dezenformasyon (disinformation) yayan, linç kampanyası düzenleyen gruplar. Teknik açıdan basit ama toplumsal etkisi yüksek saldırılar yaparlar. Hedefleri genelde kamuoyunu etkilemek ve birilerini susturmaktır.

**Fırsatçı Dolandırıcılar**

Seçim dönemlerinde siyasetçilerin adını kullanarak bağış toplayan, sahte hesaplar açan, kimlik bilgileri çalan kişiler. Kurumsal yapıları yoktur ama sayıları çoktur. Vatandaşları hedef alırlar.

{{< alert level="tip" >}}
Siyasetle işin yoksa liste daha kısadır ve daha yakındadır. Çoğu insan için önce dolandırıcılar gelir, sonra tanıdık biri: kıskanç bir eş veya sevgili, öfkeli bir eski iş arkadaşı, evdeki bilgisayarı kullanan bir akraba. Seni tanıyan kişi ekran kilidini ve güvenlik sorularını çoğu zaman tahmin edebilir. Onları da listene yaz.
{{< /alert >}}

## 2.4 Kişisel Tehdit Profili

Rolüne göre tehdit seviyen ve önceliklerin değişir. Bu kılavuzda dört ana rol için ayrıntılı sayfalar var. Kendi rolünü bul ve o sayfadaki tüm rehberi takip et.

- **[Vatandaş İçin Güvenlik](/tr/vatandas/)**: Vatandaş, müşahit, sandık görevlisi, kritik kurum çalışanı
- **[Kamu Görevlileri İçin Güvenlik](/tr/kamu-gorevlileri/)**: Kamu görevlileri, danışman, saha ekibi, siyasetçi, aday
- **[Gazeteciler İçin Güvenlik](/tr/gazeteciler/)**: Gazeteci, iletişimci
- **[Kurumsal Güvenlik](/tr/kurumsal/)**: BT yöneticisi, sistem uzmanı, KVKK sorumlusu, karar verici

Her sayfada rolüne özgü tehditler, korunma yöntemleri ve adım adım rehberler bulacaksın. Temel bilgiler (parola, cihaz, mesajlaşma, kriz müdahalesi gibi) tüm roller için ortaktır ve bu kılavuzun ana bölümlerinde ayrıntılı olarak anlatılır.

## 2.5 STRIDE: Basitleştirilmiş Tehdit Kategorileri

STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege), Microsoft tarafından geliştirilmiş bir tehdit sınıflandırma modelidir. Altı kategoride tüm temel tehdit türlerini kapsar. Seçim bağlamında basitleştirilmiş hali aşağıdadır.

{{< accordion question="Sahtekarlık (Spoofing) nedir?" id="stride-spoofing" >}}
Başkasının kimliğine bürünerek yetkisiz erişim sağlama girişimidir. Seçim bağlamında yaygın örnekleri:

- Siyasetçinin adına sahte sosyal medya hesabı açılması
- Parti genel merkezinden geldiği sanılan sahte e-posta ile parola sıfırlama talebi
- SMS ile gelen ve partiden gibi görünen kimlik avı mesajı
- Deepfake ile ses veya yüz kopyalanarak telefonla talimat verilmesi

**Önlem:** İki adımlı doğrulama (two-factor authentication, 2FA) aç, gelen mesajların gönderenini doğrula, tanımadığın linklere tıklama.
{{< /accordion >}}

{{< accordion question="Kurcalama (Tampering) nedir?" id="stride-tampering" >}}
Veri veya sistemin yetkisiz şekilde değiştirilmesidir. Seçim bağlamında yaygın örnekleri:

- Kampanya web sitesine sızılarak içerik değiştirilmesi
- Listelerdeki seçmen veya destekçi bilgilerinin bozulması veya silinmesi
- E-posta kutusuna gizli bir yönlendirme kuralı eklenip her mesajın saldırgana kopyalanması
- WhatsApp grubuna sahte anket veya değiştirilmiş belge sokulması

**Önlem:** Veri yedekleme al, erişim kontrollerini sıkılaştır, sürüm geçmişini aç ki neyin değiştiğini görüp geri dönebilesin.
{{< /accordion >}}

{{< accordion question="İnkar (Repudiation) nedir?" id="stride-repudiation" >}}
Bir eylemin yapıldığının reddedilmesi veya ispat edilememesidir. Seçim bağlamında yaygın örnekleri:

- Siyasetçinin gönderdiği mesajın sonra inkar edilmesi
- Sahte ekran görüntüsü üretilerek bir söylentinin kanıtlanmaya çalışılması
- Seçim anket sonuçlarının manipüle edildiği iddiasının ispat edilememesi
- Dijital imza (digital signature) olmayan bir belgenin kaynağının belirsiz kalması

**Önlem:** Kritik iletişimlerde dijital imza ve zaman damgası kullan, ekran görüntülerinin doğruluğunu farklı kanallardan teyit et.
{{< /accordion >}}

{{< accordion question="Bilgi Açığa Çıkma (Information Disclosure) nedir?" id="stride-disclosure" >}}
Yetkisiz kişilerin gizli bilgilere erişmesidir. Seçim bağlamında yaygın örnekleri:

- Parti içi strateji mesajlarının sızdırılması
- Seçmen veritabanının ele geçirilmesi
- Siyasetçinin özel fotoğraflarının yayılması
- Kampanya bütçe bilgilerinin rakiplerin eline geçmesi

**Önlem:** Şifreli mesajlaşma kullan, bulut depolama erişimlerini sınırla, gereksiz veri saklama.
{{< /accordion >}}

{{< accordion question="Hizmet Dışı Bırakma (Denial of Service) nedir?" id="stride-denial" >}}
Sistemin kullanılamaz hale getirilmesidir. Seçim bağlamında yaygın örnekleri:

- Kampanya web sitesine DDoS saldırısı ile erişimin engellenmesi
- Telefon hattının otomatik aramalarla sürekli meşgul edilmesi
- SMS bombardımanı ile iletişim kanalının tıkanması
- Seçim günü sandık sonuçlarını iletmek için kullanılan uygulamanın çökertilmesi

**Önlem:** Yedek iletişim kanalları oluştur, bulut tabanlı DDoS koruması kullan, kritik sistemler için yedekli altyapı kur.
{{< /accordion >}}

{{< accordion question="Ayrıcalık Yükseltme (Elevation of Privilege) nedir?" id="stride-elevation" >}}
Düşük yetkili bir hesabın yüksek yetki kazanmasıdır. Seçim bağlamında yaygın örnekleri:

- Parti çalışanı hesabından yönetici paneline erişim sağlanması
- Telefon kilidi kırılarak cihazın tam kontrolünün ele geçirilmesi
- Sosyal medya hesabının ele geçirilerek reklam yöneticisine ulaşılması
- E-posta hesabından bulut depolama ve diğer bağlantılı hesaplara sıçrama

**Önlem:** En az yetki (least privilege) ilkesini uygula, her hesaba sadece gerekli izinleri ver, yönetici hesaplarını ayrı tut.
{{< /accordion >}}

## 2.6 PASTA Yöntemi

PASTA (Process for Attack Simulation and Threat Analysis), saldırıyı adım adım simüle eden yedi aşamalı bir tehdit modelleme çerçevesidir. STRIDE tehditleri sınıflandırırken PASTA saldırıyı gerçeğe yakın bir şekilde modeller. Yalnızca kendini ve aileni koruyorsan yukarıdaki dört soru yeter, bu bölümü atlayabilirsin.

Yedi aşama şöyledir:

1. **Hedefler:** İş hedeflerini ve güvenlik gereksinimlerini belirle
2. **Teknik kapsam:** Yazılımı, donanımı ve bağımlılıkları listele
3. **Uygulama bileşenlerine ayırma:** Sistemin bileşenlerini ve veri akışını çiz
4. **Tehdit analizi:** Olası tehdit aktörlerini ve saldırı vektörlerini (attack vector) belirle
5. **Zafiyet (vulnerability) analizi:** Sistemdeki zayıf noktaları tespit et
6. **Saldırı simülasyonu:** Tehditlerin zafiyetleri nasıl kullanacağını senaryolaştır
7. **Risk değerlendirmesi:** Her senaryonun olasılığını ve etkisini puanla, önceliklendir

STRIDE "hangi tehdit türleri var?" diye sorar. PASTA "bu tehdit gerçekte nasıl işler?" diye sorar. İkisini birlikte kullanmak en etkili yaklaşımdır.

## 2.7 Saldırı Ağacı (Attack Tree)

Saldırı ağacı, bir hedefe ulaşmak için izlenebilecek tüm yolları ağaç yapısında gösteren bir modeldir. En tepede kök hedef yer alır. Her dal farklı bir saldırı yolunu, her yaprak somut bir saldırı adımını temsil eder. Savunma planlarken hangi yolların en çok risk taşıdığını görmeyi sağlar.

{{< accordion question="Örnek: Seçim güvenliği saldırı ağacı" id="attack-tree-example" >}}

**Kök hedef:** Seçim öncesi siyasetçinin telefonuna sızmak

- **Dal 1: Oltalama**
  - Sahte parti e-postası ile zararlı link gönder
  - WhatsApp'ta sahte anket bağlantısı paylaş
- **Dal 2: Fiziksel erişim**
  - Telefonu kalabalık bir etkinlikte çal
  - Şarj aleti görünümlü zararlı bir USB cihazı bırak
- **Dal 3: Casus yazılım**
  - Sıfır tıklama (zero-click) açığından yararlan
  - Sahte bir uygulamayla bulaştır
- **Dal 4: Ağ üzerinden**
  - Aynı Wi-Fi ağından ortadaki adam saldırısı yap
  - Sahte baz istasyonuyla (IMSI catcher) dinle

Her dalın olasılığı ve maliyeti farklıdır. Savunma bütçesini en olası dallara ayırmak en akıllıca yoldur.
{{< /accordion >}}

## 2.8 Eylem Planı Oluşturma

Tehdit modelini oluşturduktan sonra somut bir eylem planı çıkar. Aşağıdaki önerileri kendi profiline göre uyarla.

**Temel düzey (herkes için):**

- Tüm hesaplarında iki adımlı doğrulama aç
- Her hesap için farklı, güçlü parola belirle
- Telefonunda ekran kilidi ve biyometrik güvenlik aç
- İşletim sistemi güncellemelerini 24 saat içinde yükle
- Şüpheli linklere ve dosyalara tıklama
- Düzenli olarak hesap etkinlik loglarını kontrol et

**Orta düzey (parti çalışanı, müşahit, gazeteci):**

- Temel düzeyin tamamını uygula
- Signal veya benzeri şifreli mesajlaşma uygulamasını kullan
- Gereksiz uygulamaları kaldır, uygulama izinlerini sıkılaştır
- Haftada bir casus yazılım kontrolü yap
- Yedek telefon bulundur
- Kritik verileri şifreli olarak yedekle

**İleri düzey (siyasetçi, aday, üst düzey danışman):**

- Orta düzeyin tamamını uygula
- Çift telefon sistemi kur
- Kozmik oda kuralını uygula: hassas toplantıda telefon ve akıllı saat odanın dışında kalır
- Profesyonel dijital güvenlik danışmanlığı al
- Acil durum kriz protokolü oluştur
- Aile üyelerinin dijital güvenliğini sağla
- Fiziksel güvenlik ile dijital güvenliği entegre et

{{< checklist title="Tehdit Modeli Oluşturma Kontrol Listesi" >}}
- Değerli varlıklarımı listeledim
- Başlıca tehdit aktörlerimi belirledim
- Olası saldırı vektörlerimi yazdım
- Her varlık için risk düzeyimi puanladım
- En kritik 3 riskimi belirledim
- Her risk için önlem planladım
- Planı birilerine anlattım ve geri bildirim aldım
{{< /checklist >}}

{{< dodont >}}
+ Tehdit modelini kağıda dök ve ekipçe tartış
+ Rolüne uygun koruma seviyesini belirle
+ Eylem planını belirle ve uygulama takvimi koy
+ Ekipteki herkesin tehdit bilincini artır
+ Düzenli olarak tehdit modelini güncelle
- Herkese aynı koruma seviyesini uygulama
- Tehdit modelini oluşturup unutma
- Paranoyaya kapılıp tüm iletişimi kesme
- Teknik önlemleri alıp insan faktörünü ihmal etme
- Yabancı istihbarat peşimde diyerek temel önlemleri atlama
{{< /dodont >}}

## 2.9 Senaryolar

{{< scenario label="Senaryo: Vatandaş" >}}
Seçim günü yaklaşıyor. Telefonuna WhatsApp'tan bir mesaj geldi: "Seçmen listesi güncellendi, oy kullanabilmek için bilgilerini doğrula." Mesajda bir link var. Açılan sayfa resmî görünüyor, formu dolduruyor, e-posta parolanı da yazıyorsun. Birkaç dakika sonra hesabında başkası var. Bu basit bir oltalama saldırısıydı. Seçmen kaydına YSK'nın sitesine veya e-Devlet'e kendin girerek baksaydın orada biterdi. İki adımlı doğrulaman açık olsaydı, çalınan parola tek başına yetmezdi.
{{< /scenario >}}

{{< scenario label="Senaryo: Müşahit" >}}
Sandık müşahidi olarak görev yapıyorsun. Sandık sonuçlarını iletmek için telefonunu kullanıyorsun. Sandık çevresinde tartışma çıkıyor, telefonun elinden alınıyor. Ekran kilidin yoksa notların, fotoğrafların ve yazışmaların ortaya dökülür. Ekran kilidi, şifreli mesajlaşma ve uzaktan kilitleme varsa kaybın bir telefonla sınırlı kalır.
{{< /scenario >}}

{{< scenario label="Senaryo: Parti Çalışanı" >}}
Kampanya ofisinde çalışıyorsun. Destekçi listelerini, strateji belgelerini ve iç iletişimi tek telefon üzerinden yürütüyorsun. Bir gün Google hesabın ele geçiriliyor. Saldırgan Drive'daki tüm belgelere, takvim etkinliklerine ve e-posta geçmişine erişiyor. İki adımlı doğrulama kapalıydı ve parolan zayıftı. Güçlü bir parola ve iki adımlı doğrulama bunu büyük ihtimalle önlerdi. İş ve özel hayatı ayrı telefonlarda, hassas belgeleri şifreli depolamada tutmak da zararı azaltırdı.
{{< /scenario >}}

{{< scenario label="Senaryo: Siyasetçi" >}}
Seçim kampanyanının en kritik haftasındasın. Bilmediğin şey şu: özel telefonuna aylar önce sıfır tıklama casus yazılımı bulaştırıldı. O günden beri mesajların, aramaların ve konumun izleniyor. Strateji toplantılarının içeriği rakiplerin eline geçmiş olabilir. Riski azaltmak için telefonunu güncel tut, en güçlü koruma modunu aç (iPhone'da Kilit Modu, yeni Android sürümlerinde Gelişmiş Koruma), kozmik oda kuralını uygula ve profesyonel destek al. Böyle bir şeyden şüpheleniyorsan telefonda hiçbir şeyi silme, başka bir cihazdan uzmana ulaş: [Casus Yazılım](/tr/casus-yazilim/).
{{< /scenario >}}

{{< scenario label="Senaryo: Gazeteci" >}}
Seçim haberleri için kaynaklarla görüşüyorsun. Kaynaklarının kimliği gizli kalmalı. Ama e-posta hesabın ele geçirilirse tüm kaynak iletişimin açığa çıkar. Signal kullanıyorsun ama bilgisayarında parolasız Excel dosyasında kaynak listesi tutuyorsun. Sızma olursa kaynakların tehlikeye girer. Şifreli depolama, anonim iletişim kanalları ve minimum veri saklama ilkesi kaynak korumasının temelidir. Detaylı gazeteci güvenlik rehberi için: [Gazeteciler İçin Güvenlik →](/tr/gazeteciler/)
{{< /scenario >}}

Tehdit modelleme, tek seferlik bir işlem değildir. Seçim süreci ilerledikçe tehditler de değişir. Modelini haftada bir gözden geçir, yeni gelişmelere göre güncelle. Hazırlıklı olmak, korkmak demek değildir. Bilinçli olmak, güvenli olmak demektir.

**Gerçek olay:** 2016'da ABD'de Demokratik Ulusal Komite'nin (DNC) e-posta sistemine sızıldı. On binlerce e-posta ve belge kamuoyuna sızdırıldı, iç yazışmalar açığa çıktı ve seçim kampanyasının gündemine oturdu. Dört temel soru bu olaya birebir oturuyor: "Neyi korumalıyız? (Strateji e-postaları) Kim hedefleyebilir? (Rakip kampanya ekipleri, yabancı istihbarat) Nasıl saldırabilirler? (Oltalama, çalınan giriş bilgileri) Sonuç ne olur? (Kampanyanın ortasında itibar kaybı)". Bu soruları önceden sormak seni dokunulmaz yapmaz ama gücünü nereye harcayacağını gösterir.

**Saldırı zinciri:** ABD'nin 12 Rus askerî istihbarat görevlisini suçlayan 2018 tarihli iddianamesine göre saldırı üç aşamalıydı. Bunlar mahkemede karara bağlanmamış iddialardır.

1. **Birinci aşama:** Saldırganlar, kampanya ve parti çalışanlarına oltalama e-postaları gönderdi. Bazıları Google güvenlik uyarısı gibi görünüyordu.
2. **İkinci aşama:** Bağlantılı bir parti komitesinin (DCCC) ağına girildi. Orada çalınan giriş bilgileriyle DNC ağına geçildi.
3. **Üçüncü aşama:** Binlerce e-posta tarandı, seçildi ve sızdırıldı.

Oltalamaya dayanıklı iki adımlı doğrulama (geçiş anahtarı, yani passkey, ya da donanım anahtarı) kullanılsaydı ve personele düzenli oltalama tatbikatı yapılsaydı, bu zinciri kırma şansı çok daha yüksek olurdu. Tehdit modelleme, bu korumanın neden gerekli olduğunu önceden gösterir.

**Benzetme:** Tehdit modelleme, yağmur yağmadan şemsiye almak gibidir. Yağmur başladıktan sonra şemsiye aramaya çıkan, sırılsıklam olur.

## İlgili Bölümler

- [Temel Kavramlar](/tr/temel-kavramlar/)
- [Casus Yazılım](/tr/casus-yazilim/)
- [Yasal Haklar](/tr/yasal-haklar/)
- [Yedekleme ve Veri Kurtarma](/tr/yedekleme-ve-veri-kurtarma/)
- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [STRIDE ve PASTA](/tr/stride-ve-pasta/)
