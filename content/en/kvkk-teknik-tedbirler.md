---
title: 'Data Protection (GDPR and KVKK): Technical Measures'
description: 'The technical security measures the GDPR and Turkey''s KVKK expect: encryption, access control, logging, testing, cloud security, backups and breach response.'
lastmod: 2026-12-23
slug: 'data-protection-technical-measures'
hero: '/img/hero/yasal-haklar.webp'
---

Organizational measures are about people and processes. Technical measures are about systems. You need both. The strongest firewall can be bypassed through an untrained employee, and the most careful employee can't protect a database that has no password.

Article 32 of the GDPR and Article 12 of Turkey's KVKK both make security a legal duty. Neither hands you a shopping list. They ask for a level of security that is appropriate to the risk, and they expect you to be able to explain your choices.

**Rule of thumb:** Technical measures aren't something you install once. They're a line of defense that has to be kept up to date.

<a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer" class="i-btn-link">Full text of the GDPR (EUR-Lex) &#8599;</a>
<a href="https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law" target="_blank" rel="noopener noreferrer" class="i-btn-link">KVKK in English (Personal Data Protection Authority) &#8599;</a>

### What the Two Laws Say About Security

| Topic | GDPR (EU and EEA) | KVKK (Turkey) |
|-------|-------------------|---------------|
| Main provision | Article 32, security of processing | Article 12, obligations concerning data security |
| Standard | Appropriate to the risk, taking into account the state of the art and the cost | All necessary measures to provide an appropriate level of security |
| Measures named in the law | Pseudonymization and encryption, resilience, the ability to restore data, regular testing | None by name. The Authority's guidance and Board decisions fill in the detail |
| Sensitive data | Higher risk, so stronger measures. A DPIA is often required | A binding list of adequate measures (Board Decision 2018/10) |
| Design | Data protection by design and by default (Article 25) | No separate article |
| Testing and audit | Regular testing and evaluation (Article 32(1)(d)) | Audits by or on behalf of the controller (Article 12(3)) |
| Top fine for security failures | 10 million euros or 2% of worldwide annual turnover, whichever is higher. Breaches of the basic principles, which include integrity and confidentiality, fall in the 4% tier | 17,092,242 Turkish lira in 2026 |

{{< alert level="info" >}}This chapter is general information, not legal advice. The legal points were checked in December 2026. National rules and sector laws, for example for health, finance and critical infrastructure, may ask for more.{{< /alert >}}

## 44.1 The Basics

{{< checklist title="Core Technical Measures" >}}
- Control network traffic with a firewall
- Keep operating systems and applications up to date
- Assign access rights by role (RBAC)
- Install malware protection (antivirus or EDR)
- Enforce strong, unique passwords and multi-factor authentication (MFA)
- Encrypt personal data at rest and in transit
- Monitor network traffic with intrusion detection and prevention (IDS/IPS)
- Limit unauthorized data transfers with data loss prevention (DLP)
- Manage encryption keys securely
{{< /checklist >}}

Neither law requires every item on this list from everyone. A two-person practice doesn't need an enterprise IDS. It does need updates, MFA, encrypted laptops and tested backups. Write down why you chose what you chose.

Remove software and services you don't use instead of patching them forever. Every installed application is a target.

### Encryption

Encryption is one of the few measures the GDPR mentions by name. You need it in two situations:

- **Data at rest:** in databases, on file servers, laptops and phones, and in backups
- **Data in transit:** moving across a network, protected with a current version of TLS

Encryption also changes what happens after a breach. Under Article 34 of the GDPR, you may not have to inform the people affected if the stolen data was unintelligible to the thief, for example because it was properly encrypted and the key wasn't taken. That only works if the key was stored somewhere else.

{{< alert level="warning" >}}
Encrypt sensitive data such as health or biometric records, and keep the keys in a separate, secure place. Under KVKK this isn't optional: Board Decision 2018/10 lists cryptographic storage, separate keys, logging of every operation and at least two-factor authentication for remote access among the adequate measures. Under the GDPR you would have to explain why you decided against it.
{{< /alert >}}

### Pseudonymization Isn't Anonymization

Replacing names with codes is **pseudonymization**. It lowers the risk, but if someone holds the key that links codes to names, the data is still personal and the law still applies. **Anonymization** means nobody can reasonably identify the person anymore, even by combining data sets. It's much harder than it looks. Date of birth, postal code and gender together can be enough to single someone out.

## 44.2 Access Control

Access control decides who can see which personal data, when and with what rights.

- **Role-based access (RBAC):** each role sees only the data it needs
- **Least privilege:** nobody has more rights than the job requires
- **Data masking:** sensitive fields such as national ID and card numbers are masked, and real personal data stays out of test and development environments
- **Access logs:** who opened which record, and when
- **Regular access reviews:** when someone leaves or changes role, their rights change the same day

Give administrators a separate account for administration and a normal one for daily work. Shared accounts make logs worthless, because you can no longer tell who did what.

## 44.3 Monitoring and Logging

You can't report a breach you never noticed. Monitoring is what starts the 72-hour clock at the right moment and not six months late.

- Collect system logs centrally (SIEM)
- Watch for suspicious access and send alerts to someone who will actually read them
- Store logs so that they can't be altered, and keep server clocks in sync
- Run vulnerability scans and penetration tests

Logs contain personal data too. Limit who can see them, set a retention period and tell employees that they are being logged. Secretly reading staff messages isn't security monitoring, and in many countries it is illegal.

{{< scenario label="Scenario: Caught by the logs" >}}
The logging system flags an odd query on the customer database. It came on a weekend, at an unusual hour, from a location where nobody works. The account belongs to an accountant who is on holiday. The team locks the account and ends the session. The logs show that 40 records were opened and that nothing was exported. The team can now assess the risk, document the incident and decide whether it has to be reported. Without logs, the breach might have been discovered months later, and nobody could have said how much was taken.
{{< /scenario >}}

## 44.4 Cloud Security

You can outsource the servers. You can't outsource the responsibility.

- Sign a **data processing agreement** with the provider. For the GDPR it must contain the items in Article 28
- Know **where** the data is stored, and who can access it from which country. Remote support from abroad can also count as a transfer
- Check the provider's **independent audits**, such as ISO/IEC 27001 certification or a SOC 2 report, and read the scope: it may not cover the service you use
- Configure **encryption** and **access control** yourself. Storage left open to the public is the customer's mistake, not the provider's
- Don't leave your **backup strategy** to the provider. Synchronization isn't a backup

| Example | What to check under the GDPR | What to check under KVKK |
|---------|------------------------------|--------------------------|
| Customer data on servers in the US | Is the provider certified under the EU-US Data Privacy Framework? If not, standard contractual clauses and a transfer assessment | Is there an adequacy decision? If not, a safeguard such as the Turkish standard contract, notified within five business days |
| Customer data on servers in Germany | No transfer for an EU company | It is still a transfer abroad for a company in Turkey |

## 44.5 Physical Security and Device Management

Personal data isn't lost only through cyberattacks. A stolen server, a flood, a fire or a stranger in the server room are security incidents too. So is a folder left on a train.

- Keep paper files with personal data in locked cabinets
- Restrict access to server rooms and log who goes in and out
- Keep personal devices off the internal network, or give them a separate, isolated one
- Turn on full-disk encryption and remote wipe for laptops and phones
- Shred paper and destroy media instead of putting them in the bin

### Maintenance and Repair

If a device that holds personal data goes out for repair, **remove the storage (disk or SSD) first and keep it on your premises**. Send only the faulty part. If the storage can't be removed, make sure it was encrypted, wipe it, or have the repair done on site under supervision.

{{< scenario label="GDPR example: The disk that went out for repair" >}}
A hospital in Belgium sends the control unit of a broken MRI scanner to the manufacturer outside the EU. The hard disk inside holds images and names of thousands of patients. Nobody removes it, and nobody signs a contract covering the data. Months later the manufacturer passes the disk to a third company for "data recovery". The hospital has lost control of health data. It has to assess the breach, notify its authority within 72 hours of becoming aware, and very likely inform the patients, since health data on this scale points to a high risk. There was also an international transfer with no legal basis. Removing one disk would have prevented all of it.
{{< /scenario >}}

{{< scenario label="KVKK example: The clinic's old laptops" >}}
A private clinic in Ankara sells its old laptops to a second-hand dealer. The disks were "formatted" but not securely erased. A buyer recovers patient files. Under KVKK, the clinic must notify the Board within 72 hours of learning about it and tell the patients once it knows who they are. Because health data is involved, the Board will look at Decision 2018/10: were the files encrypted, were the keys kept separately, was access logged? The clinic can't answer yes to any of these. A quick format took ten minutes and cost it a data security investigation.
{{< /scenario >}}

If technicians come to you, stay with them and make sure they can't copy personal data and take it away.

## 44.6 The Life Cycle of IT Systems

Data protection starts before you buy a system and ends after you switch it off.

- **Procurement:** put security requirements into the contract
- **Development:** follow secure coding standards such as OWASP, and review code
- **Testing:** security tests and penetration tests, with synthetic data
- **Maintenance:** apply security patches on time
- **Retirement:** securely erase personal data from old systems, and keep a record of it

The GDPR calls this **data protection by design and by default** (Article 25). "By default" has a very practical meaning: the most private setting should be the one users get if they touch nothing.

## 44.7 Backups and Incident Response

Backups are your last line of defense against data loss. The GDPR explicitly expects you to be able to restore access to personal data in good time after an incident. Losing data is a breach too, even if nobody stole it.

- **The 3-2-1 rule:** 3 copies, on 2 different types of media, 1 of them off site
- **Test** your backups regularly by actually restoring them
- **Encrypt** the backups as well
- **Keep one copy offline** or unchangeable, with access for as few people as possible
- **Ransomware** encrypts live data and any backup it can reach over the network. An offline copy is what saves you
- **Deletion:** decide how erased data disappears from backups, and make sure it doesn't come back after a restore
- **Incident response plan:** who does what, in what order, with whose phone number?

### The First 72 Hours

1. **Contain it.** Lock accounts, isolate systems, but don't wipe anything. You need the evidence.
2. **Write down the time** when you became aware, and by whom.
3. **Establish the facts:** which data, how many people, since when, is it still going on?
4. **Assess the risk to people.** Under the GDPR this decides whether you notify the authority and the people affected. Under KVKK you notify the Board in any case.
5. **Notify** within 72 hours. If you don't know everything, send what you have and add the rest.
6. **Tell the people affected** in plain language: what happened, what it means for them, what they should do now.
7. **Document it,** even if you decided not to report.

{{< dodont >}}
+ Encrypt personal data at rest and in transit
+ Collect access logs centrally and review them
+ Test your backups by restoring them
+ Remove the disk before a device goes out for repair
+ Uninstall software you don't use
- Don't put off security updates
- Don't share one administrator password among the whole team
- Don't delay a breach notification in the hope that it will blow over
- Don't leave all your backups connected to the live network
{{< /dodont >}}

{{< accordion question="Why isn't a DLP product enough on its own?" id="dlp-alone" >}}
Data loss prevention helps stop personal data from leaving without permission, but it doesn't protect you alone. If the rules are wrong, the exceptions too broad, or an authorized person copies data to a USB stick, it is bypassed. DLP makes sense together with access control, logging, encryption and training. Owning the tool doesn't make you safe: someone has to maintain the rules and take the alerts seriously. In many countries you also have to tell employees about it, and sometimes involve a works council.
{{< /accordion >}}

{{< accordion question="Why does patch management matter so much legally?" id="patch-management" >}}
Because leaving a known hole open is very hard to defend as "appropriate". In the 2017 Equifax breach, a fix for the Apache Struts flaw was already available in March, and according to the US Federal Trade Commission the company left the affected system unpatched for months. Set deadlines by severity, check that patches were really applied, and keep records. If a patch can't be installed, document why and what you did instead. If you can't show any of this, "there was nothing we could do" won't convince anyone.
{{< /accordion >}}

{{< accordion question="Does ISO 27001 certification mean we comply with the GDPR and KVKK?" id="iso-27001-compliance" >}}
No, but it helps. ISO/IEC 27001 shows that you manage information security systematically, which supports what you say about Article 32 or Article 12. It says nothing about whether you have a legal basis, whether your privacy notice is correct, or whether you keep data too long. An organization can protect data perfectly that it should never have collected.
{{< /accordion >}}

## Related Chapters

- [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/)
- [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/)
- [Shadow IT](/en/shadow-it/)
- [Accounts and Passwords](/en/accounts-and-passwords/)
- [Network, Wi-Fi and Smart Device Security](/en/network-and-wifi-security/)
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/)
