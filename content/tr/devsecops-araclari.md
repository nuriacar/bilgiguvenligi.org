---
title: 'DevSecOps Araçları'
description: 'Yazılım güvenliği kontrollerini tek hatta toplayan Zülüflü ile Keyik, Mühür, Dr. Repo, Lefteris, Enfiye ve 5GraphiTe: her biri hangi soruyu cevaplar, ne zaman işine yarar.'
lastmod: 2026-12-23
hero: '/img/hero/kontrol-kartlari.webp'
---

Cuma akşamı yeni sürümü yayına aldın. Pazartesi sabahı öğrendin ki koda test için yazdığın bir anahtar da onunla birlikte çıkmış. Kimse kötü niyetli değildi, kimse tembel de değildi. Yalnızca kimse bakmadı.

**Özlü kural:** İnsan unutur, hat unutmaz. Her sürümde aynı kontrolü makineye yaptır.

Bu sayfadaki araçları biz geliştiriyoruz. [Güvenli kodlama bölümlerinde](/tr/guvenlik-testi-ve-devsecops/) anlattığımız kontrolleri senin yerine her sürümde yaparlar. Lisansla kullanılırlar.

## Zülüflü: Hepsi Tek Hatta

[Zülüflü](https://timurg.org/tr/products/zuluflu) hazır bir DevSecOps hattıdır. CI'ına tek satır eklersin, 17 kontrol 8 fazda sırayla çalışır, bulgular tek raporda toplanır. Eşiği aşan bir bulgu varsa sürüm çıkmaz.

| Faz | Sorduğu soru | Kim bakar |
|-----|--------------|-----------|
| 1. Girdi kapısı | Bu dosya göründüğü şey mi? | Enfiye |
| 2. Sırlar | Koda parola, anahtar veya kişisel veri düşmüş mü? | Keyik |
| 3. Kod analizi | Yazdığımız kodda açık var mı? | Kod tarayıcıları |
| 4. Bileşen listesi | Bu yazılımın içinde neler var? | SBOM üreticisi |
| 5. Bağımlılıklar | Kullandığımız paketler açıklı, terk edilmiş veya lisansı uyumsuz mu? | Dr. Repo, Lefteris ve açık tarayıcıları |
| 6. Yapı ve imaj | Dockerfile, konteyner ve altyapı ayarları doğru mu? | İmaj ve altyapı tarayıcıları |
| 7. Tedarik zinciri | Bu yazılımı gerçekten söylenen kişi mi üretti? | Mühür |
| 8. DAST | Çalışan uygulamada açık kapı kaldı mı? | Canlı uygulama tarayıcıları |

- **Kodun sende kalır:** Taramalar kendi sunucunda veya bilgisayarında çalışır. Dışarı veri, ancak sen bulut yapay zekâ veya dış bildirim açarsan gider. İnternete kapalı ağa da kurulur.
- **Eksik tarama temiz görünmez:** Taranmayan dosya, çalışmayan araç ve susturulan bulgu raporda yazar.
- **Denetime hazır rapor verir:** Bulguları KVKK, GDPR, PCI DSS, ISO 27001, DORA, NIS2 ve CRA maddeleriyle eşler.

## Tek Başına da Kullanılan Parçalar

Hattın tamamına ihtiyacın yoksa yalnızca işine yarayanı alabilirsin.

### Keyik: Kodda Sır Kaldı mı?

[Keyik](https://timurg.org/tr/products/keyik) kodda ve Git geçmişinde gizli anahtar arar. Base64 gibi kodlamalarla saklanmış olanı da çözer. Kart numarası, IBAN ve T.C. kimlik numarasını kontrol hanesiyle doğrular, raporda maskeler. VS Code eklentisi sen yazarken uyarır, Git kancası sır taşıyan commit'i durdurur.

Gerçek sızıntılar içeren 11 bin dosyalık açık test setinde yaygın ücretsiz araçtan %21 daha çok gerçek sır buldu, %29 daha az boş alarm verdi.

### Mühür: Bu Yazılım Gerçekten Oradan mı Geldi?

[Mühür](https://timurg.org/tr/products/muhur) imzayla yetinmez, dosyanın söylenen kod deposundan gelip gelmediğine de bakar. Başka depodan gelen 12 sahte kanıtın 12'sini reddetti, yaygın ücretsiz doğrulayıcı 12'sini de geçirdi. Tedarikçinden gelen her dosya için gerekçesiyle kabul veya ret yazar.

### Dr. Repo: Bu Pakete Hâlâ Bakan Var mı?

[Dr. Repo](https://timurg.org/tr/products/drrepo) bağımlılıklarının deposuna bakar: arşive alınmış mı, terk edilmiş mi, tek kişiye mi kalmış? Etiketli 20 paketin 20'sinde de terk edilmiş olanı yaşayandan doğru ayırdı.

### Lefteris: Lisanslar Çakışıyor mu?

[Lefteris](https://timurg.org/tr/products/lefteris) bağımlılığın lisansını söylemekle kalmaz, senin lisansınla çakışıp çakışmadığını da söyler. Lisansı bilinen 52 açık projede %98 doğru sonuç verdi, yaygın ücretsiz araç %92'de kaldı.

### Enfiye: Bu Dosya Göründüğü Şey mi?

[Enfiye](https://timurg.org/tr/products/enfiye) dosyayı adından değil içeriğinden tanır. Metin dosyası gibi saklanan programı, zip bombasını ve yapay zekâ modeline gömülü zararlı kodu yakalar.

## 5GraphiTe: 5G Ağın İçin Tehdit Modeli

[5GraphiTe](https://timurg.org/tr/products/5graphite) hattın parçası değil, ayrı bir araçtır. Operatör, banka, fabrika, hastane veya enerji şirketi olarak 5G kullanıyorsan ağının tehdit modelini [PASTA](/tr/stride-ve-pasta/) yöntemiyle çıkarır.

- **Kurulumuna göre:** Ağın NSA mı SA mı, tehditleri ona göre süzer.
- **Önce neyi kapatmalı:** Bir önlemi denediğinde riskin ne kadar düştüğünü hesaplar.
- **Denetim için:** Tehditleri DORA, NIS2, GDPR, NIST CSF ve ISO denetimleriyle eşler.

## Hangisi Sana Lazım?

| Durumun | Başlayacağın yer |
|---------|------------------|
| Birden çok projen var, kontroller dağınık | Zülüflü |
| Koda anahtar yazılmasından korkuyorsun | Keyik |
| Tedarikçiden yazılım teslim alıyorsun | Mühür |
| Yüzlerce açık kaynak paket kullanıyorsun | Dr. Repo ve Lefteris |
| Dışarıdan dosya veya yapay zekâ modeli alıyorsun | Enfiye |
| 5G ağı işletiyor veya kullanıyorsun | 5GraphiTe |

Ayrıntılar ve lisans talebi için: [Timurg ürünleri](https://timurg.org/tr/products).

Buradaki sayılar kendi ölçümlerimizdir. Kasım 2026'da, yapay zekâ kapalıyken yapıldı. Test setlerinin listesi ve yöntem istek üzerine paylaşılır.

## İlgili Bölümler

- [Güvenlik Testi ve DevSecOps](/tr/guvenlik-testi-ve-devsecops/)
- [Tedarik Zinciri Güvenliği](/tr/tedarik-zinciri-guvenligi/)
- [Kriptografi ve Secret Yönetimi](/tr/kriptografi-ve-secret-yonetimi/)
- [Yapay Zekâyla Kod Yazarken Güvenlik](/tr/yapay-zekayla-kod-yazma/)
- [Tehdit Modelleme Çerçeveleri](/tr/tehdit-modelleme-cerceveleri/)
- [Kurumsal Güvenlik](/tr/kurumsal/)
