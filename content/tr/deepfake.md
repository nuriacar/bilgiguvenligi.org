---
title: 'Derin Sahte (Deepfake)'
description: 'Deepfake tehditleri, gerçek vakalar, tespit yöntemleri ve korunma stratejileri.'
lastmod: 2026-12-23
hero: '/img/hero/obje-maske.webp'
---

Telefonun çalıyor. Arayan, bir yakınının sesi. "Çok acil, başım dertte, hemen para gönder." Ses o kadar gerçek ki, tereddüt etmiyorsun. Oysa o ses, senin yakınına ait değil. Yapay zekâ, kısa bir konuşma kaydından bir insanın sesini seni inandıracak kadar iyi kopyalayabiliyor. Bir röportaj, bir telefon konuşması, bir toplantı kaydı... Hepsi, sesini kopyalamak için yeterli malzeme. Deepfake artık bir bilim kurgu değil; her gün kullanılan bir manipülasyon aracı.

{{< alert level="tip" >}}Aile üyeleri ve yakın çalışma arkadaşlarıyla önceden gizli bir güven kelimesi (safe word) kararlaştır. Telefonla acil talep geldiğinde arayan kişiye güven kelimesini sor. Bilemezse kapat ve o kişiyi sende kayıtlı numaradan kendin ara.{{< /alert >}}

**Saldırgan gözüyle:** Deepfake için sesinin kısa bir kaydı yeter. Telefon konuşmaların, videoların, hatta bir röportajın: hepsi senin sesini kopyalamak için malzeme. Arkadaşın arar, "çok acil para gönder" derse duyguna değil, önceden belirlediğin güven kelimesine güven.

## 42.1 Nedir?

Derin sahte (deepfake), yapay zekâ kullanılarak gerçek insanların yüzünü, sesini veya hareketlerini taklit eden sahte video, ses kaydı veya görüntü üretme teknolojisidir. 2020'den itibaren bu teknoloji o kadar gelişti ki, teknik bilgisi olmayan biri bile birkaç dakikada inandırıcı sahte içerik üretebilir.

## 42.2 Gerçek Vakalar

**Zelensky Deepfake Videosu (Mart 2022)**

Rusya-Ukrayna Savaşı'nın en kritik günlerinde, Ukrayna Devlet Başkanı Volodymyr Zelensky'nin yüzünü taşıyan bir video sosyal medyada patladı. Videoda "Zelensky" askerlere silah bırakmalarını ve evlerine dönmelerini söylüyordu. Video, saldırganların ele geçirdiği bir Ukrayna haber kanalının (Ukraine 24) sitesine konuldu, sosyal medyada ve Telegram'da hızla yayıldı.

Neyse ki video hızlıca tespit edildi: Başın hareketleri doğal değildi, dudak senkronizasyonu bozuktu ve ses tonu Zelensky'ninkine uymuyordu. Zelensky kendi kanalından kısa sürede yalanladı. Video saatler içinde kaldırıldı.

Bu video acemiceydi. Sonrakiler çok daha iyi.

**Biden Ses Deepfake Robocall (Ocak 2024)**

ABD'nin New Hampshire eyaletinde, Demokratik parti ön seçimlerinden iki gün önce, binlerce seçmen telefonla arandı (tahminler 5.000 ile 25.000 arasında). Arayan, ABD Başkanı Joe Biden gibi konuşuyordu. Ses, seçmenlere ön seçimde oy kullanmamalarını söylüyordu. Ancak bu ses tamamen yapay zekâ ile üretilmişti. Aramaları siyasi bir danışman yaptırdı. ABD İletişim Komisyonu (FCC) Şubat 2024'te, otomatik aramalarda izinsiz yapay zekâ sesinin yasa dışı olduğuna karar verdi. Eylül 2024'te danışmana 6 milyon dolar ceza kesti. Danışman 2025'te New Hampshire'daki ceza davasında beraat etti.

**Slovakya Seçimi Ses Deepfake (Eylül 2023)**

Slovakya'da seçime iki gün kala, muhalefet lideri Michal Šimečka'nın sesinden bir kayıt ortaya çıktı. Kayıtta bir gazeteciyle oy satın almayı konuşuyormuş gibi görünüyordu. Tamamen sahteydi. İkisi de hemen yalanladı. Ama kayıt, seçim öncesi yayın yasağının başladığı günlerde çıktı ve yalanlamanın yayılması zorlaştı.

**İngiltere Enerji CEO'su Ses Dolandırıcılığı (2019)**

Almanya merkezli bir enerji şirketinin CEO'sunun sesi kopyalandı. Sahte sesle İngiltere'deki yan kuruluşun CEO'su arandı ve 220.000 euro havale istendi. Çünkü ses birebir aynıydı, para aktarıldı.

**Sahte Görüntülü Toplantı (2024)**

Mühendislik şirketi Arup'un Hong Kong'daki bir çalışanı, mali işler direktörü ve birkaç iş arkadaşıyla görüntülü toplantıya katıldı. Hepsi sahteydi. Çalışan toplantıdan sonra toplam 200 milyon Hong Kong doları (yaklaşık 25 milyon ABD doları) havale etti. Ekranda yüzünü görmek artık bir şey kanıtlamıyor.

**Hindistan 2024 Seçimleri**

Partiler ve destekçileri genel seçimde yapay zekâ içeriğini yaygın biçimde kullandı. Bazı videolarda ölmüş siyasetçiler seçmene seslendi, kimi zaman kendi partilerinin onayıyla. Her yapay zekâ videosu gizli bir saldırı değildir ama seçmenin ne izlediğini bilmeye hakkı var.

**Örnek senaryo:** Seçimden bir gün önce parti gruplarına bir liderin sesiyle kısa bir mesaj düşer: "Yarın sandığa gitmeyin, itiraz edeceğiz." Ses yapay zekâ ile kopyalanmıştır. Sadece birkaç saniyelik ses örneğiyle inandırıcı sahte mesajlar üretmek artık mümkün. Bu tür saldırılar özellikle seçim dönemlerinde siyasetçilerin sesini taklit ederek seçmenleri yanıltmak, sahte talimatlar vermek veya kriz çıkarmak için kullanılabilir. Ses kopyalama teknolojisi her geçen gün daha erişilebilir hale geliyor.

## 42.3 Seni Nasıl Etkiler?

<table>
<caption>Deepfake tehdit senaryoları</caption>
<thead>
<tr>
  <th scope="col">Tehdit</th>
  <th scope="col">Senaryo</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Ses kopyalama</strong></td>
  <td>Telefonla arayan kişi siyasetçi, patron veya aile üyesi gibi konuşuyor. Aslında ses yapay zekâ ile kopyalanmış. "Acil para gönder" veya "Şu bilgiyi ver" diyor.</td>
</tr>
<tr>
  <td><strong>Video montaj</strong></td>
  <td>Siyasetçinin yüzü uygunsuz bir videoya monte ediliyor. Seçim öncesi sızdırılıyor.</td>
</tr>
<tr>
  <td><strong>Sahte telefon araması</strong></td>
  <td>Çocuğunun sesi kopyalanıyor: "Baba hastanedeyim, para gönder."</td>
</tr>
<tr>
  <td><strong>Sahte talimat</strong></td>
  <td>Parti genel merkezinden geldiği sanılan sesli mesajla yanlış yönlendirilirsin.</td>
</tr>
<tr>
  <td><strong>Sahte mahrem görüntü</strong></td>
  <td>Birinin yüzü çıplak bir bedene yerleştiriliyor, şantaj veya küçük düşürme için kullanılıyor.</td>
</tr>
</tbody>
</table>

## 42.4 Korunma Yöntemleri

**Güven kelimesi (safe word) belirle:**
- Aile üyeleri ve yakın çalışma arkadaşlarıyla önceden gizli bir kelime kararlaştır.
- Telefonla acil bir talep geldiğinde, arayan kişiye güven kelimesini sor. Bilemezse bu ses deepfake olabilir.
- Bu kelimeyi asla mesajla, e-postayla veya yazılı olarak paylaşma.

**Çapraz doğrulama yap:**
- Telefonla bir talep geldiğinde, farklı bir kanaldan doğrula: Telefonu kapat, kişiyi kayıtlı numarasından ara, Signal'dan yaz veya yüz yüze sor.
- "Acil" diye telaşlandıran her aramaya şüpheyle yaklaş.
- İş yerinde tek bir aramaya veya görüntülü toplantıya dayanarak ödeme yapma, hesap numarası değiştirme. İkinci bir kişi, ikinci bir yoldan kontrol etsin.

**Ses tespit ipuçları:**
- Doğal olmayan duraksamalar veya aşırı düz ses tonu.
- Yabancı kelimelerde veya az kullanılan terimlerde telaffuz hataları.
- Elektronik artefaktlar: İyi bir kulaklıkla dinlediğinde sentetik seste metalik bir ses duyulabilir.

**Video tespit ipuçları:**
- Dudak hareketleri ile ses arasında ufak gecikme.
- Yüzde doğal olmayan titreşimler veya bulanık alanlar.
- Işık ve gölge uyumsuzlukları.
- Göz kırpma sayısının normalden az veya çok olması.

{{< alert level="warning" >}}Bu ipuçları tek yönlü çalışır. Bulursan şüphelen. Bulamazsan bu, içeriğin gerçek olduğunu göstermez, çünkü iyi deepfake'lerde artık görünmezler. Kaynağına bak, mantıklı mı diye sor, başka yoldan doğrula.{{< /alert >}}

**Kurumsal savunma:**
- Siyasetçi ve ekip, her kritik açıklama için önceden belirlenmiş "doğrulama kanalları" kullanmalı. Vatandaş, açıklamayı sadece bu kanallardan teyit etmeli.
- Videonun sahte olduğu orijinal kayıtlarla hızla kontrol edilip gecikmeden yalanlanmalı, platformlardan kaldırma talep edilmeli.
- Hukuki süreç (kişilik haklarına saldırı) başlatılmalı.

{{< dodont >}}
+ [asgari] Ailenle ve ekibinle güven kelimesi (safe word) belirle
+ Telefonla gelen talepleri farklı kanaldan doğrula
+ Videoda dudak senkronizasyonu ve yüz hareketlerini kontrol et
+ [en iyisi] Kritik açıklamalar için önceden belirlenmiş doğrulama kanalları kullan
- "Acil" diye telaşlandıran aramaya hemen inanma
- Tek kanaldan gelen bilgiye güvenme
- Ses veya video kalitesi iyi diye hemen gerçek sayma
- Hakkında yayılan sahte video karşısında sessiz kalma
{{< /dodont >}}

{{< checklist title="Şüpheli Video Kontrol Listesi" >}}
- İlk kimin yayımladığını buldum
- Kişinin resmî kanallarında açıklama aradım
- Dudak hareketleri ile sesin uyumunu kontrol ettim
- Yüzde doğal olmayan titreşim ve bulanık alan aradım
- Işık ve gölgelerin uyumunu kontrol ettim
- Göz kırpmanın doğal olup olmadığına baktım
- Ses tonunun kişiye özgü olup olmadığını dinledim
- Yabancı kelimelerde telaffuz hatası aradım
- Tanıdığım biriyse farklı bir kanaldan teyit ettim
- Telefon aramasıysa güven kelimesini sordum
{{< /checklist >}}

{{< scenario label="Senaryo: Zelensky Deepfake Videosu" >}}
Rusya-Ukrayna Savaşı'nın en kritik günlerinde, Ukrayna Devlet Başkanı Zelensky'nin yüzünü taşıyan bir video sosyal medyada patladı. Videoda "Zelensky" askerlere silah bırakmalarını söylüyordu. Video, ele geçirilmiş bir Ukrayna haber sitesine konuldu, ardından sosyal medyada hızla yayıldı. Neyse ki başın hareketleri doğal değildi, dudak senkronizasyonu bozuktu ve ses tonu Zelensky'ninkine uymuyordu. Hızlıca tespit edilip kaldırıldı. Ama gelecekteki deepfake'ler çok daha kusursuz olacak. Böyle bir video sana ulaştığında nasıl doğrulardın?
{{< /scenario >}}

{{< accordion question="Deepfake türleri nelerdir?" id="deepfake-types" >}}
**1. Yüz değiştirme (Face Swap):** Bir kişinin yüzünü başka bir kişinin videosuna montajlama. En yaygın deepfake türüdür. Örnek: Siyasetçinin yüzü uygunsuz bir videoya monte edilmesi.

**2. Ses kopyalama (Voice Cloning):** Bir kişinin sesini yapay zekâ ile kopyalayıp sahte konuşma üretme. Sadece birkaç saniyelik ses örneğiyle bile başarılı sonuçlar verilebilir. Örnek: Biden robocall olayı.

**3. Torso/Beden Canlandırma (Puppet Master):** Bir kişinin vücut hareketlerini ve ifadelerini başka bir kişinin videosuna aktarma. Kişinin konuştuğu ve hareket ettiği görülür ama aslında tamamen sentetiktir.

**4. Metinden Video Üretme (Text-to-Video):** Yapay zekâ modelleriyle sadece metin açıklamasından tamamen sahte ama gerçekçi video üretme. Henüz mükemmel değildir ama hızla gelişmektedir.
{{< /accordion >}}

**Saldırı zinciri:** Deepfake saldırıları üç adımda gerçekleşir:

1. **Birinci adım:** Saldırgan hedef kişinin yeterli miktarda ses, video veya fotoğraf verisini toplar (hedefin sosyal medyadaki açık kaynakları).
2. **İkinci adım:** Bu malzemeyi bir yapay zekâ aracına verip inandırıcı sahte içerik üretir.
3. **Üçüncü adım:** Sahte içerik yayılır: itibar zedelenir, seçmenler yanıltılır veya şantaj yapılır (zararın İnternete yayılması).

Deepfake'in en korkutucu yanı, tamamen masum birinin bile saniyeler içinde sahte bir videonun kurbanı olabilmesidir. Riski azaltmak için:

- Dijital ayak izini (digital footprint) küçült
- Fotoğraflarını ve ses kayıtlarını gerekmedikçe herkese açık paylaşma
- Şüpheli video ve görselleri ters görsel aramayla (reverse image search) kontrol et

Biri seni sahte veya gerçek bir mahrem görüntüyle tehdit ediyorsa ödeme yapma, kanıtı sakla ve [Tehdit ve Şantaj](/tr/tehdit-santaj/) sayfasına git.

**Benzetme:** Deepfake, bir kukla tiyatrosuna benzer. Kuklanın ipini kimin oynattığını göremezsin. Sadece kuklaya bakma, ipi kimin neden oynattığını sor.

## İlgili Bölümler

- [Bilgi Savaşı, Algı Operasyonları ve Toplumsal Savunma](/tr/bilgi-savasi/)
- [Sosyal Mühendislik](/tr/sosyal-muhendislik/)
- [Sosyal Medya](/tr/sosyal-medya/)
- [Tehdit ve Şantaj](/tr/tehdit-santaj/)
- [Dezenformasyon](/tr/dezenformasyon/)
- [Çevrimiçi Dolandırıcılık](/tr/cevrimici-dolandiricilik/)
- [Dijital Ayak İzi ve Mahremiyet](/tr/dijital-ayak-izi-ve-mahremiyet/)
