---
title: 'Shadow IT'
description: 'What shadow IT is, why it appears, which security risks it carries and how to manage it, including BYOD, AI tools and threat modeling with STRIDE and PASTA.'
slug: 'shadow-it'
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

Employees are using solutions of their own, and the IT department knows nothing about it. An app they downloaded, a cloud service they found, a USB Wi-Fi adapter they plugged in. This is called shadow IT. Most organizations have it, and most don't know they do.

**Example:** An office computer that stores fingerprint records is kept off the internet on purpose. A clerk plugs a USB Wi-Fi adapter into it to listen to music on YouTube. That is shadow IT in one picture.

**Rule of thumb:** You can't get rid of shadow IT completely. But ignoring it is an open invitation to a Trojan horse.

## 51.1 What Is Shadow IT?

Shadow IT is any technology, tool or service that employees buy or use without the knowledge or approval of the IT department. Because these solutions bypass official policy, they carry security risks and work against the organization's IT strategy.

{{< scenario label="Scenario: The Company Phone" >}}
You give an employee a company phone. That evening he installs a cheap game on it to keep his kids entertained. The game turns out to be a data-stealing tool that talks to a server on the other side of the world. When he walks into the office the next morning and joins the corporate network, the Trojan horse walks in with him.
{{< /scenario >}}

Shadow IT is more common than you think. Some examples:

**Examples of Shadow IT**

- The boss's child visits the office and, to stave off boredom, the tablet is connected to the company network
- The owner of a cybersecurity company buys an aimbot for an online game from a shady forum, installs it on his work computer and plays all day
- A remote employee installs an auto-clicker extension to fool the activity monitoring software
- The IT department runs a secret network of its own with no rules and no limits (the "IT darknet")
- A financial analyst pastes the accounts into an AI chatbot and types "summarize this for the board"
- An HR specialist gives an AI tool the performance reviews of 50 employees (name, salary, comments) and asks for a summary
- A developer pastes proprietary source code to find a bug; the code may end up in training data
- An employee allows an AI agent in a browser extension to read company email

## 51.2 Why Does It Appear?

- Official processes are inadequate or too complicated
- Employees are trying to get their work done faster
- The tools IT provides don't meet the need
- A "just get it done, I don't care how" attitude

There is a good side to it: people who find their own solutions can be more productive. But those solutions have to meet the organization's security standards. Treat shadow IT as feedback, too. It shows you exactly where the official tools fall short.

## 51.3 Security Risks

- **Data breach:** Apps that don't comply with official policy can open sensitive data to malicious access.
- **Malware:** Cracked software or a free app downloaded by an employee can infect the corporate network.
- **Loss of visibility:** IT doesn't know which data is where. Where does it go, who has access, which cloud is it in? None of it is under control.
- **Compliance violations:** Data covered by the GDPR, KVKK or other privacy laws is processed on systems nobody approved.
- **Orphaned accounts:** When the employee leaves, nobody closes an account that nobody knew about.

## 51.4 The BYOD Connection

BYOD (bring your own device) is a close relative of shadow IT. When employees use personal devices for work, official IT policies can be bypassed.

{{< alert level="warning" >}}
When a personal device joins the company network, every risk on that device comes with it. Connecting a child's tablet to the corporate Wi-Fi means inviting in whatever malware was hiding in the games downloaded at home. Give guests and personal devices a separate network.
{{< /alert >}}

## 51.5 AI Tools

AI tools have slipped quietly into the workflow. They summarize reports, analyze spreadsheets, interpret contracts, debug code and format patient files. Productivity goes up, and that is a good thing. But every time, company data may be copied to a server that belongs to someone else. Without notice. Without permission. Without masking.

{{< scenario label="Scenario: Finance and the Quarterly Report" >}}
Your financial analyst pastes the quarterly accounts into an AI chatbot and writes "summarize this for the board." Revenue figures, expenses, salaries, customer contracts, all in a single prompt. The data is now stored on the provider's servers and may even help train a future model. A data protection violation? Very likely, because personal data went to a provider without a legal basis, a contract or anyone's approval. Who knows about it? Nobody. The analyst is just pleased to have finished early.
{{< /scenario >}}

{{< scenario label="Scenario: Healthcare and Patient Files" >}}
A private hospital employee pastes the day's 40 patient files (ID number, diagnosis, prescription, doctor's notes) into an AI tool to format a report. "Two hours by hand, five minutes with AI." The health data of 40 people now sits on somebody else's server. Getting it back is very hard. Hospital management has no idea. The patients have even less.
{{< /scenario >}}

These are the kinds of things that happen in everyday work:

**AI Usage Patterns That Shouldn't Happen**

- A financial analyst pastes the accounts and asks for an executive summary
- An HR specialist has an AI tool summarize performance reviews (name, salary, disciplinary record)
- A lawyer pastes a contract covered by client confidentiality to have the clauses analyzed
- A healthcare worker gives an AI tool patient files (identity, diagnosis, medication) to format a report
- A developer pastes proprietary source code to look for bugs
- A sales representative pastes the customer list (phone, email, purchase history) to get an email template
- A project manager has an AI tool draw up a roadmap from an unannounced product plan
- An accountant asks an AI tool to check the company's tax return and loan details
- An employee pastes an error log, and the log contains an API key and a token
- A translator pastes a confidential internal document and types "translate" without reading what is in it
- A manager uploads the file of a key employee who wants to leave and asks "How do I persuade her to stay?"
- An intern pastes a page from the company wiki, and the page contains details of a secret project
- A marketing specialist pastes customer survey results for a trend analysis
- An IT administrator pastes a server configuration file that contains password hashes
- An employee gives a screenshot to a vision AI, and customer details are visible in it
- An employee gives an AI agent access to company accounts, and nobody knows what it collects or where it sends it
- AI tools are blocked on company computers, so an employee photographs the screen with a personal phone and uploads the picture
- Someone silently switches on an AI extension in a meeting; it listens and summarizes, and no participant has agreed to it
- A defense contractor's employee gives classified design drawings to an AI tool and asks it to optimize them

{{< scenario label="Scenario: The Classified Meeting" >}}
A meeting with restricted attendance. One participant switches on an AI browser extension "to take better notes." The extension transcribes the whole conversation, summarizes it and sends it to a server. What was discussed? Shared intelligence, strategic decisions, confidential negotiations, state secrets. Nobody was asked for consent; nobody even noticed the extension. The data is now on an AI provider's server. In which country? Who can access it? Unknown.
{{< /scenario >}}

{{< alert level="critical" >}}
This goes beyond data protection. A browser extension can carry the full content of a classified meeting to a foreign server within seconds. State secrets, international agreements, strategic decisions, all in one prompt. It can't be undone. In a sensitive meeting, laptops and phones stay outside the room.
{{< /alert >}}

Why do people do this? Not because they mean harm:

- "The AI is smart, so it must keep my data safe" (a fallacy)
- "It's a free tool, what harm can it do?"
- "Nobody reads my prompts"
- "Why would anyone track me? I have nothing to hide!"
- "I only pasted it once"
- "I gave it the API key and it works, so what?"
- They never read the data before pasting it
- They give an AI agent access to company systems "just to try it out"

{{< alert level="warning" >}}
Someone who says "I have nothing to hide" thinks this is about them. Your own life may well hold no secrets worth stealing. The data you pass along is another matter: customer identities, patient files, financial statements, contracts. It isn't about you. It is about your company, your customers and your patients.
{{< /alert >}}

**Personal data, or PII (personally identifiable information):** Information that identifies a person. Name, national ID or Social Security number, phone, address, email, health record, financial situation, fingerprint. The legal term in the GDPR and KVKK is "personal data," and it is broader than many people expect: it also covers information that identifies someone only indirectly. Employees may not know this, but the moment they paste the data, all of it is gone.

{{< alert level="critical" >}}
The employee thinks "there's no personal data in here" and pastes the document. But there is a name in it, a salary, a comment, a medical note. They paste without reading. Once the data is in, it is no longer under your control.
{{< /alert >}}

**The risks:**

- **Data leak:** What you paste goes to the AI provider's servers. How long it stays there is decided by the provider and the plan you use, not by you.
- **Exposure of personal data:** Customer, patient and employee data is sent without protection. That can violate the GDPR, KVKK and similar laws, and health data gets extra protection under both.
- **Training data:** Some AI tools, especially on consumer plans, may use input for training. Your data could resurface in the answer to someone else's question. Check the setting and the contract.
- **Loss of intellectual property:** Source code, design files and proprietary algorithms leak the moment they are pasted.
- **No undo:** Once data has gone in, you can never be sure you have removed it completely.
- **Cross-border transfer:** Personal data is sent to servers abroad without a valid basis. The table below shows what the law asks for.
- **AI agents:** Autonomous agents connect to company systems. What are they collecting, who are they sending it to, with what permissions? Nobody knows. The employee was "just trying it out," and the agent began reading documents and reaching systems the employee never looked at.

| Sending personal data abroad | GDPR (EU/EEA) | KVKK (Turkey) |
|---|---|---|
| **Where it is regulated** | Chapter V (Articles 44 to 50) | Article 9 |
| **First option** | An adequacy decision for the destination | An adequacy decision for the destination |
| **Second option** | Appropriate safeguards, such as the European Commission's standard contractual clauses or binding corporate rules | Appropriate safeguards, such as the Board's standard contract (to be reported to the Authority within five business days of signing) or binding corporate rules |
| **Explicit consent** | Only an exception for specific situations (Article 49) | Only for occasional, incidental transfers |

{{< alert level="warning" >}}
An employee gives an AI browser extension permission to "read and summarize my company email." The extension sends every message to a server. Which server? Which country? Which retention policy? The employee never thinks about it. "It works, doesn't it?"
{{< /alert >}}

What to do before you send data to an AI tool:

- **Mask it:** Replace personal data with fake data. "Alex B." instead of the real name, "XXX" instead of the real ID number. The AI can still do its job and the data stays protected.
- **Anonymize it:** Remove everything that could identify a person. Name, ID number, phone, address. Leave only the content. Be careful: a rare job title or a date can be enough to recognize someone.
- **Redact it:** Black out the sensitive parts of the document so that the AI sees only the rest. Make sure the text is really removed and not just covered by a black box.
- **Sanitize it:** Clean the data. Personal data, IP addresses, passwords, API keys, tokens. None of it should remain.

{{< alert level="tip" >}}
Read the document once before you send it to an AI tool. Is there a name in it? An ID number? Customer information? If so, mask it, anonymize it or redact it. If you can't, don't send it.
{{< /alert >}}

## 51.6 Threat Modeling Shadow IT with STRIDE

Let's apply STRIDE to shadow IT:

- **Spoofing:** An unofficial mail server set up by an employee is used to send fake emails that look trustworthy inside the company.
- **Tampering:** An employee installs cracked software and unknowingly alters the system.
- **Repudiation:** Things agreed in an unofficial messaging app can be denied, because there is no official record.
- **Information Disclosure:** Sensitive information leaks through an unofficial screenshot-sharing tool.
- **Denial of Service:** An unofficial network setup, such as a rogue router, can bring down the corporate network.
- **Elevation of Privilege:** An unofficial tool running with too many rights becomes a stepping stone to higher privileges.

## 51.7 Shadow IT with PASTA

Now let's apply the thinking behind PASTA. The scenario is a phishing attack aimed at the company's executives, known as whaling.

- **Attack scenario:** Fake emails are sent to the company through the unofficial mail server an employee set up.
- **Threat tree:** The phishing targets executives first. Through the executive's identity, a fake payment request goes to the bank.
- **Ranking the attacks:** Whaling is the most destructive scenario. If the order comes from an executive, junior staff carry it out without asking.
- **Weakness:** Executives believe "nobody would attack me" and take the bait more easily.
- **Risk assessment:** Fake payment request → financial loss + operational disruption + legal penalties.
- **Countermeasure:** Regular security awareness training at every level, executives above all, and a rule that every unusual payment request is confirmed by a phone call to a known number.

{{< alert level="tip" >}}
STRIDE finds the threats. PASTA plays the attack scenario through from beginning to end. Together they reveal the real risk of shadow IT.
{{< /alert >}}

## 51.8 Management Strategies

You can't eliminate shadow IT, but you can manage it:

- **Identify and monitor:** Build an inventory of all IT assets in the organization. Use monitoring to detect shadow IT, and tell employees that you monitor and why. Many countries regulate workplace monitoring.
- **Policy and training:** Set clear IT policies. Explain the risks of shadow IT to employees. Make it easy to report a tool to IT without fear of punishment.
- **Detect and block:** Use technical controls that block access to unauthorized applications.
- **Security assessment:** Review the shadow IT you find at regular intervals.
- **Offer alternatives:** Provide official IT solutions that meet people's needs, including an approved AI tool with a proper contract. Where there is no unmet need, there is no shadow IT.
- **Cooperation:** Build a culture of open communication between IT and other departments.

{{< dodont >}}
+ Keep the asset inventory up to date and know what is being used
+ Offer official solutions for what employees need
+ Explain the risks of shadow IT in training
- Don't say "just get it done, I don't care how"
- Don't ban shadow IT without offering an alternative
- Don't let personal devices onto the corporate network unchecked
{{< /dodont >}}

## 51.9 Knowledge Check

{{< accordion question="Q13. Which of these counts as shadow IT?" id="quiz-shadow-it" >}}

a. The boss's child is bored at the office, so the tablet is connected to the company network.  
b. A boss who loves online shooters buys an aimbot from a shady website and installs it on the company laptop.  
c. A remote employee installs an auto-click and auto-fill browser extension to get around the tracking software and look busy.  
d. The IT darknet: a private network with no rules and no limits that the IT department built for its own comfort, outside the company's official network and tools.  
e. **All of the above ✓**

{{< /accordion >}}

## Related Chapters

- [Risk Fundamentals](/en/risk-fundamentals/)
- [STRIDE and PASTA](/en/stride-and-pasta/)
- [Data Protection (GDPR and KVKK): Technical Measures](/en/data-protection-technical-measures/)
- [Data Protection (GDPR and KVKK): Organizational Measures](/en/data-protection-organizational-measures/)
- [Device Security](/en/device-security/)
- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
