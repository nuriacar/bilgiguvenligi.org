---
title: 'Spyware Diagnosis and Cleanup'
description: 'Government-grade spyware such as Pegasus, Predator and Graphite: how to protect yourself, what to do if you are suspicious and how to recover.'
lastmod: 2026-12-23
slug: 'spyware-diagnosis-and-cleanup'
hero: '/img/hero/casus-yazilim-teshisi.webp'
---

There's spyware you'd never notice. It gives no sign, doesn't drain the battery and doesn't heat up the phone. It sits quietly, reads what you write, listens to what you say and follows where you go. It uses flaws that ordinary antivirus software can't see. These tools can cost millions, and their makers say they sell them only to governments and their agencies. If you're the target, you may never find it. But you can make yourself much harder to hit.

**Quick tip:** You can't count on finding government-grade spyware yourself. But you can protect yourself against it. Restart your phone from time to time, even when you suspect nothing. That clears out many infections that live only in memory. Make it a habit, for example once a week. If you have a serious suspicion, ask an expert before you restart: evidence may be lost.

## 27.1 What Is It?

Commercial government-grade spyware, also called mercenary spyware, is a surveillance tool developed by private companies and sold to governments, intelligence services and law enforcement. Ordinary antivirus programs can't see it, because it gets in through holes that nobody else has found yet, or that nobody has fixed yet (zero-day exploits). It's expensive, so it's aimed at chosen people: journalists, human rights defenders, lawyers, politicians, diplomats and those around them. Most people will never come across it. If you're one of these people, or you work closely with one, this chapter is for you.

## 27.2 Known Examples

<table>
<caption>Known commercial government-grade spyware</caption>
<thead>
<tr>
  <th scope="col">Spyware</th>
  <th scope="col">Maker</th>
  <th scope="col">How it gets in</th>
  <th scope="col">What stands out</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Pegasus</strong></td>
  <td>NSO Group (Israel)</td>
  <td>Known for zero-click attacks. In 2019 it exploited a flaw in WhatsApp calling, since fixed, to target about 1,400 devices. Later attacks used iMessage.</td>
  <td>Access to photos, encrypted chats (including Signal and WhatsApp, read on the device itself), live location and the microphone.</td>
</tr>
<tr>
  <td><strong>Predator</strong></td>
  <td>Cytrox / Intellexa (North Macedonia / Greece)</td>
  <td>Mostly one-click: a very convincing link to a news story, a delivery or an official-looking page. In Egypt in 2023 a politician was also redirected to it while browsing unencrypted websites.</td>
  <td>Can survive a restart. It's at the center of the Greek wiretapping scandal involving politicians and journalists. In February 2026 an Athens court convicted four people linked to Intellexa. The case went to appeal in December 2026, so check for the outcome.</td>
</tr>
<tr>
  <td><strong>Graphite</strong></td>
  <td>Paragon (Israel)</td>
  <td>Zero-click. In 2025 Citizen Lab confirmed infections on the iPhones of journalists in Europe.</td>
  <td>Apple fixed the flaw that was used in iOS 18.3.1. A good reason to install updates.</td>
</tr>
<tr>
  <td><strong>FinFisher (FinSpy)</strong></td>
  <td>FinFisher (Germany)</td>
  <td>Fake app files (.apk) and fake websites (phishing). In Turkey in 2017, opposition supporters were targeted with an Android app that pretended to be for a protest march.</td>
  <td>Can use the microphone and camera and read chats. The company filed for insolvency in 2022 during a criminal investigation into its exports.</td>
</tr>
<tr>
  <td><strong>Galileo (RCS)</strong></td>
  <td>Hacking Team (Italy)</td>
  <td>Phishing links and fake update notices.</td>
  <td>In 2015 the company itself was hacked, and about 400 GB of internal data was leaked, including emails, customer details and source code.</td>
</tr>
<tr>
  <td><strong>Subzero / Knotweed</strong></td>
  <td>DSIRF (Austria)</td>
  <td>Zero-day flaws in Windows and Adobe Reader.</td>
  <td>Targets Windows computers rather than phones. According to Microsoft, victims included law firms and banks.</td>
</tr>
</tbody>
</table>

**Real incident:** Pegasus has been used against journalists, activists and politicians around the world. In 2021 the scandal grew when a leaked list of more than 50,000 phone numbers came to light. Being on the list doesn't mean that a phone was infected. Pegasus can infect a phone without the victim tapping anything (zero-click). Even heads of government aren't safe: in May 2022 the Spanish government announced that the phone of Prime Minister Pedro Sánchez had been infected with Pegasus the year before.

**Not every case is proven:** A forensic report published in 2020 claimed that Jeff Bezos's phone had been compromised in 2018 through a video sent from the WhatsApp account of the Saudi crown prince. The report didn't find the spyware itself, Saudi Arabia and NSO Group denied involvement, and in 2021 the FBI was reported to have found no proof. We can still learn two things from it. A file from someone you know can be dangerous too. And a suspicion isn't proof, which is why the evidence matters.

## 27.3 Learning from Real Cases

- **Turkey, 2017, FinFisher:** Fake Twitter accounts promoted a website that seemed to support the March for Justice, a long protest walk led by the opposition. The site offered an Android app (.apk file) for participants. According to a 2018 report by Access Now, the app was FinFisher.
- **Egypt, 2023, Predator:** Former member of parliament Ahmed Eltantawy announced that he wanted to run for president. According to Citizen Lab, he then received links by SMS and WhatsApp that led to Predator. When he visited unencrypted websites, his mobile connection was also redirected to a malicious page. He became suspicious himself and asked for his phone to be checked. The 2023 attempts reportedly failed because he had turned on Lockdown Mode.
- **What we learn:** Attacks follow the news. In times of political tension, be especially careful with links and files that come with words such as "support us", "join in" or "follow live". And if your instinct tells you something is wrong, have it checked.

{{< scenario label="Scenario: The Protest App" >}}
A big demonstration is planned for Saturday. A new account with the logo of the movement writes to you: "Download our app for the live route, legal help and police updates." The link leads to a well-made website and an app file, not to the App Store or Google Play. It looks like support. It could just as well be spyware, as it was in Turkey in 2017. Don't install it. Ask the organizers through a channel you already know, and warn them that someone is using their name.
{{< /scenario >}}

## 27.4 How to Protect Yourself

- **Restart your phone from time to time (even when you suspect nothing):** A lot of this spyware lives only in the phone's working memory (RAM), which is wiped when the phone turns off. A restart breaks the active infection, and the attacker has to get in all over again. Every new try costs them money and makes it more likely they'll get caught. The US National Security Agency also recommends turning phones off and on weekly. It's a good habit, not a cure: some spyware survives a restart. If you have a serious suspicion, ask an expert first, because restarting can destroy evidence.
- **Lockdown Mode on iPhone:** If you're at high risk, turn it on in Settings > Privacy & Security > Lockdown Mode. It:
  - Blocks most attachment types and links in Messages
  - Blocks FaceTime calls from people you haven't called recently
  - Switches off complex web technologies and other known ways in

{{< alert level="critical" >}}

**If you're at high risk, treat Lockdown Mode as a must.** Turn it on in Settings > Privacy & Security > Lockdown Mode. It blocks most attachments in Messages, FaceTime calls from strangers and other known ways in. Some websites will load slowly or look odd. That's the price. Keep restarting your phone from time to time even with Lockdown Mode on.

{{< /alert >}}
- **Advanced Protection on Android:** Android 16 and later have a similar switch: Settings > Security & privacy > Advanced Protection (on some phones under "Other settings"). It turns on Google's strongest protections together and blocks apps from unknown sources. On supported phones you can also turn on Intrusion Logging, which keeps an encrypted record that can help experts investigate an attack later.
- **Consider turning off iMessage and FaceTime:** Both are on by default, and spyware such as Pegasus has used iMessage as a way in. Costin Raiu, former director of Kaspersky's research team, recommends turning them off if Pegasus is a realistic threat to you. You give something up, though: your messages then go out as ordinary SMS unless you use an app such as Signal. Lockdown Mode is the middle way.
- **Use a different browser:** Some attacks are built for the browser that came with your phone and don't work properly in others, such as Firefox Focus. On iPhone almost all browsers run on the same engine underneath (WebKit), so this helps only a little. Treat it as an extra, not as your main protection.
- **Google Play Protect on Android:** Open the Play Store, tap your profile picture and make sure Play Protect is on. Scan regularly.
- **The strongest protection against exploits:** Keep the operating system up to date (see [Device Security](/en/device-security/)) and turn on Lockdown Mode or Advanced Protection. Apple and Google close most of these holes as soon as they learn about them, and many attack kits use holes that have already been fixed. Every update you put off increases your risk.
- **Don't download a file if you don't know where it came from:** Especially .apk files (Android apps) and installers. This is one of the main ways that spyware such as FinFisher spreads.
- **Keep "Install unknown apps" off on Android:** Search for it in Settings and make sure no app has this permission. Install apps only from Google Play or the App Store.
- **Watch out for phishing pages:** Fake pages for "party member sign-in", "supporter survey", "press accreditation" or "live protest map" are most common in political periods. Enter your password only in the official app or at the official address. Always check the address bar.
- **Learn to recognize fake domains:** Well-organized hacking groups (experts call them APTs) register addresses that look very much like the real ones. These examples come from published research on APT28, a group that Western governments link to Russian military intelligence:
  - `qov.hu.com` instead of `gov.hu` (Hungarian government)
  - `poczta.mon.q0v.pl` instead of `poczta.mon.gov.pl` (Polish defense ministry mail)
  - `login-osce.org` instead of `osce.org` (OSCE)
  - Notice the tricks: a "q" for a "g", a zero for an "o", an extra word with a hyphen. They're made for people who only glance at the address bar. Read the address letter by letter before you sign in. Better still, use a passkey or a password manager: neither will fill in your details on a fake domain.
- **Choose your VPN carefully:** Some attacks happen on the network: a mobile operator or someone on the same Wi-Fi redirects you while you visit an unencrypted (HTTP) site. A VPN helps against this, but not every VPN is safe:
  - Avoid free VPNs whose business model you don't understand
  - Pick a provider that asks for little personal data and lets independent experts check it
  - Go for open source technology such as WireGuard or OpenVPN
  - Choose a provider that has been around for years, not a new one
  - Turn on "HTTPS only" in your browser as well
- **Make a regular encrypted backup:** On iPhone, make one with Finder or iTunes once a month. If you ever suspect something, an expert can examine it with the Mobile Verification Toolkit (MVT). MVT is a tool for specialists. Its developers say it isn't meant for checking yourself, and a clean result doesn't prove that a phone is clean.
- **Save diagnostic files if you're at high risk:** On iPhone, press Volume Up, Volume Down and the side button together for about 1 to 1.5 seconds, then let go. You should feel a short vibration. If you hold them too long, the power off and SOS screen appears. The phone creates a file called sysdiagnose, which you'll find after a few minutes in the analytics data under Settings > Privacy & Security > Analytics & Improvements. It can be valuable evidence later. Copy it to an external drive, and give it only to an expert you trust, because it contains private information.
- **Take Apple's threat notifications seriously:** Apple warns people it believes have been targeted by mercenary spyware. You'll see the warning when you sign in at account.apple.com. A real one never asks you to tap a link, install anything or give a password or code. If you receive one, contact the Access Now helpline.
- **Consider changing platforms:** If you use iOS, think about switching to Android for a while, or the other way round. Some attackers buy tools for only one system, and switching spoils their plan.
- **Get a second, secure device:** If you're at very high risk, consider a second phone with GrapheneOS (a hardened version of Android). Use it for your most sensitive work only, without linking it to your usual number. Choose a messenger that doesn't need a phone number, such as Session. It depends on donations and came close to closing in 2026, so check that it's still being updated (see [Messaging Security](/en/messaging-security/)). An attacker who knows your number can try to reach you through every app that is tied to it. See [The Two-Phone System](/en/two-phone-system/).

{{< dodont >}}
+ Restart your phone from time to time (even when you suspect nothing)
+ Turn on Lockdown Mode (iPhone) or Advanced Protection (Android)
+ Keep Google Play Protect on (Android)
+ Download files only after you've checked where they come from
+ Make a regular encrypted backup that an expert can examine
+ Install updates as soon as they come out
- Don't install apps from unknown sources
- Don't leave iMessage and FaceTime wide open if you're at high risk
- Don't use a free VPN you know nothing about
- Don't tap suspicious links
- Don't sign in without checking the address bar
{{< /dodont >}}

## 27.5 If You Suspect Your Phone Is Compromised

1. **Stop using that phone for sensitive conversations and tasks.** Keep it away from sensitive places.
2. **Protect the evidence.** Don't delete apps, don't update, don't reset.
3. **Contact an expert from a different, clean device.** If you're a journalist, an activist or work for a civil society organization, contact the [Access Now Digital Security Helpline](https://www.accessnow.org/help/). It's free, open around the clock and works in several languages, among them English, Spanish, French, Arabic, Russian and Portuguese. Amnesty International's Security Lab also supports civil society. If none of these fits you, find a digital forensics expert you can trust (someone who examines devices for evidence). To file a criminal complaint, go to the police or a prosecutor. If you suspect the authorities themselves, talk to a lawyer first.
4. **Decide together with the expert whether to turn off or restart the phone, or make a backup.** They may need a backup to examine, and turning the phone off can destroy evidence.
5. **Change your passwords from a clean device** and close all sessions.
6. **After the examination,** reset or replace the phone as the expert advises. Don't restore apps or settings from an old backup.

**If the person watching you may be a partner, an ex or a relative,** plan for your safety first. Even changing passwords or putting the phone aside can tell them that you know: [If Your Partner or Ex Is Tracking You](/en/if-your-partner-is-tracking-you/)

{{< checklist title="If You Suspect Your Phone Is Compromised" >}}
- Stopped sensitive conversations and tasks on that phone
- Protected the evidence: no apps deleted, no update, no reset
- Contacted an expert from a clean device
- Decided with the expert about turning it off and making a backup
- Changed all passwords from a clean device
- MVT examination done by an expert
- Asked the expert whether to replace the SIM card
{{< /checklist >}}

## 27.6 If the Infection Is Confirmed

If an expert confirms that your phone has Pegasus, Predator or something similar on it, treat that phone as **radioactive waste.** Ordinary cleaning isn't enough. Start these steps only after the expert has finished examining it:

1. **Take the phone out of use:** Even a factory reset may not solve it completely, because some spyware can stay on the device. Have a trusted digital forensics lab examine the phone first. Once the evidence is safe, reset or destroy the phone, as the expert advises.
2. **Replace the SIM card:** Stop using the old one and get a new one from your carrier. Ask whether you should change your number too.
3. **Don't move anything from the old backup to the new phone:** Old apps, settings and system files in particular must not go to the new phone. Start from scratch.
4. **Change every password:** The old ones are no longer safe. Use a clean device and choose new, strong and unique passwords, or passkeys.
5. **MVT examination:** The Mobile Verification Toolkit is an open source tool released by Amnesty International's Security Lab. It searches a phone or its backup for traces of Pegasus, Predator and similar spyware. This is part of the examination in step 1. Have it done by a trusted expert before the reset.
6. **Warn the people around you:** Your friends, family, colleagues and sources were exposed as well. Tell them in a safe way, so they can protect themselves and get their phones checked.

{{< accordion question="Spyware comparison table" id="spyware-compare" >}}

<table>
<thead>
<tr><th>Spyware</th><th>Maker</th><th>How it gets in</th><th>Persistence</th><th>Reach</th></tr>
</thead>
<tbody>
<tr><td><strong>Pegasus</strong></td><td>NSO Group (Israel)</td><td>Zero-click</td><td>Recent versions mostly run in memory. A restart can remove them, but the phone can be infected again</td><td>Photos, messages, location, microphone</td></tr>
<tr><td><strong>Predator</strong></td><td>Cytrox / Intellexa</td><td>Mostly one-click</td><td>Can persist on the device</td><td>Microphone, camera, messages</td></tr>
<tr><td><strong>Graphite</strong></td><td>Paragon (Israel)</td><td>Zero-click</td><td>Little is publicly known</td><td>Messages in chat apps</td></tr>
<tr><td><strong>FinFisher</strong></td><td>FinFisher (Germany)</td><td>Fake APK, phishing</td><td>Persistent</td><td>Microphone, camera, chats</td></tr>
<tr><td><strong>Galileo</strong></td><td>Hacking Team (Italy)</td><td>Phishing, fake updates</td><td>Medium</td><td>Broad surveillance</td></tr>
<tr><td><strong>Subzero</strong></td><td>DSIRF (Austria)</td><td>Windows zero-days</td><td>On computers</td><td>Windows computers, document theft</td></tr>
</tbody>
</table>

{{< /accordion >}}

**Attack chain:** A mercenary spyware attack usually has three stages:

1. **Infection:** The spyware reaches the target through a zero-click or one-click attack, such as a specially crafted message or a link sent by SMS.
2. **Access:** It reaches the sensors and data on the device: microphone, camera, GPS, messages, call logs, WhatsApp and Signal chats.
3. **Exfiltration:** The collected data is encrypted and sent to the attacker's server.

It's very hard to spot this on your own, because it leaves very few traces. Only an expert with the right tools can find them, and not always. Here's what protects you:

- Regular security updates
- Fewer apps
- No links from risky or unexpected senders

**Analogy:** Government-grade spyware is like a burglar with a copy of your key. The door isn't broken, there are no marks, and they come and go while you're out. A better lock won't make you untouchable, but it makes that key much harder and much more expensive to copy.

## Related Chapters

- [Spyware](/en/spyware/)
- [Device Security](/en/device-security/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Viruses and Malware](/en/viruses-and-malware/)
- [If Your Partner or Ex Is Tracking You](/en/if-your-partner-is-tracking-you/)
