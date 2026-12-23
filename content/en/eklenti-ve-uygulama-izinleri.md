---
title: 'Extensions and App Permissions'
description: 'App permissions, Android and iPhone privacy settings, extension safety, the risks of sideloading, and how to review what you have allowed.'
lastmod: 2026-12-23
slug: 'extensions-and-app-permissions'
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

You've just downloaded an app. It says it would like access to your camera, contacts, location, microphone and photos. What do you do? You tap "Allow". You want to use the app, and it feels like you have no choice. You do. Not every app needs to get into everything. Why would a flashlight look at your contacts? Why would a game need your microphone? Why should a wallpaper app know where you are?

App permissions are the doors of your device. If you open every door to every app, you'll never know which one let something bad in.

**Rule of thumb:** If you don't know what an app is asking for and why, say no.

## 10.1 What Is a Permission, and Why Does It Matter?

- **What it means:** When you give a permission, you let an app use one part of your phone: camera, microphone, location, contacts, photos, SMS, call log...
- **Why it matters:** An app that looks harmless could watch through your camera, follow your movements or copy everyone in your address book.
- **Rule:** The less you let an app do, the less harm it can do. Experts call this the principle of least privilege.

## 10.2 Android App Permissions

- **Where to look:** Settings > Apps > [app name] > Permissions. To see everything by type, open the Permission manager under your phone's privacy settings. Names differ slightly between phone brands.
- **How to check:**
  - Open the permission list for each app
  - Prefer "Allow only while using the app" or "Ask every time"
  - Set anything unnecessary to "Don't allow"
- **Watch closely:** Camera, microphone, location, contacts, SMS, call log, phone, and accessibility access

{{< alert level="warning" >}}
If an app follows your location in the background all the time, be suspicious. In the Permission manager, open Location and see which apps are allowed "all the time". Few apps need that: a family location or device finder app perhaps, but not a game or a shopping app.
{{< /alert >}}

## 10.3 iPhone (iOS) App Permissions

- **Where to look:** Settings > Privacy & Security
- **Each type has its own list:** Location Services, Camera, Microphone, Photos, Contacts, Bluetooth, Local Network...
- **Location:** Choose "While Using the App" rather than "Always". Turn off "Precise Location" for apps that only need to know your city, such as weather.
- **Photos:** Choose "Limited Access" to share only the photos you pick, not your whole library.
- **Camera and microphone:** When an app is using the camera, a green dot appears at the top of the screen. For the microphone alone it's orange. If you see a dot when you don't expect one, open Control Center to find out which app it is.

{{< dodont >}}
+ [minimum] Check your apps' permissions regularly
+ Choose "While using the app" for location
+ Allow only what the app really needs
+ [best] Use "Limited Access" for photos
- Don't allow everything just to get started
- Don't give every app location access in the background
- Don't install apps from unknown sources
{{< /dodont >}}

## 10.4 Which Permissions Are Risky?

<table>
<caption>App permissions at a glance</caption>
<thead>
<tr><th scope="col">Permission</th><th scope="col">Risk</th><th scope="col">When to Allow It</th></tr>
</thead>
<tbody>
<tr><td>CAMERA</td><td>The app could take photos or video without you noticing</td><td>Only for apps that take photos or video (Instagram, WhatsApp, your camera app)</td></tr>
<tr><td>MICROPHONE</td><td>The app could record your conversations</td><td>Only for calls, voice messages and recording (WhatsApp, Signal, voice recorder)</td></tr>
<tr><td>LOCATION</td><td>The app knows where you are at any moment</td><td>Only for maps and navigation, "While using" rather than "Always"</td></tr>
<tr><td>CONTACTS</td><td>The app collects your whole address book</td><td>Only for messaging apps (WhatsApp, Signal)</td></tr>
<tr><td>PHOTOS</td><td>The app can reach every photo you have</td><td>With "Limited Access", not the whole library</td></tr>
<tr><td>SMS</td><td>The app can read your messages, including sign-in codes</td><td>Almost never, apart from your messaging app</td></tr>
</tbody>
</table>

## 10.5 Installing Apps from Outside the Store (Sideloading)

- **Rule:** Stay with the official app stores (App Store, Google Play) unless you know exactly what you're doing.
- **Why:** Official stores check apps before and after they're published. They aren't perfect, but a file from a website or a chat message may have been checked by nobody.
- **Android:** Keep "Install unknown apps" switched off for every app on the phone. It's very risky to download an APK file (an Android app file) from a link and install it. That's exactly how fake bank and delivery apps get around.
- **iPhone:** Download from the App Store. In some regions, including the EU, iPhones can also use other app marketplaces. If you use one, choose it with care. Watch out for "enterprise app" and "device management" profiles too: if someone is pushing you to install a profile you don't understand, it may be an attack.

## 10.6 Browser Extension Permissions

Browser extensions are apps too, and they have permissions of their own.
- **Do:** Read what an extension asks for before you add it. Be suspicious of "Read and change all your data on all websites". Ad blockers and password managers have a good reason to ask for it. A wallpaper or coupon extension doesn't.
- **Don't:** Give "read and change" access to little-known extensions.
- **Do:** Limit an extension to certain sites or to "On click" if your browser offers it, and remove the ones you don't use.

## 10.7 Before You Install a New App

{{< checklist title="New App Checklist" >}}
- Is it from the official store?
- Is the developer's name genuine, and does it match the company's website?
- Does it have a solid number of downloads (10,000 or more)?
- Do the reviews sound real? (If they're all five stars and strangely alike, they may be bots)
- Which permissions does it want, and do they make sense?
- Does it really need the camera, microphone or location?
{{< /checklist >}}

**Real case:** In 2013 the US Federal Trade Commission took action against the maker of "Brightest Flashlight", a popular free Android app. According to the FTC, the app sent users' precise location and device identifiers to third parties, including advertising networks, without telling them properly. Even the button for saying no was misleading, because the app was already sending data before people chose. The lesson: a tiny app can be a big data collector.

**Think of it this way:** Permissions are like having guests. Someone with a key to your home can come in at any time. Someone who can only ring the bell waits at the door. Don't hand every app a key.

{{< scenario label="Scenario: The Flashlight App" >}}
You install a flashlight app. It asks for your camera, contacts, location and microphone. You tap "Allow" every time, because you just want some light. But a flashlight needs at most the camera, since the light belongs to the camera flash, and often not even that. Why would it look at your contacts? Why should it know where you are? In the background, without you knowing, the app copies your address book to a server. Go to Settings and turn off everything it doesn't need. Better still, delete it: your phone already has a flashlight built in.
{{< /scenario >}}

{{< accordion question="How do I take back a permission?" id="revoke-permission" >}}
On Android, go to Settings > Apps > [app name] > Permissions. On iPhone, go to Settings > Apps > [app name], or Settings > Privacy & Security. There you can switch each permission off or change it to "while using the app". If a feature stops working afterwards, ask yourself whether that feature really needs the permission. A flashlight should work without your contacts. If it refuses to, it wants that permission for something else, so delete the app.
{{< /accordion >}}

{{< accordion question="How do I review my browser extensions?" id="review-extensions" >}}
Go to `chrome://extensions` in Chrome or `about:addons` in Firefox to see everything you have installed. Check what each one is allowed to do. An extension that can read data on all websites can read whatever you see: your bank page, your messages, your email. Remove the ones you don't use. The fewer you have, the safer you are.
{{< /accordion >}}

{{< accordion question="What if an app asks for too many permissions?" id="too-many-permissions" >}}
Say no. If the app truly needs one of them, it should explain why. If it doesn't explain, or the reason makes no sense, look for another app. On both Android and iPhone you can turn permissions off one by one. A well-made app will keep working, just without that feature.
{{< /accordion >}}

{{< accordion question="What should I look for in a browser extension?" id="extension-safety" >}}
Only install extensions when you can tell who made them, and don't collect too many. An extension with access to every page can see your passwords, card details and the sites you visit. Stay away from extensions with poor ratings or from developers nobody has heard of. Be careful as well when an extension you have had for years suddenly asks for new permissions: it may have been sold.
{{< /accordion >}}

## Related Chapters

- [Device Security](/en/device-security/)
- [Browser Security](/en/browser-security/)
- [Weekly Checklist](/en/weekly-checklist/)
- [When Your Family Is Targeted](/en/when-family-is-targeted/)
