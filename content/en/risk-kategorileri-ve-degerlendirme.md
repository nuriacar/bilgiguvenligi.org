---
title: 'Risk Categories and Assessment'
description: 'IT risk categories, ways to identify risks, and qualitative and quantitative risk assessment with a worked example.'
lastmod: 2026-12-23
slug: 'risk-categories-and-assessment'
hero: '/img/hero/acil-durum-karti.webp'
---

You've found your risks. Now you need to put them in order. They aren't all equally important, and nobody has the money or the time to deal with everything at once, whether you run a bakery or a bank. What you can't measure, you can't manage.

**Rule of thumb:** Your money and time run out. Risks don't. If you don't decide what comes first, you end up half-fixing everything.

## 47.1 Risk Categories

When you sort IT risks into groups, you notice the ones you missed. Some of these will only matter in a big company. Skip what doesn't fit you. The main groups are:

{{< accordion question="Budget risks" id="cat-budget" >}}
Not setting aside enough money for IT security. If you do security on the cheap, you leave serious gaps.
{{< /accordion >}}

{{< accordion question="Information security risks" id="cat-infosec" >}}
People who trick your staff, people inside who misuse their access, spies from a competitor, attackers from outside. Everyone has heard of this group, and everyone takes it too lightly.
{{< /accordion >}}

{{< accordion question="Operational risks" id="cat-operational" >}}
Risks that come from the way you work every day. An unhappy employee, a computer nobody looks after, a job nobody has written down how to do.
{{< /accordion >}}

{{< accordion question="Organizational risks" id="cat-organizational" >}}
Reorganizing, a new boss, nobody being sure who does what. Even a new head of security (CISO) who works differently is a risk.
{{< /accordion >}}

{{< accordion question="Regulatory risks" id="cat-regulatory" >}}
Not following rules such as the GDPR in the EU, the UK GDPR, KVKK in Turkey, or sector rules for finance and health. Systems that aren't updated when the law changes. If you serve customers in several countries, several sets of rules may apply at once.
{{< /accordion >}}

{{< accordion question="Resource risks" id="cat-resources" >}}
Chip shortages, too few skilled people, losing your best ones. You can't get the technology or the staff you need in time.
{{< /accordion >}}

{{< accordion question="Schedule risks" id="cat-schedule" >}}
Projects that run late. One late project holds up the next one, and the budget goes with it.
{{< /accordion >}}

{{< accordion question="Strategic risks" id="cat-strategic" >}}
Bad decisions that keep you from getting where you want to go. The world changes and you don't change with it.
{{< /accordion >}}

{{< accordion question="Supply chain risks" id="cat-supply-chain" >}}
Risks that come from software and services other people make. If something you rely on gets hacked, so do you.
{{< /accordion >}}

{{< accordion question="Technology risks" id="cat-technology" >}}
Old equipment and systems you can't modernize. Think of the old computer that still runs perfectly well but no longer gets updates.
{{< /accordion >}}

## 47.2 How to Identify Risks

These are the main methods for finding risks:

- **Vulnerability assessment:** You scan your systems with tools such as Nessus or OpenVAS. It shows where the weak points are, but doesn't try to break in through them. Plan it anyway: fragile or old systems can react badly to a scan.
- **Penetration testing:** You ask someone to try to break in, to prove that the weak points are real. The steps are reconnaissance, scanning, exploitation and reporting. Always with written authorization and an agreed scope.
- **Red teaming:** Breaking in the way a real attacker would. The team improvises and copies the methods real attackers use (called tactics, techniques and procedures, or TTPs).
- **Security assessment:** A thorough look at everything, using every source you have.
- **IT audits:** Audits run by GRC (governance, risk and compliance) teams.
- **SWOT analysis:** Strengths, weaknesses, opportunities and threats. It looks at the business as a whole.
- **Business impact analysis:** If this really happens, how badly does it hurt your work?

{{< alert level="warning" >}}
Risks don't live alone; one gives birth to the next. Moving to the cloud is an opportunity, but it brings staff training, loss of control, privacy and compliance questions along with it. When you assess a risk, ask: "Which other risks does this one trigger?"
{{< /alert >}}

## 47.3 Qualitative and Quantitative Assessment

There are two ways to assess a risk:

**Qualitative**

You estimate how likely something is and how much it would hurt, and look it up in a small table (a matrix). It's based on judgment, so two people may disagree, but it's easy to do.

**Risk Score = Likelihood × Impact**

Labels such as low, medium and high let you prioritize quickly. A simple matrix looks like this:

| Likelihood ↓ / Impact → | Low | Medium | High |
|-------------------------|-----|--------|------|
| **High** | Medium | High | Critical |
| **Medium** | Low | Medium | High |
| **Low** | Low | Low | Medium |

**Quantitative**

Here you use real numbers and formulas. It's less a matter of opinion but harder to do, and it's only as good as the numbers you put in. If the names below look scary, jump to the example. It's simple math. There are five numbers:

- **Asset value (AV):** What the thing is worth in money
- **Exposure factor (EF):** How much of that value you lose when it happens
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

Your expected annual loss is €4,000. If protection costs €8,000 a year, accepting the risk makes sense. If it costs €2,000 a year and removes most of the risk, protecting the server makes sense. Do the math before you decide, and remember to add what the formula leaves out: days when you can't work, lost data and legal trouble.
{{< /alert >}}

{{< dodont >}}
+ Go through every risk category so that none is missing
+ Use qualitative and quantitative methods together
+ Think about dependencies: one risk triggers others
- Don't believe technical tools alone can measure your risk
- Don't act before you've decided how much risk you can live with
{{< /dodont >}}

{{< scenario label="Scenario: Assessing a Move to the Cloud" >}}
Your company wants to move its data center to the cloud. You go through the groups one by one. Technology risk: are the current applications ready for the cloud? Regulatory risk: where will personal data be stored, and is there a valid basis for transferring it abroad under the GDPR, KVKK or both? Operational risk: the team has never run a cloud environment. Supply chain risk: what happens when the provider has an outage? Budget risk: what are the hidden costs? You put them in the matrix, and the ones that are most likely and hurt most come first. Then you do the numbers: what is the annual cost of risk after the move, and how does it compare with the current system? Now you're deciding with numbers in front of you, and your gut feeling can take a back seat.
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

## 47.4 Knowledge Check

{{< accordion question="Q3. A company pays barely more than the minimum wage. Instead of giving raises, it throws a lavish party at a luxury hotel. Which of these is NOT one of the risk categories this creates?" id="quiz-risk-category" >}}

a. Operational risk  
b. Resource risk  
c. Schedule risk  
d. **Tactical risk ✓**

Unhappy staff make mistakes (operational), good people leave (resource) and projects slip (schedule). "Tactical risk" isn't one of the categories in this chapter.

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
