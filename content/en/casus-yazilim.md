---
title: 'Spyware'
description: 'How to spot spyware and stalkerware on Android and iPhone, what to check and what not to do when you are suspicious.'
lastmod: 2026-12-23
slug: 'spyware'
hero: '/img/hero/casus-yazilim.webp'
---

Your phone gets warm at night. The battery drains like water. The screen lights up by itself. You notice traces of messages you don't recognize. Your first thought is "that last update was bad" or "the battery is getting old". Usually you're right. But sometimes the answer is harder to hear: someone is inside your phone, sitting there quietly, writing down what you do and listening to what you say. The signs of spyware often look like harmless problems. But when you see several of them together, you have good reason to be suspicious.

{{< scenario label="Scenario: My phone is acting strange" >}}
<strong>"My phone is acting strange."</strong> It's hot at night, the battery is empty by noon, the screen comes on by itself, and once there was a message that vanished before you could read it. Has someone broken into your phone, or is the battery just four years old? In this chapter you'll learn how to tell the difference.
{{< /scenario >}}

No single sign proves that there's spyware on your phone. If you see several together, take a serious look. The table below shows the most common signs and what may be behind them.

**Quick tip:** Do this now, it takes 10 seconds. Open Settings > Battery. Which app uses the most power? If it's one you don't recognize, treat that as a warning sign.

## 26.1 Quick Diagnosis: Table of Signs

<table>
<caption>Signs of spyware and what they can mean</caption>
<thead>
<tr>
  <th scope="col">Sign</th>
  <th scope="col">What may be happening</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Overheating</strong></td>
  <td>The phone is hot although you haven't touched it. Something in the background may be using the microphone, sending your location or taking screenshots.</td>
</tr>
<tr>
  <td><strong>Battery drains fast</strong></td>
  <td>If the charge disappears without heavy use, something is running all the time.</td>
</tr>
<tr>
  <td><strong>Screen turns on by itself</strong></td>
  <td>If the lock screen lights up without a notification, someone may be controlling the phone remotely.</td>
</tr>
<tr>
  <td><strong>Camera or microphone indicator appears</strong></td>
  <td>If the green or orange dot shows while you're doing nothing, an app is using the camera or microphone in the background.</td>
</tr>
<tr>
  <td><strong>Mobile data runs out quickly</strong></td>
  <td>Spyware uploads what it collects to its own server. Check your data usage settings.</td>
</tr>
<tr>
  <td><strong>Device is slow or freezes</strong></td>
  <td>If letters appear late when you type and apps freeze, a keylogger (software that records every key you press) may be taking down your passwords. Some keyloggers are installed permanently. On computers, others run only in memory (RAM) and leave almost no trace.</td>
</tr>
<tr>
  <td><strong>Screen flickers when you click (computer)</strong></td>
  <td>A screenlogger may be active. This kind of software takes a screenshot at every mouse click, for example to capture what you press on a bank's on-screen keyboard.</td>
</tr>
<tr>
  <td><strong>Still strange after a restart</strong></td>
  <td>Some spyware survives a restart. Some disappears with it, but the phone can be infected again. If the problem keeps coming back, consider advanced spyware.</td>
</tr>
<tr>
  <td><strong>Unknown messages and calls</strong></td>
  <td>Calls from strange numbers in your WhatsApp log that you never answered, or traces of odd messages that have been deleted, can point to an attempted zero-click attack, the kind that works without you tapping anything.</td>
</tr>
</tbody>
</table>

**If you see three or more of these signs together,** take it seriously: it could be spyware. An old battery or a faulty update can cause the same signs, and the checks below will give you an idea. If you think someone is after you in particular, go to section 26.3 before you delete anything.

## 26.2 Checking Your Own Phone

{{< alert level="critical" >}}**If the person watching you could be a partner, an ex-partner or someone you live with, don't start here.** They may be able to see what you search for, change or remove on this phone. Use a device they have never had access to, and contact a domestic abuse service before you check, change or delete anything. Read "Could my partner have put spyware on my phone?" at the end of this section.{{< /alert >}}

Once you've noticed the signs, look at the phone more closely. Menu names vary a little between brands and versions. If you can't find one, use the search box at the top of Settings.

### Android

1. Open **Settings > Apps** and go through the full list. Look for apps you don't recognize, with no name or an odd icon.
2. Search Settings for **device admin apps**. If you see an app there that you don't recognize, spyware may have given itself special powers.
3. Under **Settings > Apps > Special app access**, check **All files access**. Then check which apps have **Accessibility** access, which stalkerware likes to abuse. If something looks suspicious, photograph the screen with another device and make a note.
4. Open your **data usage** settings. See how much each app uses, and write down any that use far more than you'd expect.
5. Make sure **Google Play Protect** is on. Open the Play Store, tap your profile picture, choose Play Protect and run a scan.
6. Check your **notification history**, if it's turned on, for notifications that were dismissed or hidden.

### iPhone

1. Open **Settings > Privacy & Security > App Privacy Report**. See which apps used your location, camera or microphone, and when.
2. Go to **Settings > General > VPN & Device Management**. A configuration profile you don't recognize can be a sign of spyware. A work or school phone will normally have one.
3. In **Settings > Battery**, look at recent usage and find out where any unexpected drain comes from.
4. In **Settings > Privacy & Security > Safety Check**, review which people and apps can see your information, and stop sharing that you don't want. Remember that the other person may notice.
5. Look at **Analytics & Improvements** in the same menu. These logs are hard to read unless you're an expert, but they can help a specialist.
6. Make sure iOS is up to date. Apple releases security fixes regularly. If you have a serious suspicion, talk to an expert before you update: evidence may be lost.

{{< accordion question="Can I use an app to scan my phone for spyware?" id="scanner-apps" >}}
Yes, with care. Apps such as Malwarebytes or Certo can do a basic scan and may find common stalkerware. Advanced spyware such as Pegasus and Predator is designed to hide from them. A "clean" result doesn't mean you're 100% safe. If you have a serious suspicion, follow the protocol in [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/).
{{< /accordion >}}

{{< accordion question="Could my partner have put spyware on my phone?" id="stalkerware-partner" >}}
Sadly, yes. This is called stalkerware: software installed by someone close to you who had the phone in their hands for a few minutes. People use it to watch and control someone. It often hides behind a harmless name such as "System Service". Remember too that a partner may not need an app at all, if they know your passcode or share your Apple or Google account.

If someone has had physical access to your phone and you see the signs above, consider this possibility. **Don't remove the app straight away.** The person watching may notice, and their behavior may get worse. Removing it also deletes evidence. Plan for your own safety first. Use a different phone or computer that they can't reach to look for help and to contact someone you trust or a domestic violence service. The [Coalition Against Stalkerware](https://stopstalkerware.org/) lists support organizations in many countries. If you're in danger, call your emergency number (112 in the EU, 999 in the UK, 911 in the US and Canada).
{{< /accordion >}}

## 26.3 What to Do, and Not Do, When You Are Suspicious

{{< alert level="warning" >}}Don't rush to the factory reset button. A reset removes a lot of spyware, but with the most advanced kinds (Pegasus, Predator, Paragon) it's no guarantee on its own. It also destroys the evidence. For the same reason, don't delete apps or install updates. Protect the evidence first, then act.{{< /alert >}}

If you suspect spyware, follow these steps:

1. **Stay calm.** Decisions made in a hurry are usually the wrong ones.
2. **Stop using that phone for anything sensitive.** No private conversations, no secret messages, no banking. Don't take it into meetings or anywhere else you talk about private things.
3. **Protect the evidence.** Don't delete apps, don't update, don't reset. Use another device to photograph the battery and data usage screens and the list of suspicious apps.
4. **Contact an expert from a different, clean device.** If you're a journalist, an activist or work for a civil society organization, contact the [Access Now Digital Security Helpline](https://www.accessnow.org/help/). It's free. If not, find a digital forensics expert you can trust (someone who examines devices for evidence). Decide together with them whether to turn the phone off, restart it or make a backup.
5. **Change your passwords from a clean device.** Don't sign in from the suspect phone. Start with email and banking, close all sessions and turn on two-factor authentication. If the suspect is a partner or someone you live with, make a safety plan first: sudden changes can tell them that you know.
6. **Go to the diagnosis chapter.** If you suspect advanced spyware (Pegasus, Predator), follow the "If You Suspect Your Phone Is Compromised" protocol in [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/).

{{< dodont >}}
+ Photograph the list of suspicious apps with another device
+ Record the battery and data usage screens the same way
+ Change email and banking passwords from another device you trust
+ Make sure two-factor authentication is on
+ Contact an expert from a clean device and decide the next steps together
- Don't delete apps, update or reset the phone: evidence is lost
- Don't change your passwords on the suspect phone
- Don't install an unknown "spyware cleaner" app
- Don't write about your suspicion on that phone, or talk about it nearby
{{< /dodont >}}

{{< checklist title="Spyware Suspicion Checklist" >}}
- Battery usage checked (is anything draining it unexpectedly?)
- Data usage checked (is anything unusually high?)
- App list checked for anything suspicious
- Background apps checked
- Recently installed apps checked
- Profiles checked (iPhone: Settings > General > VPN & Device Management)
{{< /checklist >}}

**Real incident:** In August 2016 Ahmed Mansoor, a human rights activist living in the United Arab Emirates, received two text messages on his iPhone. They promised "new secrets" about people tortured in the country's prisons and contained a link. Mansoor didn't tap it. He forwarded the messages to researchers at Citizen Lab. They found that the link would have used a chain of unknown flaws to put the Pegasus spyware on his phone. Apple released an update that closed the holes. The lesson is simple: don't tap a suspicious link, send it to an expert.

**How it works:** First, the spyware has to get onto your phone: through a fake app, a phishing link, a few minutes of physical access or a zero-click flaw. Once it's in, it can collect screenshots, messages, call logs, location and microphone recordings. It packs everything up and quietly sends it to the attacker while you use the phone as usual. That's why data usage is one of the first things to check. Advanced spyware may send so little that you won't see it there.

**Analogy:** Spyware is like an uninvited guest who lives in your attic. You think you're alone at home. They hear every word, read the mail on your table and never make a sound.

## Related Chapters

- [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/)
- [Device Security](/en/device-security/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Social Engineering](/en/social-engineering/)
- [Handing Over Your Phone](/en/handing-over-your-phone/)
- [Viruses and Malware](/en/viruses-and-malware/)
- [Children's Digital Safety](/en/childrens-digital-safety/)
- [Travel and Border Security](/en/travel-and-borders/)
- [If Your Partner or Ex Is Tracking You](/en/if-your-partner-is-tracking-you/)
