---
title: 'Spyware'
description: 'How to spot spyware and stalkerware on Android and iPhone, what to check and what not to do when you are suspicious.'
slug: 'spyware'
hero: '/img/hero/casus-yazilim.webp'
---

Your phone gets warm at night. The battery drains like water. The screen lights up by itself. You notice traces of messages you do not recognize. Your first thought is "that last update was bad" or "the battery is getting old". Usually you are right. But sometimes the answer is less comfortable: someone is inside your phone, sitting quietly, noting what you do and listening to what you say. The signs of spyware often look like harmless problems. When several of them come together, you have good reason to be suspicious.

{{< scenario label="Scenario: My phone is acting strange" >}}
<strong>"My phone is acting strange."</strong> It is hot at night, the battery is empty by noon, the screen comes on by itself, and once there was a message that vanished before you could read it. Has someone broken into your phone, or is the battery just four years old? In this chapter you will learn how to tell the difference.
{{< /scenario >}}

No single sign proves that there is spyware on your phone. Several together deserve a serious look. The table below lists the most common signs and what may be behind them.

**Quick tip:** Do this now, it takes 10 seconds. Open Settings > Battery. Which app uses the most power? If it is one you do not recognize, treat that as a warning sign.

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
  <td>The phone is hot although you have not touched it. Something in the background may be using the microphone, sending your location or taking screenshots.</td>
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
  <td>If the green or orange dot shows while you are doing nothing, an app is using the camera or microphone in the background.</td>
</tr>
<tr>
  <td><strong>Mobile data runs out quickly</strong></td>
  <td>Spyware uploads what it collects to its own server. Check your data usage settings.</td>
</tr>
<tr>
  <td><strong>Device is slow or freezes</strong></td>
  <td>If letters appear late when you type and apps freeze, a keylogger may be recording every password. Some keyloggers are installed permanently. On computers, others run only in memory (RAM) and leave almost no trace.</td>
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
  <td>Calls from strange numbers in your WhatsApp log that you never answered, or traces of odd messages that have been deleted, can point to an attempted zero-click attack.</td>
</tr>
</tbody>
</table>

**If you see three or more of these signs together,** take the possibility of spyware seriously. An old battery or a faulty update can cause the same signs, and the checks below will give you an idea. If you suspect a targeted attack, go to section 26.3 before you delete anything.

## 26.2 Checking Your Own Phone

{{< alert level="critical" >}}**If the person watching you could be a partner, an ex-partner or someone you live with, do not start here.** They may be able to see what you search for, change or remove on this phone. Use a device they have never had access to, and contact a domestic abuse service before you check, change or delete anything. Read "Could my partner have put spyware on my phone?" at the end of this section.{{< /alert >}}

Once you have noticed the signs, look at the phone more closely. Menu names vary a little between brands and versions. If you cannot find one, use the search box at the top of Settings.

### Android

1. Open **Settings > Apps** and go through the full list. Look for apps you do not recognize, with no name or an odd icon.
2. Search Settings for **device admin apps**. If there is an administrator you do not recognize, spyware may have given itself special powers.
3. Under **Settings > Apps > Special app access**, check **All files access**. Then check which apps have **Accessibility** access, which stalkerware likes to abuse. If something looks suspicious, photograph the screen with another device and make a note.
4. Open your **data usage** settings. See which app uses how much, and note any that use far more than you would expect.
5. Make sure **Google Play Protect** is on. Open the Play Store, tap your profile picture, choose Play Protect and run a scan.
6. Check your **notification history**, if it is turned on, for notifications that were dismissed or hidden.

### iPhone

1. Open **Settings > Privacy & Security > App Privacy Report**. See which apps used your location, camera or microphone, and when.
2. Go to **Settings > General > VPN & Device Management**. A configuration profile you do not recognize can be a sign of spyware. A work or school phone will normally have one.
3. In **Settings > Battery**, look at recent usage and find out where any unexpected drain comes from.
4. In **Settings > Privacy & Security > Safety Check**, review which people and apps can see your information, and stop sharing that you do not want. Remember that the other person may notice.
5. Look at **Analytics & Improvements** in the same menu. These logs are hard to read for non-experts, but they can help a specialist.
6. Make sure iOS is up to date. Apple releases security fixes regularly. If you have a serious suspicion, talk to an expert before you update: evidence may be lost.

{{< accordion question="Can I use an app to scan my phone for spyware?" id="scanner-apps" >}}
Yes, with care. Apps such as Malwarebytes or Certo can do a basic scan and may find common stalkerware. Advanced spyware such as Pegasus and Predator is designed to hide from them. A "clean" result does not mean you are 100% safe. If you have a serious suspicion, follow the protocol in [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/).
{{< /accordion >}}

{{< accordion question="Could my partner have put spyware on my phone?" id="stalkerware-partner" >}}
Sadly, yes. This is called stalkerware: software installed by someone close to you who had the phone in their hands for a few minutes. It is used to control and monitor. It often hides behind a harmless name such as "System Service". Remember too that a partner may not need an app at all, if they know your passcode or share your Apple or Google account.

If someone has had physical access to your phone and you see the signs above, consider this possibility. **Do not remove the app straight away.** The person watching may notice, and their behavior may get worse. Removing it also deletes evidence. Plan for your own safety first. Use a different phone or computer that they cannot reach to look for help and to contact someone you trust or a domestic violence service. The [Coalition Against Stalkerware](https://stopstalkerware.org/) lists support organizations in many countries. If you are in danger, call your emergency number (112 in the EU, 999 in the UK, 911 in the US and Canada).
{{< /accordion >}}

## 26.3 What to Do, and Not Do, When You Are Suspicious

{{< alert level="warning" >}}Do not rush to the factory reset button. A reset removes a lot of spyware, but with the most advanced kinds (Pegasus, Predator, Paragon) it is no guarantee on its own. It also destroys the evidence. For the same reason, do not delete apps or install updates. Protect the evidence first, then act.{{< /alert >}}

If you suspect spyware, follow these steps:

1. **Stay calm.** Decisions made in a hurry are usually the wrong ones.
2. **Stop using that phone for anything sensitive.** No private conversations, no confidential messages, no banking. Keep it out of meeting rooms and other sensitive places.
3. **Protect the evidence.** Do not delete apps, do not update, do not reset. Use another device to photograph the battery and data usage screens and the list of suspicious apps.
4. **Contact an expert from a different, clean device.** If you are a journalist, an activist or work for a civil society organization, contact the [Access Now Digital Security Helpline](https://www.accessnow.org/help/). It is free. If not, find a reputable digital forensics expert. Decide together with them whether to turn the phone off, restart it or make a backup.
5. **Change your passwords from a clean device.** Do not sign in from the suspect phone. Start with email and banking, close all sessions and turn on two-factor authentication. If the suspect is a partner or someone you live with, make a safety plan first: sudden changes can tell them that you know.
6. **Go to the diagnosis chapter.** If you suspect advanced spyware (Pegasus, Predator), follow the "If You Suspect Your Phone Is Compromised" protocol in [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/).

{{< dodont >}}
+ Photograph the list of suspicious apps with another device
+ Record the battery and data usage screens the same way
+ Change email and banking passwords from another device you trust
+ Make sure two-factor authentication is on
+ Contact an expert from a clean device and decide the next steps together
- Delete apps, update or reset the phone: evidence is lost
- Change your passwords on the suspect phone
- Install an unknown "spyware cleaner" app
- Write about your suspicion on that phone, or talk about it nearby
{{< /dodont >}}

{{< checklist title="Spyware Suspicion Checklist" >}}
- Battery usage checked (is anything draining it unexpectedly?)
- Data usage checked (is anything unusually high?)
- App list checked for anything suspicious
- Background apps checked
- Recently installed apps checked
- Profiles checked (iPhone: Settings > General > VPN & Device Management)
{{< /checklist >}}

**Real incident:** In August 2016 Ahmed Mansoor, a human rights activist living in the United Arab Emirates, received two text messages on his iPhone. They promised "new secrets" about people tortured in the country's prisons and contained a link. Mansoor did not tap it. He forwarded the messages to researchers at Citizen Lab. They found that the link led to a chain of unknown flaws that would have installed the Pegasus spyware on his phone. Apple released an update that closed the holes. The lesson is clear: do not tap the suspicious link, send it to an expert.

**How it works:** Spyware first has to reach your phone: through a fake app, a phishing link, a few minutes of physical access or a zero-click flaw. Once it is in, it can collect screenshots, messages, call logs, location and microphone recordings. It packs the data and sends it to the attacker's server in the background while you use the phone as usual. That is why data usage is one of the first things to check. Advanced spyware may send so little that you will not see it there.

**Analogy:** Spyware is like an uninvited guest who lives in your attic. You think you are alone at home. They hear every word, read the mail on your table and never make a sound.

## Related Chapters

- [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/)
- [Device Security](/en/device-security/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Social Engineering](/en/social-engineering/)
- [Handing Over Your Phone](/en/handing-over-your-phone/)
- [Viruses and Malware](/en/viruses-and-malware/)
- [Children's Digital Safety](/en/childrens-digital-safety/)
- [Travel and Border Security](/en/travel-and-borders/)
