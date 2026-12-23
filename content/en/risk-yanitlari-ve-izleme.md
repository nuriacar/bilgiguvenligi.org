---
title: 'Risk Responses and Monitoring'
description: 'The four risk responses, residual risk, the risk register, monitoring and control, why risk management fails, and cyber insurance.'
lastmod: 2026-12-23
slug: 'risk-responses-and-monitoring'
hero: '/img/hero/sss.webp'
---

You've found your risks and worked out how serious they are. Now what? Now you decide what to do about each one. You have four options, and if you pick the right one each time, your money goes a lot further.

**Rule of thumb:** If you treat every risk the same way, you waste money. You either spend too much or leave yourself wide open.

## 48.1 The Four Risk Responses

There are four things you can do when you face a risk:

- **Avoid:** Remove the source of the risk. Drain the swamp instead of swatting mosquitoes. For example, decide not to use a cloud service at all because it is too risky from a security or regulatory point of view.
- **Accept:** The score is low, so you do nothing. But know what you're agreeing to, and write it down: if it happens, you live with it.
- **Mitigate:** Make it less likely, or make it hurt less. For example, train everyone regularly and have someone test your systems by trying to break in.
- **Transfer:** Pass part of the risk to someone else. For example, buy insurance or hire a specialist firm to look after your security.

{{< alert level="info" >}}
Names differ slightly between standards. You may also see reduce, retain or share a risk. "Sharing" is a good word to remember: someone else can pay the bill, but you're still the one who answers to your customers and to regulators.
{{< /alert >}}

You don't have to pick just one. Mitigate first, insure what is left (transfer), and accept the smallest remainder. This is a combined risk response. Say your computers could be flooded: put them up off the floor (mitigate), insure the damage that could still happen (transfer) and live with the tiny chance that is left (accept).

## 48.2 Residual Risk

When you mitigate or transfer a risk, it doesn't go away completely. What's left over is called **residual risk**.

**Residual Risk = Initial Risk - Effect of Your Risk Response**

{{< alert level="warning" >}}
Don't assume a risk is gone because you took a precaution. There's always something left. What matters is that you can live with it, and that someone who has the right to decide has said yes to it.
{{< /alert >}}

## 48.3 The Risk Register

A risk register is a list of all your risks, where each one stands and what you're doing about it. You don't need special software. A spreadsheet is enough to start, and in a small shop so is a notebook.

The list keeps everything in one place, instead of in five different heads. If you have a board, it gets one table instead of email reports nobody reads. And you see the whole picture at a glance.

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

## 48.4 Monitoring and Control

Writing a risk down isn't enough. You also have to keep an eye on it. There are two ways to do that, and in a small business a fixed date in your calendar may be all you need:

**Ongoing monitoring**

- Part of your normal working day
- Staff meetings, operational reviews
- Risk committee meetings (monthly or quarterly)
- Watching a few warning signs, called key risk indicators (KRIs)

**Separate evaluation**

- Done at set times or when something big changes
- External review (third-party audit)
- Internal review (by your own team)
- Peer review (internal and external teams together)

**Monitoring tools**

- Risk register spreadsheets: entry level, no extra cost
- Data analytics and dashboards: generate a view automatically from your data sources
- Enterprise risk management software: expensive, with dashboards and analysis built in

## 48.5 Why Does It Fail?

You can set everything up well and it can still fail. The most common reasons:

- **No risk culture:** If people get into trouble for reporting a risk rather than for hiding one, they stay silent.
- **People who resist:** The "we have always done it this way" mindset. It can stop you before you even have a plan. That's a risk too, so put it on the list.
- **A boss who doesn't care:** If the people at the top don't care about cybersecurity, there's never any money for it. After something happens, the same people pay three times as much in three days.
- **Nobody was told:** If you don't share the plan, everyone does things their own way.
- **Not part of the big decisions:** If risk is something you only think about on the side, it never comes up when you make plans for the business. And new risks keep appearing.

{{< alert level="info" >}}
Many businesses start this and never finish it. The ones that keep going are better prepared when a crisis comes, and they come out ahead of their competitors.
{{< /alert >}}

{{< dodont >}}
+ Update the risk register regularly and follow up with the owners
+ Know your residual risk and keep it within acceptable limits
+ Get the people at the top to take part
- Don't write the risk register once and forget it
- Don't trust technology alone and forget the people and the way they work
- Don't wait until something has happened
{{< /dodont >}}

{{< scenario label="Scenario: An Insider and a Missing Response" >}}
An employee who is about to leave copies the customer database to a personal cloud account. By the time you notice, the risk has already become an issue. You open the risk register: "Insider threat, data exfiltration" is listed, but the response column is empty. The department head never revised the employee's access rights. Now you are managing a crisis: legal proceedings, a breach notification to the data protection authority, letters to customers. With the right response in place, access would have been closed on the last working day (mitigation) and bulk downloads would have raised an alert (monitoring). There's always residual risk, but choosing the right response prevents many crises before they start.
{{< /scenario >}}

{{< scenario label="Scenario: Accept or Mitigate?" >}}
Your organization runs an old HR system. Support has ended and it no longer gets updates. The vulnerability assessment finds critical flaws. The quantitative view: the system holds the records of 5,000 employees, a single incident would cost €200,000 and the yearly likelihood is 30%. ALE = €60,000. The fix, moving to a supported system, costs €150,000 once. Is accepting the risk cheaper? In the first two years, on paper, yes. But the fine and the claims that follow a personal data breach can go far beyond this figure. Under the GDPR, failing to secure personal data can cost up to €10 million or 2% of worldwide annual turnover, whichever is higher. KVKK in Turkey has its own administrative fines. So before you accept a risk, look past the price tag. Think about the law and about your name too.
{{< /scenario >}}

## 48.6 Knowledge Check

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

Insurance transfers the cost of a risk. It doesn't make the event less likely or less harmful. The other three reduce likelihood or impact.

{{< /accordion >}}

## 48.7 Cyber Insurance and Risk Transfer

When you "transfer" a risk, someone else pays, or pays part of it. The most common way is **cyber insurance**. Cover, exclusions and conditions differ a great deal between insurers and countries, so read the policy itself and not the brochure.

**What does cyber insurance cover?**

**First-party (your own losses):**

- The cost of dealing with a break-in (the specialists who help you, the investigation)
- The money you lose while your business stands still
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

Before the insurer says yes, it checks how good your security is (this is what underwriting means). If it's weak, you pay a lot or they turn you down. If it's strong, you pay less and get more cover. Typical questions:

- Does everyone have to use a second step at sign-in (MFA)?
- Do you keep backups offline?
- Do you have a plan for when something goes wrong?
- Do you train your staff regularly?
- Do you have tools that spot attacks and collect logs (EDR and SIEM)?

Answer truthfully. If you claim a control you don't have, the insurer may refuse to pay when it matters. Filling in the application is a bit like taking a security exam: you only get a good grade if your security is good.

**When a breach happens:**

You may have to work with the incident response firm named in the policy. Tell the insurer right away, because they may not pay for things they didn't approve first. Keep everything in writing and note down any delays. If your email may be compromised, use another channel.

{{< alert level="info" >}}
Cyber insurance doesn't protect you from an attack. It only softens the bill. It isn't enough on its own: you still need an incident response plan, backups and training. An insurer may refuse to pay and say you were careless, so keep good records of what you did.
{{< /alert >}}

## Related Chapters

- [Risk Fundamentals](/en/risk-fundamentals/)
- [Risk Categories and Assessment](/en/risk-categories-and-assessment/)
- [Data Protection (GDPR and KVKK): Technical Measures](/en/data-protection-technical-measures/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Enterprise Control Cards](/en/enterprise-control-cards/)
