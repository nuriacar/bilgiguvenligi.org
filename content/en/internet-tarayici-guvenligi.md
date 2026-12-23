---
title: 'Browser Security'
description: 'Browser settings, extensions, cookies, HTTPS, private windows, ad blockers and safer browsing habits.'
lastmod: 2026-12-23
slug: 'browser-security'
hero: '/img/hero/internet-tarayici-guvenligi.webp'
---

You're browsing. You open a site and ads jump out at you. A notification box says "Allow", so you click it. You install an extension that promises to "speed up your browser". You read a news story while a video plays somewhere behind the page and your phone gets warm. Is any of this normal? No. Your browser is your window onto the internet. How much trouble gets in depends on how far you open it and how well you look after it.

A browser (Chrome, Safari, Firefox, Edge) does more than show web pages. It keeps your history, remembers your passwords, can know your location, and lets sites learn your habits. Most people never open its settings. But a few minutes there will protect you from many common attacks.

**Rule of thumb:** The browser is where you meet the internet. Keep it up to date, don't clutter it, and read the address before you type anything.

## 8.1 Choosing a Browser

- **Our suggestion:** Firefox or Brave. Chrome is everywhere and gets its security fixes quickly, but it sends a lot of data to Google. Safari on iPhone and Mac is somewhere in the middle.
- **Why it matters:** Every browser handles some data about you. Some collect less, and some block ad tracking by default.
- **Do:** Keep your browser up to date, whichever one you use. Everyone already knows the holes in old versions, and so do attackers.
- **For quick, private searches:** Firefox Focus (iOS and Android) blocks trackers and lets you erase the whole session with one tap.

## 8.2 HTTPS and the Padlock

- **Rule:** Before you type anything into a site, read its name in the address bar letter by letter. If the browser says "Not secure", don't enter your details.
- **Careful:** The padlock only tells you that the connection is encrypted. It doesn't tell you that the site is real. Most fake sites have HTTPS too. That's why Chrome dropped the padlock and shows a settings icon instead.
- **Why HTTPS:** It encrypts (scrambles) what goes back and forth between you and the site. Without it, whatever you send is like a postcard: anyone along the way can read it.
- **Do:** Check the address bar on banking, government and shopping sites. If it doesn't start with `https://`, or the name is even slightly different, don't enter your details.
- **Don't:** Click "Continue anyway" on a full-page security warning. Close the page.

{{< alert level="warning" >}}
If your browser warns you that a site isn't safe, leave right away. No warning doesn't mean it's safe, either: on banking, government and shopping sites, check the address letter by letter.
{{< /alert >}}

## 8.3 Browser Extensions

- **Rule:** Fewer extensions, less risk. Each one is another door into your browser.
- **Do:** Install only what you really need. Try to stay at five or fewer.
- **Don't:** Trust unknown extensions that promise to "speed up your browser", "find discounts" or "download videos". Many of them collect your data or stuff extra ads into the pages you visit.
- **Do:** Go through your extensions regularly and remove the ones you don't use. A good extension can be sold to a new owner and turn bad.
- **Worth having:** uBlock Origin (ad blocker; Chrome no longer supports it, so use uBlock Origin Lite there) and your password manager's extension, such as Bitwarden.
- **Do:** Turn on "HTTPS-Only Mode" or "Always use secure connections" in your browser's settings. You no longer need an extension for this.

## 8.4 Cookies and Tracking Protection

- **What they are:** Cookies are small files that websites leave in your browser. They keep you signed in and remember your cart, and they're also used to track you.
- **How they're used against you:** You look at a pair of shoes in one store, and then the same shoes follow you around every other site. That's tracking. It gets worse: an attacker who steals the right cookie can get into your account without your password.
- **Do:** Block third-party cookies (the ones that come from other companies, not the site you're on) in your browser settings.
- **Do:** Turn on tracking protection (Firefox, Brave and Safari have it built in).
- **Don't:** Click "Accept all" on every cookie banner. Choose "Reject all" or "Only necessary". EU and UK rules require consent for most non-essential cookies, advertising ones above all, so sites there should give you a real choice.

{{< dodont >}}
+ Use an up-to-date browser (Firefox, Brave)
+ [minimum] Check the site name in the address bar letter by letter
+ Keep to five extensions or fewer, from sources you trust
+ [best] Use an ad blocker (uBlock Origin)
+ Block third-party cookies
- Don't install extensions you know nothing about
- Don't accept all cookies
- Don't continue past a "Not secure" warning
- Don't save passwords in a shared browser (use a password manager)
{{< /dodont >}}

## 8.5 Private Windows and Browsing History

- **Private window:** Incognito or private mode doesn't keep your history and cookies after you close it. It doesn't make you invisible. Your internet provider and the sites you visit can still see you.
- **Do:** If you have to use a shared computer (library, workplace, hotel lobby, polling station), always use a private window.
- **Don't:** Think a private window protects you from everything. It only cleans up on that device, and not much more.
- **Do:** Clear your browsing history regularly. Once a week is a good rhythm.

## 8.6 Using an Ad Blocker

- **Why:** Ads can be worse than annoying. Some spread malware, some show fake download buttons, some lead to scam sites. Fake ads also appear above the real results in search engines, dressed up as your bank or a well-known app.
- **Do:** Install uBlock Origin (uBlock Origin Lite on Chrome). It blocks ads, trackers and many known malicious sites.
- **Do:** Block ads on your phone too. Brave does it by default.
- **Don't:** Click "Allow" when a site asks to send you notifications, unless you really want them. Fake virus alerts often arrive this way. If you already said yes, remove the site under Notifications in your browser settings.

## 8.7 Autofill and Saved Passwords

- **Rule:** On any computer other people can reach, turn off the browser's "Save passwords" feature. Anyone who sits down at your unlocked computer may get to your passwords.
- **Do:** Use a separate password manager such as Bitwarden instead. (See [Accounts and Passwords](/en/accounts-and-passwords/).)
- **Do:** Delete old passwords stored in the browser once you have moved them.
- **Don't:** Keep your card details in the browser's autofill.
- **A useful warning sign:** Password managers fill in your password only on the site where you saved it. If yours stays silent on a page that looks like your bank, stop and read the address again.

{{< scenario label="Scenario: Signing In on a Shared Computer" >}}
You're volunteering at a polling station and need to send in some figures. The only computer is the school's shared one. Its browser is full of passwords saved by earlier users. You sign in to your own account and do the job. Then the browser asks: "Save this password?" Say no. When you finish, sign out and clear the browsing history. Better still, use a private window from the start, so history and cookies aren't kept. But if there's spyware on that computer, a private window won't save you. Use your own device whenever you can.
{{< /scenario >}}

**Real case:** In 2022 the security company McAfee described five malicious Chrome extensions installed 1.4 million times in total. The most popular ones used the name "Netflix Party". They looked harmless, but in the background they tracked the sites people visited and tampered with cookies to earn commissions on purchases they had nothing to do with. The lesson: don't trust extensions you don't know, and keep the number small.

**Think of it this way:** Your browser is a window in your home. The wider you open the curtains, the more you see, and the more you can be seen. Extensions are the accessories you hang on it. Each one does something useful, but hang too many and you can't tell what's looking in anymore.

{{< checklist title="Browser Security Checklist" >}}
- My browser is on the latest version
- Third-party cookies are blocked
- Tracking protection is on
- An ad blocker is installed (uBlock Origin, or uBlock Origin Lite on Chrome)
- No passwords are saved in the browser (I use a password manager)
- I have five extensions or fewer
- Card details aren't stored in autofill
- I clear my browsing history once a week
{{< /checklist >}}

{{< accordion question="Does a private window hide me completely?" id="does-private-window-hide-me" >}}
No. A private window only stops your own device from keeping history and cookies. Your internet provider, the Wi-Fi network and the sites you visit can still see you. A VPN hides your browsing from the provider and the Wi-Fi network, but any site you sign in to still knows who you are. Private windows are good for leaving no traces on a shared computer. They don't make you invisible online.
{{< /accordion >}}

{{< accordion question="Is it safe to let the browser save my passwords?" id="browser-saved-passwords" >}}
A separate password manager is the better choice. With the built-in feature in Chrome, Safari or Edge, a person who has your unlocked computer, or knows its password, may be able to view your saved passwords or simply walk into your accounts. A separate one such as Bitwarden keeps them locked behind its own master password and can lock itself after a few minutes. Still, if you're the only one who uses the device, saving passwords in the browser is much safer than using the same password everywhere.
{{< /accordion >}}

{{< accordion question="Which browser should I use?" id="choosing-a-browser" >}}
For privacy, we suggest Firefox or Brave. Both block many trackers by default. Chrome is fast, but comes with Google's data collection. Safari is a good choice if you live in Apple's world. What matters most is that you keep it updated and don't fill it with extensions you don't need.
{{< /accordion >}}

## Related Chapters

- [Accounts and Passwords](/en/accounts-and-passwords/)
- [Extensions and App Permissions](/en/extensions-and-app-permissions/)
- [Social Engineering](/en/social-engineering/)
- [Safe Data and File Sharing](/en/safe-file-sharing/)
- [Digital Footprint and Privacy](/en/digital-footprint-and-privacy/)
