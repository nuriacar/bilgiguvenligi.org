---
title: 'STRIDE and PASTA'
description: 'The six threat categories of STRIDE, the seven risk-focused stages of PASTA, and the difference between a threat tree and an attack tree.'
lastmod: 2026-12-23
slug: 'stride-and-pasta'
hero: '/img/hero/tehdit-santaj.webp'
---

STRIDE and PASTA are two of the best-known methods in threat modeling. STRIDE is model-focused and asks: "What am I protecting, and what can go wrong?" PASTA is risk-focused and asks: "How would an attacker strike, and what would it do to my business?" Used together, they give you the most complete picture.

**Rule of thumb:** Find the threats with STRIDE, then prioritize and defend with PASTA.

## 51.1 STRIDE

Each letter of STRIDE stands for a category of threat. Each category is the opposite of a security property you want. Three of those properties are the CIA triad (confidentiality, integrity, availability); the other three are authentication, non-repudiation and authorization. OWASP, among others, refers to STRIDE in its threat modeling guidance.

| Letter | Category | What it violates |
|--------|----------|------------------|
| **S** | Spoofing | Authentication |
| **T** | Tampering | Integrity |
| **R** | Repudiation | Non-repudiation |
| **I** | Information Disclosure | Confidentiality |
| **D** | Denial of Service | Availability |
| **E** | Elevation of Privilege | Authorization |

**Spoofing:** An attacker pretends to be a legitimate user or system. Sending forged email, setting up a fake website.

**Tampering:** Data is changed by someone who isn't authorized to change it. Manipulating an API request, altering a database.

**Repudiation:** Someone can deny an action because nothing proves they did it. Missing or deleted logs, shared accounts.

**Information Disclosure:** Information reaches people who shouldn't see it. An API response that returns too much data, card numbers in plain text in the logs.

**Denial of Service:** A service becomes unavailable because a resource is exhausted. DDoS attacks, resource exhaustion.

**Elevation of Privilege:** An ordinary user gains higher privileges. Taking over an administrator account, abusing a SUID binary.

## 51.2 PASTA

PASTA (Process for Attack Simulation and Threat Analysis) is a risk-focused framework with seven stages. It builds a bridge between business goals and security.

1. **Define the objectives:** Set the business goals and compliance requirements.
2. **Define the technical scope:** Map software, hardware and dependencies.
3. **Decompose the application:** Identify use cases, actors, data flows and trust boundaries.
4. **Analyze the threats:** Use threat intelligence to find out who is likely to attack and how.
5. **Analyze the vulnerabilities:** Match threats to weaknesses and score them.
6. **Model the attacks:** Build threat trees and attack trees, and design defenses.
7. **Analyze risk and impact:** Bring everything together and work out how badly assets and the business would be affected.

## 51.3 Threat Tree and Attack Tree

These two terms are often confused, and some authors use them interchangeably. In this guide we separate them, because the distinction is useful. Both come into play in stage six of PASTA.

**Threat tree:** Focuses on "What could happen?" It serves to identify risks at the strategic level. Managers use it to prioritize.

**Attack tree:** Focuses on "How would it be done?" It details the concrete technical steps an attacker would take to reach the goal. Technical teams use it to close vulnerabilities.

{{< alert level="warning" >}}
Think of the threat tree as the strategic frame and the attack tree as the tactical basis for your defense plan. A strong security analysis needs both.
{{< /alert >}}

{{< threat-tree-diagram >}}

{{< scenario label="Scenario: Banking with STRIDE" >}}

**Spoofing:** Fake bank websites harvest customers' sign-in details.

**Tampering:** Transfer amounts are changed by manipulating the API.

**Repudiation:** Staff share an account, so transactions can be denied later. "It wasn't me" becomes a plausible defense.

**Information Disclosure:** Account numbers and balances are emailed to a developer for testing.

**Denial of Service:** A Black Friday campaign causes a sudden spike in traffic and the system collapses. Customers can't pay.

**Elevation of Privilege:** An attack that began with a phishing email ends with domain administrator rights.

{{< /scenario >}}

{{< scenario label="Scenario: Banking with PASTA (Short Example)" >}}

**Stages 1 and 2:** Business goal = uninterrupted customer experience. Scope = mobile banking app + API + database.

**Stages 3 and 4:** Authentication at customer sign-in is weak. Phishing and brute-force attacks are identified as threats.

**Stages 5 to 7:** The lack of MFA is scored as a vulnerability. Risk = high (financial loss + reputation). Solution = MFA becomes mandatory, and unusual sign-in attempts are throttled and trigger an alert.

{{< /scenario >}}

{{< dodont >}}
+ Categorize threats with STRIDE, then go deeper with PASTA
+ Use threat trees and attack trees together
+ Adapt every STRIDE category to your own system
- Don't treat STRIDE and PASTA as rivals
- Don't mix up the threat tree and the attack tree
{{< /dodont >}}

{{< checklist title="How to Apply STRIDE and PASTA" >}}
- Ask all six STRIDE questions for every component: "Could someone spoof an identity here?"
- Once you have found the threats, prioritize them with PASTA and calculate the business impact
- Keep "What could happen?" (threat tree) and "How would it be done?" (attack tree) apart
- Make each STRIDE category specific to your system instead of leaving it as a generic template
- Go through the seven stages of PASTA in order, without skipping any
- Document the results and share them with the development team
{{< /checklist >}}

{{< checklist title="STRIDE and PASTA Threat Modeling Checklist" >}}
- I drew the system's data flow diagram
- I listed threats in all six STRIDE categories
- I applied the seven stages of PASTA to the system
- I built a threat tree and an attack tree
- I set a mitigation for each threat
- I prioritized the threats (likelihood and impact)
- I shared the results with development and operations
{{< /checklist >}}

## 51.4 Knowledge Check

{{< accordion question="Q10. In which methodology do you build threat trees and attack trees as a stage of the process?" id="quiz-threat-tree" >}}

a. SDL  
b. DREAD  
c. STRIDE  
d. **PASTA ✓**

{{< /accordion >}}

{{< accordion question="Q11. Which model includes the CIA triad (confidentiality, integrity, availability) in its threat categories?" id="quiz-cia-triad" >}}

a. SDL  
b. DREAD  
c. **STRIDE ✓**  
d. PASTA

{{< /accordion >}}

{{< accordion question="Q12. Which one do we use when we want to model threats to an application or infrastructure from the attacker's point of view?" id="quiz-attacker-view" >}}

a. SQL  
b. DROID  
c. SPRITE  
d. **PASTA ✓**

{{< /accordion >}}

## Related Chapters

- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [Threat Modeling in Practice](/en/threat-modeling-in-practice/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Shadow IT](/en/shadow-it/)
