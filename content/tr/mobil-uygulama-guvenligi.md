---
title: 'Mobil Uygulama Güvenliği'
description: 'iOS ve Android uygulama güvenliği, certificate pinning, secure storage, jailbreak/root detection, ekran kaydı koruması, deep link güvenliği ve OWASP MASVS.'
lastmod: 2026-12-23
hero: '/img/hero/cihaz-guvenligi.webp'
---

Banka uygulaman App Store'da. Bir saldırgan, müşterini kandırıp telefonuna kötü amaçlı bir kök sertifika yükletti. Müşteri uygulamayı açıyor, parolasını giriyor. Uygulama certificate pinning yapmıyorsa saldırgan trafiği kendi proxy'sinden geçirip parolayı çalabilir. Ekran kaydına karşı koruma yoksa ekran kaydedilebilir. Telefonun jailbreak'li veya root'lu olduğunu hiç fark etmiyorsa, korumaları kalkmış bir cihazda hassas veriyle çalışmaya devam eder. Mobilin saldırı yüzeyi web'den farklıdır, masaüstü mantığı burada çalışmaz.

Mobil uygulama güvenliği iki boyutlu: (1) Ağ: certificate pinning ile ortadaki adam (MITM) saldırısını engelle. (2) Cihaz: veriyi güvenli depolamayla (secure storage) koru, jailbreak/root tespitiyle riskli cihazları ayırt et. OWASP MASVS (Mobile Application Security Verification Standard) bu alanın ortak standardıdır.

## 65.1 OWASP MASVS

OWASP'ın (Open Worldwide Application Security Project) mobil uygulamalar için güvenlik standardı. Güncel sürümde (MASVS v2) 8 kategori var:

1. **MASVS-STORAGE:** Secure storage (Keychain, Keystore)
2. **MASVS-CRYPTO:** Kriptografi kullanımı
3. **MASVS-AUTH:** Kimlik doğrulama ve yetkilendirme (authorization)
4. **MASVS-NETWORK:** Network iletişim güvenliği (TLS, pinning)
5. **MASVS-PLATFORM:** Platform interaction (deep link, IPC, WebView)
6. **MASVS-CODE:** Code quality (güncel platform, güvenli bağımlılıklar, girdi doğrulama)
7. **MASVS-RESILIENCE:** Anti-tampering, obfuscation
8. **MASVS-PRIVACY:** Privacy

Eski sürümdeki L1 ve L2 seviyeleri artık ayrı test profilleri olarak tanımlanıyor: MAS-L1 (temel güvenlik), MAS-L2 (ileri güvenlik), MAS-R (tersine mühendisliğe dayanıklılık) ve MAS-P (mahremiyet). Banka ve sağlık gibi yüksek riskli uygulamalarda L2 ve R profillerini hedefle.

## 65.2 Certificate Pinning

Mobil uygulama, sunucuyla TLS (Aktarım Katmanı Güvenliği, İng. Transport Layer Security) konuşur. Ama saldırgan cihaza kendi root certificate'ini yükletebilirse trafiğin arasına girebilir (MITM, man-in-the-middle). Certificate pinning, uygulamanın sadece belirli public key'lere sahip sunucuları kabul etmesini sağlar.

**Neden pinning?**
- Kullanıcının cihazına kötü niyetli bir kök sertifika yüklenmiş olabilir
- Kurumsal MDM (Mobil Cihaz Yönetimi, İng. Mobile Device Management) ile proxy kurulabilir
- Ağdaki firewall (güvenlik duvarı) SSL inspection yapıyor olabilir

Android burada zaten yardım eder: Android 7.0 (API 24) ve sonrasını hedefleyen uygulamalar, kullanıcının yüklediği sertifika otoritelerine varsayılan olarak güvenmez. Pinning, bunun kapsamadığı durumları da korur: root'lu cihaz veya ele geçirilmiş bir sertifika otoritesi gibi.

Pinning, cihazı tamamen ele geçirmiş bir casus yazılıma (spyware) karşı korumaz: o durumda uygulamanın kendisi izlenebilir.

iOS 14 ve sonrasında pinning için kod yazman gerekmez. Pin'leri `Info.plist` dosyasına ekle; sistem, normal sertifika kontrolünün (süre, alan adı, zincir) üstüne pin kontrolünü de yapar:

```xml
<!-- iOS - Info.plist ile public key pinning -->
<key>NSAppTransportSecurity</key>
<dict>
    <key>NSPinnedDomains</key>
    <dict>
        <key>api.bank.com</key>
        <dict>
            <key>NSPinnedLeafIdentities</key>
            <array>
                <dict>
                    <key>SPKI-SHA256-BASE64</key>
                    <string>AKTIF_ANAHTARIN_OZETI=</string>
                </dict>
                <dict>
                    <key>SPKI-SHA256-BASE64</key>
                    <string>YEDEK_ANAHTARIN_OZETI=</string>
                </dict>
            </array>
        </dict>
    </dict>
</dict>
```

Özeti sertifikadan şöyle üretirsin:

```bash
openssl x509 -in sunucu.pem -noout -pubkey \
  | openssl pkey -pubin -outform der \
  | openssl dgst -sha256 -binary | openssl enc -base64
```

```kotlin
// Android (Kotlin) - OkHttp ile pinning
val client = OkHttpClient.Builder()
    .certificatePinner(
        CertificatePinner.Builder()
            .add("api.bank.com", "sha256/ABC123...=")  // public key hash
            .add("api.bank.com", "sha256/BACKUP456...=")  // backup
            .build()
    )
    .build()
```

{{< alert level="warning" >}}
Pinning'de mutlaka backup pin kullan. Sunucunun anahtarı değişirse ana pin geçersiz olur. Backup pin yoksa uygulama sunucuya bağlanamaz ve acil güncelleme yayınlaman gerekir. Yedek anahtarı önceden üret ve sunucudan ayrı, güvenli bir yerde sakla.
{{< /alert >}}

## 65.3 Secure Storage

Mobil cihazda veri saklama yöntemleri, güvenlik seviyesine göre değişir.

### iOS — Keychain

```swift
// KÖTÜ: UserDefaults (güvenli değil)
UserDefaults.standard.setValue("token123", forKey: "auth_token")

// İYİ: Keychain (donanım destekli)
let query: [String: Any] = [
    kSecClass as String: kSecClassGenericPassword,
    kSecAttrAccount as String: "auth_token",
    kSecValueData as String: "token123".data(using: .utf8)!,
    kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
]
let status = SecItemAdd(query as CFDictionary, nil)
// errSecDuplicateItem dönerse kayıt var demektir: SecItemUpdate kullan
guard status == errSecSuccess else { /* hatayı ele al */ return }
```

`kSecAttrAccessibleWhenUnlockedThisDeviceOnly` ile kayıt yalnızca cihazın kilidi açıkken okunur; yedekle veya iCloud ile başka cihaza taşınmaz.

### Android — Android Keystore

```kotlin
// KÖTÜ: SharedPreferences (plain text)
val prefs = getSharedPreferences("auth", MODE_PRIVATE)
prefs.edit().putString("token", "token123").apply()

// İYİ: Anahtar Android Keystore'da, veri AES-GCM ile şifreli
private const val KEY_ALIAS = "auth_key"

fun getOrCreateKey(): SecretKey {
    val keyStore = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
    (keyStore.getKey(KEY_ALIAS, null) as? SecretKey)?.let { return it }

    val spec = KeyGenParameterSpec.Builder(
        KEY_ALIAS,
        KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
    )
        .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
        .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
        .setKeySize(256)
        .build()

    return KeyGenerator
        .getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        .apply { init(spec) }
        .generateKey()
}

fun encrypt(plain: String): Pair<ByteArray, ByteArray> {
    val cipher = Cipher.getInstance("AES/GCM/NoPadding")
    cipher.init(Cipher.ENCRYPT_MODE, getOrCreateKey())
    // IV'yi Keystore her seferinde rastgele üretir;
    // şifreli metinle birlikte sakla
    return cipher.iv to cipher.doFinal(plain.toByteArray())
}

fun decrypt(iv: ByteArray, data: ByteArray): String {
    val cipher = Cipher.getInstance("AES/GCM/NoPadding")
    cipher.init(
        Cipher.DECRYPT_MODE,
        getOrCreateKey(),
        GCMParameterSpec(128, iv)
    )
    return String(cipher.doFinal(data))
}
// IV ve şifreli metni Base64 olarak SharedPreferences veya DataStore'a yaz
```

Eski rehberlerde önerilen `EncryptedSharedPreferences` (Jetpack Security) 2025'te kullanımdan kaldırıldı. Google, bunun yerine Android Keystore'u doğrudan kullanmanı öneriyor.

Keystore, API 23 ve üzerinde AES (Gelişmiş Şifreleme Standardı, İng. Advanced Encryption Standard) anahtarı saklar. Çoğu modern cihazda bu anahtar donanım desteklidir ve uygulama dışına çıkarılamaz.

## 65.4 Jailbreak / Root Detection

Jailbreak'li iOS veya root'lu Android cihazlarda, uygulama güvenliği ciddi şekilde azalır: sandbox atlanır, bellek okunabilir, kod enjekte edilebilir. Banka uygulamaları bu cihazları tespit edip riske göre davranmalıdır: uyarmalı, hassas işlemleri kısıtlamalı veya reddetmeli.

```kotlin
// Android - basit root detection
fun isDeviceRooted(): Boolean {
    val paths = listOf(
        "/system/app/Superuser.apk",
        "/sbin/su",
        "/system/bin/su",
        "/system/xbin/su",
        "/data/local/xbin/su",
        "/data/local/bin/su"
    )
    return paths.any { File(it).exists() }
}
```

```swift
// iOS - basit jailbreak detection
func isJailbroken() -> Bool {
    let paths = [
        "/Applications/Cydia.app",
        "/Library/MobileSubstrate/MobileSubstrate.dylib",
        "/bin/bash", "/usr/sbin/sshd", "/etc/apt"
    ]
    return paths.contains { FileManager.default.fileExists(atPath: $0) }
}
```

Bu basit check'ler production'da kolayca atlatılır. Ticari çözümler (Guardsquare DexGuard, Promon SHIELD, OneSpan) saldırıyı zorlaştırır ama hiçbiri kesin değildir. Asıl güvenlik kararını sunucuda ver.

## 65.5 Ekran Kaydı ve Screenshot Koruması

Banka uygulamalarında kritik: ekran görüntüsü alındığında veya ekran kaydı yapıldığında hassas alanlar gizlenmeli.

```swift
// iOS - ekran kaydı koruması
let field = UITextField()
// sadece bu alanın içeriğini gizler, ekranı değil
field.isSecureTextEntry = true

// Ekran kaydı tespiti (iOS 11+)
NotificationCenter.default.addObserver(
    self, selector: #selector(screenCaptured),
    name: UIScreen.capturedDidChangeNotification, object: nil
)
```

```kotlin
// Android - FLAG_SECURE ile screenshot engelle
window.setFlags(WindowManager.LayoutParams.FLAG_SECURE,
               WindowManager.LayoutParams.FLAG_SECURE)
```

iOS'ta `FLAG_SECURE` gibi bütün ekranı koruyan bir ayar yok. Kayıt başladığında hassas alanları kendin gizle. Uygulama arka plana geçerken de ekranın üstünü ört, çünkü sistem uygulama değiştirici için ekranın görüntüsünü saklar.

## 65.6 Deep Link ve URL Scheme Güvenliği

Uygulamalar, `myapp://` şemaları veya Universal Links / App Links ile açılır. Saldırgan, sahte deep link ile uygulamanı tetikleyip, parametreleri sömürebilir.

```xml
<!-- Android Manifest - riskli deep link -->
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="http" android:host="bank.com" />
</intent-filter>
<!-- Saldırgan sahte link ile bu intent'i tetikleyebilir -->
```

**Savunma:**
- Deep link'leri verify et: `https` + `android:autoVerify="true"` + `assetlinks.json` (Android App Links)
- Universal Links (iOS) için `apple-app-site-association`
- Gelen URL'yi doğrula, yalnızca beklediğin parametreleri kabul et
- Hassas aksiyon (para transferi) için tekrar kimlik doğrulama iste

## 65.7 IPC (Inter-Process Communication) Güvenliği

Android'de Activity, Service, BroadcastReceiver'lar diğer uygulamalarla konuşabilir. Bu yüzden export edilmiş bileşenler risklidir.

```xml
<!-- KÖTÜ: Exported, korumasız -->
<activity android:name=".LoginActivity" android:exported="true">
    <!-- Her uygulama LoginActivity'i çağırabilir -->
</activity>

<!-- İYİ: Sadece aynı app veya belirli app -->
<activity android:name=".LoginActivity" android:exported="false">
    <!-- Veya permission ile kısıtla -->
</activity>
```

iOS'ta URL scheme ve pasteboard benzer şekilde sömürülebilir.

## 65.8 Code Obfuscation ve Anti-Tampering

Mobil uygulama paketleri (APK ve IPA) açılıp incelenebilir. Banka uygulamasının koduna gömülü bir secret varsa tersine mühendislikle (reverse engineering) çıkarılır.

```bash
# APK decompile
apktool d bankapp.apk
# → Smali code (Java'ya yakin kaynak icin jadx kullan)
# → AndroidManifest.xml
# → strings.xml
# → Tüm görseller, layout'lar
```

**Savunma:**
- **ProGuard / R8** (Android) — code shrinking + obfuscation (built-in)
- **Guardsquare DexGuard** — R8'den daha güçlü, anti-tampering
- **iOS:** Code obfuscation + debugger ve Frida gibi araçların tespiti
- **String encryption:** Tersine mühendisliği yavaşlatır ama secret saklamak için yeterli değildir. Uygulamanın içindeki her değer eninde sonunda çıkarılabilir
- **Root/jailbreak detection** (yukarıda)
- **Play Integrity API** (Android) — cihaz ve uygulama güvenilir mi (eski SafetyNet Attestation'ın yerini aldı)

{{< scenario label="Örnek Senaryo: Bankacılık App'inde Reverse Engineering" >}}
Sızma testçisi banka app'ini Google Play'den indirir. `apktool d` ile decompile. Smali kod'u okur. Bir hardcoded API key bulur: `a1b2c3d4...`. Bu key, bankanın backend'ine erişim sağlıyor. Testçi kendi istemcisini yazar ve bu key ile backend'e giriş ve parola sıfırlama istekleri gönderir. Normal uygulamanın hız limitine takılmadan, sızmış milyonlarca kullanıcı adı ve parola çiftini dener (credential stuffing). Banka hiçbir şey fark etmez. Çözüm: hardcoded secret yok, sunucu tarafında kullanıcı bazlı yetki ve hız limiti, App Attest / Play Integrity ile uygulama doğrulaması. Code obfuscation ve RASP (Runtime Application Self-Protection) ek katmandır.
{{< /scenario >}}

{{< dodont >}}
+ **Certificate pinning:** Backup pin ile birlikte (iOS, Android)
+ **Secure storage:** iOS'ta Keychain, Android'de Keystore kullan
+ **Jailbreak/root detection:** Banka, sağlık, finans app'lerine ekle
+ **FLAG_SECURE / isSecureTextEntry:** Hassas ekranlarda screenshot koruması
+ **App Attest / Play Integrity:** Cihaz ve uygulama bütünlüğü doğrulama
+ **RASP:** Runtime'da uygulama kendini korur (Promon, Guardsquare)
+ **MAS-L2 profili:** Banka, sağlık, kritik altyapı için
+ **Hardened WebView:** JavaScript Native Bridge'i kısıtla
- **Secret'ı koda gömme:** Anahtar, parola ve token decompile ile çıkarılır
- **Token ve PII'yi düz SharedPreferences / UserDefaults'ta saklama:** İçerik şifresizdir
- **TLS doğrulamasını kapatma:** Sertifika hatası, gerçek bir saldırının işareti olabilir
- **Component'leri gereksiz yere dışa açma:** exported="true" her uygulamaya kapı açar
- **Tüm sertifikalara güvenen TrustManager yazma:** TLS'i tamamen etkisiz kılar
- **Hassas veriyi loglama:** Token ve parola production log'una düşmemeli
- **Düz HTTP'ye izin verme:** Trafik ağdaki herkese açık olur
{{< /dodont >}}

{{< checklist title="Mobil Uygulama Güvenliği Kontrol Listesi" >}}
- Certificate pinning (iOS + Android) aktif, backup pin ile
- Tüm token'lar Keychain / Keystore'da, kodda hardcoded secret yok
- Jailbreak / root detection var (finansal app'ler)
- FLAG_SECURE / isSecureTextEntry hassas ekranlarda
- ProGuard / R8 obfuscation aktif
- OWASP MAS-L1 profiline göre test yapıldı (finansal app'lerde L2 ve R)
- App Attest (iOS) / Play Integrity (Android) entegre
- Deep link'ler doğrulanıyor (App Links / Universal Links), parametreler kontrol ediliyor
- Exported component'ler sadece gerekenlerle sınırlı
- Sadece HTTPS, plain HTTP kapatılmış (Android: usesCleartextTraffic=false)
- Sertifika doğrulaması hiçbir build'de kapatılmıyor
- Production log'larında token ve parola yok
{{< /checklist >}}

**Örnek senaryo:** Bir sızma testçisi, bir bankacılık uygulamasında hardcoded AWS credentials buluyor. App'in Android APK'sını (Android kurulum dosyası, İng. Android Package) decompile ediyor, kaynak kod içinde access_key gömülü. Bu credentials ile bankanın S3 bucket'ına erişiyor, müşteri KYC (Müşterini Tanı, İng. Know Your Customer) belgelerini (kimlik, fatura) görebiliyor. Sadece decompile yetiyor; jailbreak/root gerekmiyor. Banka credentials'ı hemen değiştiriyor ama testçiden önce kimin bulduğunu bilemeyebilir. Belgeler kimlik bilgisi içerdiği için KVKK'ya göre ihlal bildirimi de gündeme gelebilir. Mobil uygulamanın kodu sunucudaki kod gibi değildir: herkes açıp bakabilir.

**Benzetme:** Web sitesi banka şubesiyse mobil uygulama ATM'ye benzer: dışarıda, senin kontrolünde olmayan bir cihazda çalışır. Bu ATM'de:

- **Certificate pinning:** ATM ile banka arasındaki kablodan başka kimse veriyi okuyamaz.
- **Secure storage:** ATM'nin iç kasası — paralar orada, hırsız açamaz.
- **Jailbreak detection:** ATM'nin kasasını zorlayan kişi alarmı tetikler.
- **Code obfuscation:** ATM'nin iç mekanizması kilitli kapı arkasında; hırsız açsa da kolay anlayamaz.
- **MASVS:** Bütün ATM'lerin uyduğu ortak güvenlik standardı.

Her güvenlik katmanı tek başına yeterli değil. Bir banka ATM'sinin fiziksel kasası, network şifrelemesi, alarm sistemi, gözetim kamerası, ekipman denetimi bir arada çalışır. Mobil app'de de derinlemesine savunma şart.

## İlgili Bölümler

- [Kimlik Doğrulama ve Oturum Yönetimi →](/tr/kimlik-dogrulama-ve-yetkilendirme/) — Token, OAuth, PKCE
- [Diğer Kritik Web Zafiyetleri →](/tr/diger-web-zafiyetleri/) — Mass assignment, misconfig
- [Kriptografi ve Secret Yönetimi →](/tr/kriptografi-ve-secret-yonetimi/) — Şifreleme, key management
- [Bulut Güvenliği →](/tr/bulut-guvenligi/) — Uygulamanın arkasındaki sunucuların güvenliği
- [Güvenlik Testi ve DevSecOps →](/tr/guvenlik-testi-ve-devsecops/) — Statik analiz ve pipeline

{{< accordion question="Mobil app güvenlik testi nasıl yapılır?" id="mobile-test" >}}
3 aşama: (1) **Statik analiz** — MobSF (Mobile Security Framework), NowSecure, Fortify ile APK/IPA'yı decompile edip kod analizi. Hardcoded secret, zafiyet (vulnerability), misconfig aranır. (2) **Dinamik analiz** — Çalışan app'i Frida, Objection ile hook'layıp runtime'da test. SSL pinning bypass, jailbreak detection bypass denenir. (3) **Penetration test** — Backend API ile birlikte, mobil app + server'ı uçtan uca test. OWASP MASVS checklist'i kullan. Yıllık olarak dış denetim.
{{< /accordion >}}

{{< accordion question="SSL pinning yapıyorum ama sertifika yenilendi, app bağlanamıyor." id="mobile-pin-rotate" >}}
Dört önlem: (1) **Backup pin:** Her zaman en az 2 pin tanımla: aktif ve yedek. Yeni sertifikayı yedek anahtarla çıkar. (2) **Public key pin, certificate pin değil:** Public key'in özetini (hash) pin'le. Sertifikayı aynı anahtarla yenilersen pin geçerli kalır. Dikkat: bazı otomatik yenileme araçları her seferinde yeni anahtar üretir; aracında anahtarı koruma ayarını aç (certbot'ta `--reuse-key`). (3) **CA pin:** Sunucu anahtarı yerine kullandığın ara CA'nın anahtarını pin'lemek daha az kırılgandır. (4) **İzleme:** Pin hatası oranını takip et, yükselirse acil güncelleme çıkar.
{{< /accordion >}}

{{< accordion question="Bankacılık app'imizde biometric authentication kullanıyoruz, yeterli mi?" id="mobile-biometric" >}}
Biometric tek başına yeterli değil. (1) **Biyometrik kontrol anahtar değildir,** yalnızca "evet" ya da "hayır" der. Onu bir şifreleme anahtarına bağla (Keystore'da setUserAuthenticationRequired). (2) **Biometric binding:** Cihazda kayıtlı parmak izi değiştiğinde (yeni parmak eklendi) tekrar parola sor. (3) **Canlılık kontrolü (liveness detection):** Yüz tanımayı kendin yapıyorsan, örneğin uzaktan hesap açarken, fotoğrafa, maskeye ve deepfake'e karşı işe yarar. (4) **Fallback:** Biometric başarısız olursa parola/PIN. (5) **Sunucuda doğrulama:** Yalnızca cihaza güvenme. Backend, biyometrik kontrolün açtığı anahtarla atılmış imzayı doğrulasın.
{{< /accordion >}}
