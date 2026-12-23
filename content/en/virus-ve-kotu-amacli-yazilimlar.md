---
title: 'Viruses and Malware'
description: 'Viruses, trojans, ransomware, rootkits and adware: how they get in, how to keep them out and how to clean up.'
lastmod: 2026-12-23
slug: 'viruses-and-malware'
hero: '/img/hero/virus-ve-kotu-amacli-yazilimlar.webp'
---

You turn on your computer and a warning fills the screen: "Your files have been encrypted. Send $500 in Bitcoin." Your photos, your documents, everything is locked. Or your phone's battery drains faster than usual, it's always warm, and it keeps downloading something although you aren't touching it. This is what malware looks like in daily life.

Malware is short for malicious software: programs written to damage your computer or phone, steal your data or spy on you. It comes in all shapes and sizes. Some of it hides, some of it shows itself. All of it is out to harm you.

**Rule of thumb:** If something feels wrong with your phone or computer, listen to it. It's usually trying to tell you something.

## 25.1 Types of Malware

### Virus
It attaches itself to files on your computer, changes them and copies itself. It usually starts when you open a file. Old-style viruses are rarer today, but they still exist.

### Ransomware
- **What it does:** It encrypts your files and says "pay and I'll unlock them". Many groups also steal a copy first and threaten to publish it.
- **Best protection:** Regular backups. With a good backup, ransomware is a very bad day instead of a disaster.
- **Don't:** Don't pay. It encourages the attackers, and nobody can promise you'll get your files back.

**Real incident:** In May 2017 the WannaCry ransomware hit more than 200,000 computers in around 150 countries. In England, hospitals in the National Health Service had to cancel thousands of appointments and operations, and some emergency departments turned patients away. The reason: a security update had come out two months earlier, and nobody had installed it on those computers. The fix was there. It just hadn't been used.

### Trojan
Like the wooden horse of Troy, it looks like a gift and carries something harmful inside. Be careful with "free games", "fast downloaders", "video players" and cracked versions of paid software. Many modern trojans are infostealers: they collect your saved passwords and browser sessions within seconds and send them away.

### Rootkit
It digs itself into the deepest level of the operating system, where even antivirus software has a hard time finding it. It often comes together with advanced spyware.

### Adware
Very common. It keeps opening ads, redirects your browser and slows down your computer. It's mostly annoying, but it usually collects data about you too.

## 25.2 How Does It Get In?

- **Email attachments:** .exe, .zip or .docm files from people you don't know
- **Fake links:** Messages about a missed parcel, an unpaid toll, a refund, a prize or shocking news
- **Fake "prove you're human" pages:** A website tells you to press a few keys and paste something into a command window to continue. No real check ever asks for that
- **USB sticks:** Don't plug in one that you found on a desk or in a parking lot
- **Unofficial apps:** Free versions of paid games, cracks and key generators
- **Fake ads:** Even a site you trust can show a malicious ad, and the first search result for a program can be a paid copy of the real page
- **Outdated software:** If a program has a known hole and you don't update it, an attacker can come in that way

{{< alert level="critical" >}}
Never download or open a file from a source you don't know. "Free", "today only" and "download now" are usually bait. One wrong click can be enough to hand over your phone or computer.
{{< /alert >}}

## 25.3 Symptoms: Is Something Wrong?

- The battery runs down faster than usual
- The phone gets hot for no reason
- Your data allowance melts away (something may be sending data in the background)
- Ads pop up everywhere and your browser takes you to pages you didn't ask for
- The computer is slow and programs take a long time to open
- You can't open your files, or you see a message that they're encrypted
- Apps or browser extensions have appeared that you didn't install

## 25.4 Protecting Yourself

- **Update:** Keep your operating system and all your apps up to date. Most attacks use holes that are already known.
- **Use antivirus:** The one built into Windows (Microsoft Defender) is enough for most people. You don't need another.
- **Be careful:** The best antivirus is you. If something looks suspicious and you don't click it, that's the strongest protection there is.
- **Download from the right place:** Get your apps only from the official stores (App Store, Google Play) or from the developer's own website.
- **Back up:** Do it regularly. Against ransomware, a backup is the only real cure. Use a licensed backup program that you trust. A pirated copy can hide malware inside your backup.

{{< dodont >}}
+ [minimum] Keep your operating system and apps up to date
+ Use Microsoft Defender, it's enough
+ [best] Back up regularly (against ransomware)
+ Think before you click a suspicious link
- Don't install extra free antivirus programs you don't need
- Don't download apps from unknown sources
- Don't plug in a USB stick you found
- Don't pay a ransom
{{< /dodont >}}

## 25.5 Cleaning Up an Infection

These steps are for ordinary malware. If you think someone is after you personally (because you're a journalist, politician or activist, for example), don't delete anything. Follow the protocol in [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/) first.

- **Step 1: Disconnect.** Take the phone or computer off the internet. That way, no more data can leak out.
- **Step 2: Safe mode.** Start the computer in safe mode (Windows: hold Shift and click "Restart". Intel Mac: hold Shift while it starts. Mac with Apple silicon: hold the power button, select the disk, then hold Shift and click "Continue in Safe Mode"). Most malware won't run there.
- **Step 3: Scan.** Run a full scan with Microsoft Defender. For stubborn cases, use its offline scan.
- **Step 4: Remove suspicious apps.** Take a screenshot first. Then remove apps you don't recognize or installed just before the trouble began.
- **Step 5: Change your passwords.** Change all of them from a different, clean device, and sign out of all sessions.
- **Step 6: Restore from a backup (last resort).** If you can't clean it, do a factory reset and restore from a backup. The backup may be infected too, so choose one from before the trouble started.

{{< alert level="warning" >}}
**If you've been hit by ransomware, first stop it spreading:** pull out the network cable, turn off Wi-Fi, and unplug any backup drives and USB sticks. Take a photo of the note on the screen. Don't pay, because nobody can promise you'll get your files back. Before you delete anything, talk to a cybersecurity expert, and report it to the police. Connect your backup and restore from it only once the computer is clean.
{{< /alert >}}

## 25.6 Do You Need Antivirus Software?

- **Windows:** Microsoft Defender is enough by default. Make sure it's turned on. You don't need a second antivirus, and free ones often slow the computer down and push you to buy an upgrade.
- **Mac:** The protection built into macOS (including XProtect) is enough for most people.
- **Phone:** On Android, keep Google Play Protect on. On iPhone you don't need an antivirus app.
- **Rule:** No antivirus can pay attention for you. Leaving a suspicious link alone is still the best protection.

**Analogy:** Malware is like a burglar. One comes in dressed as a delivery driver (trojan). One finds the window you never repaired (exploit). One gets inside, padlocks your cupboards and asks you for money (ransomware). The same rules work against all of them: lock up (update), don't open the door to strangers (be careful), and keep copies of what you value somewhere else (back up).

{{< scenario label="Scenario: Ransomware on a Tuesday" >}}
You get to work on Tuesday morning. Every computer is on and none of them work. There's a red box on each screen: "All your files are encrypted. Send $500 in Bitcoin per computer within 48 hours or your data will be deleted." Years of projects, client files and contracts are locked. If you have a recent backup that the attackers couldn't reach, it's a miserable week, and that's all: you wipe the computers, restore the data and carry on. If there's no backup, even paying doesn't guarantee that the files will open. And if customer data was on those computers, data protection law may require you to report it, sometimes within days.
{{< /scenario >}}

{{< accordion question="My phone has a virus. What do I do?" id="phone-virus" >}}
Don't panic. Real viruses on phones are rare (almost unheard of on an iPhone, possible on Android if you installed apps from outside Google Play). The steps: 1) Take a screenshot of the suspicious app, then remove it. 2) On Android, scan with Google Play Protect and update the phone. 3) Change your passwords from another device. 4) If the problem continues, do a factory reset (bring back only photos and documents from the old backup). If you think you're being targeted, don't delete anything and go to [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/).
{{< /accordion >}}

{{< accordion question="A warning says it found a virus. Should I believe it?" id="fake-antivirus" >}}
If it comes from Microsoft Defender or an antivirus you installed yourself, take it seriously. If it appears in your browser or in a program you don't know and says "Virus found, buy now" or "Call Microsoft support on this number", don't believe it. The warning itself is the scam. Close the browser, don't call, and never let the caller connect to your computer. Remove the program you don't recognize and check that Microsoft Defender is on.
{{< /accordion >}}

{{< accordion question="Should I pay a ransomware demand?" id="ransom-pay" >}}
No. Paying doesn't guarantee that you'll get your files back. The attacker can take the money and disappear. You'd also be telling them that it works, and they'd go on to the next victim. If you have a backup, restore it. If you don't, ask a cybersecurity expert, and check [No More Ransom](https://www.nomoreransom.org/), a project that offers free tools to unlock the files for some types of ransomware. Keep the encrypted files even if there's no tool today. One may appear later.
{{< /accordion >}}

{{< checklist title="Malware Protection Checklist" >}}
- Operating system updates are automatic
- Microsoft Defender or Play Protect is on
- Apps come only from official stores
- Backups run regularly (against ransomware)
- I don't open attachments from strangers
- I don't plug in USB sticks I don't know
- The pop-up blocker is on in my browser
{{< /checklist >}}

## Related Chapters

- [Spyware](/en/spyware/)
- [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/)
- [Device Security](/en/device-security/)
- [Hacked Account: Emergency Protocol](/en/hacked-account-recovery/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Backup and Data Recovery](/en/backup-and-recovery/)
