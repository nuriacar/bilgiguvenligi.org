---
title: 'Secure Coding Fundamentals'
description: 'The secure software development life cycle, shifting security left, secure design principles, code review culture and the security standards every developer should know.'
lastmod: 2026-12-23
slug: 'secure-coding-fundamentals'
hero: '/img/hero/lisans.webp'
---

In 2017, Equifax, one of the largest credit reporting companies in the world, lost the data of about 147 million people. The cause? A known vulnerability in the Apache Struts library (CVE-2017-5638). The patch had been out for two months, and nobody had applied it. The result: a settlement of at least 575 million dollars and a CEO who stepped down. The stolen data included names, dates of birth, more than 145 million US Social Security numbers and about 209,000 payment cards.

**Rule of thumb:** Security is a process, not a feature. You don't bolt it on as a module at the end. It's in the way every line is written.

**Quick tip:** Run `grep -ri "os.system\|eval(\|innerHTML" .` in your code repository. Every line it prints is a potential vulnerability and deserves a look.

## 57.1 What Is a Secure SDLC?

The SDLC (software development life cycle) is everything that happens to a piece of software from the first idea to the day it is retired. In a traditional SDLC, security waits until testing is over. The team builds, tests, and on the last day hopes "the security people will come and find something". That approach is dead.

A secure SDLC builds security into every phase:

<table>
<caption>Secure SDLC phases and security activities</caption>
<thead>
<tr><th scope="col">Phase</th><th scope="col">Security Activity</th></tr>
</thead>
<tbody>
<tr><td>Requirements</td><td>Collect security requirements, plan threat modeling</td></tr>
<tr><td>Design</td><td>Do the threat modeling, analyze architectural risk</td></tr>
<tr><td>Development</td><td>Secure coding standards, static analysis</td></tr>
<tr><td>Testing</td><td>SAST, DAST, penetration testing</td></tr>
<tr><td>Deployment</td><td>Security configuration checks, secret scanning</td></tr>
<tr><td>Maintenance</td><td>Patch management, incident response plan</td></tr>
</tbody>
</table>

{{< alert level="tip" >}}
The best-known secure SDLC framework is Microsoft SDL. You can read more about it in [Threat Modeling Frameworks](/en/threat-modeling-frameworks/).
{{< /alert >}}

**The difference in cost:** To fix a security flaw at the requirements stage, you change the plan. If the same flaw is found in production, you redo the code, the tests and the deployment, and you pay for the breach on top.

**Through the attacker's eyes:** Attackers love the technical debt you postponed with "we'll fix it later". A TODO comment, a `// FIXME`, a Jira ticket closed as "won't fix": each one tells them "there is a hole here".

{{< scenario label="Scenario: Shipped in a Hurry" >}}
A team has two weeks to ship a new payment page. Threat modeling is skipped at the design stage. The code is written, tested and released. Two months later a security researcher reports a SQL injection flaw in the payment page, and the logs show that an attacker found it first. The breach costs the company 500,000 euros. Threat modeling would have taken two hours. Now the team has to close the hole, notify the data protection authority and the customers, face a possible fine under the GDPR (or the KVKK, if the customers are in Turkey) and repair the company's reputation.
{{< /scenario >}}

## 57.2 The Shift-Left Philosophy

Picture the development process as a line running from left to right. Traditionally, security sits at the far right, at the very end. Shifting left means moving it to the beginning. The idea is simple: the earlier you catch a flaw, the cheaper it is to fix.

<table>
<caption>Cost of a fix by the phase in which the flaw is found</caption>
<thead>
<tr><th scope="col">When was it found?</th><th scope="col">Cost</th><th scope="col">Why</th></tr>
</thead>
<tbody>
<tr><td>Requirements/Design</td><td><strong>Lowest</strong></td><td>No code written yet, only the plan changes</td></tr>
<tr><td>Development</td><td><strong>Low</strong></td><td>Some code has to be rewritten</td></tr>
<tr><td>Testing</td><td><strong>High</strong></td><td>The code is written, tested and documented; all of it changes</td></tr>
<tr><td>Production</td><td><strong>Highest</strong></td><td>Customers are affected, data leaks, fines arrive, reputation collapses</td></tr>
</tbody>
</table>

A developer's job is to write code that works and is secure. The security team should act as an adviser rather than a police force. When developers know how to write secure code, audits still happen, but they stop being full of surprises.

{{< alert level="warning" >}}
The most common way shift-left fails: developers are told to "write secure code" and never trained to do it. A developer who doesn't know what a vulnerability looks like will create new ones every day without noticing. Training is a must.
{{< /alert >}}

## 57.3 Secure Design Principles

Saltzer and Schroeder published eight design principles in 1975, and they still hold. Below are seven of them, plus Defense in Depth, which became common later. The eighth original principle, missing from this list, is least common mechanism: minimize the components that all users share and depend on.

**1. Least Privilege:** A user, process or program should have only the permissions it needs to do its job. A reporting service has no business writing to the database. Read access is enough.

**2. Defense in Depth:** Never rely on a single line of defense. If an attacker gets past the firewall, authentication should stop them. If they get past authentication, access control should stop them. If they get past that, the data should be encrypted. Every layer makes the attacker's job harder.

**3. Fail-Safe Defaults:** When something goes wrong, the system should fall into its safest state. If an access decision can't be made, the answer is "deny". An error must never turn into "allow".

**4. Complete Mediation:** Every request for access goes through an authorization check, every time. Don't set a "logged in" flag once and trust it for everything that follows. Check permissions again on each request.

**5. Economy of Mechanism:** The simpler the design, the fewer the flaws. In a complex system you won't find the hole, but an attacker will. In security design, simple beats complex.

**6. Open Design:** Security must come from sound design, not from keeping the design secret. "Security by obscurity" doesn't hold up. Algorithms such as AES and RSA are public, everyone can study them, and with proper key sizes and correct use there is still no practical way to break them with today's computers.

**7. Separation of Duties:** A critical operation shouldn't depend on one person's approval. Money transfers, data deletion and granting admin rights should need two people. That way a single insider can't bring the system down.

**8. Psychological Acceptability:** When security makes work difficult, people work around it. A system that asks for a complex password ten times a day ends up with passwords on sticky notes. Balance security with ease of use.

{{< dodont >}}
+ Give each service only the permissions it needs
+ Plan security at the design stage
+ Make the system fall into its safest state on error
+ Spread your defenses over more than one layer
- Don't rely on obscurity for security
- Don't mistake a complex architecture for a "more secure" one
- Don't leave security to the testing phase
- Don't tell developers to "write it securely" without training them
{{< /dodont >}}

## 57.4 A Culture of Code Review

In a security code review, another developer (or a security specialist) checks the code for vulnerabilities. Automated tools (SAST) catch many mistakes, but some are visible only to a human: business logic flaws, an authorization check in the wrong place, a race condition.

**Security-focused code review checklist:**

1. **Input validation:** Is everything that comes from outside validated? Type, length, format?
2. **Output encoding:** Is data encoded before it is displayed? (XSS defense)
3. **Authentication:** Is it implemented correctly? Are passwords hashed with a slow algorithm?
4. **Authorization:** Is permission checked on every request? Is there an IDOR flaw?
5. **Secret management:** Are there secrets in the code, commit messages or logs?
6. **Error handling:** Do error messages leak sensitive information? Do users see stack traces?
7. **Dependencies:** Does the newly added library have known vulnerabilities?
8. **Cryptography:** Is the algorithm the right one? Are keys managed properly?

{{< alert level="tip" >}}
Treat code review as an attacker simulation. For every pull request, ask one question: "How would an attacker exploit this code?" That mindset finds things a checklist misses.
{{< /alert >}}

## 57.5 Security Standards and Classifications

The security world uses a set of standards so that everyone speaks the same language:

**CWE (Common Weakness Enumeration):** A catalog of types of software weakness. Each type gets a CWE ID. For example, CWE-89 is SQL injection, CWE-79 is XSS and CWE-78 is OS command injection. It's maintained by the MITRE Corporation. CWE answers "what is this kind of mistake called?"

**CVE (Common Vulnerabilities and Exposures):** A record of specific, publicly known vulnerabilities. Each one gets a CVE ID, such as CVE-2021-44228 for Log4Shell. It answers "which product, in which version, has which vulnerability?" You can search the records at cve.org, in the US National Vulnerability Database (NVD) and in the European Vulnerability Database (EUVD) run by ENISA.

**CVSS (Common Vulnerability Scoring System):** Scores the severity of a vulnerability from 0 to 10. A score of 9.0 to 10 is critical, 7.0 to 8.9 high, 4.0 to 6.9 medium and 0.1 to 3.9 low. It helps you answer "which one do I fix first?" Severity is only half of the answer, though: also ask whether the system is reachable from the internet and whether the flaw is already being exploited.

**OWASP (Open Worldwide Application Security Project):** The best-known nonprofit community for web application security. It publishes the OWASP Top 10 (the ten most critical web application risks), the OWASP ASVS (Application Security Verification Standard) and much more.

**NIST (National Institute of Standards and Technology):** The US standards body. Publications such as NIST SP 800-53 (security controls) and SP 800-63B (authentication guidance) are used well beyond the US as a basis for corporate security policies.

**CERT (Computer Emergency Response Team), also called CSIRT:** Teams that respond to security incidents and publish security advisories. CERT/CC at Carnegie Mellon was the first. Most countries have a national one, and CERT-EU serves the EU institutions. In the US this role belongs to CISA, which retired the old US-CERT name in 2023. Find yours and subscribe to its advisories.

{{< accordion question="How do CWE, CVE and CVSS relate to each other?" id="cwe-cve-cvss" >}}
CWE names the type of weakness (for example, CWE-89 SQL injection). A CVE is a concrete instance of that type (for example, CVE-2023-34362, the SQL injection flaw in MOVEit Transfer). CVSS scores how severe that CVE is (for example, 9.8, critical). In short: CWE answers "what kind of mistake?", CVE answers "in which product and version?" and CVSS answers "how severe?"
{{< /accordion >}}

{{< accordion question="What is an SBOM and why does it matter?" id="sbom" >}}
An SBOM (software bill of materials) lists every component in a piece of software: libraries, versions, licenses. Think of the ingredients list on a food package. When a new CVE is published and you have an SBOM, you can answer "do we use this library?" in seconds. Without one, you search every project by hand. Rules differ by region. In the EU, the Cyber Resilience Act requires manufacturers of products with digital elements to draw up an SBOM, with its main obligations applying from 11 December 2027. In the US, federal agencies may ask software suppliers for an SBOM, and since January 2026 that decision has been left to each agency. We cover this in detail in [Security Testing and DevSecOps](/en/security-testing-and-devsecops/).
{{< /accordion >}}

{{< accordion question="What is the difference between STRIDE and the OWASP Top 10?" id="stride-vs-owasp" >}}
STRIDE is a threat modeling framework: a systematic way to ask "who could attack this system, and how?" The OWASP Top 10 is a list of risks: "what are the ten most critical problems in web applications?" Use STRIDE at the design stage to analyze the architecture, and OWASP during development to check the code. They complement each other.
{{< /accordion >}}

{{< scenario label="Scenario: Prioritizing a CVE" >}}
Monday morning, an email arrives: "Critical vulnerability in Log4j 2.14.1 (CVE-2021-44228, CVSS 10.0)." Someone on the team panics: "Should we shut everything down?" The right approach: check the SBOM first and find out which systems use Log4j. Then prioritize them, with internet-facing systems at the top. Patch, test, deploy. While you wait for the patch, apply the vendor's temporary mitigations and look for signs that someone already got in. CVSS 10.0 means "critical". It doesn't mean "panic". Working through a list is always faster than running in circles.
{{< /scenario >}}

**Real incident:** Go back to Equifax for a moment. The security team did order the patch. Nobody checked that it had actually been applied. That missing check cost the company at least 575 million dollars in a settlement with US authorities, cost the CEO his job and cost about 147 million people their privacy. Ordering a patch isn't patching. Verify it.

{{< checklist title="Secure Coding Fundamentals Checklist" >}}
- Security requirements were collected at the start of the project
- Threat modeling was done at the design stage
- Developers have had secure coding training
- Every pull request gets a security-focused review
- Least privilege is applied to all services
- An SBOM exists and is kept up to date
- A CVE tracking process is defined (who, how, when)
- Patches are verified after they are applied
- Security standards (OWASP, NIST) are used as references
{{< /checklist >}}

**Analogy:** Secure coding is like the foundation of a building. You don't put up the roof before the foundation is in. A leaking roof is easier to repair than a crack that starts at the base, but neither repair means much if the foundation is weak. "We'll add security later" means finishing the building and then trying to dig the foundation.

## Related Chapters

- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [Shadow IT](/en/shadow-it/)
- [Injection Attacks and Defense](/en/injection-attacks/)
- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/)
- [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/)
- [File Uploads and External Data](/en/file-uploads-and-external-data/)
- [Coding Safely with AI](/en/coding-safely-with-ai/)
