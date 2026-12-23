---
title: 'Bulut Güvenliği'
description: 'AWS, GCP, Azure bulut güvenliği, shared responsibility model, IAM policy, S3 bucket güvenliği, cloud misconfiguration ve CSPM.'
lastmod: 2026-12-23
hero: '/img/hero/veri-paylasimi.webp'
---

2019'da Capital One, AWS üzerindeki WAF'ını yanlış yapılandırdı ve ona geniş yetkili bir IAM rolü verdi. Bir saldırgan, WAF üzerinden SSRF ile EC2 metadata servisine ulaştı, rolün credentials'ını çaldı ve 100 milyondan fazla kişinin verisini indirdi. Bedeli: 80 milyon dolar para cezası, 190 milyon dolarlık uzlaşma ve itibar kaybı. Sorun kodlamadan çok yapılandırmaydı. Bulut, klasik mimariden farklı bir zihniyet gerektirir: "kodu yazdım, güvenli" yetmez; "doğru yapılandırdım, izliyorum" şart.

Bulut güvenliğinin kalbi "shared responsibility" (sorumluluk paylaşımı) prensibi. AWS/GCP/Azure bulutun *alt yapısını* güvenli tutar; sen *üzerinde ne çalıştırdığını, nasıl yapılandırdığını* güvenli tutarsın. En kritik 3 alan: IAM (kimlik ve erişim), depolama (bucket public mi?), misconfiguration (açık yönetim paneli, debug, default credentials). CSPM araçları sürekli tarama yapar.

## 64.1 Shared Responsibility Model

Bulut sağlayıcısı (AWS/GCP/Azure) ve müşteri arasında sorumluluk paylaşılır. Hangi katmanda kimin ne yaptığını bilmek kritik.

**Sağlayıcının sorumluluğu (Security OF the Cloud):**
- Fiziksel veri merkezi güvenliği
- Hypervisor (sanallaştırma katmanı)
- Ağ altyapısı
- Donanım

**Müşterinin sorumluluğu (Security IN the Cloud):**
- Veri ve erişim
- Kimlik yönetimi (IAM)
- Uygulama kodu
- İşletim sistemi (IaaS) veya konfigürasyon (PaaS)
- Ağ trafiği şifreleme
- Güvenlik grupları / firewall (güvenlik duvarı) kuralları

{{< alert level="info" >}}
Serverless (Lambda, Cloud Functions) veya yönetilen servis (S3, DynamoDB) kullanırsan, OS sorumluluğu sağlayıcıya kayar. Ama "veriye kim erişiyor", "policy nasıl" yine senin sorumluluğun. Sorumluluk kaybolmaz, sadece katman değiştirir.
{{< /alert >}}

## 64.2 IAM (Kimlik ve Erişim Yönetimi, İng. Identity and Access Management)

Bulut güvenliğinin en zayıf noktalarından biri IAM'dir. Yanlış yazılmış bir policy, tüm hesabı savunmasız bırakır.

### En Az Ayrıcalık (Least Privilege)

```json
// KÖTÜ: Tüm yetkiler
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "*",
    "Resource": "*"
  }]
}
// Bu policy ile bir lambda, tüm S3'leri silebilir, IAM role oluşturabilir, EC2 açabilir
```

```json
// İYİ: Spesifik, kısıtlı
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": [
      "s3:GetObject",
      "s3:PutObject"
    ],
    "Resource": "arn:aws:s3:::my-app-uploads/*",
    "Condition": {
      "StringEquals": {
        "aws:RequestedRegion": "eu-central-1"
      }
    }
  }]
}
// Sadece tek bucket, sadece 2 aksiyon, sadece belirli region
```

Buradaki `//` satırları açıklama içindir. JSON yorum kabul etmez; policy'yi AWS'ye yapıştırmadan önce bu satırları sil.

### IAM Best Practices

- **Service account kullan:** Uygulama, kullanıcı credential'ı değil, IAM role kullanır
- **Role-based, user-based değil:** "developer-ahmet" değil "dev-role" + "ahmet" ayrı
- **MFA (Çok Faktörlü Doğrulama, İng. Multi-Factor Authentication) tüm insan kullanıcılarda:** AWS root dahil
- **Policy'leri audit et:** IAM Access Analyzer ile kullanılmayan yetkileri tespit et
- **Permission boundary:** Kritik role'ler için ikinci sınır
- **Kısa süreli credential:** IAM user + long-lived access key yerine STS session

{{< scenario label="Örnek Senaryo: Sızma Testinde IAM Sömürüsü" >}}
Sızma testçisi bir web açığı (SSRF) buluyor. Sunucudan AWS metadata çekiyor: `http://169.254.169.254/latest/meta-data/iam/security-credentials/web-app-role`. Eğer IMDSv1 açıksa, credential doğrudan geliyor. Sızmacı bu credential ile AWS API'sine (Uygulama Programlama Arayüzü, İng. Application Programming Interface) gidiyor: `aws s3 ls` — tüm bucket'lar. `aws iam list-roles` — tüm role'ler. `aws lambda list-functions` — tüm fonksiyonlar. Eğer `web-app-role` geniş yetkiliyse, sızmacı tüm hesabı dakikalar içinde ele geçirir. IMDSv2 bu saldırıyı büyük ölçüde engeller, least privilege ise başarılı olursa zararı sınırlar.
{{< /scenario >}}

## 64.3 Storage Güvenliği (S3 / Blob / GCS)

Storage bucket'ları, bulut ihlallerinde en sık görülen kaynaklardandır. Bir public bucket = tüm veri sızdı.

### S3 Bucket Policy

```json
// KÖTÜ: Public bucket
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::my-bucket/*"
  }]
}
// Internet'te herkes bucket'ı okur
```

```json
// İYİ: Sadece belirli hesaba izin ver, HTTPS olmayan her isteği reddet
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowOwnAccountRead",
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::123456789012:root"
      },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-bucket/*"
    },
    {
      "Sid": "DenyInsecureTransport",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": [
        "arn:aws:s3:::my-bucket",
        "arn:aws:s3:::my-bucket/*"
      ],
      "Condition": {
        "Bool": {
          "aws:SecureTransport": "false"
        }
      }
    }
  ]
}
```

HTTPS'i `Allow` koşuluna yazmak yetmez: başka bir IAM policy HTTP ile erişim verebilir. Açık `Deny`, bütün izinlerin önüne geçer.

### Block Public Access

AWS S3 için Account-level ve Bucket-level Block Public Access mutlaka açık. Bu, yanlışlıkla public yapma riskini ortadan kaldırır.

### Encryption

- **At-rest:** SSE-S3 (AWS managed), SSE-KMS (customer managed key), SSE-C (customer provided key)
- **In-transit:** HTTPS zorunlu (PreSignedURL ile distribution)
- **KMS:** Customer managed key + key rotation policy + key usage audit

## 64.4 Misconfiguration Tipleri

Bulut güvenlik olaylarının önemli bir bölümü misconfiguration (yanlış yapılandırma) kaynaklıdır.

### Yaygın misconfiguration örnekleri

1. **Public S3 bucket:** Birçok büyük sızıntının nedeni. 2017'de ABD'de Cumhuriyetçi Parti için çalışan bir veri şirketi, 198 milyon seçmenin kaydını herkese açık bir S3 bucket'ında bıraktı
2. **Açık yönetim paneli:** RDP (3389), SSH (22), database portları internete açık
3. **Default credentials:** Veritabanı "admin/admin", Redis parolasız, Elasticsearch public
4. **Geniş Security Group:** `0.0.0.0/0` tüm portlar — saldırgana "hoş geldin" demek
5. **Cloud credential sızması:** Geliştiricinin laptop'ındaki `~/.aws/credentials` dosyası GitHub'a commit edilmiş
6. **Logging kapalı:** CloudTrail / Cloud Audit Logs kapalı, ihlal sonrası "ne oldu" bilinemez
7. **Backup public:** Veritabanı snapshot'ı public olarak paylaşılmış
8. **Subdomain takeover:** Kullanılmayan subdomain'in CNAME'i terk edilmiş bir kaynağa işaret ediyor

{{< dodont >}}
+ **IAM Access Analyzer:** Dışarıdan erişilebilen kaynakları otomatik tespit
+ **AWS Config / GCP Security Command Center:** Sürekli policy compliance kontrolü
+ **CSPM aracı:** Prowler, ScoutSuite, FortiCNAPP (eski adı Lacework), Wiz — açık kaynak ve ticari
+ **GuardDuty / Cloud IDS:** Anomali tespiti (saldırı, credential sızıntısı)
+ **CloudTrail / Cloud Audit Logs:** Tüm API çağrıları loglanır
+ **MFA'yı tüm IAM user'larda aç:** AWS root dahil, hardware MFA tercih et
+ **Block Public Access:** Account ve bucket seviyesinde
+ **Pre-signed URL:** Public bucket yerine, süreli erişim URL'i
- **AWS access key'i koda yazma:** Sızan anahtar dakikalar içinde sömürülür
- **AWS credentials'ı GitHub'a commit etme:** Silsen bile git geçmişinde kalır
- **Yönetim portlarını 0.0.0.0/0'a açma:** SSH, RDP ve veritabanı portları internetten görünmemeli
- **S3 bucket'ı public yapma:** Static site için bile bucket'ı doğrudan açma
- **Logging'i kapatma:** İhlalden sonra ne olduğunu bilemezsin
- **Root user'ı günlük işte kullanma:** Ele geçirilirse durduracak bir üst yetki yok
- **Uzun ömürlü access key oluşturma:** Sızarsa sen fark edene kadar geçerli kalır
{{< /dodont >}}

## 64.5 CSPM (Bulut Güvenliği Duruş Yönetimi, İng. Cloud Security Posture Management)

CSPM araçları, bulut hesabınızı sürekli tarar ve misconfiguration'ları raporlar.

**Açık kaynak:**
- **Prowler** (multi-cloud) — CIS (İnternet Güvenliği Merkezi, İng. Center for Internet Security) benchmark ve yüzlerce kontrol
- **ScoutSuite** (multi-cloud) — HTML rapor
- **CloudSploit** (Azure/AWS/GCP)

**Ticari:**
- Wiz, FortiCNAPP (eski adı Lacework), Palo Alto Prisma Cloud, CheckPoint CloudGuard, Microsoft Defender for Cloud

CSPM'nin tipik bulguları:
- "S3 bucket X public erişilebilir"
- "Security Group'da 0.0.0.0/0 SSH açık"
- "CloudTrail logging kapalı"
- "IAM user'ın MFA'sı yok"
- "EBS volume şifrelenmemiş"
- "RDS snapshot public"

Bu bulgular GitLab/Jira ticket'ına çevrilip düzeltilmeli. CSPM sadece bulur, düzelten insandır.

## 64.6 Cloud-Native Güvenlik Mimarisi

Bulut için yeniden düşün:

- **Zero Trust (Sıfır Güven):** Bulutta "iç ağ" kavramı silinir. [Zero Trust Mimarisi →](/tr/zero-trust-mimarisi/) bölümüne bak.
- **Service mesh:** Servisler arası mTLS, observability (Istio, Linkerd, Consul)
- **Secret manager:** AWS Secrets Manager, GCP Secret Manager, Azure Key Vault. Environment variable, koda yazmaktan iyidir ama süreç listesi ve loglardan sızabilir; bulutta secret manager'ı tercih et
- **VPC (Sanal Özel Bulut, İng. Virtual Private Cloud) ve private subnet:** Database'ler private subnet'te, sadece uygulama subnet'i ulaşır
- **NACL (Ağ Erişim Kontrol Listesi, İng. Network Access Control List) + Security Group:** Savunma derinliği
- **Cloudflare / CDN:** Uygulama önünde WAF (Web Uygulama Güvenlik Duvarı, İng. Web Application Firewall) + DDoS (Dağıtık Hizmet Engelleme, İng. Distributed Denial of Service) koruması
- **Container registry:** ECR/Artifact Registry/ACR private, image scanning (Trivy, Snyk)

{{< checklist title="Bulut Güvenliği Kontrol Listesi" >}}
- AWS root / Azure Global Admin MFA zorunlu
- Tüm IAM user'larda MFA açık
- IAM policy'ler least privilege, Access Analyzer çalışıyor
- S3 / Blob / GCS bucket'lar private, Block Public Access açık
- AWS IMDSv2 zorunlu (metadata servisi token gerektirir)
- Security Group'larda yönetim portları internete kapalı, sadece gereken IP'ler tanımlı
- CloudTrail / Cloud Audit Logging açık
- CSPM aracı (Prowler, ScoutSuite veya ticari) sürekli veya en az haftalık çalışıyor
- Veri at-rest şifreli (S3 SSE-KMS, EBS, RDS)
- Secret'lar Secrets Manager / Key Vault'ta, kodda credential yok
- Container image'lar private registry'de ve taranıyor
- VPC: veritabanları private subnet'te
{{< /checklist >}}

**Gerçek olay:** Şubat 2018'de güvenlik şirketi RedLock, Tesla'nın Kubernetes konsolunun (konteyner yönetim paneli) parolasız olarak internete açık olduğunu duyurdu. Saldırganlar konsola girmiş, içindeki AWS credentials'a ulaşmış ve Tesla'nın kaynaklarında kripto para madenciliği yapmıştı. Bu credentials, telemetri verisi tutan bir S3 bucket'ına da erişim veriyordu. Tesla, müşteri verisinin etkilendiğine dair bulgu olmadığını açıkladı. Ders: bir servisin varsayılan ayarı güvenli olmayabilir; internete açmadan önce sen kontrol et.

**Benzetme:** Klasik mimari bir "tek bina" gibidir: güvenlik duvarı bina etrafında, kapıda güvenlikçi, içeride odalar. Binayı sen inşa ettin, güvenliği de sen tasarladın.

Bulut bir "otel zinciri" gibidir. Otelin fiziksel güvenliğini (bina, kapıcı, alarm) otel zinciri (AWS) sağlar. Ama oda anahtarları, kasadaki para, misafir listesi — bunlar senin sorumluluğun. Eğer odanın kapısını açık unutursan (public bucket), otel zinciri sorumlu tutulamaz. CSPM, otele denetçi gönderir; "şu kapı açık, şu kamera çalışmıyor" der. Düzeltmek yine senin işin.

## İlgili Bölümler

- [Diğer Kritik Web Zafiyetleri →](/tr/diger-web-zafiyetleri/) — SSRF, misconfig
- [Erişim Kontrolü ve API Güvenliği →](/tr/erisim-kontrolu-ve-api-guvenligi/) — Yetkilendirme, RBAC
- [Zero Trust Mimarisi →](/tr/zero-trust-mimarisi/) — Bulutta Zero Trust
- [Kriptografi ve Secret Yönetimi →](/tr/kriptografi-ve-secret-yonetimi/) — KMS, Secret Manager
- [Güvenlik Testi ve DevSecOps →](/tr/guvenlik-testi-ve-devsecops/) — IaC scan, container scan
- [Tedarik Zinciri Güvenliği →](/tr/tedarik-zinciri-guvenligi/) — SBOM, dependency

{{< accordion question="AWS root hesabı hiç kullanmayacak mıyım?" id="cloud-root" >}}
Root sadece onun yapabildiği birkaç iş için gerekir: hesabı kapatmak, root e-postasını veya parolasını değiştirmek, tek yönetici kendi yetkisini sildiğinde IAM iznini geri vermek, herkesi reddeden bir S3 bucket policy'sini kurtarmak. Tam liste AWS belgelerindedir. Root'un MFA'sı hardware (YubiKey) olmalı, parolası uzun ve rastgele olmalı, parola yöneticisinde (password manager) saklanmalı. Root'a ait access key olmasın (long-lived). Günlük işler için "admin role" + MFA + STS session kullan.
{{< /accordion >}}

{{< accordion question="Cloudflare/WAF kullanınca bulut güvenliği tamam mı?" id="cloud-waf" >}}
Hayır. WAF, ön savunma; arkadaki uygulama hâlâ senin sorumluluğun. WAF bypass edilebilir (origin IP'ye doğrudan erişim) ya da WAF kural seti eski kalabilir. WAF'ın koruyamadığı: IAM misconfig (geniş policy), public bucket, default DB credentials, iç servisler arası güven. WAF + CSPM + IAM hardening + monitoring = derinlemesine savunma.
{{< /accordion >}}

{{< accordion question="Multi-cloud (AWS + GCP + Azure) kullanıyoruz, güvenlik yönetimi nasıl?" id="cloud-multi" >}}
Multi-cloud güvenlik karmaşıktır, her bulutun farklı SDK'sı (Yazılım Geliştirme Kiti, İng. Software Development Kit), farklı terimleri (IAM vs IAM vs IAM), farklı policy dili. Strateji: (1) Merkezi IAM (Okta/Entra ID → SAML → tüm bulutlar). (2) Multi-cloud CSPM (Wiz, FortiCNAPP, Orca). (3) Infrastructure as Code (Terraform) — tek manifestten tüm bulutlar. (4) Tag policy (cost-allocation + security). (5) Audit'de CIS Benchmark'lar her bulut için. Multi-cloud'un avantajı (vendor lock-in yok) maliyetli — ekip yetkinliği, multi-tool, karmaşıklık.
{{< /accordion >}}
