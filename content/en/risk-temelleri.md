---
title: 'Risk Fundamentals'
description: 'The basics of IT risk management: risk, threat and vulnerability, the risk formula, risk appetite, threat categories and common security weaknesses.'
lastmod: 2026-12-23
slug: 'risk-fundamentals'
hero: '/img/hero/home.webp'
---

Whether you run a corner shop or a company of a thousand people, the most important question is the same: "How could someone hurt us?" If you know the answer, you do something about it before anything goes wrong. If you don't, you end up cleaning up afterward. The difference is time, money and your good name.

**Rule of thumb:** If you don't identify the risk, you live through the problem. If you live through the problem, you manage a crisis. And crisis management is expensive, exhausting and embarrassing.

## 46.1 Risk and Issue

A **risk** is an uncertain event that may happen in the future. Maybe it will, maybe it won't. Not every risk is bad: you take some on purpose, because you want to grow. Trying a new technology or opening in a new market is a good kind of risk. We call that an opportunity.

An **issue** is a risk that has happened, or is happening right now. The uncertainty is gone. It's here.

{{< scenario label="Scenario: The Domain That Lapsed" >}}
Your company domain is about to expire. That's a risk. Renew it and the risk goes away. But you have no inventory and nobody tracks domains. The date passes and no one notices. The domain drops and a stranger registers it. Your website address, your email and your reputation are now in that person's hands. The risk has become an issue, and you are managing a crisis.
{{< /scenario >}}

## 46.2 What Is Risk Management?

Risk management means finding your risks, working out how serious they are, bringing them down to a level you can live with, and keeping an eye on them. It goes around in four steps:

1. **Identify:** Find the risks and write them down
2. **Assess and evaluate:** Score likelihood and impact, then prioritize
3. **Plan the response:** Choose an answer for each risk (avoid, accept, mitigate, transfer)
4. **Monitor and control:** Carry out the responses and review the risks regularly

{{< alert level="info" >}}
Nobody has endless money. When there's a lot to protect, risk management helps you spend what you have where it matters most.
{{< /alert >}}

If your business is small, a sheet of paper and the four steps above will take you a long way. If you want more, you don't have to invent it yourself. These references are widely used and go well together:

| Reference | What it gives you |
|-----------|-------------------|
| ISO 31000:2018 | General risk management guidelines for any kind of risk |
| ISO/IEC 27005:2022 | Guidance on managing information security risks, in support of ISO/IEC 27001 |
| NIST SP 800-30 Rev. 1 | A free, step-by-step guide to conducting risk assessments |
| NIST Cybersecurity Framework (CSF) 2.0 | A free, common language for organizing cybersecurity outcomes |

Standards get updated from time to time, so check which edition is current before you build your work or a contract around one.

## 46.3 The Risk Formula

Four concepts are enough to understand risk:

- **Asset:** Anything of value. People, hardware, software, data, reputation, intellectual property.
- **Threat:** Anything that could harm an asset. An attacker, malware, a natural disaster, human error.
- **Vulnerability:** A weak spot that someone can use. Software you haven't updated, a weak password, people nobody has trained.
- **Exploitation:** Actually using that weak spot.

What you could lose when a threat finds a weak spot is called risk:

**Risk = Threat × Vulnerability**

A burglar (threat) takes advantage of an unlocked door (vulnerability) and steals the valuables inside (asset). Not every threat needs a weakness that someone left open, though. An earthquake or a flood can hit an asset directly.

How big is the risk? For that you need two more things: how likely it is, and how much it would hurt (the impact). Threat and vulnerability are already part of "how likely":

**Risk Score = Likelihood × Impact**

Don't take the math too seriously. The formulas are there to help you think. They get everyone in the room to talk about the same two questions: how likely is it, and how bad would it be?

## 46.4 Risk Appetite and Tolerance

A practical way to sort risks is to picture three rings, from the center outward:

- **Risk appetite:** How much risk, and what kind, you're willing to take to get where you want to go. It answers the question "How much risk are we comfortable with?"
- **Risk tolerance:** Risks that are bigger than you'd like, but that you can still carry with what you have. "We don't like it, but we can handle it."
- **Critical risks:** Risks that are too big even for that. You have to act right away.

{{< alert level="info" >}}
Definitions of appetite and tolerance vary between standards and industries. What matters is that you write down your own, with examples and amounts, and that the person in charge signs it. "We accept up to four hours of downtime for the online store" is useful. "We have a low risk appetite" isn't.
{{< /alert >}}

## 46.5 Types of Assets

Assets fall into two groups:

- **Tangible assets:** Cash, buildings, people, computers, servers, network equipment.
- **Intangible assets:** Patents, trademarks, trade secrets, source code, customer databases, reputation.

{{< alert level="tip" >}}
Most businesses protect the things they can touch and forget the rest. Yet a customer database or a trade secret can be worth far more than every computer in the building.
{{< /alert >}}

## 46.6 Threat Categories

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

{{< alert level="warning" >}}The insider threat is one of the most dangerous. A firewall can't stop it, because the attacker is already inside and already has access.{{< /alert >}}

## 46.7 IT Vulnerabilities

Common IT vulnerabilities fall into six categories:

- **Network vulnerabilities:** Misconfigured firewalls, open ports, unencrypted protocols.
- **Operating system vulnerabilities:** Unpatched systems, default settings, unnecessary services.
- **Protocol vulnerabilities:** Weak spots in the way systems talk to each other (old protocols, unencrypted communication).
- **Application vulnerabilities:** Mistakes in the code, injection flaws (someone types commands where you expected a name), weak sign-in.
- **Cryptographic vulnerabilities:** Weak algorithms, short keys, faulty implementation.
- **Process vulnerabilities:** No rules about who can open what, no record of who did what, staff nobody has trained.

{{< dodont >}}
+ Build an asset inventory: what is valuable, where it is and who is responsible for it
+ Think through the likely threats and vulnerabilities for every asset
+ Take insider threats as seriously as external ones
- Don't think technical tools are enough; never forget the people
- Don't leave intangible assets out of the inventory
- Don't treat risk as the IT department's problem alone
{{< /dodont >}}

{{< checklist title="Risk Management Basics Checklist" >}}
- Build an asset inventory: list every tangible and intangible asset
- Identify the likely threats and vulnerabilities for each asset
- Write down clearly how much risk you accept, and agree on it with management
- Calculate a risk score (likelihood × impact)
- Assess insider threats as seriously as external threats
- Include intangible assets (data, reputation, trade secrets) in the inventory
- Keep all risks in one list and put a name next to each
{{< /checklist >}}

## 46.8 Knowledge Check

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
- I have made a list of my assets (what am I protecting?)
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
