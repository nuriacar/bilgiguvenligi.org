---
title: 'Digital Security for Journalists'
description: 'A practical guide to protecting sources, communicating anonymously, defending against spyware and reporting safely.'
lastmod: 2026-12-23
slug: 'journalists'
hero: '/img/hero/gazeteciler.webp'
---

You have a source. You won't print the name, and you are the only one who knows it. On your phone are your interview notes, photos and documents. Now imagine that you lose the phone, or that someone takes it from you. Everything on it is in someone else's hands, and your source may be in danger.

**Rule of thumb:** When you're a journalist, you don't lock your phone only for yourself. You lock it for everyone who trusts you.

{{< alert level="info" >}}
This page is about the things only journalists have to worry about. It's also for you if you run a small local site or a student paper. The basics (passwords, devices, messaging, what to do in a crisis) are explained in the main chapters, and you'll find links to them here.
{{< /alert >}}

## Your Threat Profile

People come after journalists because of what they know. It happens in three ways:

**Digital threats:** Spyware such as Pegasus and Predator can get into a phone with one click or no click at all, and then everything between you and your sources is out in the open. Others try to steal your accounts or trick you with fake messages (phishing), so they can read what you and your sources write. More: [Spyware →](/en/spyware/)

**Legal threats:** Pressure to reveal sources, court orders for digital records, device searches at borders. Source protection differs greatly between countries. More: [Travel and Border Security →](/en/travel-and-borders/) and [Legal Rights and Where to Report →](/en/legal-rights-and-reporting/)

**Physical threats:** Detention, confiscated devices, newsroom raids. Digital security doesn't replace physical security. You need both.

{{< alert level="warning" >}}
An attacker who targets you wants more than your devices. They want your sources. Protecting them is the most important part of your security, and it's what makes yours different from everyone else's.
{{< /alert >}}

## Source Protection Protocol

Nothing you have is worth more than your sources. If someone finds out who they are, their job, their freedom and even their life may be at risk.

### First Contact

- Introduce yourself in the first message, but don't mention the subject of the story. Something like: "Hello, I'm a reporter at X and I'd like to talk to you. Do you use Signal?"
- Never contact a source through their work email, work phone or work computer. Ask them not to use those to contact you either.
- Help your source install and use Signal. If they aren't technical, guide them step by step. For Signal: [Messaging Security →](/en/messaging-security/)
- Ask about the device they use. "Does anyone else use your phone?" or "Does your employer manage it?"
- Make first contact in person if you can. If you can't, choose an encrypted channel.

### Storing Information About Sources

- Don't store sources' real names digitally. If you have to write them down, use paper and keep it in a safe place away from your notes. Paper can be seized too, so write down as little as possible.
- Give sources code names. Use only these in your messages and notes.
- Don't gather all your source contacts on one device. Use different channels for different sources.
- Keep your notes in an end-to-end encrypted app (Standard Notes, Cryptee, or Joplin with encryption turned on).
- Store documents from sources on an encrypted external drive, not in ordinary cloud storage. For disk encryption: [Device Security →](/en/device-security/)

### Verifying a Source

- Check that the person contacting you is who they claim to be. Confirm it some other way, for example with a call to a number you found yourself.
- Check that documents are real: look at the metadata, the hidden details inside a file (creation date, author, location), and remember that those can be faked too.
- Ask yourself what the source wants. "Why are you giving me these documents?"
- Documents can be a trap. Someone may hand you a forgery to ruin your name.
- Before you publish, remove metadata and look for anything that could identify the source, such as printer marks, unique wording or a version that only a few people received.

### Lessons From Snowden

The way Edward Snowden passed on documents about the US National Security Agency is a true story you can learn from:

- **Encrypted first contact, sensitive matters in person:** Snowden wrote to journalist Glenn Greenwald and asked him to use encrypted email. Greenwald didn't set it up, and contact was delayed. Snowden then reached documentary filmmaker Laura Poitras, who already used encryption. Later they met in person in Hong Kong. The lesson: if your encrypted channel isn't ready, you can lose the source.
- **Device isolation:** During the meetings, phones were kept away from the conversation.
- **Several layers of protection:** They used encrypted communication, checked identities and discussed the material face to face.

{{< dodont >}}
+ Use Signal with sources and turn on disappearing messages
+ Use code names and keep real names out of digital files
+ Check where documents come from and whether they are real
- Don't store information about sources in ordinary cloud storage (Drive, Dropbox)
- Don't keep all your sources on one device or in one app
- Don't publish a document without asking why the source gave it to you
{{< /dodont >}}

## SecureDrop and Anonymous Submission

Your sources need a safe way to send you documents without giving their name:

- **SecureDrop:** A widely used open-source submission system for news organizations, managed by the Freedom of the Press Foundation. It works over Tor, a network that hides who and where you are, and is designed so that the newsroom doesn't need to learn who the source is. The Guardian, The New York Times, The Washington Post, the Financial Times and Der Spiegel are among those listed in its directory at securedrop.org.
- **Running your own** SecureDrop takes technical skill and dedicated hardware. If that isn't realistic, ask sources to reach you on Signal, use OnionShare for files, or at least use an encrypted email service such as Proton Mail instead of ordinary email.
- Sources should open the submission page in Tor Browser, and never from work or from a work device. Using Tor: [Messaging Security →](/en/messaging-security/)

## A Journalist's Toolkit

<table>
<caption>Digital Security for Journalists: Summary Table</caption>
<thead>
<tr><th scope="col">Tool</th><th scope="col">Used for</th><th scope="col">Alternative</th></tr>
</thead>
<tbody>
<tr><td>Signal</td><td>Talking to sources</td><td>None of equal standing</td></tr>
<tr><td>Proton Mail / Tuta</td><td>Safer email</td><td>Any email with PGP (complicated)</td></tr>
<tr><td>Tor Browser</td><td>Anonymous research</td><td>None of equal standing</td></tr>
<tr><td>Tails</td><td>Working without leaving traces on the computer</td><td>None of equal standing</td></tr>
<tr><td>VeraCrypt</td><td>Disk encryption</td><td>BitLocker (Windows), FileVault (Mac)</td></tr>
<tr><td>Standard Notes / Joplin</td><td>Encrypted notes</td><td>Cryptee</td></tr>
<tr><td>SecureDrop</td><td>Anonymous submissions</td><td>OnionShare</td></tr>
<tr><td>Bitwarden / KeePassXC</td><td>Password management</td><td>Another reputable password manager</td></tr>
</tbody>
</table>

## Emergency Protocol for Journalists

If you realize that someone is after you, do these things on top of the standard steps ([Crisis Decision Tree →](/en/crisis-decision-tree/)):

**First 10 minutes:**
1. Stop sensitive conversations and work on that phone, and keep it away from sensitive places. Don't delete apps, don't update, don't reset: you would destroy evidence.
2. Contact an expert from another, clean device. Access Now's Digital Security Helpline (help@accessnow.org) is free for journalists, works around the clock and aims to answer within two hours. Decide together whether to switch off, restart or back up the phone. If it might be seized, say so immediately.
3. Warn your sources from the clean device: "Our communication may be monitored. Don't write on the old channel."
4. Change the passwords of your critical accounts from the clean device and sign out of all open sessions.

**First 24 hours:**
1. Get legal help and inform your editor and press freedom organizations: your national journalists' union, the Committee to Protect Journalists (CPJ) or Reporters Without Borders (RSF). In the United States, the Reporters Committee for Freedom of the Press runs a legal hotline.
2. Move to a new device and set it up from scratch. Keep the old one until the examination is finished. Don't restore apps or settings from an old backup.
3. Check your email accounts for hidden forwarding rules.

**First week:**
1. Get advice from a digital security trainer.
2. Change how you communicate: new channels, new devices, new passwords.
3. Work out which stories could put which sources at risk.

## Where to Start

Every chapter in this guide applies to every role. For journalists, we suggest this order:

1. **[Core Concepts →](/en/core-concepts/)**: The basics of information security
2. **[Personal Threat Modeling →](/en/personal-threat-modeling/)**: Build your own threat profile
3. **[Device Security →](/en/device-security/)**: Protecting your phone and computer, encryption, updates
4. **[Messaging Security →](/en/messaging-security/)**: Setting up and using Signal, encrypted email, Tor and Tails
5. **[Accounts and Passwords →](/en/accounts-and-passwords/)**: Strong passwords, two-factor authentication, password managers
6. **[Social Media Security →](/en/social-media-security/)**: Protecting accounts, spotting fake ones
7. **[Spyware →](/en/spyware/)**: Signs of Pegasus and Predator, and how to protect yourself
8. **[Spyware Diagnosis and Cleanup →](/en/spyware-diagnosis-and-cleanup/)**: Advanced checks
9. **[Travel and Border Security →](/en/travel-and-borders/)**: Protecting devices at the border
10. **[Blackmail and Crisis Management →](/en/blackmail-crisis-management/)**: What to do in a crisis
11. **[Weekly Checklist →](/en/weekly-checklist/)**: Regular security checks
12. **[Legal Rights and Where to Report →](/en/legal-rights-and-reporting/)**: Data protection, source confidentiality, where to turn

## Related Resources

- [Crisis Decision Tree →](/en/crisis-decision-tree/): Start here if you don't know what to do in an emergency
- [Glossary →](/en/glossary/): Digital security terms
- [Security Training →](/en/training/): More resources for personal security

## References

- [CPJ Journalist Safety and Emergencies](https://cpj.org/journalist-safety-and-emergencies/)
- [Freedom of the Press Foundation: Digital Security](https://freedom.press/digisec/)
- [EFF Surveillance Self-Defense](https://ssd.eff.org/)
- [Security in a Box](https://securityinabox.org/en/)
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/)
