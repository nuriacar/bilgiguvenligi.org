# Dijital Güvenlik Kılavuzu

> Her yaş ve eğitim düzeyi için genel bilgi güvenliği farkındalığı; kurumlar için risk yönetimi ve güvenli kodlama eğitimi.

**[bilgiguvenligi.org](https://bilgiguvenligi.org)**

## Ne Yapıyor?

71 bölümlük dijital güvenlik rehberi. Türkçe ([bilgiguvenligi.org/tr/](https://bilgiguvenligi.org/tr/)) ve İngilizce ([bilgiguvenligi.org/en/](https://bilgiguvenligi.org/en/)). Kök adres Türkçe sürüme gider. İngilizcesi birebir çeviri değildir, uluslararası okura göre uyarlanmıştır. İçerik üç eğitim grubuna ayrılır:

- **Herkes İçin Temel Bilgi Güvenliği Farkındalık Eğitimi** (45 bölüm): Temel kavramlardan dijital mirasa, sosyal mühendislikten casus yazılıma, yapay zeka tehditlerinden KVKK'ya kadar günlük hayatın her anında geçerli farkındalık
- **İT/BT Risk Yönetimi, Tehdit Modelleme ve Shadow IT** (11 bölüm): Kurumsal risk yönetimi, tehdit modelleme çerçeveleri, olay müdahalesi, Zero Trust mimarisi, e-posta altyapı güvenliği ve shadow IT
- **Güvenli Kodlama Eğitimi** (15 bölüm): Güvenli kodlama temelleri, enjeksiyon saldırıları, kimlik doğrulama, diğer kritik web zafiyetleri, bulut güvenliği, mobil uygulama güvenliği, kriptografi, güvenlik testi, tedarik zinciri ve LLM/AI güvenliği

### İçerik Alanları

Temel kavramlardan yapay zeka tehditlerine, sosyal mühendislikten casus yazılıma, kurumsal risk yönetiminden güvenli kodlama pratiklerine, bulut güvenliğinden tedarik zinciri saldırılarına kadar geniş bir yelpaze.

### Özel Sayfalar

- Kriz Karar Ağacı (acil durum protokolü)
- Kontrol Kartları (yap/yapma kartları — farkındalık, kurumsal ve güvenli kodlama için ayrı sayfalar)
- Sözlük (dijital güvenlik terimleri)
- Acil Durum Kartı (yazdırılabilir)
- SSS
- Eğitim (3 eğitim grubu ve 71 bölümün tamamı)

### Ek Kaynaklar

Bağımsız kılavuzlar ve referans sayfaları:

- Vatandaş İçin Güvenlik
- Gazeteciler İçin Güvenlik
- Kamu Görevlileri İçin Güvenlik
- Esnaf ve Küçük İşletme İçin Güvenlik
- Kurumsal Güvenlik
- DevSecOps Araçları

## Geliştirme

Site [Hugo](https://gohugo.io) ile derlenir. npm paketi kullanılmaz; Node.js yalnızca denetim betiğini çalıştırır.

```bash
brew install hugo   # bir kez
hugo server         # yerel geliştirme: http://localhost:1313
npm run build       # siteyi dist/ klasörüne derle ve denetle
```

| Klasör | İçerik |
|---|---|
| `content/tr/`, `content/en/` | Türkçe ve İngilizce bölümler, sayfalar. Aynı bölüm iki klasörde de aynı dosya adını taşır, İngilizce adresi `slug` belirler |
| `i18n/` | Arayüz metinleri (Türkçe ve İngilizce) |
| `data/chapters.yaml` | Bölüm sırası ve grupları |
| `data/cards/tr/`, `data/cards/en/` | Kontrol kartları |
| `layouts/` | Şablonlar ve kısa kodlar |
| `assets/css/` | Stiller |
| `static/` | Görseller, yazı tipleri, betikler, `_headers`, `_redirects` |

`npm run build`, derlemeden sonra `scripts/check-site.mjs` ile kırık bağlantı, eksik görsel, boş başlık ve bozuk metin arar; sorun bulursa durur. `main` dalına gönderilen her değişiklik Cloudflare Pages tarafından otomatik derlenir. Hugo sürümünü Cloudflare'deki `HUGO_VERSION` değişkeni belirler.

## Kullanım Koşulları

### Telif Hakkı

Tüm hakları saklıdır. Copyright &copy; 2026 [Nuri ACAR](https://nuriacar.com).

### İzin Verilenler

- Bu siteyi web tarayıcınız üzerinden kişisel, ticari olmayan amaçla okumak

### Yasak Olanlar

Aşağıdaki eylemler önceden yazılı izin olmadan kesinlikle yasaktır:

- Metinlerin, kodun veya görsellerin kopyalanması, çoğaltılması
- Başka bir platformda, sitede veya yayında yeniden yayınlanması
- Basılı veya dijital olarak dağıtılması
- Türev eser oluşturulması (kitap, makale, gazete, PDF, video, eğitim materyali, podcast vb. dahil ancak bunlarla sınırlı olmaksızın)
- Başka bir dile çevrilerek yayınlanması
- Herhangi bir ticari kullanım
- Fork edilerek başka bir projede kullanılması
- Yapay zeka eğitimi veya veri madenciliği amacıyla kullanılması

### İletişim

Kullanım izni, iş birliği veya diğer talepler için: [nuriacar.com](https://nuriacar.com)
