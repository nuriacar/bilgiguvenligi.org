---
title: 'Email Infrastructure Security'
description: 'SPF, DKIM, DMARC, MTA-STS, TLS-RPT and BIMI explained, how to defend against business email compromise, and best practices for hardening corporate email.'
lastmod: 2026-12-23
slug: 'email-infrastructure-security'
hero: '/img/hero/mesajlasma.webp'
---

Email is still one of the main communication tools in business. It's also one of the doors attackers like best. According to Verizon's 2026 Data Breach Investigations Report (DBIR), phishing was the way in for 16% of breaches. An employee makes a mistake, an attacker sends an email that seems to come from the company's own domain, and accounting wires money abroad on instructions "from the CEO." This scenario has a name: business email compromise (BEC). In 2025, the BEC losses reported to the FBI's Internet Crime Complaint Center (IC3) alone came to about $3 billion.

Email infrastructure security removes the uncertainty about who is who. Standards such as SPF (which servers may send mail for us), DKIM (signed mail), DMARC (policy enforcement) and MTA-STS (mandatory TLS) make it hard for anyone else to impersonate your organization's email address. Awareness training comes before the technical setup, and constant monitoring comes after it.

## 55.1 Business Email Compromise (BEC)

BEC scenarios show why email infrastructure security matters so much.

**Scenario 1: CEO fraud.** The accounting team gets an urgent email from "the CEO": "We're closing a big deal. Send €450,000 to this account right away, we'll talk about the details later." The signature, the tone and the subject line are perfect. The pressure is on. The money goes.

**Scenario 2: Supplier fraud.** An email from "our supplier": "We have changed banks. Please don't use the old account anymore." The new account belongs to the attacker. The company sends its next payment there.

**Scenario 3: Data theft.** HR gets an email from "the managing director": "Send me the ID and salary details of all employees by noon." The list goes out. This time it is data that is stolen, not money.

{{< alert level="warning" >}}
BEC attacks often involve no technical vulnerability at all. The attacker uses a real corporate account whose mailbox was taken over through phishing, or writes from a domain that looks like yours. SPF, DKIM and DMARC are the strongest technical barrier against mail that forges your exact domain. They don't help against a hijacked account or a lookalike domain.
{{< /alert >}}

## 55.2 Email Authentication Standards

### SPF (Sender Policy Framework)

A list that says "only these servers may send mail for my domain." It is published as a TXT record in DNS. The receiving server checks whether the sending IP address is on the list. Note that SPF doesn't look at the "From" address the user sees. It looks at the envelope address behind it (Return-Path).

**Sample SPF record:**
```
example.com. IN TXT "v=spf1 include:_spf.google.com include:mailgun.org include:sendgrid.net ~all"
```

- `v=spf1`: version
- `include:`: the servers of this provider may send mail for you too
- `~all`: servers not on the list get a "soft fail" (mark it, don't block it)
- `-all`: servers not on the list get a "hard fail" (block it)

{{< alert level="info" >}}
Should you use `~all` or `-all`? Google's instructions for Workspace use `~all`. Microsoft recommends `-all` for Microsoft 365, together with DKIM and DMARC. DMARC treats both as an SPF failure, so once DMARC is enforced the difference is small. Without DMARC, `-all` protects better, but it can block legitimate services you forgot to list (marketing, newsletters). If you want to move gradually: `?all` (test) → `~all` (soft) → `-all` (hard).

Publish only one SPF record per domain, and keep it short. Evaluating it may not take more than 10 DNS lookups, and every `include` counts.
{{< /alert >}}

### DKIM (DomainKeys Identified Mail)

Mail is sent with a cryptographic signature. The receiver verifies the signature with the public key you publish in DNS. If the signed parts of the message were changed on the way, the signature is no longer valid.

**How DKIM works:**

1. Your mail server adds a unique signature to every message (with the private key)
2. The public key is published in DNS: `selector._domainkey.example.com TXT "v=DKIM1; k=rsa; p=MIGfMA0GCSq..."`
3. The receiving server verifies the signature with the public key
4. If it is valid, the message is marked "DKIM pass"

### DMARC (Domain-based Message Authentication, Reporting, and Conformance)

DMARC is the policy layer that answers the question "What do we do now?" after SPF and DKIM. It has a second job: alignment. For a message to pass DMARC, it isn't enough that SPF or DKIM passes. The domain that passed must also match the domain in the "From" address the user sees (by default, a subdomain of the same domain counts as a match). This is what catches impersonation.

**Sample DMARC record:**
```
_dmarc.example.com. IN TXT "v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com; ruf=mailto:forensics@example.com"
```

- `p=none`: monitor, don't block (starting point)
- `p=quarantine`: treat mail that fails DMARC as suspicious, usually by sending it to spam
- `p=reject`: ask receivers to reject mail that fails DMARC (strongest)
- `t=y`: test mode; asks the receiver to apply the policy one level more gently (`reject` → `quarantine`, `quarantine` → `none`)
- `pct`: you'll see this in older records. It set the percentage of failing mail the policy applied to. RFC 9989, published in May 2026, removed the tag, so don't use it in new records
- `rua`: address for aggregate reports
- `ruf`: address for failure reports on individual messages. They can contain personal data, and many receivers don't send them

{{< scenario label="DMARC Rollout in Three Stages" >}}
**Stage 1 (p=none, at least a month):** Collect the reports. Which legitimate senders do you have? (Mailchimp, Salesforce, the HR system and so on.) Set up SPF or DKIM for all of them. **Stage 2 (p=quarantine):** Failing mail goes to spam. You can try it with `t=y` first, but remember that older receivers that don't know the tag may apply the policy in full. Are there false positives? Are employees or customers complaining? **Stage 3 (p=reject):** Ask receivers to reject everything that fails. Mail that forges your exact domain will now rarely reach an inbox at receivers that enforce DMARC.
{{< /scenario >}}

One caution about the last stage: mailing lists and automatic forwarding can break SPF and DKIM. RFC 9989 advises against `p=reject` for domains whose users post to mailing lists, and says a domain that does publish it must not rely on SPF alone but must sign with DKIM.

### MTA-STS and TLS-RPT

These enforce TLS while mail is in transit:

- **MTA-STS (MTA Strict Transport Security):** "Deliver our mail only over TLS, and only to a server with a valid certificate." It protects against downgrade attacks, provided the sending server supports MTA-STS
- **TLS-RPT (TLS Reporting):** A mechanism for reporting TLS failures

### BIMI (Brand Indicators for Message Identification)

Your company logo appears next to mail that passes DMARC. It builds trust in the brand and makes you stand out in the inbox. Gmail, Yahoo and Apple Mail are among those that support it, each with its own conditions. BIMI requires a DMARC policy of `p=quarantine` or `p=reject` (if your record still has `pct`, it must be 100). Gmail also asks for a certificate for the logo: a VMC (Verified Mark Certificate) or a CMC (Common Mark Certificate).

## 55.3 Other Aspects of Email Infrastructure

### Sender Reputation

Every IP address and domain has a reputation. Mailbox providers (Gmail, Outlook, Yahoo) use it to decide whether your mail goes to the inbox or to spam. A poor reputation means spam.

What affects your reputation:

- Spam complaints
- Bounce rate (invalid addresses)
- Block rates
- Sudden spikes in volume
- Being on a blocklist (Spamhaus, Barracuda)

### Content Filtering

Email security filters (Proofpoint, Mimecast, and those built into Google Workspace and Microsoft 365) look at the content:

- Phishing links (real-time URL scanning)
- Malicious attachments (detonation in a sandbox)
- Language analysis (urgency, requests for money)
- Mismatches between the sender's name and address

### Email Encryption (Content)

To encrypt the content of the mail itself:

- **PGP/GPG:** A classic, but not user-friendly
- **S/MIME:** Certificate-based, common in companies
- **Third-party gateway:** An encrypted portal, from vendors such as Proofpoint or Virtru

If you send personal data, financial information or health data, make content encryption the default. Both the GDPR and KVKK expect security that fits the sensitivity of the data. Subject lines usually stay readable, so keep sensitive details out of them.

## 55.4 Defending Against BEC: Technology and People

The email standards (SPF, DKIM, DMARC) only stop people who forge your domain. If the attacker hijacks a corporate account through phishing, or uses a lookalike domain (`examp1e.com` instead of `example.com`), these standards don't help. You need the human layer.

{{< dodont >}}
+ **Dual authorization:** Two people sign off on transfers above a set amount
+ **Voice verification:** New bank account or urgent transfer request? Call and check, using a number you already have and not the one in the email
+ **New account warning:** A manual approval step for the first transfer to any new account
+ **Training:** One BEC simulation per quarter. Use the results to teach, not to shame
+ **DMARC monitoring:** Watch for anomalies. Is someone trying to send mail in your name?
+ **Lookalike domain monitoring:** Keep an eye on newly registered domains that resemble yours
- **Don't settle for SPF alone:** Without DKIM and DMARC it is incomplete
- **Don't jump straight to DMARC p=reject:** Legitimate mail can be rejected
- **Don't skip training because "IT will handle it":** BEC fools people first
- **Don't send money to a new account without verifying it:** The account may belong to the attacker
- **Don't panic when an "urgent" email arrives from the CEO:** Urgency is a red flag
{{< /dodont >}}

{{< alert level="critical" >}}
Has the money already gone? Call your bank immediately and ask for a recall and a freeze on the receiving account. Then report it to the police (in the US, also to the FBI at ic3.gov). The first hours matter most. Leave the email as it is: it is evidence.
{{< /alert >}}

## 55.5 Email Service Providers and Hardening

SaaS providers (Mailchimp, SendGrid, Amazon SES, Microsoft 365) can send mail in your name. Bring each of them under SPF, DKIM and DMARC. The records below assume that the provider is the only sender for that domain. If you use several, combine them in one record.

**Microsoft 365:**
```
v=spf1 include:spf.protection.outlook.com -all
```

**Google Workspace:**
```
v=spf1 include:_spf.google.com ~all
```

**Amazon SES (on your custom MAIL FROM subdomain, e.g. `bounce.example.com`):**
```
v=spf1 include:amazonses.com ~all
```

By default, Amazon SES uses its own domain as the envelope address. SPF then passes for Amazon and not for you, so it doesn't align for DMARC. Set up a custom MAIL FROM domain, turn on DKIM signing for your domain, or do both.

**Marketing mail through Mailchimp or SendGrid:**
Use a separate subdomain such as `mail.example.com`. That protects the reputation of your main domain. With many of these services it is DKIM that provides the alignment, so publish the DKIM records from your account settings.

{{< checklist title="Email Infrastructure Security Checklist" >}}
- An SPF record is published in DNS, and there is only one per domain
- DKIM signing is active (at least 1024-bit, 2048-bit recommended)
- A DMARC record exists (p=quarantine or p=reject)
- DMARC reports are being monitored (rua mailbox)
- MTA-STS is active
- All third-party mail providers are covered by SPF or DKIM
- Domains that never send mail are locked down too (SPF `-all` and DMARC `p=reject`)
- A BEC simulation is run every quarter
- Money transfers need dual authorization
- New bank accounts are verified by phone
- Marketing mail goes out from a subdomain
- A BIMI logo is set up (after DMARC quarantine or reject)
- Once legitimate senders were known, we considered moving SPF from ~all to -all
- The DMARC p=none stage is complete and the policy is being enforced
- Employees verify "urgent" emails from the CEO by phone before acting
{{< /checklist >}}

**Real incident:** In August 2019 a European subsidiary of Toyota Boshoku, an automotive parts manufacturer, was tricked by fraudulent payment instructions. The company put the expected loss at a maximum of about 4 billion yen (roughly $37 million). It became clear that the instructions were fake only after the money had been sent. It's far from the only case: in 2025 the FBI's IC3 recorded 24,768 BEC complaints and about $3.05 billion in losses.

**Analogy:** Email works like physical mail. SPF is the statement "our post office uses these vans." DKIM is the seal on every envelope. DMARC is the instruction "turn away anything that comes without a seal or in the wrong van." MTA-STS is the rule "couriers must take the secure road."

But BEC exploits the system from within, like a post office employee or a fake courier in a real uniform. However solid the technical door is, against an impostor on the inside you need the reflex to pick up the phone and check. Training is the last line of defense.

## Related Chapters

- [Social Engineering](/en/social-engineering/): the psychology of phishing
- [Online Scams](/en/online-scams/): scam scenarios
- [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/): cyber insurance
- [Incident Response](/en/incident-response/): what to do in a breach
- [Zero Trust Architecture](/en/zero-trust-architecture/): the philosophy of continuous verification
- [Data Protection (GDPR and KVKK): Technical Measures](/en/data-protection-technical-measures/): legal requirements

{{< accordion question="We have an SPF record but no DMARC. Is that a problem?" id="email-spf-dmarc" >}}
Yes, your protection is incomplete. SPF says which servers may send mail for you, but it only checks the hidden envelope address. An attacker can pass SPF with a domain of their own and still show your address in the "From" line. SPF also gives the receiver no clear instruction for failures, so the message may land in the inbox anyway. DMARC closes both gaps: it requires the visible domain to match and tells the receiver what to do if it doesn't. SPF, DKIM and DMARC work as a team.
{{< /accordion >}}

{{< accordion question="We switched to DMARC p=reject and customers no longer get our mail." id="email-reject" >}}
You probably missed a legitimate sender when you set up SPF and DKIM. First go back to p=none (or p=quarantine if the problem is small). Analyze the DMARC reports (rua): which senders are failing? Set up SPF or DKIM for them. Then move forward step by step: p=none → p=quarantine → p=reject. Don't go to the next step until the reports are clean. This can take a few months. Rushing means lost customer mail.
{{< /accordion >}}

{{< accordion question="We use Microsoft 365. What else should we do?" id="email-m365" >}}
Don't rely on the defaults alone. In addition: (1) Turn on Safe Links and Safe Attachments (Defender for Office 365, depending on your license). (2) Turn on DKIM signing for your own domain; it is off by default for custom domains. (3) Add a mail flow rule that shows a warning on external messages containing words such as "transfer," "bank account" or "payment." (4) Tag external senders. (5) Use Conditional Access to require MFA and block legacy authentication. (6) Monitor DMARC, for example with a third-party service. (7) In the anti-phishing policy, turn on impersonation protection and add the names of your CEO and CFO.
{{< /accordion >}}
