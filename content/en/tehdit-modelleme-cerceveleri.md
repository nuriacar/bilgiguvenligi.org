---
title: 'Threat Modeling Frameworks'
description: 'An overview of Microsoft SDL, STRIDE, PASTA and DREAD, and how to choose the right threat modeling framework.'
lastmod: 2026-12-23
slug: 'threat-modeling-frameworks'
hero: '/img/hero/tehdit-modelleme.webp'
---

Threat modeling is the practice of drawing a system as diagrams so that you can discuss its risks concretely. It's risk management on paper, with the threats made visible. The difference between the two is one of viewpoint: risk management mostly works with scores and abstract figures, while threat modeling works with a picture of the actual system.

{{< alert level="info" >}}
For the basics of threat modeling (the four questions, threat actors, your personal threat profile), see <a href="/en/personal-threat-modeling/" class="link">Personal Threat Modeling</a>. This chapter focuses on frameworks for organizations.
{{< /alert >}}

**Rule of thumb:** You don't need an expensive tool for threat modeling. You need paper and a pen. What counts is discipline and process.

## 50.1 Why Do You Need a Framework?

The critical question in threat modeling is "What should I look at?" Frameworks answer it systematically. Without one, threat modeling turns into random brainstorming, and important threats slip through.

The main frameworks:

| Framework | Approach | Created by |
|-----------|----------|------------|
| SDL | Development life cycle | Microsoft |
| STRIDE | Model-focused (threat categories) | Microsoft |
| PASTA | Risk-focused (attacker's view) | Independent (Tony UcedaVélez) |
| DREAD | Risk scoring | Microsoft (since abandoned) |

These aren't four versions of the same thing. SDL is a development process, STRIDE is a way to find threats, PASTA is a full risk analysis method and DREAD is a scoring scheme. That's why they can be combined.

## 50.2 Microsoft SDL

The SDL (Security Development Lifecycle) builds security into every stage of development. Threat modeling is one of its core parts. Microsoft describes threat modeling in five steps, which repeat as a cycle:

1. **Define:** Set the security requirements and the scope of the application.
2. **Diagram:** Draw the application's data flow diagram. Make boundaries and trust levels clear.
3. **Identify:** Find the threats in the diagram. Use STRIDE or PASTA.
4. **Mitigate:** Plan a defense for each threat you found.
5. **Validate:** Confirm that all measures are in place and that the threats have been mitigated.

{{< alert level="tip" >}}
If you are developing a new system, the SDL is the best place to start. It brings security in from the design stage, so you don't have to bolt it on later.
{{< /alert >}}

{{< dfd-diagram >}}

## 50.3 DREAD

DREAD is an assessment model that scores each threat on five criteria:

- **Damage:** How much harm would the attack cause?
- **Reproducibility:** How easy is it to repeat the attack?
- **Exploitability:** How much skill and effort does the attack take?
- **Affected users:** How many people are affected?
- **Discoverability:** How easy is the weakness to find?

{{< alert level="warning" >}}
Microsoft had stopped using DREAD by 2008. Its ratings are neither consistent nor objective: two experts can score the same threat very differently. You'll still meet it in the industry, but it isn't a reliable measure on its own. If you use it, use it alongside STRIDE or PASTA.
{{< /alert >}}

## 50.4 Which Framework Should You Choose?

- **If you are building something new:** Start with the SDL. Embed security at the design stage.
- **If you are reviewing an existing system and are new to threat modeling:** Use STRIDE. It's simple, structured and easy to learn.
- **If you are reviewing an existing system and have an experienced team:** Use PASTA. It's risk-focused, takes the attacker's view and goes deeper.

{{< dodont >}}
+ Start threat modeling at the design stage; don't put it off
+ Combine frameworks (SDL + STRIDE, for example)
+ Involve different roles from the team; don't do it alone
- Don't base decisions on DREAD scores alone
- Don't think you need an expensive tool
- Don't build a threat model once and put it on a shelf
{{< /dodont >}}

{{< scenario label="Scenario: Threat Modeling an Online Store" >}}
You're developing an online store. You take payments and hold customer data. The five steps look like this. 1) Define: the data to protect is payment data and personal data. 2) Diagram: customer, web server, database and payment gateway. 3) Identify: use STRIDE to list the threats, such as spoofing (someone impersonates a customer), information disclosure (the database leaks) and denial of service (a DDoS attack on the biggest sales day of the year). 4) Mitigate: MFA, an encrypted database, DDoS protection. 5) Validate: test every measure with a penetration test. The framework is what keeps this systematic.
{{< /scenario >}}

{{< checklist title="Threat Modeling Framework Checklist" >}}
- I started threat modeling at the design stage
- I drew a data flow diagram (DFD)
- I marked trust levels and trust boundaries
- I identified threats with STRIDE or PASTA
- I set a mitigation strategy for each threat
- I involved team members from different roles
- I set a schedule for keeping the model up to date
{{< /checklist >}}

{{< own-tool >}}
**[5GraphiTe](https://timurg.org/en/products/5graphite): threat modeling for 5G networks**

If your bank, factory, hospital or carrier runs on a 5G network, a generic threat model isn't enough. 5GraphiTe adapts the PASTA method to 5G:

- **Threats for your setup:** It filters threats by whether your network is NSA or SA. Every threat refers to the relevant 3GPP security specification.
- **What to fix first:** When you try out a safeguard, it recalculates the attack probabilities and shows you how far the risk drops.
- **An audit checklist:** It maps threats to DORA, NIS2, GDPR, NIST CSF and ISO controls.

<a href="https://timurg.org/en/products/5graphite" class="i-btn-link">See 5GraphiTe</a>
{{< /own-tool >}}

## 50.5 Knowledge Check

{{< accordion question="Q8. What is the hallmark of threat modeling?" id="quiz-threat-modeling-hallmark" >}}

a. A hoodie and a dark room  
b. Knowing exactly what we are building or protecting  
c. Knowing what could go wrong and how to protect against it  
d. **Making a system's risks concrete by drawing the system as it really is ✓**

{{< /accordion >}}

{{< accordion question="Q9. Your experienced team is building new software on top of an existing system. Which pair fits best for keeping it secure?" id="quiz-framework-pair" >}}

a. SDL and DREAD  
b. DREAD and STRIDE  
c. STRIDE and DREAD, but only after launch  
d. **SDL and PASTA ✓**

The SDL covers the new development. PASTA gives an experienced team a deep, risk-focused look at the existing system.

{{< /accordion >}}

## Related Chapters

- [STRIDE and PASTA](/en/stride-and-pasta/)
- [Threat Modeling in Practice](/en/threat-modeling-in-practice/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Risk Categories and Assessment](/en/risk-categories-and-assessment/)
- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
