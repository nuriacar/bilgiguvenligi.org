---
title: 'Risk Responses and Monitoring'
description: 'The four risk responses, residual risk, the risk register, monitoring and control, why risk management fails, and cyber insurance.'
slug: 'risk-responses-and-monitoring'
hero: '/img/hero/sss.webp'
---

You have identified your risks and assessed them. Now what? This is the moment to decide how you will meet each one. You have four options, and choosing the right one for each risk is how you get the most out of limited resources.

**Rule of thumb:** If you answer every risk the same way, you waste resources. Without a sense of proportion you either spend too much or stay too exposed.

## 46.1 The Four Risk Responses

There are four things you can do when you face a risk:

- **Avoid:** Remove the source of the risk. Drain the swamp instead of swatting mosquitoes. For example, decide not to use a cloud service at all because it is too risky from a security or regulatory point of view.
- **Accept:** Take no action on a risk with a low score. You need to know, and record, that you are accepting the consequences if it happens.
- **Mitigate:** Reduce the impact or the likelihood. Regular security training for all staff and penetration tests are examples.
- **Transfer:** Pass part of the risk to a third party. Buying insurance or outsourcing security to a specialist firm are examples.

{{< alert level="info" >}}
Names differ slightly between standards. You may also see reduce, retain or share a risk. "Sharing" is a good word to remember: you can transfer the cost, but accountability to your customers and to regulators stays with you.
{{< /alert >}}

You don't have to pick just one. Mitigate first, insure what is left (transfer), and accept the smallest remainder. This is a combined risk response. For example, to deal with flood risk in a data center: install the equipment above floor level (mitigate), insure the remaining damage (transfer) and live with the tiny probability that is left (accept).

## 46.2 Residual Risk

When you mitigate or transfer a risk, it doesn't disappear completely. What remains is called **residual risk**.

**Residual Risk = Initial Risk - Effect of Your Risk Response**

{{< alert level="warning" >}}
Don't assume a risk is gone because you took a precaution. There is always residual risk. What matters is that it stays at an acceptable level and that someone with the authority to do so has accepted it.
{{< /alert >}}

## 46.3 The Risk Register

A risk register is the place where all risks, their status and the countermeasures are recorded. You don't need special software; a spreadsheet is enough to start.

The register keeps the information in one place. It brings together knowledge scattered across teams. It gives the board a single table instead of email reports nobody reads. It lets you see the whole picture on one screen.

A good risk register contains:

{{< checklist title="What Goes into the Risk Register" >}}
- Description and category of the risk
- Likelihood and impact assessment
- Risk score (priority)
- Chosen response (avoid, accept, mitigate, transfer)
- Responsible person and department
- Status (open, closed, being monitored)
- Residual risk and who accepted it
- Target closing date
{{< /checklist >}}

A single entry might look like this:

| Field | Example |
|-------|---------|
| Risk | Departing employee copies customer data |
| Category | Information security |
| Likelihood / Impact | Medium / High |
| Response | Mitigate: close access on the last working day, monitor bulk downloads |
| Owner | Head of HR, with IT operations |
| Status / Target date | Open / end of the quarter |

Protect the register itself. A list of your unresolved weaknesses is exactly what an attacker would like to read.

## 46.4 Monitoring and Control

Adding a risk to the register is not enough. You need monitoring and control. There are two basic approaches:

**Ongoing monitoring**

- Part of routine business operations
- Staff meetings, operational reviews
- Risk committee meetings (monthly or quarterly)
- Tracking key risk indicators (KRIs)

**Separate evaluation**

- Done at set times or when the structure changes
- External review (third-party audit)
- Internal review (by your own team)
- Peer review (internal and external teams together)

**Monitoring tools**

- Risk register spreadsheets: entry level, no extra cost
- Data analytics and dashboards: generate a view automatically from your data sources
- Enterprise risk management software: expensive, with dashboards and analysis built in

## 46.5 Why Does It Fail?

Risk management can fail even when it is well designed. The most common reasons:

- **No risk culture:** If people get into trouble for reporting a risk rather than for hiding one, they stay silent.
- **People who resist:** The "we have always done it this way" mindset. It can block you before you have a plan. Resistance of this kind is a risk in its own right, so put it in the register.
- **Indifferent leadership:** If the board doesn't care about cybersecurity, budget and resources never arrive. After the incident, the same board pays three times as much in three days.
- **Lack of communication:** If the risk management plan isn't shared, every department goes its own way.
- **Not part of the strategy:** If risk management sits off to the side as a separate process, it never merges with business strategy. New risks keep forming.

{{< alert level="info" >}}
Many organizations start risk management and never carry it through. Those that keep the process running enter a crisis better prepared and come out ahead of their competitors.
{{< /alert >}}

{{< dodont >}}
+ Update the risk register regularly and follow up with the owners
+ Know your residual risk and keep it within acceptable limits
+ Make senior management part of the risk culture
- Don't write the risk register once and forget it
- Don't rely on technical measures alone and skip processes and people
- Don't leave precautions until after the incident
{{< /dodont >}}

{{< scenario label="Scenario: An Insider and a Missing Response" >}}
An employee who is about to leave copies the customer database to a personal cloud account. By the time you notice, the risk has already become an issue. You open the risk register: "Insider threat, data exfiltration" is listed, but the response column is empty. The department head never revised the employee's access rights. Now you are managing a crisis: legal proceedings, a breach notification to the data protection authority, letters to customers. With the right response in place, access would have been closed on the last working day (mitigation) and bulk downloads would have raised an alert (monitoring). There is always residual risk, but choosing the right response prevents many crises before they start.
{{< /scenario >}}

{{< scenario label="Scenario: Accept or Mitigate?" >}}
Your organization runs an old HR system. Support has ended and it no longer gets updates. The vulnerability assessment finds critical flaws. The quantitative view: the system holds the records of 5,000 employees, a single incident would cost €200,000 and the yearly likelihood is 30%. ALE = €60,000. The fix, moving to a supported system, costs €150,000 once. Is accepting the risk cheaper? In the first two years, on paper, yes. But the fine and the claims that follow a personal data breach can go far beyond this figure. Under the GDPR, failing to secure personal data can cost up to €10 million or 2% of worldwide annual turnover, whichever is higher. KVKK in Turkey has its own administrative fines. A decision to accept a risk must look at the legal and reputational impact as well as the price tag.
{{< /scenario >}}

## 46.6 Knowledge Check

{{< accordion question="Q6. Which of these is time-consuming, expensive and embarrassing?" id="quiz-crisis-management" >}}

a. Risk management  
b. **Crisis management ✓**  
c. Time management  
d. Reading the manual first

{{< /accordion >}}

{{< accordion question="Q7. Which of these is NOT risk mitigation?" id="quiz-mitigation" >}}

a. **Buying an insurance policy ✓**  
b. Installing a smoke detector  
c. Leaving a spare key with a trusted neighbor  
d. Turning on MFA for all employees

Insurance transfers the cost of a risk. It does not make the event less likely or less harmful. The other three reduce likelihood or impact.

{{< /accordion >}}

## 46.7 Cyber Insurance and Risk Transfer

"Transferring" a risk means shifting the financial burden to a third party. The most common tool is **cyber insurance**. Cover, exclusions and conditions differ a great deal between insurers and countries, so read the policy itself and not the brochure.

**What does cyber insurance cover?**

**First-party (your own losses):**

- Response costs after a breach (incident response firm, forensics)
- Loss from business interruption
- Cost of restoring data
- Cost of notifying customers, where the law requires it (for example under the GDPR or KVKK)

**Third-party (other people's losses):**

- Lawsuits from customers
- Regulatory fines (GDPR, KVKK and others): whether they are covered, or can be insured at all, depends on the policy and on national law. Always ask
- Contractual damages

**What is usually not covered?**

- Vulnerabilities you already knew about
- War and terrorism
- Ransom payments (some policies pay, some don't)
- Loss of cryptocurrency
- Deliberate acts by insiders

**The underwriting process:**

Before issuing a policy, the insurer assesses your security maturity. If it is weak, the policy is expensive or refused. If it is strong, the premium is lower and the cover is wider. Typical questions:

- Is MFA mandatory?
- Are backups kept offline?
- Do you have an incident response plan?
- Is staff training regular?
- Are EDR and SIEM in place?

Answer truthfully. If you claim a control you don't have, the insurer may refuse to pay when it matters. In this sense the insurance application doubles as a security audit: a good grade requires good security.

**When a breach happens:**

You may have to work with the incident response firm named in the policy. Notify the insurer immediately, because costs that were not approved in advance may not be reimbursed. Keep all communication in writing and record any delays. If your email may be compromised, use another channel.

{{< alert level="info" >}}
Cyber insurance is not security. It limits the financial damage. It is not enough on its own and belongs alongside an incident response plan, backups and training. An insurer may refuse to pay on the grounds that you were negligent, which is why good documentation is essential.
{{< /alert >}}

## Related Chapters

- [Risk Fundamentals](/en/risk-fundamentals/)
- [Risk Categories and Assessment](/en/risk-categories-and-assessment/)
- [Data Protection (GDPR and KVKK): Technical Measures](/en/data-protection-technical-measures/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Enterprise Control Cards](/en/enterprise-control-cards/)
