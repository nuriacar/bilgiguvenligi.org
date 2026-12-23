---
title: 'Threat Modeling in Practice'
description: 'Free threat modeling tools, a two-hour session for a team of five, and the ground rules that make it work.'
lastmod: 2026-12-23
slug: 'threat-modeling-in-practice'
hero: '/img/hero/kontrol-kartlari.webp'
---

You have learned the theory: STRIDE, PASTA, SDL. How do you put it to work tomorrow? Threat modeling doesn't take expensive tools or a project that runs for months. Five people, two hours, one room, pen and paper. That's all.

**Rule of thumb:** A simple start with pen and paper beats never doing it at all. What matters is that you begin.

## 52.1 Free Tools

You don't need special software to model threats. But digital tools help if you want a result that lasts.

{{< checklist title="Getting Started" >}}
- Microsoft Threat Modeling Tool: automatic STRIDE analysis, Windows only
- IriusRisk Community Edition: automated, easy, web-based; the free edition limits the number of threat models
- Draw.io or Lucidchart: quick data flow diagrams (Draw.io is free, Lucidchart has a limited free plan)
{{< /checklist >}}

{{< checklist title="Professional Level" >}}
- OWASP Threat Dragon: visual, open source; supports methods such as STRIDE, LINDDUN and CIA
- CAIRIS: open source with academic roots; models risks, requirements and data flows
- OWASP pytm: threat models written as Python code, which fits into a CI/CD pipeline
{{< /checklist >}}

{{< alert level="tip" >}}
Our suggestion: IriusRisk to begin with (automated, easy), OWASP Threat Dragon for professional use (flexible, open source). A threat model describes your weak spots in detail, so before you use an online tool, check where the data is stored and who can see it.
{{< /alert >}}

## 52.2 A Two-Hour Working Session

With a team of five you can produce a concrete, measurable threat model in two hours.

**Who should be there?**

- **Moderator:** A security specialist who runs the session
- **System architect:** Draws the skeleton of the system
- **Software architect or developer:** Knows the code in depth
- **Business analyst:** Thinks about the money and the customer
- **Tester:** Looks for the places where things break

**Timetable:**

| Minutes | Activity | What happens? |
|---------|----------|---------------|
| 0-15 | Set the goal | "What scares us most?" For example, identity theft |
| 15-45 | System diagram | The system architect draws the flow. Where is the sensitive data? |
| 45-75 | STRIDE analysis | Threats are listed in the six categories |
| 75-105 | Ranking the risks | Prioritize by attacker and business impact, as in PASTA. Pick the most critical threats |
| 105-120 | Solutions | Every critical threat gets a solution, an owner and a date |

{{< alert level="warning" >}}
At the end of the session, every solution must have an owner and a due date. An action nobody follows up on isn't an action. If you can't measure it, it doesn't exist.
{{< /alert >}}

## 52.3 Ground Rules

Four rules decide whether the session succeeds:

- **Ideas, not criticism:** A brainstorm isn't a courtroom. A question that sounds silly can uncover a serious problem that nobody else has thought of.
- **Human language, not jargon:** Instead of "SQL injection," say "someone could steal the database by typing malicious code into a form." Everyone should understand.
- **No stress:** Finish each stage five minutes early and use the time for a coffee. Nobody brainstorms well under pressure.
- **Use the tools actively:** Put Threat Dragon on the shared screen. One person draws, everyone contributes.

{{< dodont >}}
+ Start with two-hour sessions and a team of five
+ Give everyone a clear role: moderator, architect, developer, business analyst, tester
+ Assign an owner and a date to every solution at the end of the session
+ Apply the no-criticism rule; write down every idea
- Don't do threat modeling alone
- Don't let criticism take over the session and choke off ideas
- Don't end the session without an owner for every solution
- Don't shut out the business analyst and decision makers with technical jargon
{{< /dodont >}}

{{< scenario label="Scenario: The First Session" >}}
A team of five meets in a conference room. The goal is a threat model of the customer sign-in system. For the first 15 minutes everyone answers the question "What scares us most?" The system architect sketches the data flow on the whiteboard, and the developer marks the points where input comes in from outside. The STRIDE analysis brings up two risks at the sign-in endpoint: spoofing and denial of service. By the end, both critical threats have an owner and a due date two weeks away. The first session wasn't perfect. But now there is a starting point, a diagram on paper and actions that belong to someone.
{{< /scenario >}}

{{< accordion question="How often should I repeat threat modeling?" id="tm-frequency" >}}
Always after a significant change to the system: when a new feature is added, when an outside dependency (a third-party API, a library) comes into play, when the architecture changes or after a major security incident. Don't let the model sit around as a static document. A review every three months is a good routine to start with.
{{< /accordion >}}

{{< accordion question="Who has to be in a threat modeling session?" id="tm-participants" >}}
At the very least, someone who knows the system (the architect), someone who writes the code (a developer), someone who represents the people who use it (a business analyst) and a moderator to run the session. A security specialist alone in a closed room can't produce a good threat model, because they can't fully know the business logic and how the system is really used. Different points of view are the foundation of the session.
{{< /accordion >}}

## Related Chapters

- [STRIDE and PASTA](/en/stride-and-pasta/)
- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Enterprise Control Cards](/en/enterprise-control-cards/)
