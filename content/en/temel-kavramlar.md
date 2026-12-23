---
title: 'Core Concepts'
description: 'The basic framework of information security: the CIA triad, common myths, key terms and everyday security habits.'
slug: 'core-concepts'
hero: '/img/hero/temel-kavramlar.webp'
---

## 1.1 What Is Information Security?

Information security means protecting what is yours. The photos on your phone, your chats, your game accounts, your email: all of it is your information. This page explains how to keep it out of the hands of people who would misuse it.

**So what is a hacker?** Anyone who makes something do what it was never designed to do. If you ever opened a locked bathroom door with a coin, that was a hack. Someone who plants spyware on your phone is doing the same kind of thing. One does it out of curiosity, the other to cause harm. As you read on, you will see how simple most hacking really is. Attackers are not wizards. They are opportunists.

## 1.2 The CIA Triad

Information security rests on three pillars. Together they are called the "CIA triad", after their initials (nothing to do with the intelligence agency). Every security measure protects at least one of them.

### Confidentiality

Only authorized people can access the information. Passwords, screen locks, encrypted messaging and access controls all protect confidentiality. When it fails, personal data, trade secrets or state secrets can end up in the wrong hands.

Example: if your phone has no screen lock, anyone who finds it can open your messages, your photos and your email.

### Integrity

You can be sure the information has not been altered. When you send a document, the recipient should be able to confirm that it is the same version you sent. When integrity fails, someone can send messages in your name, quietly change a document or delete a transaction record.

Example: you email an invoice, and the account number on it is still the one you typed when it arrives. That is integrity.

### Availability

Information and systems can be reached when they are needed. Servers that stay up, regular backups and disaster recovery plans all protect availability. When it fails, systems become unusable and services stop.

Example: a website you cannot reach has an availability problem. Distributed denial-of-service (DDoS) attacks target availability.

{{< alert level="tip" >}}
An easy way to remember the triad: my information stays private (confidentiality), my information stays correct (integrity), my information is there when I need it (availability).
{{< /alert >}}

**Through the attacker's eyes:** What would you do if you were the attacker? Simple: you would pick the weakest of the three. You don't force a locked door, you look for an open window. People are usually weakest in their habits, such as putting off updates or approving a prompt without reading it. The stronger your defenses, the more effort an attacker has to spend. Your goal is to make the job hard. Nobody can make it impossible.

## 1.3 Common Myths

Some beliefs about security are widespread, wrong and dangerous. Here are the five you will hear most often.

{{< alert level="tip" >}}
**Myth:** "Nobody would hack my phone, I'm not important." **Fact:** Most attackers don't pick their victims by name. Automated tools scan and message millions of devices and accounts at once. Yours are on the list too.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "Free Wi-Fi is perfectly safe." **Fact:** Most sites and apps now encrypt your traffic, but whoever runs an open network can still see which sites you connect to, read anything unencrypted and send you to fake sign-in pages. For banking and passwords, use mobile data or a VPN you trust.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "I installed security software, so I'm safe." **Fact:** No software gives complete protection, and none can replace your attention. Security software is one layer. On its own it is not enough.
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "My password is so long that nobody will ever guess it." **Fact:** Attackers rarely guess passwords. They steal them. Phishing, data breaches and keyloggers work however long your password is. Turn on two-factor authentication (2FA).
{{< /alert >}}

{{< alert level="tip" >}}
**Myth:** "I don't need updates, my phone works fine." **Fact:** Updates close security holes as well as adding features. Every day you wait, you are exposed to a flaw that attackers already know about.
{{< /alert >}}

**Rule of thumb:** Security software is like a helmet. It does not prevent the crash, it reduces the damage. You still have to watch the road.

## 1.4 Key Terms

Knowing the terms that come up again and again is the first step in protecting yourself.

**Quick win:** One of the most effective things you can do right now is delete the apps you don't use. Every extra app is an extra door for an attacker.

{{< accordion question="What is a threat?" id="threat" >}}
A threat is any event, person or force that could put a system or a piece of information in danger. Threats can be deliberate (a hacking attempt, spyware) or accidental (a flood, human error). What matters is judging how likely the threat is and how much damage it would do.
{{< /accordion >}}

{{< accordion question="What is a vulnerability?" id="vulnerability" >}}
A vulnerability is a weak spot. Outdated software, a weak password, Bluetooth open to everyone or a missing security setting are all vulnerabilities. Attackers get in through these weak spots. Closing them is the most basic step in security.
{{< /accordion >}}

{{< accordion question="What is risk?" id="risk" >}}
Risk is the harm you can expect if a threat exploits a vulnerability. You can think of it as: Risk = Threat x Vulnerability x Impact. Deal with the high risks first. For example, reusing a weak password on your main email account is a high risk, while a photo app that is one version behind may be a medium one.
{{< /accordion >}}

{{< accordion question="What is an attack vector?" id="attack-vector" >}}
An attack vector is the route an attacker takes to reach the target. A phishing email, a fake website, a malicious attachment, an open Wi-Fi network and physical access to your device are all attack vectors. Each one has its own defenses. You can only defend a route you know exists.
{{< /accordion >}}

{{< accordion question="What is phishing?" id="phishing" >}}
Phishing is when an attacker poses as someone you trust in order to trick you. A fake message from your bank, an email saying "your account will be closed", or a social media message from someone pretending to be your friend are all phishing. The goal is to get your passwords, personal details or financial data. Always check who really sent the message, and don't tap links you were not expecting.
{{< /accordion >}}

{{< accordion question="What is ransomware?" id="ransomware" >}}
Ransomware is malicious software that encrypts your files, locks you out and demands money, usually in cryptocurrency, to give them back. Paying does not guarantee that you will get your files. Regular backups, with at least one copy kept disconnected from your computer, are the most effective defense.
{{< /accordion >}}

{{< accordion question="What is spyware?" id="spyware" >}}
Spyware gets onto your device, watches what you do without your knowledge and sends what it records to the attacker. It may be able to:

- Take screenshots
- Record your keystrokes
- Track your location
- Turn on your microphone or camera

It usually arrives through a fake app or a malicious link, or is installed by someone who had your phone in their hands. Checking app permissions, not installing apps from unknown sources and keeping your phone locked are the basic protections.
{{< /accordion >}}

{{< accordion question="Are a password and encryption the same thing?" id="password-vs-encryption" >}}
No. A **password** is a secret that proves to a system that you are you. It is what you type to sign in to your email. **Encryption** turns data into something unreadable for anyone without the key. The "end-to-end encryption" in a messaging app is not a password. It means that only you and the person you are writing to can read the messages.

The two work at different points. A site can have a strong password and still store your data unencrypted, and a chat can be encrypted while anyone holding your unlocked phone can read it. In short, a password controls **who gets in**, and encryption protects **the data itself**. You need both.
{{< /accordion >}}

## 1.5 Good Habits

Security is a daily habit, not a one-time task. Here is a basic routine anyone can follow.

- **Morning:** Check your notifications. If there is an unexpected message or a sign-in alert, look into it right away.
- **During the day:** Check who sent a link before you tap it. Never share your password. Keep sensitive tasks off public Wi-Fi.
- **Evening:** Check for app updates. Turn off Bluetooth and location if you are not using them.
- **Once a week:** Review app permissions. Make a backup. Look at the sign-in activity on your accounts.
- **Once a month:** Review your passwords and replace any that are weak, reused or known to be leaked. Find the accounts where two-factor authentication is still off and turn it on.

## 1.6 Dangerous Habits

These are the most common mistakes, and they do real damage:

1. Using the same password for more than one account. When one account leaks, all of them are at risk.
2. Not using two-factor authentication (2FA). If your password is stolen, 2FA is often the only thing left in the attacker's way.
3. Banking or shopping on public Wi-Fi without thinking about it. A fake network can lead you to a fake page.
4. Tapping links in emails and messages without checking the sender. This is how most phishing works.
5. Leaving your phone unlocked, or using a passcode that is easy to guess.
6. Accepting app permissions without reading them. If a flashlight app wants your contacts, something is wrong.
7. Postponing system and app updates. Once a flaw is public, attackers go looking for devices that have not been fixed.
8. Installing apps from unknown sources. Apps from outside the official stores carry much more risk.
9. Leaving Bluetooth and location on all the time. It gives anyone nearby, and every app that asks, more to work with.
10. Not making backups. If your device is lost or hit by ransomware, your data goes with it.
11. Using pirated software and pirate streaming sites. Pirated copies of Windows, cracked apps and free movie sites are full of flashing ads, fake download buttons and gambling banners, and many of them redirect you to malicious pages. Downloading is the biggest danger, but visiting is not harmless either: a flaw in an outdated browser can be enough to infect your device and expose the passwords and card details saved in it.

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
- Never share a password
- Keep sensitive tasks off public Wi-Fi
- Turn off Bluetooth and location when not in use
- Check for app updates
{{< /checklist >}}

**Real incident:** The WannaCry ransomware attack of May 2017 showed what happens when the basics fail. Europol put the toll at more than 200,000 victims in at least 150 countries. In the UK, the National Health Service was hit hard: 34% of NHS trusts in England were affected, thousands of appointments and operations were cancelled, and staff could not get into their systems (a failure of availability). Files were encrypted and altered (a failure of integrity). It spread so far because many systems had never been updated, although the patch that closed the hole had been out for about two months. The technical fix existed. People had put it off. Security is a matter of habit and discipline as much as technology.

**The attack chain:** WannaCry worked in three steps. First, it used an exploit called EternalBlue, developed by the US National Security Agency (NSA) and later leaked, which targeted a flaw in the Windows file-sharing protocol. Second, once inside, the ransomware encrypted the files on the computer and went looking for other unpatched machines. Third, it demanded $300 in Bitcoin and threatened to delete the files if the victim did not pay. It also deleted the local backup copies Windows keeps on the same machine. The lesson: install updates promptly, and keep a backup that is not connected to your computer.

{{< scenario label="Scenario: Putting the concepts to work" >}}
You are on your way to work. A notification appears on your phone: "New sign-in to your Google Account from an unknown device." What do you do? Someone who knows the core concepts thinks like this: "This is a sign of a threat. The vulnerability: my password may have leaked. The risk: I could lose the account. I'll open my account settings myself instead of tapping the link in the message, change my password, turn on two-factor authentication and check recent sign-ins." This is how security concepts show up in everyday life. If you know them, you know when to act.
{{< /scenario >}}

**Think of it this way:** Information security is like locking your front door at night. You may live on a quiet street, and it takes two seconds, but you sleep better knowing it is done. The lock keeps out the burglar, and it keeps out the doubt as well.

## Related Chapters

- [Social Engineering](/en/social-engineering/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Risk Fundamentals](/en/risk-fundamentals/)
- [Glossary](/en/glossary/)
- [Accounts and Passwords](/en/accounts-and-passwords/)
