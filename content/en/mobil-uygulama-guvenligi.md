---
title: 'Mobile App Security'
description: 'Security for iOS and Android apps: certificate pinning, secure storage, jailbreak and root detection, screen capture protection, deep links and OWASP MASVS.'
lastmod: 2026-12-23
slug: 'mobile-app-security'
hero: '/img/hero/cihaz-guvenligi.webp'
---

Your banking app is live in the App Store. An attacker tricks a customer into installing a malicious root certificate. The customer opens the app and types a password. If the app doesn't use certificate pinning, the attacker may be able to route the traffic through a proxy and steal that password. If the app has no screen capture protection, the screen can be recorded. If it never notices that the phone is jailbroken or rooted, it keeps handling sensitive data on a device whose protections are gone. Mobile has a different attack surface from the web, and desktop thinking doesn't carry over.

Mobile app security has two sides. (1) Network: use certificate pinning to stop man-in-the-middle (MITM) attacks. (2) Device: protect data with secure storage, and use jailbreak and root detection to handle risky devices. OWASP MASVS (Mobile Application Security Verification Standard) is the industry standard.

## 65.1 OWASP MASVS

This is OWASP's security standard for mobile apps. The current version (MASVS v2) has 8 categories:

1. **MASVS-STORAGE:** Secure storage (Keychain, Keystore)
2. **MASVS-CRYPTO:** Use of cryptography
3. **MASVS-AUTH:** Authentication and authorization
4. **MASVS-NETWORK:** Secure network communication (TLS, pinning)
5. **MASVS-PLATFORM:** Interaction with the platform (deep links, IPC, WebViews)
6. **MASVS-CODE:** Code quality (up-to-date platform, safe dependencies, input validation)
7. **MASVS-RESILIENCE:** Anti-tampering, obfuscation
8. **MASVS-PRIVACY:** Privacy

The L1 and L2 levels of the old version are now defined as separate testing profiles: MAS-L1 (essential security), MAS-L2 (advanced security), MAS-R (resilience against reverse engineering) and MAS-P (privacy). For high-risk apps such as banking and health, aim for the L2 and R profiles.

## 65.2 Certificate Pinning

A mobile app talks to its server over TLS. But if an attacker can get their own root certificate trusted on the device, they can sit in the middle of the traffic (MITM, man-in-the-middle). Certificate pinning makes the app accept only servers that hold specific public keys.

**Why pin?**
- A malicious root certificate may have been installed on the user's device
- A company MDM profile may route traffic through a proxy
- A firewall on the network may be doing TLS inspection

Android already helps here: apps that target Android 7.0 (API level 24) or later don't trust user-installed certificate authorities by default. Pinning adds protection for the cases this doesn't cover, such as a rooted device or a compromised authority.

Pinning doesn't protect against spyware that has fully taken over the device. In that case, the app itself can be watched.

On iOS 14 and later, you don't need to write code for pinning. Add the pins to your `Info.plist` file, and the system checks them on top of the normal certificate validation (expiry, domain name, chain):

```xml
<!-- iOS - public key pinning with Info.plist -->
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
                    <string>HASH_OF_ACTIVE_KEY=</string>
                </dict>
                <dict>
                    <key>SPKI-SHA256-BASE64</key>
                    <string>HASH_OF_BACKUP_KEY=</string>
                </dict>
            </array>
        </dict>
    </dict>
</dict>
```

Generate the hash from the certificate like this:

```bash
openssl x509 -in server.pem -noout -pubkey \
  | openssl pkey -pubin -outform der \
  | openssl dgst -sha256 -binary | openssl enc -base64
```

```kotlin
// Android (Kotlin) - pinning with OkHttp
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
Always include a backup pin. If the server's key changes, the main pin stops matching. Without a backup pin, the app can't connect and you have to ship an emergency update. Generate the backup key in advance and store it somewhere safe, away from the server.
{{< /alert >}}

## 65.3 Secure Storage

There are several ways to store data on a mobile device, and they aren't equally safe.

### iOS: Keychain

```swift
// BAD: UserDefaults (not secure)
UserDefaults.standard.setValue("token123", forKey: "auth_token")

// GOOD: Keychain (hardware-backed)
let query: [String: Any] = [
    kSecClass as String: kSecClassGenericPassword,
    kSecAttrAccount as String: "auth_token",
    kSecValueData as String: "token123".data(using: .utf8)!,
    kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
]
let status = SecItemAdd(query as CFDictionary, nil)
// errSecDuplicateItem means the item already exists: use SecItemUpdate
guard status == errSecSuccess else { /* handle the error */ return }
```

With `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`, the item can be read only while the device is unlocked, and it never moves to another device through a backup or iCloud.

### Android: Android Keystore

```kotlin
// BAD: SharedPreferences (plain text)
val prefs = getSharedPreferences("auth", MODE_PRIVATE)
prefs.edit().putString("token", "token123").apply()

// GOOD: Key in the Android Keystore, data encrypted with AES-GCM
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
    // Keystore generates a random IV every time; store it with the ciphertext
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
// Write the IV and ciphertext to SharedPreferences or DataStore as Base64
```

`EncryptedSharedPreferences` (Jetpack Security), which older guides recommend, was deprecated in 2025. Google now suggests using the Android Keystore directly.

The Keystore can hold AES keys on API 23 and above. On most modern devices the key is hardware-backed and can't be extracted.

## 65.4 Jailbreak and Root Detection

On a jailbroken iPhone or a rooted Android device, app security drops sharply: the sandbox can be bypassed, memory can be read and code can be injected. Banking apps should detect these devices and respond according to the risk: warn the user, restrict sensitive operations or refuse to run.

```kotlin
// Android - basic root detection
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
// iOS - basic jailbreak detection
func isJailbroken() -> Bool {
    let paths = [
        "/Applications/Cydia.app",
        "/Library/MobileSubstrate/MobileSubstrate.dylib",
        "/bin/bash", "/usr/sbin/sshd", "/etc/apt"
    ]
    return paths.contains { FileManager.default.fileExists(atPath: $0) }
}
```

Simple checks like these are easy to bypass in production. Commercial products (Guardsquare DexGuard, Promon SHIELD, OneSpan) make the attack harder, but none of them is airtight. Make the real security decisions on the server.

## 65.5 Screen Recording and Screenshot Protection

This is critical for banking apps: sensitive fields should be hidden when someone takes a screenshot or records the screen.

```swift
// iOS - screen capture protection
let field = UITextField()
// hides only this field's content, not the whole screen
field.isSecureTextEntry = true

// Detect screen recording (iOS 11+)
NotificationCenter.default.addObserver(
    self, selector: #selector(screenCaptured),
    name: UIScreen.capturedDidChangeNotification, object: nil
)
```

```kotlin
// Android - block screenshots with FLAG_SECURE
window.setFlags(WindowManager.LayoutParams.FLAG_SECURE,
               WindowManager.LayoutParams.FLAG_SECURE)
```

iOS has no setting like `FLAG_SECURE` that protects the whole screen. Hide sensitive fields yourself when a recording starts. Cover the screen when the app goes to the background too, because the system keeps a snapshot of it for the app switcher.

## 65.6 Deep Link and URL Scheme Security

Apps can be opened through `myapp://` schemes or through Universal Links and App Links. An attacker can trigger your app with a forged deep link and abuse its parameters.

```xml
<!-- Android Manifest - risky deep link -->
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="http" android:host="bank.com" />
</intent-filter>
<!-- An attacker can trigger this intent with a forged link -->
```

**Defense:**
- Verify your deep links: `https` + `android:autoVerify="true"` + `assetlinks.json` (Android App Links)
- For Universal Links (iOS), publish an `apple-app-site-association` file
- Validate the incoming URL and accept only the parameters you expect
- Ask the user to authenticate again before a sensitive action such as a money transfer

## 65.7 IPC (Inter-Process Communication) Security

On Android, Activities, Services and BroadcastReceivers can talk to other apps. That makes exported components a risk.

```xml
<!-- BAD: Exported and unprotected -->
<activity android:name=".LoginActivity" android:exported="true">
    <!-- Any app can launch LoginActivity -->
</activity>

<!-- GOOD: Same app only, or a specific app -->
<activity android:name=".LoginActivity" android:exported="false">
    <!-- Or restrict it with a permission -->
</activity>
```

On iOS, URL schemes and the pasteboard can be abused in similar ways.

## 65.8 Code Obfuscation and Anti-Tampering

Mobile app packages (APK and IPA files) can be taken apart. If a banking app contains a hardcoded secret, reverse engineering will bring it out.

```bash
# Unpack an APK
apktool d bankapp.apk
# → Smali code (use jadx to get close to the Java source)
# → AndroidManifest.xml
# → strings.xml
# → All images and layouts
```

**Defense:**
- **ProGuard / R8** (Android): code shrinking and obfuscation, built into the toolchain
- **Guardsquare DexGuard:** stronger than R8, with anti-tampering
- **iOS:** code obfuscation, plus detection of debuggers and tools such as Frida
- **String encryption:** slows down reverse engineering but isn't enough to protect a secret. Any value inside the app can eventually be extracted
- **Root and jailbreak detection** (see above)
- **Play Integrity API** (Android): checks whether the device and app are trustworthy (it replaced SafetyNet Attestation)

{{< scenario label="Example Scenario: Reverse Engineering a Banking App" >}}
A penetration tester downloads a bank's app from Google Play, unpacks it with `apktool d` and reads the Smali code. There's a hardcoded API key: `a1b2c3d4...`. This key opens the bank's backend. The tester writes a separate client and uses the key to send sign-in and password reset requests to the backend, trying millions of leaked username and password pairs (credential stuffing) without hitting the rate limit of the normal app. The bank notices nothing. The fix: no hardcoded secrets, per-user authorization and rate limiting on the server, and app verification with App Attest and Play Integrity. Code obfuscation and RASP (Runtime Application Self-Protection) are extra layers.
{{< /scenario >}}

{{< dodont >}}
+ **Certificate pinning:** With a backup pin, on iOS and Android
+ **Secure storage:** Keychain on iOS, Keystore on Android
+ **Jailbreak and root detection:** Add it to banking, health and finance apps
+ **FLAG_SECURE / isSecureTextEntry:** Screenshot protection on sensitive screens
+ **App Attest / Play Integrity:** Verify device and app integrity
+ **RASP:** The app defends itself at runtime (Promon, Guardsquare)
+ **MAS-L2 profile:** For banking, health and critical infrastructure
+ **Hardened WebView:** Restrict the bridge between JavaScript and native code
- **Don't embed secrets in code:** Keys, passwords and tokens can be extracted from the app
- **Don't keep tokens or personal data in plain SharedPreferences or UserDefaults:** The content isn't encrypted
- **Don't turn off TLS validation:** A certificate error can be the sign of a real attack
- **Don't export components without a reason:** exported="true" opens the door to every app
- **Don't write a TrustManager that trusts all certificates:** It makes TLS worthless
- **Don't log sensitive data:** Tokens and passwords must not end up in production logs
- **Don't allow plain HTTP:** Anyone on the network can read the traffic
{{< /dodont >}}

{{< checklist title="Mobile App Security Checklist" >}}
- Certificate pinning is active (iOS and Android), with a backup pin
- All tokens are in the Keychain or protected by the Keystore, with no hardcoded secrets in code
- Jailbreak and root detection is in place (financial apps)
- FLAG_SECURE / isSecureTextEntry is used on sensitive screens
- ProGuard / R8 obfuscation is on
- The app has been tested against the OWASP MAS-L1 profile (L2 and R for financial apps)
- App Attest (iOS) and Play Integrity (Android) are integrated
- Deep links are verified (App Links / Universal Links) and their parameters are checked
- Only the components that need it are exported
- HTTPS only, plain HTTP disabled (Android: usesCleartextTraffic=false)
- Certificate validation isn't disabled in any build
- No tokens or passwords in production logs
{{< /checklist >}}

**Example scenario:** A penetration tester finds hardcoded AWS credentials in a banking app. All it took was decompiling the Android APK: the access key was sitting in the code. With these credentials, the tester can open the bank's S3 bucket and see customers' KYC documents (ID cards, utility bills). No jailbreak or root was needed. The bank replaces the credentials at once, but it may never know who else found them first. And because those are identity documents, it may also face a breach notification duty under data protection law. Code in a mobile app isn't like code on your server. Anyone can take it apart.

**Analogy:** If the website is the bank branch, the mobile app is closer to an ATM: it works out in the world, on a device outside your control. For that ATM:

- **Certificate pinning:** Nobody else can read what travels over the cable between the ATM and the bank.
- **Secure storage:** The safe inside the ATM. The cash is there, and a thief can't open it.
- **Jailbreak detection:** Anyone who tampers with the cabinet sets off the alarm.
- **Code obfuscation:** The inner mechanism is behind a locked door, and hard to understand even if a thief gets it open.
- **MASVS:** The common security standard that every ATM follows.

No single layer is enough. An ATM's safe, network encryption, alarm, cameras and inspections all work together. A mobile app needs the same defense in depth.

## Related Chapters

- [Authentication and Session Management](/en/authentication-and-sessions/): tokens, OAuth, PKCE
- [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/): mass assignment, misconfiguration
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/): encryption, key management
- [Cloud Security](/en/cloud-security/): securing the backend behind your app
- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/): static analysis and pipelines

{{< accordion question="How do you test the security of a mobile app?" id="mobile-test" >}}
In three stages: (1) **Static analysis:** Decompile the APK or IPA with MobSF (Mobile Security Framework), NowSecure or Fortify and analyze the code for hardcoded secrets, vulnerabilities and misconfigurations. (2) **Dynamic analysis:** Hook the running app with Frida or Objection and test it at runtime. Try to bypass certificate pinning and jailbreak detection. (3) **Penetration test:** Test the mobile app and its backend API end to end. Use the OWASP MASVS checklist, and bring in outside auditors once a year.
{{< /accordion >}}

{{< accordion question="I use certificate pinning, but the certificate was renewed and now the app can't connect." id="mobile-pin-rotate" >}}
Four precautions: (1) **Backup pin:** Always define at least 2 pins, one active and one backup. Issue the new certificate with the backup key. (2) **Pin the public key, not the certificate:** Pin the hash of the public key. If you renew the certificate with the same key, the pin stays valid. Careful: some automatic renewal tools generate a new key every time, so turn on the option that keeps the key (`--reuse-key` in certbot). (3) **CA pin:** Pinning the key of your intermediate CA instead of the server key is less fragile. (4) **Monitoring:** Track the rate of pin failures, and ship an emergency update if it rises.
{{< /accordion >}}

{{< accordion question="Our banking app uses biometric authentication. Is that enough?" id="mobile-biometric" >}}
Biometrics alone aren't enough. (1) **A biometric check isn't a key,** it only answers "yes" or "no". Tie it to a cryptographic key (setUserAuthenticationRequired in the Keystore). (2) **Biometric binding:** If the fingerprints enrolled on the device change (a new finger is added), ask for the password again. (3) **Liveness detection:** If you run your own face recognition, for example when a customer opens an account remotely, it helps against photos, masks and deepfakes. (4) **Fallback:** Password or PIN if biometrics fail. (5) **Server-side validation:** Don't rely on the device alone. The backend should verify a signature made with the key that the biometric check unlocked.
{{< /accordion >}}
