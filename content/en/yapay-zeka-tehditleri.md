---
title: 'AI Threats'
description: 'AI-written phishing, voice cloning scams, leaking data into chatbots, AI-powered social engineering, and how to defend yourself.'
slug: 'ai-threats'
hero: '/img/hero/obje-maske.webp'
---

Your phone rings. The screen shows your son's number. "Dad, I'm in trouble. I owe someone money, and if I don't pay right now this is going to get bad." It is your son's voice exactly: the same tone, the same accent. In a panic, you send the money. Later you call your son, and he is fine. That was never his voice. AI had copied it from a short recording.

This is no longer science fiction. Artificial intelligence (AI) makes our lives easier, and it gives attackers tools they never had before. Deepfake videos, cloned voices and automated phishing messages can all be produced within minutes.

AI threats fall into two groups: (1) attacks made stronger by AI, such as personalized phishing, voice and video cloning and automated social engineering, and (2) data you leak yourself while using AI tools, for example by pasting confidential code or a password into ChatGPT. The basic defense is the same for both: be skeptical, verify, and don't give confidential data to an AI.

## 15.1 Attacks Made Stronger by AI

### Voice Cloning Scams

A few seconds of audio can be enough to copy a person's voice convincingly. Social media videos, podcasts and speeches are all source material. The attacker uses the copy to call your family, friends or workplace and ask for money, information or access. Caller ID proves nothing either, because the number on the screen can be faked.

**Example scenario:** Your "lawyer" is on the phone and urgently needs a payment. You know the voice. But it was cloned from a video your lawyer posted online.

**Real case:** In 2024 it emerged that an employee at the Hong Kong office of the engineering firm Arup had sent about 25 million US dollars to fraudsters. On a video call, the employee believed they were seeing the company's chief financial officer and other colleagues. All of them were deepfakes.

{{< alert level="warning" >}}
Voice cloning is no longer high technology. Easily available tools can do it in minutes. Hearing a familiar voice on the phone does not prove who is calling.
{{< /alert >}}

### Personalized Phishing Written by AI

Scammers used to send the same badly written email to thousands of people. Now an attacker can have a tool read your social media, your job title on LinkedIn, your latest post on X and your project on GitHub, and then write a flawless email just for you, in your own language.

Old phishing: "Dear customer, please update your account informations..."

New AI phishing: "Hi Daniel, following up on yesterday's call about the GDPR project: attached is the draft backup policy you mentioned. Could you take a look before noon? Thanks, [your manager's name]"

The second one is far more likely to be opened. Bad spelling used to give scams away. Don't count on that anymore.

### Automated Social Engineering Bots

AI chatbots can write to you for hours without getting tired. In a romance scam, a bot can chat with you for months and win your trust. A so-called investment advisor bot can lure you into a crypto scam with promises of high returns. A human scammer could manage only a handful of victims at a time. With AI, one operation can run conversations with thousands.

## 15.2 Leaking Data While Using AI Tools

The second threat is quieter: you give confidential data away yourself.

{{< scenario label="Scenario: You Pasted Code into a Chatbot" >}}
You are working on your company's internal credit system. To track down a bug, you copy 200 lines of Python, including the database connection string, API keys and the structure of the customer tables, and paste them into ChatGPT: "Why doesn't this work?" The code is now on another company's servers. In 2023 Samsung found that employees had put internal source code into ChatGPT, and it restricted the use of such tools at work.
{{< /scenario >}}

It is not only about code:
- Pasting a customer list into Claude to "analyze" it
- Giving Gemini personal data protected by GDPR or KVKK to "clean up"
- Sending strategy documents to an AI for a "quick summary"
- Uploading a patient's hospital records in search of a diagnosis

Each of these can be a data leak, and where other people's personal data is involved, it may also break data protection law. Don't send confidential data to an AI tool before you know what happens to it there.

**Check the settings:** Some consumer chatbots may use your conversations to train their models unless you opt out. In ChatGPT, for example, the switch is under Settings > Data Controls. Look for something similar in whichever tool you use. Opting out of training does not mean the conversation is never stored.

## 15.3 Deepfakes and Generated Content

Video deepfakes have their own chapter: [Deepfakes](/en/deepfakes/). Here we look at other kinds of AI-generated content:

- **Photos:** Invented faces used as profile pictures, forged identity documents
- **Articles:** Fake news sites filled automatically to earn ad money or spread disinformation
- **Audio:** Fake phone recordings presented as "proof"
- **Reviews:** Thousands of fake ratings that push a product up or drag a competitor down

For the effect of such content on society, see [Disinformation](/en/disinformation/) and [Information Warfare, Influence Operations and Public Defense](/en/information-warfare/).

## 15.4 How to Defend Yourself

{{< dodont >}}
+ **Verify calls:** When someone you know asks for money or information, hang up and call them on the number in your contacts
+ **Agree on a safe word:** Choose a private word with your family for emergencies, and ask for it before you send money
+ **Clean the text before you give it to an AI:** Take out names, passwords, API keys and customer details
+ **Be skeptical:** A beautifully written, personal email may have been written by AI. Check the sender through another channel
+ **Look at where content comes from:** Some AI tools attach signed information about the origin of an image or video (the C2PA standard). It can be removed, so its absence does not prove that something is real
+ **Have a policy at work:** The company should state in writing which data may go into AI tools
- Don't act on a request for money because you recognize the voice
- Don't paste company code, customer data, passwords, API keys or confidential documents into ChatGPT, Claude or Gemini for a "quick fix"
- Don't reply to a job offer on LinkedIn that seems made just for you before you check it
- Don't accept an audio or video "proof" as real without checking it
- Don't think "this is so well written, it must be real". AI writes perfectly
{{< /dodont >}}

{{< checklist title="AI Threats Checklist" >}}
- I have agreed on a safe word with my family
- When a caller asks for money or information, I hang up and call back on a saved number
- I don't send company code, passwords or customer data to tools such as ChatGPT, Claude or Gemini
- I have checked the training and privacy settings of the AI tools I use
- I verify the sender even when an email is personal
- My workplace has a policy on using AI
- I question where AI-generated content comes from
- Hearing a familiar voice is not enough proof for me
- I don't upload confidential documents to AI summary tools
{{< /checklist >}}

**Think of it this way:** Picture a scam factory. A scammer used to be able to call ten people a day, often in clumsy language. Now that factory has 10,000 AI workers. Each speaks your language perfectly, has read every victim's social media in advance, can copy a voice and can chat for hours. You are one of its targets.

But the factory has a weak point: you can check through another channel. If someone calls and says "I'm your lawyer", hang up and dial the number you already have for your lawyer. The game is over.

{{< accordion question="How can I tell a cloned voice from a real one?" id="spot-cloned-voice" >}}
You can't do it reliably by ear. Current tools can imitate breathing, pauses and emphasis. Don't trust a voice because it sounds natural. When in doubt: (1) Hang up and call the person on a number you know, or check in person. (2) Ask for something only the two of you know and that is not on social media ("What did we eat last week?"). (3) Agree on a safe word with your family in advance, and ask for it whenever someone urgently wants money.
{{< /accordion >}}

{{< accordion question="What can I safely share with an AI chatbot?" id="safe-data-for-ai" >}}
A simple rule: if you would not publish it, don't give it to an AI. General questions, open source projects and texts without personal details are fine. Company code, customer data, passwords, API keys, strategy documents and personal data covered by laws such as GDPR or KVKK are not. For work, follow your company's AI policy. Business plans often promise not to train on your data, but read the contract and the policy before you send anything confidential.
{{< /accordion >}}

{{< accordion question="I fell for an AI scam. What should I do?" id="ai-scam-help" >}}
1) Call the bank or service you paid with immediately, say the word "fraud" and ask them to stop or reverse the payment. The sooner you call, the better your chances. 2) If you also gave away a password or code, follow the steps in [Hacked Account: Emergency Protocol](/en/hacked-account-recovery/). 3) Keep the audio, video, messages and phone numbers. They are evidence. 4) Report it to the police or your national cybercrime service: in the US ic3.gov and ReportFraud.ftc.gov, in England, Wales and Northern Ireland reportfraud.police.uk. For other countries, see [Legal Rights and Where to Report](/en/legal-rights-and-reporting/). 5) If an organization leaked your personal data, you can complain to the data protection authority. Under GDPR that is your national authority. Contacting the organization first is often sensible, and some authorities expect it. Under KVKK in Turkey you must apply to the organization first, and only then to the Board of the [Personal Data Protection Authority](https://www.kvkk.gov.tr). 6) Tell your family and friends, because the scammers may try them next.
{{< /accordion >}}

## Related Chapters

- [Deepfakes](/en/deepfakes/): videos made with AI
- [Social Engineering](/en/social-engineering/): how attackers exploit human nature
- [Online Scams](/en/online-scams/): common scam scenarios
- [Information Warfare, Influence Operations and Public Defense](/en/information-warfare/): AI in influence campaigns
- [Disinformation](/en/disinformation/): spotting false content
- [LLM and AI Security](/en/llm-and-ai-security/): prompt injection, for developers
