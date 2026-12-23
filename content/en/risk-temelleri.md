---
title: 'Risk Fundamentals'
description: 'The basics of IT risk management: risk, threat and vulnerability, the risk formula, risk appetite, threat categories and common security weaknesses.'
slug: 'risk-fundamentals'
hero: '/img/hero/home.webp'
---

The most important question any organization can ask is: "How could someone hurt us?" Those who know the answer take precautions before anything goes wrong. Those who don't end up managing a crisis after the fact. The difference is measured in time, money and reputation.

**Rule of thumb:** If you don't identify the risk, you live through the problem. If you live through the problem, you manage a crisis. And crisis management is expensive, exhausting and embarrassing.

## 44.1 Risk and Issue

A **risk** is an uncertain event that may happen in the future. It might occur, it might not. Not every risk is bad: organizations take deliberate risks in order to grow. Adopting a new technology or entering a new market are examples of positive risk. We call those opportunities.

An **issue** is a risk that has happened, or is happening right now. The uncertainty is gone. It is here.

{{< scenario label="Scenario: The Domain That Lapsed" >}}
Your company domain is about to expire. That is a risk. Renew it and the risk goes away. But you have no inventory and nobody tracks domains. The date passes and no one notices. The domain drops and a stranger registers it. Your website address, your email and your reputation are now in that person's hands. The risk has become an issue, and you are managing a crisis.
{{< /scenario >}}

## 44.2 What Is Risk Management?

Risk management is the process of identifying risks, assessing them, monitoring them and bringing them down to an acceptable level. It is a cycle with four steps:

1. **Identify:** Find the risks and write them down
2. **Assess and evaluate:** Score likelihood and impact, then prioritize
3. **Plan the response:** Choose an answer for each risk (avoid, accept, mitigate, transfer)
4. **Monitor and control:** Carry out the responses and review the risks regularly

{{< alert level="info" >}}
Nobody has an unlimited budget. When there is a lot to protect, risk management makes sure limited resources go where they matter most.
{{< /alert >}}

You don't have to invent the process yourself. These references are widely used and complement each other:

| Reference | What it gives you |
|-----------|-------------------|
| ISO 31000:2018 | General risk management guidelines for any kind of risk |
| ISO/IEC 27005:2022 | Guidance on managing information security risks, in support of ISO/IEC 27001 |
| NIST SP 800-30 Rev. 1 | A free, step-by-step guide to conducting risk assessments |
| NIST Cybersecurity Framework (CSF) 2.0 | A free, common language for organizing cybersecurity outcomes |

Standards are revised from time to time, so check which edition is current before you build a program or a contract around one.

## 44.3 The Risk Formula

Four concepts are enough to understand risk:

- **Asset:** Anything of value. People, hardware, software, data, reputation, intellectual property.
- **Threat:** Anything that could harm an asset. An attacker, malware, a natural disaster, human error.
- **Vulnerability:** A weakness that can be exploited. Unpatched software, a weak password, untrained staff.
- **Exploitation:** The act of taking advantage of a vulnerability. The threat uses the vulnerability.

The potential loss when a threat exploits a vulnerability is called risk:

**Risk = Threat × Vulnerability**

A burglar (threat) takes advantage of an unlocked door (vulnerability) and steals the valuables inside (asset). Not every threat needs a weakness that someone left open, though. An earthquake or a flood can hit an asset directly.

To measure how big a risk is, you bring in likelihood and impact. Threat and vulnerability are already reflected in the likelihood:

**Risk Score = Likelihood × Impact**

Treat both formulas as thinking aids, not physics. Their value is that they force everyone in the room to argue about the same two questions: how likely is it, and how bad would it be?

## 44.4 Risk Appetite and Tolerance

A practical way to sort risks is to picture three rings, from the center outward:

- **Risk appetite:** The amount and type of risk the organization is willing to take in pursuit of its goals. It answers the question "How much risk are we comfortable with?"
- **Risk tolerance:** Risks that go beyond the appetite but that the organization can still bear with the resources it has. "We don't like it, but we can handle it."
- **Critical risks:** Risks that exceed even the tolerance and need immediate action.

{{< alert level="info" >}}
Definitions of appetite and tolerance vary between standards and industries. What matters is that your organization writes down its own definition, with examples and amounts, and that management signs it. "We accept up to four hours of downtime for the online store" is useful. "We have a low risk appetite" is not.
{{< /alert >}}

## 44.5 Types of Assets

Assets fall into two groups:

- **Tangible assets:** Cash, buildings, people, computers, servers, network equipment.
- **Intangible assets:** Patents, trademarks, trade secrets, source code, customer databases, reputation.

{{< alert level="tip" >}}
Most organizations protect the tangible assets and forget the intangible ones. Yet a customer database or a trade secret can be worth far more than every computer in the building.
{{< /alert >}}

## 44.6 Threat Categories

Threats fall into three main categories:

**Natural threats**

- Earthquakes, wildfires, floods, storms

**Unintentional threats**

- Human error, accidents
- Power cuts, electrical fires, environmental problems
- System or software failures

**Intentional threats**

- Insider threats (a disgruntled employee, a leak)
- Malware
- Social engineering
- Corporate espionage
- External attackers

{{< alert level="warning" >}}The insider threat is one of the most dangerous. A firewall cannot stop it, because the attacker is already inside and already has access.{{< /alert >}}

## 44.7 IT Vulnerabilities

Common IT vulnerabilities fall into six categories:

- **Network vulnerabilities:** Misconfigured firewalls, open ports, unencrypted protocols.
- **Operating system vulnerabilities:** Unpatched systems, default settings, unnecessary services.
- **Protocol vulnerabilities:** Weaknesses in the design itself (legacy protocols, unencrypted communication).
- **Application vulnerabilities:** Coding errors, injection flaws, weak authentication.
- **Cryptographic vulnerabilities:** Weak algorithms, short keys, faulty implementation.
- **Process vulnerabilities:** No access policy, no audit logs, untrained staff.

{{< dodont >}}
+ Build an asset inventory: what is valuable, where it is and who is responsible for it
+ Think through the likely threats and vulnerabilities for every asset
+ Take insider threats as seriously as external ones
- Don't assume technical tools are enough; never skip the human factor
- Don't leave intangible assets out of the inventory
- Don't treat risk as the IT department's problem alone
{{< /dodont >}}

{{< checklist title="Risk Management Basics Checklist" >}}
- Build an asset inventory: list every tangible and intangible asset
- Identify the likely threats and vulnerabilities for each asset
- Define risk appetite and tolerance clearly and share them with management
- Calculate a risk score (likelihood × impact)
- Assess insider threats as seriously as external threats
- Include intangible assets (data, reputation, trade secrets) in the inventory
- Collect all risks in a single register and assign an owner to each
{{< /checklist >}}

## 44.8 Knowledge Check

{{< accordion question="Q1. What separates a risk from an issue?" id="quiz-risk-vs-issue" >}}

a. Fate  
b. **Whether it has happened ✓**  
c. Time  
d. How loudly people complain about it

{{< /accordion >}}

{{< accordion question="Q2. What do we call the potential loss, damage or destruction when a threat exploits a vulnerability?" id="quiz-risk-definition" >}}

a. Bad luck  
b. Somebody else's department  
c. **Risk ✓**  
d. An issue

{{< /accordion >}}

{{< checklist title="Risk Management Self-Assessment" >}}
- I have built an asset inventory (what am I protecting?)
- I have set a value and criticality level for each asset
- I have reviewed the threat categories
- I have had a vulnerability scan done
- I have defined risk appetite and tolerance levels
- I have prioritized the risks (likelihood × impact)
- I have presented the results to management
{{< /checklist >}}

## Related Chapters

- [Risk Categories and Assessment](/en/risk-categories-and-assessment/)
- [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Core Concepts](/en/core-concepts/)
- [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/)
