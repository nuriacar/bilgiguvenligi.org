---
title: 'Personal Threat Modeling'
description: 'What threat modeling is and how to do it for yourself: four key questions, threat actors, your personal profile, STRIDE and an action plan, with examples from election periods.'
lastmod: 2026-12-23
slug: 'personal-threat-modeling'
hero: '/img/hero/tehdit-modelleme.webp'
---

You're running for office. A message appears on your phone: "We've moved the rally to another time. Here is the new address." It looks like it came from someone on your team. It didn't. How would you know? If you've never thought about it before, you probably wouldn't. That's what threat modeling is for: thinking ahead about who might come after you, why and how.

**Rule of thumb:** Thinking ahead doesn't make you paranoid. It makes you smart. Five minutes of thinking now can save you months of regret.

{{< alert level="info" >}}
This chapter takes you step by step through the digital threats you may face. Many examples come from election periods, when attacks increase and it's easy to see what is at stake, but the method works for anyone. Everyone's situation is different, so there's no single answer that fits all. Work out what yours looks like and protect yourself to match.
{{< /alert >}}

## 2.1 What Is Threat Modeling?

The name sounds complicated, but the idea is simple. You sit down and ask yourself one question before someone else answers it for you: "Who might target me, how would they do it, and what do they want?" Digital attacks increase around elections, court cases, big news stories, messy breakups and business deals. Do your thinking before one of those moments arrives.

You don't need expensive tools or technical knowledge. Take a pen and paper, answer the questions below and act on what you find. You don't need to be afraid. You just need to be ready.

## 2.2 The Four Key Questions

Answer these four questions to build your threat model:

1. **What do you want to protect?** Your accounts, messages, photos, contact and supporter lists, internal communications, strategy documents. Start with what matters most to you.
2. **Who might target you?** Political opponents, organized crime, state-backed actors, troll networks, opportunistic scammers, an abusive ex-partner. The list depends on your role and your life.
3. **How could they attack?** Account takeover, phishing, spyware, social engineering, deepfakes, leaked documents, DDoS attacks, taking your phone out of your hand. (DDoS means flooding a website with so much traffic that it goes down.)
4. **What happens if they succeed?** Damage to your reputation, a lost election, legal trouble, physical danger, your family becoming a target, confidential information made public.

Once you have clear answers, you'll know what to do, and you won't panic over things that don't concern you.

## 2.3 Threat Actors Around Elections

"Threat actor" just means someone who might attack you. Around an election you're most likely to come across five types:

**Political opponents**

Rival candidates and the people working for them. They may want to learn your campaign strategy, listen in on your communications or find damaging documents. Their resources are limited, but they know exactly what they are looking for.

**Organized crime groups**

Networks that want to sway an election to protect their own interests. They collect information about politicians, look for blackmail material and use evidence of corruption to put pressure on people. They can have a lot of influence in local elections.

**State-backed actors**

Foreign or domestic intelligence services. They may use advanced commercial spyware such as Pegasus or Predator, programs that secretly watch everything on your phone. Their usual targets are senior politicians, journalists, activists and dissidents. They're very skilled, but they don't go after everyone.

**Attack patterns:** Advanced attackers follow two basic patterns. The first is the quick raid: grab data and leak it. The attacker gets in through phishing, stays if there is something worth staying for, and leaves if there isn't. The second is the long stay: months of quietly looking around. The attacker moves slowly, tries to spread to other devices and waits until the most valuable information is within reach.

**Troll networks**

Organized groups on social media that spread false stories and gang up on people. Their attacks aren't clever, but they can do a lot of harm. They usually want to change what the public thinks or to silence someone.

**Opportunistic scammers**

People who collect fake donations in a politician's name, open fake accounts and steal personal details. They have no organization behind them, but there are a lot of them. And their main target is ordinary people like you.

{{< alert level="tip" >}}
Outside politics, the list is usually shorter and closer to home. For most people it is scammers first, followed by someone they know: a jealous partner, an angry former colleague, a relative with access to the family computer. A person who knows you can often guess your passcode and your security questions. So put them on your list too.
{{< /alert >}}

## 2.4 Your Personal Threat Profile

How much danger you're in, and what to do first, depends on who you are. This guide has detailed pages for four main roles. Find yours and work through that page. If you're not sure, start with the first one.

- **[Digital Security for Citizens](/en/citizens/)**: citizens, election observers, poll workers, staff at critical institutions
- **[Digital Security for Public Officials](/en/public-officials/)**: public officials, advisers, field teams, politicians, candidates
- **[Digital Security for Journalists](/en/journalists/)**: journalists, communications professionals
- **[Digital Security for Organizations](/en/organizations/)**: IT managers, system specialists, data protection officers, decision makers

Each page tells you what threatens people in that role and what to do about it, step by step. The basics (passwords, devices, messaging, crisis response) are the same for everyone and are covered in the main chapters of this guide.

## 2.5 STRIDE: Threat Categories Made Simple

STRIDE is a way of sorting threats, developed at Microsoft. It puts them into six boxes, so you don't forget one. Here's a simple version with examples from election campaigns.

{{< accordion question="What is Spoofing?" id="stride-spoofing" >}}
Pretending to be someone else to gain access or trust. Typical examples:

- A fake social media account opened in a politician's name
- A fake email, apparently from party headquarters, asking you to reset your password
- A phishing text that looks like it came from the campaign
- A phone call giving instructions in a cloned voice, or a video call with a deepfaked face

**Protection:** Turn on two-factor authentication, verify who sent a message, and don't tap links you don't recognize.
{{< /accordion >}}

{{< accordion question="What is Tampering?" id="stride-tampering" >}}
Changing data or a system when you have no right to touch it. Typical examples:

- Breaking into a campaign website and altering its content
- Corrupting or deleting supporter information in contact lists
- Adding a hidden forwarding rule to a mailbox so that every message is copied to the attacker
- Slipping a doctored poll or altered document into a group chat

**Protection:** Back up your data, limit who can get in and turn on version history, so you can see what changed and go back.
{{< /accordion >}}

{{< accordion question="What is Repudiation?" id="stride-repudiation" >}}
Denying that something was done, in a situation where nobody can prove otherwise. Typical examples:

- A politician denying a message they really sent
- A fabricated screenshot used to "prove" a rumor
- A claim that survey results were manipulated, with no log to confirm or refute it
- A document of unclear origin because nobody signed it digitally

**Protection:** Use digital signatures and timestamps for critical communications, keep logs, and confirm screenshots through a separate channel.
{{< /accordion >}}

{{< accordion question="What is Information Disclosure?" id="stride-disclosure" >}}
Confidential information reaching people who shouldn't have it. Typical examples:

- Internal strategy messages being leaked
- A voter or supporter database being stolen
- A politician's private photos being published
- Campaign budget figures reaching a rival

**Protection:** Use encrypted messaging, limit access to cloud storage, and don't keep data you don't need.
{{< /accordion >}}

{{< accordion question="What is Denial of Service?" id="stride-denial" >}}
Making a system unusable. Typical examples:

- A DDoS attack that takes a campaign website offline
- A phone line kept busy with automated calls
- A flood of text messages that buries the ones that matter
- Crashing the app that observers use to report results on election day

**Protection:** Agree on a second way to reach each other, use cloud-based DDoS protection, and have a spare ready for anything you can't do without.
{{< /accordion >}}

{{< accordion question="What is Elevation of Privilege?" id="stride-elevation" >}}
A small account getting big powers. Typical examples:

- Reaching the admin panel through a volunteer's account
- Breaking a phone's lock and taking full control of the device
- Hijacking a social media account and using it to get into the ad manager
- Moving from an email account to cloud storage and other linked accounts

**Protection:** Give each account only the permissions it needs, and keep admin accounts separate. This is called least privilege.
{{< /accordion >}}

## 2.6 The PASTA Method

PASTA (Process for Attack Simulation and Threat Analysis) has seven stages and plays an attack through step by step. STRIDE sorts threats into boxes. PASTA shows how an attack would really unfold. If you're only protecting yourself and your family, the four questions above are enough and you can skip this part.

The seven stages are:

1. **Define the objectives:** Decide what you want to protect and what matters most
2. **Define the technical scope:** List the devices, accounts, apps and services involved
3. **Break the system down:** Map the components and how data moves between them
4. **Analyze the threats:** Work out who might attack and which way they'd come in
5. **Analyze the vulnerabilities:** Find the weak spots
6. **Model the attacks:** Work out how the threats would exploit those weak spots
7. **Analyze risk and impact:** Score each scenario by likelihood and impact, then set priorities

STRIDE asks "what kinds of threats are there?" PASTA asks "how would this threat play out in practice?" They work best together.

## 2.7 Attack Trees

Picture a tree. The attacker's goal sits at the root. Each branch is a different way to get there, and each leaf is one concrete step. Once you've drawn it, you can see which routes worry you most, and that's where you start.

{{< accordion question="Example: an attack tree for a campaign" id="attack-tree-example" >}}

**Root goal:** Get into a politician's phone before the election

- **Branch 1: Phishing**
  - Send a malicious link in a fake party email
  - Share a fake survey link on WhatsApp
- **Branch 2: Physical access**
  - Steal the phone at a crowded event
  - Plant a malicious USB device disguised as a charger
- **Branch 3: Spyware**
  - Use a zero-click exploit
  - Infect the phone through a fake app
- **Branch 4: The network**
  - Intercept traffic on the same Wi-Fi network (adversary in the middle)
  - Use an IMSI catcher, a fake cell tower that nearby phones connect to

Some branches are more likely than others, and some cost the attacker more. The smart choice is to spend your time and money on the most likely ones.
{{< /accordion >}}

## 2.8 Building an Action Plan

Now turn all that thinking into a plan. Pick what fits you from the lists below.

**Basic level (everyone):**

- Turn on two-factor authentication for all your accounts
- Use a different, strong password for every account
- Set a screen lock and biometric unlock on your phone
- Install operating system updates within 24 hours
- Don't open suspicious links or files
- Check the sign-in activity on your accounts regularly

**Intermediate level (campaign staff, observers, journalists):**

- Do everything in the basic level
- Use Signal or a similar encrypted messaging app
- Remove apps you don't need and tighten app permissions
- Check for spyware once a week
- Keep a spare phone
- Make encrypted backups of critical data

**Advanced level (politicians, candidates, senior advisers):**

- Do everything in the intermediate level
- Set up a two-phone system
- Keep phones and smartwatches out of the room for sensitive meetings
- Get professional digital security advice
- Write down what you'll do in an emergency
- Protect your family members' devices and accounts too
- Plan physical and digital security together

{{< checklist title="Threat Model Checklist" >}}
- I have listed what is valuable to me
- I know who is most likely to come after me
- I have written down how they might do it
- I have scored the risk to each thing on my list
- I have picked out my three most critical risks
- I have planned a measure for each risk
- I have explained the plan to someone and asked for feedback
{{< /checklist >}}

{{< dodont >}}
+ Put your threat model on paper and discuss it with your team
+ Choose the level of protection that fits your role
+ Give your action plan dates
+ Check that everyone on the team understands the threats
+ Update your threat model regularly
- Don't apply the same level of protection to everyone
- Don't build a threat model and then forget it
- Don't cut off all communication out of paranoia
- Don't fix the technology and forget the people
- Don't skip the basics because you are busy worrying about foreign spies
{{< /dodont >}}

## 2.9 Scenarios

{{< scenario label="Scenario: Citizen" >}}
Election day is close. A WhatsApp message arrives: "The voter register has been updated. Confirm your details to stay eligible." There is a link. You tap it, fill in the form and type in your email password. Minutes later, someone else is in your account. This was a simple phishing attack. If you had gone to your election authority's website yourself, it would have ended there. And with two-factor authentication on, the stolen password alone wouldn't have been enough to get in.
{{< /scenario >}}

{{< scenario label="Scenario: Election observer" >}}
You're observing at a polling station and using your phone to report the results. An argument breaks out and someone snatches the phone from your hand. With no screen lock, all your notes, photos and message history are exposed. A screen lock, encrypted messaging and remote wipe turn a disaster into the loss of a phone.
{{< /scenario >}}

{{< scenario label="Scenario: Campaign staffer" >}}
You work in a campaign office. Supporter lists, strategy documents and internal chats all run through one phone. One day your Google Account is taken over. The attacker can see every document in Drive, your calendar and years of email. Two-factor authentication was off and your password was weak. A strong password and 2FA would probably have stopped the takeover, and keeping work and private life on separate phones and sensitive files in encrypted storage would have limited the damage.
{{< /scenario >}}

{{< scenario label="Scenario: Politician" >}}
It's the most critical week of your campaign. What you don't know is that zero-click spyware was placed on your personal phone months ago. Your messages, calls and location have been watched ever since, and your strategy meetings may have been overheard. To reduce this risk, keep your devices fully updated, turn on the strongest protection your phone offers (Lockdown Mode on iPhone, Advanced Protection on recent Android versions), keep phones out of sensitive meetings and get professional support. If you suspect something like this, don't delete anything on the phone, and contact an expert from another device: see [Spyware](/en/spyware/).
{{< /scenario >}}

{{< scenario label="Scenario: Journalist" >}}
You're talking to sources for a story about the election. Their identities must stay secret. You use Signal, but the list of sources sits in an unprotected spreadsheet on your laptop. If someone gets into your laptop or your email, your sources are in danger. Encrypt what you store, use anonymous channels and keep as little as possible. That's how you protect a source. For more, see [Digital Security for Journalists](/en/journalists/).
{{< /scenario >}}

Threat modeling isn't something you do once. Threats change as an election, a project or your life moves on. During a high-risk period, review your model every week. The rest of the time, go back to it whenever something important changes: a new job, a new role, a breakup, a move.

**Real incident:** In 2016, attackers broke into the email system of the Democratic National Committee (DNC) in the United States. According to the US indictment, more than 20,000 emails and other documents were published, and internal correspondence dominated the campaign news. The four questions fit this case closely. What do we need to protect? (Strategy emails.) Who might target us? (Foreign intelligence, rival campaigns.) How could they attack? (Phishing, stolen credentials.) What would happen? (Public embarrassment in the middle of a campaign.) Asking them in advance doesn't make you untouchable, but it shows you where to put your effort.

**The attack chain:** The 2018 US indictment, which charged 12 Russian military intelligence officers, describes three stages. These are allegations that haven't been tested at trial.

1. **Stage one:** The attackers sent phishing emails to campaign and party staff. Some were made to look like Google security notifications.
2. **Stage two:** They got into the network of a related party committee, the DCCC. With credentials stolen there, they moved on to the DNC network.
3. **Stage three:** They searched through the stolen material, copied thousands of emails and had them published.

Phishing-resistant two-factor authentication and regular phishing drills would have given the defenders a much better chance of breaking this chain. Threat modeling shows you why you need that protection before you need it.

**Think of it this way:** Threat modeling is like checking the forecast before you leave home. You can't stop the rain, but you can bring an umbrella. Go looking for one after the storm starts and you are already soaked.

## Related Chapters

- [Core Concepts](/en/core-concepts/)
- [Spyware](/en/spyware/)
- [Legal Rights and Where to Report](/en/legal-rights-and-reporting/)
- [Backup and Data Recovery](/en/backup-and-recovery/)
- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [STRIDE and PASTA](/en/stride-and-pasta/)
