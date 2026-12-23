---
title: 'Risk Categories and Assessment'
description: 'IT risk categories, ways to identify risks, and qualitative and quantitative risk assessment with a worked example.'
slug: 'risk-categories-and-assessment'
hero: '/img/hero/acil-durum-karti.webp'
---

You have identified your risks. Now you need to rank them. Not every risk deserves the same priority, and no organization with a limited budget and limited time can treat them all with equal urgency. What you can't measure, you can't manage.

**Rule of thumb:** Resources are finite, risks are not. If you don't prioritize, you end up half-fixing everything.

## 45.1 Risk Categories

Sorting IT risks into categories helps you spot the ones you missed. The main categories are:

{{< accordion question="Budget risks" id="cat-budget" >}}
Too little money set aside for IT security. Security done on the cheap leaves serious gaps.
{{< /accordion >}}

{{< accordion question="Information security risks" id="cat-infosec" >}}
Social engineering, insider threats, corporate espionage, external attackers. The best known category, and the most underestimated.
{{< /accordion >}}

{{< accordion question="Operational risks" id="cat-operational" >}}
Risks created by processes, people and day-to-day operations. A disgruntled employee, a neglected system, a missing procedure.
{{< /accordion >}}

{{< accordion question="Organizational risks" id="cat-organizational" >}}
Restructuring, changes in leadership, unclear roles. Even a new CISO who brings a different way of working is a risk.
{{< /accordion >}}

{{< accordion question="Regulatory risks" id="cat-regulatory" >}}
Failing to comply with rules such as the GDPR in the EU, the UK GDPR, KVKK in Turkey, or sector rules for finance and health. Systems that aren't updated when the law changes. If you serve customers in several countries, several sets of rules may apply at once.
{{< /accordion >}}

{{< accordion question="Resource risks" id="cat-resources" >}}
Chip shortages, skills shortages, losing your best people. Not being able to get the technology or the staff you need in time.
{{< /accordion >}}

{{< accordion question="Schedule risks" id="cat-schedule" >}}
Projects that slip. One late project sets off a chain reaction in the projects and budgets that depend on it.
{{< /accordion >}}

{{< accordion question="Strategic risks" id="cat-strategic" >}}
Poor decisions that keep the organization from reaching its goals. Failing to adapt to a changing environment.
{{< /accordion >}}

{{< accordion question="Supply chain risks" id="cat-supply-chain" >}}
Risks created by third-party software and services. If a component you rely on is compromised, so are you.
{{< /accordion >}}

{{< accordion question="Technology risks" id="cat-technology" >}}
Aging infrastructure and systems that can't be modernized. Legacy systems that run perfectly well but can no longer be updated.
{{< /accordion >}}

## 45.2 How to Identify Risks

These are the main methods for finding risks:

- **Vulnerability assessment:** Active scanning with tools such as Nessus or OpenVAS. It shows where the weak points are without trying to exploit them. Plan it anyway: fragile or old systems can react badly to a scan.
- **Penetration testing:** Proving that the vulnerabilities found can really be exploited. The steps are reconnaissance, scanning, exploitation and reporting. Always with written authorization and an agreed scope.
- **Red teaming:** Breaking in the way a real attacker would. It involves improvisation and simulates known tactics, techniques and procedures (TTPs).
- **Security assessment:** A comprehensive review that draws on every available source.
- **IT audits:** Audits run by GRC (governance, risk and compliance) teams.
- **SWOT analysis:** Strengths, weaknesses, opportunities and threats. A strategic, business-focused view.
- **Business impact analysis:** If this risk materializes, how badly are business processes affected?

{{< alert level="warning" >}}
Risks don't live alone; one gives birth to the next. Moving to the cloud is an opportunity, but it brings staff training, loss of control, privacy and compliance questions along with it. When you assess a risk, ask: "Which other risks does this one trigger?"
{{< /alert >}}

## 45.3 Qualitative and Quantitative Assessment

There are two ways to assess a risk:

**Qualitative**

Uses a matrix of impact and likelihood. It relies on estimates and is subjective, but it is easy to apply.

**Risk Score = Likelihood × Impact**

Labels such as low, medium and high let you prioritize quickly. A simple matrix looks like this:

| Likelihood ↓ / Impact → | Low | Medium | High |
|-------------------------|-----|--------|------|
| **High** | Medium | High | Critical |
| **Medium** | Low | Medium | High |
| **Low** | Low | Low | Medium |

**Quantitative**

Uses data and formulas. It is more objective but harder to apply, and it is only as good as the numbers you feed it. There are five basic variables:

- **Asset value (AV):** The monetary value of the asset
- **Exposure factor (EF):** The share of that value lost when the risk materializes
- **Single loss expectancy (SLE):** Expected loss from one event = AV × EF
- **Annualized rate of occurrence (ARO):** How often the event happens in a year
- **Annualized loss expectancy (ALE):** Expected loss per year = SLE × ARO

{{< alert level="tip" >}}
Example: a server worth €100,000 sits in a building that floods about once every 10 years. A flood would destroy 40% of its value.

- AV = €100,000
- EF = 0.40
- SLE = AV × EF = 100,000 × 0.40 = €40,000
- ARO = 0.1 (once in 10 years)
- ALE = SLE × ARO = 40,000 × 0.1 = €4,000

Your expected annual loss is €4,000. If protection costs €8,000 a year, accepting the risk makes sense. If it costs €2,000 a year and removes most of the risk, protecting the server makes sense. Do the math before you decide, and remember to add what the formula leaves out: downtime, lost data and legal consequences.
{{< /alert >}}

{{< dodont >}}
+ Go through every risk category so that none is missing
+ Use qualitative and quantitative methods together
+ Think about dependencies: one risk triggers others
- Don't believe technical tools alone can measure your risk
- Don't act before you have set appetite and tolerance levels
{{< /dodont >}}

{{< scenario label="Scenario: Assessing a Move to the Cloud" >}}
Your organization plans to move its data center to the cloud. You work through the categories one by one. Technology risk: are the current applications ready for the cloud? Regulatory risk: where will personal data be stored, and is there a valid basis for transferring it abroad under the GDPR, KVKK or both? Operational risk: the team has never run a cloud environment. Supply chain risk: what happens when the provider has an outage? Budget risk: what are the hidden costs? You prioritize with a qualitative matrix, so the risks with the highest impact and likelihood are handled first. Then you do the numbers: what is the annual cost of risk after the move, and how does it compare with the current system? The decision rests on data, not on gut feeling.
{{< /scenario >}}

{{< checklist title="Risk Assessment Checklist" >}}
- I have gone through all the risk categories
- I have had a vulnerability assessment and a penetration test done
- I have built a qualitative risk matrix
- I have calculated the annualized loss expectancy (ALE)
- I have assessed dependencies between risks
- I have drawn up a prioritized risk table
- I have presented the results to management
{{< /checklist >}}

## 45.4 Knowledge Check

{{< accordion question="Q3. A company pays barely more than the minimum wage. Instead of giving raises, it throws a lavish party at a luxury hotel. Which of these is NOT one of the risk categories this creates?" id="quiz-risk-category" >}}

a. Operational risk  
b. Resource risk  
c. Schedule risk  
d. **Tactical risk ✓**

Unhappy staff make mistakes (operational), good people leave (resource) and projects slip (schedule). "Tactical risk" is not one of the categories in this chapter.

{{< /accordion >}}

{{< accordion question="Q4. In a parent-child dependency, one risk triggers the next. Which of these does NOT describe one?" id="quiz-risk-dependency" >}}

a. A supplier is breached, so your customer data leaks.  
b. The only administrator resigns, so backups stop being checked.  
c. **The office gets a new coffee machine, and the TLS certificate expires. ✓**  
d. For want of a nail the shoe was lost, for want of a shoe the horse was lost, and in the end the kingdom fell.

{{< /accordion >}}

{{< accordion question="Q5. Which type of risk assessment relies on calculation rather than on judgment?" id="quiz-quantitative" >}}

a. Astrological  
b. Qualitative  
c. **Quantitative ✓**  
d. Whatever the loudest person in the meeting says

{{< /accordion >}}

## Related Chapters

- [Risk Fundamentals](/en/risk-fundamentals/)
- [Risk Responses and Monitoring](/en/risk-responses-and-monitoring/)
- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/)
