---
title: 'Digital Security for Organizations'
description: 'Security governance, IT risk management, threat modeling and data protection under GDPR and KVKK, for IT managers, data protection leads and decision makers.'
slug: 'organizations'
---

Your organization processes thousands of personal records: customer identities, employee files, contracts, financial data. One day an employee clicks a link in an email titled "Track your parcel." One click. It opens a door that lets malware into the whole network. The data is sold on criminal markets. The data protection authority asks questions. Your name is in the news, and customers lose trust. The scene is an example, but the pattern is an ordinary one.

**Rule of thumb:** Security is a governance issue, not an IT project. Software and hardware mean nothing without people and process.

{{< alert level="info" >}}
This page is a role-specific guide for everyone responsible for IT and organizational security. Data protection, risk management and threat modeling are explained in detail in the main chapters (data protection under GDPR and KVKK: 41-42, risk and threat modeling: 44-54). The legal notes are a starting point, not legal advice. Law differs by country.
{{< /alert >}}

## Your Threat Profile

An organization has a much larger attack surface than an individual. The devices of hundreds of employees, servers, cloud services, suppliers and even employees' personal phones are all possible ways in.

**Insider threats:** A malicious employee can leak data. More common is the well-meaning employee who makes a mistake: sharing a password, using an unapproved cloud service or clicking a suspicious email. Treat that as a design problem. Good controls assume that people make mistakes.

**External attacks:** Ransomware, supply chain attacks, phishing campaigns, DDoS attacks. An organization's money and data make it an attractive target.

**Legal and regulatory threats:** Non-compliance with GDPR, KVKK or sector rules can lead to fines, orders to stop processing, claims for damages and loss of reputation. A legal gap can hurt an organization as badly as a technical one.

**Shadow IT:** Cloud services, apps and tools that employees use without the IT department knowing. They create data flows that the organization can't see or control. More: [Shadow IT](/en/shadow-it/)

## Who Is This For?

<table>
<caption>Digital Security for Organizations: Summary Table</caption>
<thead>
<tr><th scope="col">Role</th><th scope="col">Responsibility</th><th scope="col">Risk level</th></tr>
</thead>
<tbody>
<tr><td><strong>IT manager</strong></td><td>Infrastructure security, access management, backups</td><td>High</td></tr>
<tr><td><strong>System or network specialist</strong></td><td>Firewall, monitoring, patch management</td><td>High</td></tr>
<tr><td><strong>Data protection lead</strong> (GDPR: data protection officer where required. KVKK: compliance lead or contact person)</td><td>Compliance process, records and registration, breach notification</td><td>Critical (legal)</td></tr>
<tr><td><strong>Decision maker (board, CEO)</strong></td><td>Budget, policy approval, risk acceptance</td><td>Strategic</td></tr>
<tr><td><strong>Department manager</strong></td><td>Security awareness in the team, access requests</td><td>Medium</td></tr>
</tbody>
</table>

## Security Governance

### The Myth That Security Is the IT Department's Job

The most common mistake is to treat security as IT's problem. Security stands on three legs:

1. **People:** Training, awareness, role-based access
2. **Process:** Policies, incident response plan, audits, continuous improvement
3. **Technology:** Firewall, EDR, DLP, log collection, backups

If one leg is missing, security collapses, however strong the other two are.

Law increasingly says the same. In the EU, the NIS2 Directive requires the management bodies of the organizations it covers to approve cybersecurity risk measures, oversee them and take training. Check whether your organization falls under the national law that implements it.

{{< alert level="warning" >}}
**Personal data breach: the clock starts when you become aware of it.**

**GDPR (Articles 33 and 34):** Notify the supervisory authority without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in a risk to people. If the risk to them is likely to be high, inform the people affected without undue delay.

**KVKK (Article 12(5) and Board Decision 2019/10):** Notify the Personal Data Protection Board without delay and within 72 hours at the latest. The decision sets no risk threshold for this notification. Inform the people affected as soon as reasonably possible.

An organization that hasn't defined this process in advance will lose time in a crisis and may be fined.
{{< /alert >}}

### Incident Response Plan

Have a plan before you need one:

1. **Detect:** Notice abnormal activity through monitoring (SIEM, EDR) and reports from employees
2. **Contain:** Stop the leak and isolate the affected systems. Preserve logs and evidence
3. **Recover:** Remove the cause, restore systems to a safe state and restore from clean backups
4. **Notify:** Don't wait for recovery. Run this in parallel and check every deadline that applies to you: data protection law (72 hours under GDPR and KVKK), sector rules and contracts. Under NIS2, a significant incident calls for an early warning within 24 hours, a notification within 72 hours and a final report within one month of that notification
5. **Learn:** Analyze the incident, find the root cause, improve

More: [Incident Response](/en/incident-response/), [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/) and [Data Protection (GDPR and KVKK): Technical Measures](/en/data-protection-technical-measures/)

## Data Protection: GDPR and KVKK Side by Side

GDPR is the European Union's data protection regulation. KVKK is Turkey's Personal Data Protection Law No. 6698. The two share many ideas, but they are separate laws with separate authorities, and complying with one doesn't mean that you comply with the other. You may be subject to both, for example if you are based in one place and serve people in the other. The United Kingdom has its own version of GDPR, and many other countries have laws of their own.

<table>
<caption>GDPR and KVKK: key points compared</caption>
<thead>
<tr><th scope="col">Topic</th><th scope="col">GDPR (EU)</th><th scope="col">KVKK (Turkey)</th></tr>
</thead>
<tbody>
<tr><td><strong>Authority</strong></td><td>The supervisory authority of each member state</td><td>Personal Data Protection Authority and its Board</td></tr>
<tr><td><strong>Records and registration</strong></td><td>Internal records of processing activities (Article 30)</td><td>Registration in the public VERBIS registry, unless exempt</td></tr>
<tr><td><strong>Responsible person</strong></td><td>Data protection officer in the cases listed in Article 37</td><td>Contact person named in the VERBIS registration. This is not the same role as a DPO</td></tr>
<tr><td><strong>Breach notice to the authority</strong></td><td>Within 72 hours where feasible, unless a risk is unlikely</td><td>Within 72 hours at the latest, no risk threshold in the Board's decision</td></tr>
<tr><td><strong>Breach notice to people</strong></td><td>Without undue delay if a high risk is likely</td><td>As soon as reasonably possible</td></tr>
<tr><td><strong>Fines</strong></td><td>Up to 20 million euros or 4% of worldwide annual turnover, whichever is higher</td><td>Fixed ranges in Turkish lira, updated every January</td></tr>
</tbody>
</table>

Compliance isn't a one-time project. It is a continuous process. Some critical points:

{{< accordion question="Do we have to register or keep records?" id="records-and-registration" >}}
**GDPR:** There is no general public register. Instead, controllers and processors keep internal records of their processing activities (Article 30). There is an exemption for organizations with fewer than 250 employees, but it doesn't apply if the processing is likely to create a risk, isn't occasional or includes special categories of data. This rule is about to change: on December 11, 2026, the EU adopted a regulation that raises the limit to fewer than 1,000 employees. Those organizations will need records only for processing that is likely to be high-risk, or that is a core activity requiring a data protection officer. The change takes effect 20 days after publication in the EU's Official Journal, so check whether it already applies. Even where records aren't required, you can't protect data you don't know you have.

**KVKK:** As a rule, data controllers must register in VERBIS, the Data Controllers' Registry, before they start processing. The Board has exempted some controllers. Check the current criteria on kvkk.gov.tr. If you are obliged to register and don't, there is an administrative fine.

More: [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/)
{{< /accordion >}}

{{< accordion question="What is sensitive data and how is it protected?" id="special-categories" >}}
**GDPR (Article 9):** Special categories are data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs or trade union membership, genetic data, biometric data used to identify a person, health data and data about a person's sex life or sexual orientation. Data on criminal convictions has its own rule in Article 10.

**KVKK (Article 6):** The list covers race, ethnic origin, political opinion, philosophical belief, religion, sect or other beliefs, appearance and dress, membership of associations, foundations or trade unions, health, sex life, criminal convictions and security measures, and biometric and genetic data.

Under both laws, processing this data is prohibited unless one of the conditions listed in the law applies. KVKK also requires the adequate measures set by the Board. The conditions aren't identical, so check each law separately.

More: [Data Protection (GDPR and KVKK): Technical Measures](/en/data-protection-technical-measures/)
{{< /accordion >}}

{{< accordion question="How high are the fines?" id="fines" >}}
**GDPR (Article 83):** There are two tiers. Breaking obligations such as security of processing, records or breach notification can cost up to 10 million euros or 2% of worldwide annual turnover. Breaking the basic principles, people's rights or the rules on international transfers can cost up to 20 million euros or 4%. In each tier, the higher amount is the limit. Authorities look at the nature, gravity and duration of the violation, among other factors.

**KVKK (Article 18):** Fines are set in ranges that are updated on January 1 each year. In 2026 they run from 85,437 to 17,092,242 Turkish lira, depending on the type of violation. Check the current amounts on the Authority's official website.
{{< /accordion >}}

{{< alert level="info" >}}
The EU is also negotiating changes to other parts of GDPR, including the breach notification rules, as part of its "Digital Omnibus" proposals. We found no sign that they had been adopted when this page was written in December 2026. Check the current text before you finalize a procedure.
{{< /alert >}}

## Risk Management

Risk management is the foundation of organizational security. You can't bring every risk down to zero. But you can identify risks, rank them and reduce them to an acceptable level.

The process:

1. **Asset inventory:** Identify the data and systems you need to protect
2. **Threat identification:** Who could attack these assets, and how?
3. **Risk assessment:** Estimate the likelihood and impact of each risk
4. **Risk response:** Accept, reduce, transfer or avoid
5. **Monitoring and review:** Risks change. Update regularly

More: [Risk Fundamentals](/en/risk-fundamentals/), [Risk Categories and Assessment](/en/risk-categories-and-assessment/), [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/)

## Threat Modeling

Threat modeling for an organization differs from personal threat modeling. It covers system architecture, data flows, trust boundaries and many actors. Draw a data flow diagram (DFD) to make the system visible, then classify the threats with a framework such as STRIDE or PASTA.

For the basics: [Personal Threat Modeling](/en/personal-threat-modeling/). For organizations: [Threat Modeling Frameworks](/en/threat-modeling-frameworks/) and [STRIDE and PASTA](/en/stride-and-pasta/).

{{< dodont >}}
+ Update the risk assessment at least once a year
+ Train employees regularly
+ Set up access by role and on the principle of least privilege
+ Test the incident response plan with regular exercises
- Don't treat security as the IT department's problem alone
- Don't handle GDPR or KVKK compliance as a one-time project
- Don't ignore the shadow IT services your employees use
- Don't skip restore tests
{{< /dodont >}}

{{< checklist title="Organizational Security Baseline Checklist" >}}
- The asset inventory is up to date
- The risk assessment was updated within the last year
- We know which data protection laws apply to us (GDPR, KVKK, others)
- GDPR: records of processing are complete, and we have checked whether we need a DPO
- KVKK: VERBIS registration is complete, or we have confirmed that we are exempt
- The breach notification process is defined and everyone involved knows the 72-hour rule
- Access is role-based, and the access of people who leave is removed immediately
- MFA is on for email, remote access and admin accounts
- Backups work and a restore test has been done
- Employees had security training within the last year
- We have looked for shadow IT
- We have done threat modeling
- Firewall, EDR and log collection are active
{{< /checklist >}}

## Where to Start

Every chapter in this guide is useful for everyone. For IT and organizational security, we suggest this order:

1. **[Data Protection (GDPR and KVKK): Organizational Measures →](/en/data-protection-organizational-measures/)**: Records, registration, policies, breach notification
2. **[Data Protection (GDPR and KVKK): Technical Measures →](/en/data-protection-technical-measures/)**: Encryption, access control, logs, backups
3. **[Risk Fundamentals →](/en/risk-fundamentals/)**: Core concepts, the asset inventory approach
4. **[Risk Categories and Assessment →](/en/risk-categories-and-assessment/)**: Classifying and assessing risks
5. **[Risk Responses and Monitoring →](/en/risk-responses-and-monitoring/)**: Response strategies, continuous monitoring
6. **[Threat Modeling Frameworks →](/en/threat-modeling-frameworks/)**: Frameworks for organizations (SDL, DREAD)
7. **[STRIDE and PASTA →](/en/stride-and-pasta/)**: Classifying threats in practice
8. **[Threat Modeling in Practice →](/en/threat-modeling-in-practice/)**: Planning and running sessions
9. **[Shadow IT →](/en/shadow-it/)**: Finding and managing it
10. **[Enterprise Control Cards →](/en/enterprise-control-cards/)**: Ready-made control templates
11. **[Secure Coding Fundamentals →](/en/secure-coding-fundamentals/)**: SDLC, shift left, secure design principles
12. **[Injection Attacks and Defense →](/en/injection-attacks/)**: SQL injection, XSS, CSRF and Python code examples
13. **[Authentication and Session Management →](/en/authentication-and-sessions/)**: bcrypt, JWT, OAuth, MFA architecture
14. **[Access Control and API Security →](/en/access-control-and-api-security/)**: RBAC, IDOR, CORS, rate limiting
15. **[Cryptography and Secrets Management →](/en/cryptography-and-secrets/)**: AES, Fernet, Vault, key rotation
16. **[Security Testing and DevSecOps →](/en/security-testing-and-devsecops/)**: SAST, DAST, SCA, CI/CD pipeline

The personal security chapters (1-40 and 43) apply to all employees as well. To protect your organization, start by protecting yourself and your team.

## Related Resources

- [Enterprise Control Cards →](/en/enterprise-control-cards/): Printable control cards
- [Personal Threat Modeling →](/en/personal-threat-modeling/): The basics of threat modeling
- [Core Concepts →](/en/core-concepts/): The CIA triad and basic security concepts
- [Crisis Decision Tree →](/en/crisis-decision-tree/): Emergency protocol
- [Glossary →](/en/glossary/): Digital security terms
- [Security Training →](/en/training/): More resources for organizations
