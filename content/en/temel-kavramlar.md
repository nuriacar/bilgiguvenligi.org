---
title: 'Core Concepts'
description: 'The basic framework of information security: the CIA triad, common myths, key terms and everyday security habits.'
lastmod: 2026-12-23
slug: 'core-concepts'
hero: '/img/hero/temel-kavramlar.webp'
---

## 1.1 What Is Information Security?

Information security means protecting what is yours. The photos on your phone, your chats, your game accounts, your email: all of it is your information. This page explains how to keep it out of the hands of people who would misuse it.

**So what is a hacker?** Anyone who makes something do what it was never designed to do. If you ever opened a locked bathroom door with a coin, that was a hack. Someone who plants spyware on your phone is doing the same kind of thing. One of you was curious, the other wants to do harm. As you read on, you'll see how simple most hacking really is. Attackers aren't wizards. They're opportunists.

## 1.2 The CIA Triad

Information security stands on three legs. Together they're called the "CIA triad", after their first letters (nothing to do with the intelligence agency). Everything you do to stay safe protects at least one of them.

### Confidentiality

Only the people who are allowed to see something can see it. Passwords, screen locks, encrypted messaging and limits on who can open what all protect confidentiality. When it breaks down, personal data, trade secrets or state secrets can end up in the wrong hands.

Example: if your phone has no screen lock, anyone who finds it can open your messages, your photos and your email.

### Integrity

Nobody has changed the information behind your back. When you send someone a document, they should be able to check that it's the same one you sent. When integrity breaks down, someone can send messages in your name, quietly change a document or delete the record of a payment.

Example: you email an invoice, and the account number on it is still the one you typed when it arrives. That's integrity.

### Availability

You can get to your information when you need it. Servers that stay up, regular backups and a plan for when things go badly wrong all protect availability. When it breaks down, nothing works and services stop.

Example: a website that won't open has an availability problem. Distributed denial-of-service (DDoS) attacks go after exactly this: they flood a site with so much traffic that nobody else can get in.

{{< alert level="tip" >}}
An easy way to remember the triad: my information stays private (confidentiality), my information stays correct (integrity), my information is there when I need it (availability).
{{< /alert >}}

**Through the attacker's eyes:** What would you do if you were the attacker? Simple: you'd pick the weakest of the three. You don't force a locked door, you look for an open window. For most people, that window is a habit, like putting off updates or tapping "OK" without reading. The better protected you are, the harder an attacker has to work. Your goal is to make the job hard. Nobody can make it impossible.

## 1.3 Common Myths

Some things people believe about security are wrong, and believing them puts you in danger. Here are the five you'll hear most often.

{{< alert level="tip" >}}
**Myth:** "Nobody would hack my phone, I'm not important." **Fact:** Most attackers don't pick their victims by name. Their tools scan and message millions of devices and accounts at once, all by themselves. Yours are on the list too.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "Free Wi-Fi is perfectly safe." **Fact:** Most sites and apps now encrypt your traffic, but whoever runs an open network can still see which sites you connect to, read anything unencrypted and send you to fake sign-in pages. For banking and passwords, use mobile data or a VPN you trust.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "I installed security software, so I'm safe." **Fact:** No software protects you from everything, and none of it can pay attention for you. Security software is one layer. On its own it isn't enough.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "My password is so long that nobody will ever guess it." **Fact:** Attackers rarely guess passwords. They steal them. Phishing (fake messages and pages), data breaches and keyloggers (programs that record what you type) work however long your password is. Turn on two-factor authentication (2FA), a second check after your password.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "I don't need updates, my phone works fine." **Fact:** Updates close security holes as well as adding features. Every day you wait, you're walking around with a hole that attackers already know about.
{{< /alert >}}

**Rule of thumb:** Security software is like a helmet. It doesn't prevent the crash, it reduces the damage. You still have to watch the road.

## 1.4 Key Terms

You'll run into these words again and again. Once you know what they mean, the rest gets much easier.

**Quick win:** Want to do one useful thing right now? Delete the apps you don't use. Every extra app is an extra door for an attacker.

{{< accordion question="What is a threat?" id="threat" >}}
A threat is anything or anyone that could put your devices or your information in danger. It can be on purpose (a hacking attempt, spyware) or by accident (a flood, someone's mistake). What matters is two questions: how likely is it, and how much damage would it do?
{{< /accordion >}}

{{< accordion question="What is a vulnerability?" id="vulnerability" >}}
A vulnerability is a weak spot. Software you haven't updated, a weak password, Bluetooth that's open to everyone, a security setting nobody turned on: all vulnerabilities. This is where attackers get in. Closing these gaps is the most basic thing you can do.
{{< /accordion >}}

{{< accordion question="What is risk?" id="risk" >}}
Risk is how badly you could get hurt if a threat finds your weak spot. You can think of it as: Risk = Threat x Vulnerability x Impact. Take care of the high risks first. For example, reusing a weak password on your main email account is a high risk, while a photo app that's one version behind may be a medium one.
{{< /accordion >}}

{{< accordion question="What is an attack vector?" id="attack-vector" >}}
An attack vector is the road an attacker takes to get to you. A phishing email, a fake website, a harmful attachment, an open Wi-Fi network, or simply having your device in their hands: all of these are attack vectors. Each one has its own defenses. You can only guard a road you know is there.
{{< /accordion >}}

{{< accordion question="What is phishing?" id="phishing" >}}
Phishing is when an attacker pretends to be someone you trust so they can trick you. A fake message from your bank, an email saying "your account will be closed", or a social media message from someone pretending to be your friend are all phishing. They're after your passwords, your personal details or your bank information. Always check who really sent the message, and don't tap links you weren't expecting.
{{< /accordion >}}

{{< accordion question="What is ransomware?" id="ransomware" >}}
Ransomware is a harmful program that scrambles (encrypts) your files, locks you out and asks for money, usually in cryptocurrency, to give them back. Even if you pay, there's no guarantee you'll get your files. Your best defense is to back up regularly and keep at least one copy that isn't plugged into your computer.
{{< /accordion >}}

{{< accordion question="What is spyware?" id="spyware" >}}
Spyware gets onto your device, watches what you do without you knowing and sends it all to the attacker. It may be able to:

- Take screenshots
- Record your keystrokes
- Track your location
- Turn on your microphone or camera

It usually comes in through a fake app or a bad link, or someone who had your phone in their hands puts it there. To protect yourself, check app permissions, don't install apps from unknown sources and keep your phone locked.
{{< /accordion >}}

{{< accordion question="Are a password and encryption the same thing?" id="password-vs-encryption" >}}
No. A **password** is a secret that proves to a system that you are you. It's what you type to sign in to your email. **Encryption** turns data into something unreadable for anyone without the key. The "end-to-end encryption" in a messaging app isn't a password. It means that only you and the person you're writing to can read the messages.

The two work at different points. You can have a strong password on a site that stores your data unencrypted, and a chat can be encrypted while anyone holding your unlocked phone can read it. In short, a password controls **who gets in**, and encryption protects **the data itself**. You need both.
{{< /accordion >}}

## 1.5 Good Habits

You don't do security once and forget about it. It's a daily habit, like brushing your teeth. Here's a simple routine anyone can follow.

- **Morning:** Check your notifications. If there's an unexpected message or a sign-in alert, look into it right away.
- **During the day:** Check who sent a link before you tap it. Never share your password. Leave banking and other private things for later if you're on public Wi-Fi.
- **Evening:** Check for app updates. Turn off Bluetooth and location if you aren't using them.
- **Once a week:** Review app permissions. Make a backup. Look at the sign-in activity on your accounts.
- **Once a month:** Review your passwords and replace any that are weak, reused or known to be leaked. Find the accounts where two-factor authentication is still off and turn it on.

## 1.6 Dangerous Habits

These are the most common mistakes, and they do real damage:

1. Using the same password for more than one account. When one leaks, they're all at risk.
2. Not using two-factor authentication (2FA). If your password is stolen, 2FA is often the only thing left in the attacker's way.
3. Banking or shopping on public Wi-Fi without thinking about it. A fake network can lead you to a fake page.
4. Tapping links in emails and messages without checking the sender. This is how most phishing works.
5. Leaving your phone unlocked, or using a passcode that's easy to guess.
6. Accepting app permissions without reading them. If a flashlight app wants your contacts, something is wrong.
7. Putting off system and app updates. Once a flaw is public, attackers go looking for devices that haven't been fixed.
8. Installing apps from unknown sources. Apps from outside the official stores are much riskier.
9. Leaving Bluetooth and location on all the time. It gives anyone nearby, and every app that asks, more to work with.
10. Not making backups. If your device is lost or hit by ransomware, your data goes with it.
11. Using pirated software and pirate streaming sites. Pirated copies of Windows, cracked apps and free movie sites are full of flashing ads, fake download buttons and gambling banners, and many of them redirect you to malicious pages. Downloading is the biggest danger, but visiting isn't harmless either: a flaw in an outdated browser can be enough to infect your device and expose the passwords and card details saved in it.

## 1.7 Security Habits at a Glance

{{< dodont >}}
+ Use a unique password for every account
+ Turn on two-factor authentication (2FA)
+ Install updates within 24 hours
+ On public Wi-Fi, use a VPN or switch to mobile data
+ Back up regularly
+ Review app permissions
- Don't reuse the same password in different places
- Don't tap links without checking who sent them
- Don't install apps from unknown sources
- Don't leave Bluetooth and location on all the time
- Don't put off updates
- Don't leave your phone without a screen lock
{{< /dodont >}}

{{< checklist title="Daily Security Checklist" >}}
- Check for unexpected notifications or sign-in alerts
- Verify the sender before tapping a link
- Keep your passwords to yourself
- Do sensitive tasks on mobile data or your own network
- Turn off Bluetooth and location when not in use
- Check for app updates
{{< /checklist >}}

**Real incident:** The WannaCry ransomware attack of May 2017 showed what happens when the basics fail. Europol put the toll at more than 200,000 victims in at least 150 countries. In the UK, the National Health Service was hit hard: 34% of NHS trusts in England were affected, thousands of appointments and operations were cancelled, and staff couldn't get into their systems (a failure of availability). Files were encrypted and altered (a failure of integrity). Why did it spread so far? Many systems had never been updated, although the patch (the fix) that closed the hole had been out for about two months. The fix was there. People had put it off. Security is about habits as much as technology.

**The attack chain:** WannaCry worked in three steps. First, it used an exploit called EternalBlue, developed by the US National Security Agency (NSA) and later leaked, which targeted a flaw in the Windows file-sharing protocol. Second, once inside, the ransomware encrypted the files on the computer and went looking for other machines that hadn't been updated. Third, it demanded $300 in Bitcoin and threatened to delete the files if the victim didn't pay. It also deleted the local backup copies Windows keeps on the same machine. The lesson: install updates right away, and keep a backup that isn't connected to your computer.

{{< scenario label="Scenario: Putting the concepts to work" >}}
You're on your way to work. A notification appears on your phone: "New sign-in to your Google Account from an unknown device." What do you do? Someone who has read this page thinks like this: "This is a sign of a threat. The vulnerability: my password may have leaked. The risk: I could lose the account. I'll open my account settings myself instead of tapping the link in the message, change my password, sign out of all devices, turn on two-factor authentication and check recent sign-ins." That's how these words show up in everyday life. If you know them, you know when to act.
{{< /scenario >}}

**Think of it this way:** Information security is like locking your front door at night. You may live on a quiet street, and it takes two seconds, but you sleep better knowing it's done. The lock keeps out the burglar, and it keeps out the doubt as well.

## Related Chapters

- [Social Engineering](/en/social-engineering/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Risk Fundamentals](/en/risk-fundamentals/)
- [Glossary](/en/glossary/)
- [Accounts and Passwords](/en/accounts-and-passwords/)
