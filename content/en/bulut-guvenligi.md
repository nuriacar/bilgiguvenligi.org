---
title: 'Cloud Security'
description: 'Securing AWS, Google Cloud and Azure: the shared responsibility model, IAM policies, storage buckets, common misconfigurations and CSPM tools.'
lastmod: 2026-12-23
slug: 'cloud-security'
hero: '/img/hero/veri-paylasimi.webp'
---

In 2019, Capital One had a misconfigured web application firewall (WAF) running on AWS, with an overly broad IAM role attached to it. An attacker used SSRF through the WAF to reach the EC2 metadata service, stole the role's credentials and downloaded the data of more than 100 million people. The price: an $80 million civil penalty, a $190 million settlement and a damaged reputation. The root of the problem was configuration more than code. The cloud asks for a different mindset from traditional infrastructure. "I wrote it securely" isn't enough. You also need "I configured it correctly, and I am watching it".

At the heart of cloud security is the shared responsibility principle. AWS, Google Cloud or Azure secures the *underlying infrastructure*. You secure *what you run on it and how you configure it*. Three areas matter most: IAM (who can do what), storage (is that bucket public?) and misconfiguration (exposed admin panels, debug modes, default credentials). CSPM tools scan for these continuously.

## 64.1 The Shared Responsibility Model

Responsibility is split between the cloud provider and the customer. You need to know who does what at each layer.

**The provider's responsibility (security OF the cloud):**
- Physical data center security
- The hypervisor (virtualization layer)
- Network infrastructure
- Hardware

**The customer's responsibility (security IN the cloud):**
- Data and access to it
- Identity management (IAM)
- Application code
- The operating system (IaaS) or the configuration (PaaS)
- Encryption of network traffic
- Security groups and firewall rules

{{< alert level="info" >}}
If you use serverless (Lambda, Cloud Functions) or managed services (S3, DynamoDB), responsibility for the operating system shifts to the provider. "Who can access the data?" and "what does the policy say?" are still yours to answer. Responsibility doesn't disappear, it moves to another layer.
{{< /alert >}}

The law draws a similar line. If you handle personal data, your cloud provider's certificates don't discharge your own duties. Under the GDPR (Article 32) and Turkey's KVKK (Article 12), the organization that decides why and how the data is processed must take appropriate technical and organizational measures. The two laws are separate and their details differ, so check the rules in every country where you operate. If you store data in a region abroad, look at the rules on international transfers too (GDPR Chapter V, KVKK Article 9).

## 64.2 IAM (Identity and Access Management)

IAM is one of the weakest points in cloud security. A single badly written policy can leave the whole account exposed.

### Least Privilege

```json
// BAD: Every permission
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "*",
    "Resource": "*"
  }]
}
// With this policy a Lambda function can delete every S3 bucket,
// create IAM roles and launch EC2 instances
```

```json
// GOOD: Specific and restricted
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
// One bucket, two actions, one region
```

The `//` lines are there to explain. JSON doesn't allow comments, so delete them before you paste the policy into AWS.

### IAM Best Practices

- **Use workload identities:** Applications should use an IAM role, never a person's credentials
- **Grant to roles, not to individuals:** Create a "dev-role" and let Alice assume it, instead of building a "developer-alice" with her own permissions
- **MFA for every human user:** Including the AWS root user
- **Audit your policies:** Use IAM Access Analyzer to find unused permissions
- **Permission boundaries:** A second limit for critical roles
- **Short-lived credentials:** Use STS sessions instead of IAM users with long-lived access keys

{{< scenario label="Example Scenario: Exploiting IAM in a Penetration Test" >}}
A penetration tester finds a web vulnerability (SSRF) and uses it to query AWS metadata from the server: `http://169.254.169.254/latest/meta-data/iam/security-credentials/web-app-role`. If IMDSv1 is enabled, the credentials come straight back. The tester takes them to the AWS API. `aws s3 ls` lists every bucket, `aws iam list-roles` every role, `aws lambda list-functions` every function. If `web-app-role` has broad permissions, the tester owns the whole account within minutes. IMDSv2 blocks most of these attacks, and least privilege limits the damage when one succeeds.
{{< /scenario >}}

## 64.3 Storage Security (S3 / Blob / GCS)

Storage buckets are among the most common sources of cloud breaches. If a bucket is public, treat everything in it as leaked.

### S3 Bucket Policy

```json
// BAD: Public bucket
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::my-bucket/*"
  }]
}
// Anyone on the internet can read the bucket
```

```json
// GOOD: Allow only a specific account, deny every request that is not HTTPS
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

Putting HTTPS in the `Allow` condition isn't enough, because another IAM policy could still grant access over HTTP. An explicit `Deny` overrides every permission.

### Block Public Access

On AWS, turn on S3 Block Public Access at both the account and the bucket level. This removes the risk of making a bucket public by accident.

### Encryption

- **At rest:** SSE-S3 (keys managed by S3), SSE-KMS (keys held in AWS KMS), SSE-C (keys supplied by you, switched off by default for new buckets since April 2026)
- **In transit:** HTTPS only (use presigned URLs to share files)
- **KMS:** Customer managed keys, a key rotation policy and an audit trail of key usage

## 64.4 Types of Misconfiguration

A large share of cloud security incidents come from misconfiguration.

### Common examples

1. **Public S3 buckets:** Behind many major leaks. In 2017, a data firm working for the US Republican Party left the records of 198 million voters in a publicly accessible S3 bucket
2. **Exposed management ports:** RDP (3389), SSH (22) and database ports open to the internet
3. **Default credentials:** A database with "admin/admin", Redis with no password, a public Elasticsearch
4. **Wide-open security groups:** `0.0.0.0/0` on all ports is a welcome mat for attackers
5. **Leaked cloud credentials:** The `~/.aws/credentials` file from a developer's laptop, committed to GitHub
6. **Logging turned off:** Without CloudTrail or Cloud Audit Logs, nobody can say what happened after a breach
7. **Public backups:** A database snapshot shared publicly
8. **Subdomain takeover:** The CNAME of an unused subdomain points to an abandoned resource

{{< dodont >}}
+ **IAM Access Analyzer:** Finds resources that can be reached from outside
+ **AWS Config / GCP Security Command Center:** Continuous policy compliance checks
+ **A CSPM tool:** Prowler or ScoutSuite (open source), Wiz or FortiCNAPP (commercial)
+ **GuardDuty / Cloud IDS:** Threat detection for attacks and suspicious activity
+ **CloudTrail / Cloud Audit Logs:** A record of API activity
+ **MFA for all IAM users:** Including AWS root, preferably with a hardware key
+ **Block Public Access:** At the account and bucket level
+ **Presigned URLs:** Time-limited access links instead of a public bucket
+ **Billing alarm:** An unexpected bill can be the first sign of a stolen key
- **Don't write AWS access keys in code:** A leaked key can be exploited within minutes
- **Don't commit AWS credentials to GitHub:** Even if you delete them, they stay in the Git history
- **Don't open management ports to 0.0.0.0/0:** SSH, RDP and database ports shouldn't be visible from the internet
- **Don't make S3 buckets public:** Not even for a static site, put a CDN in front instead
- **Don't turn off logging:** After a breach, you won't know what happened
- **Don't use the root user for daily work:** If it is compromised, almost nothing in the account can stop it
- **Don't create long-lived access keys:** A leaked one stays valid until you notice
{{< /dodont >}}

## 64.5 CSPM (Cloud Security Posture Management)

CSPM tools continuously scan your cloud accounts and report misconfigurations.

**Open source:**
- **Prowler** (multi-cloud): CIS benchmarks and hundreds of checks
- **ScoutSuite** (multi-cloud): HTML reports
- **CloudSploit** (Azure, AWS, Google Cloud)

**Commercial:**
- Wiz (now part of Google Cloud), FortiCNAPP (formerly Lacework), Palo Alto Networks Cortex Cloud and Prisma Cloud, Check Point CloudGuard, Microsoft Defender for Cloud

Typical CSPM findings:
- "S3 bucket X is publicly accessible"
- "Security group allows SSH from 0.0.0.0/0"
- "CloudTrail logging is disabled"
- "IAM user has no MFA"
- "EBS volume isn't encrypted"
- "RDS snapshot is public"

Turn these findings into GitLab or Jira tickets and fix them. A CSPM tool only finds problems. People fix them.

## 64.6 Cloud-Native Security Architecture

Rethink your architecture for the cloud:

- **Zero Trust:** In the cloud, the idea of a trusted "internal network" fades away. See [Zero Trust Architecture](/en/zero-trust-architecture/).
- **Service mesh:** mTLS between services, plus observability (Istio, Linkerd, Consul)
- **Secret manager:** AWS Secrets Manager, Google Secret Manager, Azure Key Vault. Environment variables are better than hardcoding, but they can leak through process listings and logs. In the cloud, prefer a secret manager
- **VPC and private subnets:** Databases live in a private subnet that only the application subnet can reach
- **NACLs plus security groups:** Defense in depth
- **Cloudflare or another CDN:** WAF and DDoS protection in front of the application
- **Container registry:** Keep it private (Amazon ECR, Google Artifact Registry, Azure Container Registry) and scan the images (Trivy, Snyk)

{{< checklist title="Cloud Security Checklist" >}}
- MFA is mandatory for AWS root and Azure Global Administrators
- MFA is on for all IAM users
- IAM policies follow least privilege, and Access Analyzer is running
- S3 / Blob / GCS buckets are private, and Block Public Access is on
- AWS IMDSv2 is required (the metadata service demands a token)
- Security groups close management ports to the internet and list only the IPs that need access
- CloudTrail / Cloud Audit Logs are on
- A billing alarm is set up
- A CSPM tool (Prowler, ScoutSuite or commercial) runs continuously, or at least weekly
- Data is encrypted at rest (S3 SSE-KMS, EBS, RDS)
- Secrets are in Secrets Manager or Key Vault, with no credentials in code
- Container images are in a private registry and get scanned
- VPC: databases are in a private subnet
{{< /checklist >}}

**Real incident:** In February 2018, the security company RedLock revealed that Tesla's Kubernetes console (the panel for managing containers) had been open to the internet without a password. Attackers got into the console, found AWS credentials inside and mined cryptocurrency on Tesla's resources. Those credentials also gave access to an S3 bucket holding telemetry data. Tesla said it had found no indication that customer data was affected. The lesson: a service's default settings may not be secure. Check them yourself before you expose anything to the internet.

**Analogy:** Traditional infrastructure is like a single building you own: a wall around it, a guard at the door, rooms inside. You built it, and you designed its security too.

The cloud is more like a hotel chain. The chain (AWS) takes care of physical security: the building, the front desk, the alarm. The room keys, the cash in the safe and the guest list are your responsibility. If you leave your door open (a public bucket), you can't blame the hotel. A CSPM tool is the inspector who walks the corridors and tells you "that door is open, that camera is broken". Fixing it is still your job.

## Related Chapters

- [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/): SSRF, misconfiguration
- [Access Control and API Security](/en/access-control-and-api-security/): authorization, RBAC
- [Zero Trust Architecture](/en/zero-trust-architecture/): Zero Trust in the cloud
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/): KMS, secret managers
- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/): IaC and container scanning
- [Supply Chain Security](/en/supply-chain-security/): SBOM, dependencies

{{< accordion question="Should I never use the AWS root account?" id="cloud-root" >}}
You need root only for a handful of tasks: closing the account, changing the root email address or password, restoring IAM permissions when the only administrator has revoked their own, and rescuing an S3 bucket whose policy denies everyone. The full list is in the AWS documentation. Protect root with hardware MFA (such as a YubiKey) and a long, random password kept in a password manager. Root should have no access keys. For daily work, use an admin role with MFA and STS sessions.
{{< /accordion >}}

{{< accordion question="If I use Cloudflare or another WAF, is my cloud security covered?" id="cloud-waf" >}}
No. A WAF is the front line, and the application behind it is still your responsibility. A WAF can be bypassed (by going straight to the origin IP), or its rules can go stale. It can't protect you from IAM mistakes (overly broad policies), public buckets, default database credentials or blind trust between internal services. WAF + CSPM + IAM hardening + monitoring = defense in depth.
{{< /accordion >}}

{{< accordion question="We are multi-cloud (AWS + Google Cloud + Azure). How do we manage security?" id="cloud-multi" >}}
Multi-cloud security is complex. Every cloud has its own SDK, its own policy language and its own meaning for the same words ("IAM" is a good example). A workable strategy: (1) Centralized identity (Okta or Entra ID, connected to every cloud through SAML). (2) A multi-cloud CSPM (Wiz, FortiCNAPP, Orca). (3) Infrastructure as Code (Terraform), so that all clouds are managed with one tool and one review process. (4) A tagging policy (cost allocation and security). (5) Audits against the CIS Benchmark for each cloud. Avoiding vendor lock-in is a real advantage, but you pay for it in skills, tools and complexity.
{{< /accordion >}}
