---
title: 'Incident Response'
description: 'The NIST and SANS incident response models, a ransomware playbook, breach notification under GDPR and KVKK, communication, evidence handling, tabletop exercises and SOAR.'
lastmod: 2026-12-23
slug: 'incident-response'
hero: '/img/hero/kriz.webp'
---

Friday, 10 p.m. An analyst in the security operations center (SOC) sees an alert: "Unusual outbound traffic, 50 GB from the finance server." She opens the logs. An unknown IP address has been pulling data for the last four hours. What should she do? Whom should she call? Shut the system down, or keep watching? Every second counts. This is what incident response (IR) is for: acting calmly, with a plan and with discipline in the middle of a crisis.

Incident response is the planned process you follow when a cyberattack is detected. The roadmap most widely used in the field is the six-step SANS model: Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned. A good IR plan shortens a breach and lowers its cost.

## 49.1 NIST and SANS: The IR Life Cycle

The current guide from the US National Institute of Standards and Technology (NIST) is **NIST SP 800-61 Rev. 3** (April 2025), which replaced Rev. 2. It no longer describes incident response as a separate process. Instead it treats it as part of the six functions of the Cybersecurity Framework (CSF) 2.0:

- **Govern, Identify, Protect:** Preparation before an incident
- **Detect, Respond, Recover:** The incident response itself

For day-to-day work, the six-step SANS model (PICERL) is handy. The two approaches don't conflict: NIST gives you the framework, SANS gives you the order of work. If your organization follows ISO standards, ISO/IEC 27035-1:2023 covers the principles and process of incident management. Below we walk through the six steps, grouping the three that overlap under one heading.

The GDPR, KVKK and ISO/IEC 27001 don't require a particular model, but all of them expect you to be ready for a breach.

### 1. Preparation

Everything you need to do before an incident. Without it, the other phases collapse.

- **Define the IR team:** Who does what? (Technical lead, communications, legal, management, data protection officer)
- **Communication plan:** Who is informed in a crisis, in what order, over which channel? Include a channel that doesn't depend on your own network, such as phone calls or Signal
- **Tools at the ready:** Forensic disk imaging, log collection, sandbox, a managed detection and response (MDR) platform
- **Authority:** What's the team allowed to do? (Shut down a system, freeze an account, bring in outside help)
- **Training and drills:** At least two tabletop exercises a year

{{< alert level="info" >}}
Breach notification has to be part of the IR plan. Under both the GDPR and KVKK, the clock for telling the authority is 72 hours, and it starts when you become aware of the breach, not when you finish investigating it. The details differ, and section 49.3 puts them side by side.
{{< /alert >}}

### 2. Detection and Analysis

Noticing the incident and working out its scope.

- **Sources:** Alerts from SIEM (security information and event management) and EDR (endpoint detection and response), user complaints, tips from outside (researchers, media, law enforcement)
- **Initial triage:** Is it a true positive or a false alarm?
- **Scope:** Which systems, which accounts and which data are affected?
- **Prioritization:** Effect on business continuity, personal data involved, potential financial loss
- **Incident log:** Write down every finding and every decision with a timestamp, from the first minute. Note the moment you became aware of a personal data breach

### 3. Containment, Eradication, Recovery

In practice these three phases overlap.

**Containment:** Stop the bleeding. Coordinate it, and don't tip off the attacker by discussing the plan over email or chat they may be reading. Sometimes the team watches for a short time first in order to see how far the attacker has spread. That's a deliberate decision for experienced people, not an excuse to wait.

- Freeze compromised accounts (reset passwords, end sessions, revoke tokens)
- Disconnect affected devices from the network, but DON'T POWER THEM OFF, because evidence in memory is lost
- Block traffic to the attacker's command and control (C2) server

{{< alert level="warning" >}}
There's one exception to "don't power off." If you can't disconnect a device from the network in any other way and the ransomware is still spreading, shut it down. CISA, the US cybersecurity agency, gives the same advice: powering down is the fallback, because it destroys evidence held in memory.
{{< /alert >}}

**Eradication:** Remove every way back in. Preserve the evidence first (see 49.6).

- Remove the malware
- Patch the vulnerabilities
- Delete the accounts the attacker created
- Reset all leaked passwords, keys and tokens

**Recovery:** Bring systems back safely.

- Restore from a clean backup
- Reopen in stages (critical systems first)
- Monitor intensively for a period (typically two to four weeks)
- Track how long recovery takes

### 4. Lessons Learned

A post-mortem meeting after the breach. The focus is on learning, not on blame.

- **Timeline:** Dates of first intrusion, detection, containment and recovery
- **Root cause analysis:** Why did it happen?
- **Cost analysis:** Direct (response, fines) and indirect (reputation, lost business)
- **Improvement plan:** Which controls will be added, which processes will change?
- **Updated IR plan:** Write the lessons from this incident into the plan

{{< scenario label="A Ransomware Incident Hour by Hour" >}}
**Hour 0 (Monday 03:00):** The attacker uses credentials phished from an accounting employee to enter that employee's computer. **Hour 4 (07:00):** Lateral movement: the attacker has reached 50 systems. **Hour 48 (Wednesday 03:00):** Encryption begins. **Hour 49 (04:00):** The SOC confirms the alert and the IR team assembles. It's clear that personal data is affected, so the organization is now aware of the breach and the 72-hour clock starts. **Hour 50:** The affected segment is isolated and the compromised account is frozen. **Hour 52 (07:00):** Crisis communication: management, legal, data protection officer, insurer. **Hour 53 (08:00):** Employees arrive to locked screens and receive a prepared notice. **Hour 60:** Forensic images are taken, then restoration from clean backups begins. **Hour 72 (Thursday 03:00):** The first notification goes to the data protection authority. The deadline was hour 121 (49 + 72), but the team didn't wait. Missing details will follow in a second report. **Day 7:** Critical systems are back online. **Day 30:** Post-mortem report.
{{< /scenario >}}

## 49.2 Ransomware Playbook

Ransomware is among the most destructive threats an organization faces. It deserves its own playbook.

{{< dodont >}}
+ **Isolate the backups:** Make sure you have offline or immutable backups the attacker can't reach
+ **Take forensic images:** Capture memory and disk before cleanup and restoration, as evidence and to find the root cause
+ **Record all contact with the attacker:** Negotiation is sometimes necessary; do it with a specialist
+ **Verify segmentation:** Cut off the attacker's route for spreading (Active Directory, SMB)
+ **Make the legal notifications:** Data protection authority, sector regulator, national CSIRT and affected people, as the law requires (section 49.3)
+ **Report it to the police:** Law enforcement may have decryption keys or intelligence about the group
- **Don't rush to pay the ransom:** Payment funds crime, the data may not come back and a second round of blackmail may follow
- **Don't bring every system back at once:** If the attacker left a way back in, they'll encrypt again
- **Don't just delete the malware and move on:** If the hole they came through is still open, they'll return
- **Don't make public statements based on unverified information:** A wrong statement destroys trust a second time
- **Don't keep backups on the same network:** Ransomware encrypts the backups too
{{< /dodont >}}

## 49.3 Breach Notification: GDPR and KVKK Side by Side

If personal data is involved, the technical incident is also a legal one. The EU's General Data Protection Regulation (GDPR) and Turkey's Personal Data Protection Law No. 6698 (KVKK) look alike, but they are separate laws. If you process the data of people in both places, you may have to notify twice.

| | GDPR (EU/EEA) | KVKK (Turkey) |
|---|---|---|
| **Legal basis** | Articles 33 and 34 | Article 12(5) and Board decision 2019/10 of 24 January 2019 |
| **Who is notified** | The competent supervisory authority | The Personal Data Protection Board |
| **Deadline** | Without undue delay and, where feasible, within 72 hours of becoming aware | Without delay and within 72 hours at the latest of becoming aware |
| **Exception for low risk** | Yes: no notification to the authority if the breach is unlikely to result in a risk to people's rights and freedoms | No such risk threshold |
| **If you miss the 72 hours** | Explain the reasons for the delay | Explain the reasons for the delay |
| **Telling affected people** | Without undue delay, if the breach is likely to result in a high risk to them. Exceptions exist, for example if the data was properly encrypted | As soon as reasonably possible once the affected people are identified, with no separate risk threshold |
| **Record keeping** | Document every breach, including those you don't report | Document every breach, its effects and the measures taken |

**What the notification contains.** The GDPR asks for the nature of the breach, the categories and approximate numbers of people and records affected, a contact point, the likely consequences and the measures taken or planned. If you don't have everything yet, you can provide it in stages. For KVKK, use the Board's own notification form.

**If you are a processor.** A cloud or payroll provider that handles data for a client must inform that client without undue delay (GDPR Article 33(2)). Put a concrete number of hours in the contract.

{{< alert level="info" >}}
Rules change. In November 2025 the European Commission proposed extending the GDPR deadline to 96 hours and limiting notification of the authority to high-risk breaches. A proposal isn't law: plan for 72 hours, and check the current text before you rely on it.
{{< /alert >}}

**Other duties may run in parallel:**

- **NIS2 (EU):** Essential and important entities covered by the NIS2 Directive must report *significant* incidents to their national CSIRT or competent authority: an early warning within 24 hours of becoming aware, an incident notification within 72 hours and a final report no later than one month after that notification. This applies even if no personal data is involved. NIS2 is a directive, so look at the national law that implements it.
- **Turkey:** The Cybersecurity Law No. 7545 (March 2025) requires those who provide services or process data through information systems to report vulnerabilities and cyber incidents to the Cybersecurity Presidency without delay (Article 7). This is separate from the KVKK notification.
- **United Kingdom:** The UK GDPR has its own 72-hour rule, and the authority is the ICO (since September 2026 formally the Information Commission).
- **United States:** There's no single federal breach law for all sectors. State laws and sector rules apply, each with its own deadline.
- **Finance, health, energy, telecoms:** Sector regulators often have shorter deadlines of their own.
- **Contracts:** Customers and insurers may require notice within hours.

This overview isn't legal advice. The law differs by country and changes over time. Work out before an incident, with a lawyer, which authorities you must notify, and put the list in the IR plan.

## 49.4 Communication Plan

During an incident, communication can be harder than the technical response.

**Internal communication:** Board, employees, legal team, HR (some employees may become part of the investigation).

**External communication:**

- **Data protection authority** (personal data breaches, usually 72 hours)
- **National CSIRT and sector regulators** (finance, energy, telecoms, health)
- **Police or cybercrime unit**
- **Insurer** (if you have cyber insurance)
- **Users and customers** (if they are affected and the law or your contract requires it)
- **The public** (controlled, approved by legal)

{{< alert level="warning" >}}
Inform, don't speculate. Instead of "The attacker took over system X," say "We have detected a security incident and are responding to it." Have every sentence approved by legal. Careful doesn't mean misleading, though: never deny or play down something you know to be true. When you write to affected people, use plain language and tell them what they can do to protect themselves.
{{< /alert >}}

## 49.5 Tabletop Exercises

Like an athlete, an IR team has to train before the match. In a tabletop exercise the team talks its way through a scenario.

**Sample scenario:** "It is Tuesday morning. Customers are calling to say they can't sign in. There are unknown devices on your network. A ransomware gang is demanding €2 million. Who does what?"

Run a different scenario each time: ransomware, an insider, a supplier breach, a data leak, a DDoS attack.

## 49.6 Forensics and Chain of Custody

In case the incident ends up in court, the chain of custody must be solid.

- **Collecting evidence:** Disk image (with a write blocker), memory dump, log export. Record a cryptographic hash of every item
- **Chain:** Who collected what, when and where, and who received it (signed record)
- **Storage:** Encrypted, access-controlled, write-protected
- **Reporting:** A report that would stand up in the courts of your country, prepared by a qualified forensic expert where required

## 49.7 Automation: SOAR

SOAR (security orchestration, automation and response) automates repetitive response steps. For example: "Phishing email reported" → automatic email analysis → open the URL in a sandbox → if malicious, block the sender → delete the message from every mailbox → open a case. Work that takes an analyst hours is done in minutes. Keep a human in the loop for actions that can stop the business, such as isolating a production server.

## 49.8 Metrics

A good IR program is measured. The targets below are examples; set your own.

- **MTTD** (mean time to detect): Time between intrusion and detection (example target: under 24 hours)
- **MTTR** (mean time to respond): Time between detection and the start of the response (example target: under 1 hour). Some teams use the same abbreviation for "mean time to recover," so define it in your plan
- **MTTC** (mean time to contain): Time between detection and full containment (target depends on the type of incident)
- **Dwell time:** How long the attacker stayed in the network unnoticed (the global median in Mandiant's M-Trends 2026 report is 14 days)

## 49.9 Cyber Insurance

We covered this under risk transfer in [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/). From an IR point of view, cyber insurance:

- Can cover the cost of responding to a breach (experts, forensics, legal)
- Usually has a first-party part (your own losses) and a third-party part (other people's losses)
- Comes with an underwriting process that looks at your IR plan; if the plan is weak, the policy is expensive or unavailable
- May oblige you to work with an IR firm approved by the insurer

{{< checklist title="IR Readiness Checklist" >}}
- There's a written IR plan (six steps, from preparation to lessons learned)
- The IR team is defined (technical, communications, legal, management)
- The communication plan is written (internal and external, with the 72-hour deadlines)
- A contact list is available offline, on paper or on a device outside the network
- At least two tabletop exercises a year are scheduled
- Offline or immutable backups exist (against ransomware)
- A SOAR or MDR tool is in place, or the service is outsourced
- Forensic tools and authorized staff are named
- A cyber insurance policy is in place and its scope is understood
- The IR plan has been tested in a drill and the gaps have been fixed
- Backups are separate from the main network and a restore has been tested
- We know which authorities we must notify (GDPR, KVKK, NIS2, sector rules), who does it within the deadline, and draft notifications are ready
{{< /checklist >}}

**Real incident:** In March 2017 a critical vulnerability in Apache Struts (CVE-2017-5638) was made public. Equifax, the US credit bureau, failed to patch it on one of its systems. Attackers stole the data of about 147 million people, including names, Social Security numbers, addresses and dates of birth. The attack went unnoticed for 76 days. One reason was that the certificate on a device that inspected network traffic had expired months earlier. In 2019 the company agreed to a settlement with US authorities worth at least $575 million and potentially up to $700 million. The painful part: the hole was known. It just hadn't been closed.

**Analogy:** Incident response is like the emergency room of a hospital. Preparation is training doctors and nurses and checking the equipment. Detection is triage, assessing the patient at the door. Containment is quarantine, separating the infectious patient. Eradication is treatment. Recovery is discharge. Lessons learned is the case review, where the team learns for future patients. A hospital without an emergency room is paralyzed by its first real emergency.

## Related Chapters

- [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/): risk transfer and cyber insurance
- [Risk Categories and Assessment](/en/risk-categories-and-assessment/): assessing risk
- [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/): policies and responsibilities
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/): encryption and key management
- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/): preventive security
- [Enterprise Control Cards](/en/enterprise-control-cards/)
- [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/)

{{< accordion question="We have been hit by ransomware. Should we pay?" id="ir-ransom" >}}
Payment is a last resort, because: (1) There is no guarantee you'll get your data back. (2) A second demand may follow, for example a threat to publish the stolen data ("double extortion"). (3) Payment funds crime. (4) It may be illegal. Paying a sanctioned group can breach sanctions law. In the US, the Treasury's Office of Foreign Assets Control (OFAC) can impose civil penalties even if you didn't know the recipient was sanctioned, and other countries have sanctions rules of their own. First: check your offline backups, run a forensic analysis, look for a free decryption tool (nomoreransom.org), contact the police and talk to an IR firm. If the survival of the company is at stake and nothing else is left, work with a specialist negotiator and a lawyer.
{{< /accordion >}}

{{< accordion question="What exactly does the 72-hour notification involve?" id="ir-72-hours" >}}
The clock starts when you become aware of the breach and keeps running while you respond, so plan for nights and weekends. **Under the GDPR** you notify the competent supervisory authority without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in a risk to people. **Under KVKK** you notify the Personal Data Protection Board without delay and within 72 hours at the latest, and there is no exemption for low-risk breaches. In both cases you describe what happened, which data and people are affected, the likely consequences and the measures taken or planned, and if you are late you explain why. The rules for informing affected people also differ: the GDPR requires it when the risk to them is high, while KVKK requires it as soon as reasonably possible once you know who they are. Don't wait for a complete picture. An early, honest, incomplete report is better than a late, perfect one.
{{< /accordion >}}

{{< accordion question="How do you run a tabletop exercise?" id="ir-tabletop" >}}
The IR team, management and legal meet in one room. A moderator reads the scenario step by step: "The attacker is inside your hospital's systems and threatens to publish patient data. What do you do?" Everyone answers according to their role. Mistakes, gaps and unclear responsibilities come to the surface. After two or three hours, you write a "lessons learned" report. The cost is low and the value is high. An outside facilitator makes it more realistic.
{{< /accordion >}}
