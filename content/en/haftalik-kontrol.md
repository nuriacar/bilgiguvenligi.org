---
title: 'Weekly Checklist'
description: 'A short security check to do once a week, even when nothing seems wrong.'
lastmod: 2026-12-23
slug: 'weekly-checklist'
hero: '/img/hero/haftalik-kontrol.webp'
---

{{< alert level="warning" >}}Once a week is best. But even once a month is far better than never. What counts is doing it regularly.{{< /alert >}}

If you pick up one habit from this guide, make it this one. Why every week? Because attackers often work quietly. Spyware installed on Monday can have collected plenty by Friday. If you check only once a month, you may not notice for 30 days, and by then your passwords, messages and photos are long gone. Never checking at all is like living in a house with the front door open.

Attackers don't stand still. Every week there are new security holes and new phishing tricks. A regular check is the easiest way to keep up. Five minutes now can save you weeks of cleaning up later. The habit also sharpens your eye: the more often you look at what is normal, the faster you notice what isn't.

**Quick tip:** Set aside five minutes. Take your phone and look at three things:

1. The list of linked devices
2. The devices that recently signed in to your accounts
3. The list of apps, for anything unknown

If all three are clean, that's a good sign, but it's no guarantee. Advanced spyware doesn't show up in these lists.

**Think of it this way:** The weekly check is like sweeping your front step. Skip it and the dirt piles up, and nobody notices the footprints of an uninvited guest.

Do this once a week, even if nothing looks suspicious:

## 16.1 Linked Devices

- WhatsApp, Telegram, Signal > Settings > Linked devices (called "Devices" in Telegram)
- Is there an active device you don't recognize?
- If so, log it out immediately, then check your two-step verification.

## 16.2 Accessibility Permissions (Android)

- Settings > Accessibility
- Do you see an app switched on here that you didn't install, or that looks suspicious? It shouldn't be. This permission lets an app read your screen and tap for you.
- If it's an ordinary app you don't recognize, take a screenshot, turn the permission off and delete the app.
- If you think someone has put spyware on your phone to watch you, don't delete anything: you would destroy the evidence. Contact an expert from a clean device. (See [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/).)
- If someone close to you, such as a partner or an ex, may be tracking your phone, removing the app could tip them off. Think about your own safety first, and look for help on a device they can't get to.

## 16.3 Unknown Profiles (iPhone)

- Settings > General > VPN & Device Management
- A profile you don't recognize, under the name of a company or person, could mean your device is at risk. A profile installed by your employer or school is normal. If you aren't sure, ask them.
- Take a screenshot first. If you suspect a targeted attack, contact an expert before you delete the profile or reset the device. If you have no such suspicion, remove it.

## 16.4 Sign-In History

- Google: myaccount.google.com > Security & sign-in > Your devices
- Apple: account.apple.com > Devices
- Has someone signed in from a city or country you haven't been to? The location is only approximate, so look at the device and the time as well.
- If you don't recognize a sign-in: change the password at once, turn on two-factor authentication and sign out of all devices.

## 16.5 Your Apps

- Go through the full list under Settings > Apps, not only your home screen.
- Is there anything you don't recognize or don't remember installing?
- If so, look up its name online, take a screenshot, then delete it. If you think you're being targeted, ask an expert before you delete it. Spyware may hide behind names such as "System Service" or "Update".
- Install waiting updates while you're here. This is the most useful minute of the whole check. (If you seriously suspect spyware, don't update. Ask an expert first.)

## 16.6 Location and Movement History

- On your phone, open Google Maps > your profile picture > Your Timeline (the data is now kept on the phone and can't be opened on a computer)
- If you don't use Timeline, is it off? Is the cloud backup on, and do you want it to be?
- On iPhone, open Find My and check who can see your location. On Android, look at location sharing in Google Maps.

## 16.7 When to Change Passwords

- **Rule:** Change a password for a reason, not because of the calendar. Reasons include a leak, a suspicious sign-in, or a password that's weak or reused. When people have to change passwords all the time, they pick ones that are easy to guess. That's why the US standards institute NIST tells services not to require them.
- **Do:** Look over your most important accounts every 90 days. Is the password unique? Has it appeared in a leak? Is two-factor authentication on?
- **Rule:** If anything looks suspicious (an unknown sign-in, an odd message, a phone behaving strangely), don't wait. Change the passwords for those accounts from a clean device.

{{< scenario label="Scenario: The Friday evening check" >}}
It is Friday evening. You're tired and want to watch a show on the couch. But a week's worth of risk has piled up on your phone. You open the settings. First, WhatsApp's linked devices: there's a computer you don't recognize, and you log it out. Next, your Google sign-ins: someone signed in yesterday from a city you have never been to, on a device you don't own. You change the password, sign out of all devices and turn on two-factor authentication. It takes a few minutes. Without this check, the attacker would have spent another week inside your account.
{{< /scenario >}}

{{< dodont >}}
+ Aim for once a week, and at least once a month
+ Pick a fixed day and time for the check
+ Note the result each time so you can see what has changed
+ Stay calm if you find something suspicious
+ Go through linked devices and sign-ins every week, in the same order
- Don't skip a week and tell yourself you'll do it later
- Don't wait until you're suspicious
- Don't skim the list and miss the details
- Don't ignore a suspicious app or sign-in
{{< /dodont >}}

{{< checklist title="Weekly Checklist" >}}
- Linked devices checked (WhatsApp, Telegram, Signal)
- Accessibility permissions checked (Android)
- Unknown profiles checked (iPhone)
- Sign-in history checked (Google, Apple)
- App list checked
- Updates installed
- Location and movement history checked
- No weak, reused or leaked passwords
{{< /checklist >}}

**Attack pattern:** Once spyware is on your phone, it tries to stay unnoticed. It may pretend to be part of the system. It sends no notifications. It doesn't use much battery or data. The weekly check gives you a better chance of catching an app like this early. You look at the list and think: "Wait, I never installed that." Without the check, it could go on collecting for months.

{{< accordion question="Each check in detail" id="weekly-detail" >}}

**Linked devices:** Open "Linked devices" in the settings of WhatsApp and Signal, and "Devices" in Telegram. Only your own computers and tablets should be there. If you see anything else, end that session immediately.

**Accessibility (Android):** Go to Settings > Accessibility. No app you didn't install should be on. If something looks wrong, take a screenshot first. If you suspect a targeted attack, ask an expert before deleting.

**Unknown profiles (iPhone):** Check Settings > General > VPN & Device Management. A profile you don't recognize may mean your device is at risk.

**Sign-ins:** Look at the devices, times and places of recent sign-ins to your Google and Apple accounts. If you don't recognize one, change the password at once.

**App list:** Go through Settings > Apps. Watch for spyware hiding behind names such as "System Service" or "Update". On a Windows computer, PowerShell or WMI processes with no clear reason can be a sign of a fileless attack, one that abuses tools already built into the system.

**Location history:** Check whether Timeline is on in Google Maps and whether it's backed up to the cloud.

**Passwords:** Do any of your important accounts have a weak, reused or leaked password? If something looks suspicious, don't wait: change the password and sign out of all devices.

{{< /accordion >}}

**Example scenario:** Someone puts off updating the computer for weeks. One day they open an email attachment with spyware in it, and it gets in through a hole the update would have closed. Nobody is checking, so for months it sends their emails, documents and messages to a stranger. They find out much later. A simple weekly habit (install updates, look for warning signs, check who's signed in) could have stopped the attack or caught it much sooner.

## Related Chapters

- [Spyware](/en/spyware/)
- [Device Security](/en/device-security/)
- [Spyware Diagnosis and Cleanup](/en/spyware-diagnosis-and-cleanup/)
- [Accounts and Passwords](/en/accounts-and-passwords/)
