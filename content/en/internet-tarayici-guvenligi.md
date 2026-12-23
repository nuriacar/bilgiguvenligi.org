---
title: 'Browser Security'
description: 'Browser settings, extensions, cookies, HTTPS, private windows, ad blockers and safer browsing habits.'
slug: 'browser-security'
hero: '/img/hero/internet-tarayici-guvenligi.webp'
---

You are browsing. You open a site and ads jump out at you. A notification box says "Allow", so you click it. You install an extension that promises to "speed up your browser". You read a news story while a video plays somewhere behind the page and your phone gets warm. Is any of this normal? No. Your browser is your window onto the internet. How far you open it, and how well you guard it, decides how much trouble gets in.

A browser (Chrome, Safari, Firefox, Edge) does more than show web pages. It keeps your history, remembers your passwords, can know your location, and lets sites learn your habits. Most people never open its settings. Yet a few minutes there will protect you from many common attacks.

**Rule of thumb:** The browser is where you meet the internet. Keep it up to date, keep it lean, and read the address before you type anything.

## 8.1 Choosing a Browser

- **Our suggestion:** Firefox or Brave. Chrome is everywhere and is patched quickly, but it is tied closely to Google's data collection. Safari on iPhone and Mac is a reasonable middle ground.
- **Why it matters:** Every browser handles some data about you. Some collect less, and some block ad tracking by default.
- **Do:** Keep whichever browser you use up to date. Old versions are attacked through flaws that are already public.
- **For quick, private searches:** Firefox Focus (iOS and Android) blocks trackers and lets you erase the whole session with one tap.

## 8.2 HTTPS and the Padlock

- **Rule:** Before you type anything into a site, read its name in the address bar letter by letter. If the browser says "Not secure", don't enter your details.
- **Careful:** The padlock only tells you that the connection is encrypted. It does not tell you that the site is genuine. Most fake sites have HTTPS too. That is why Chrome dropped the padlock and shows a settings icon instead.
- **Why HTTPS:** It encrypts the connection between you and the site. Without it, whatever you send travels as readable text.
- **Do:** Check the address bar on banking, government and shopping sites. If it does not start with `https://`, or the name is even slightly different, don't enter your details.
- **Don't:** Click "Continue anyway" on a full-page security warning. Close the page.

{{< alert level="warning" >}}
If your browser warns that a site is not safe, leave at once. The absence of a warning is not proof either: on banking, government and shopping sites, check the address letter by letter.
{{< /alert >}}

## 8.3 Browser Extensions

- **Rule:** Fewer extensions, less risk. Each one is another door into your browser.
- **Do:** Install only what you really need. Try to stay at five or fewer.
- **Don't:** Trust unknown extensions that promise to "speed up your browser", "find discounts" or "download videos". Many collect data or inject ads.
- **Do:** Go through your extensions regularly and remove the ones you don't use. A good extension can be sold to a new owner and turn bad.
- **Worth having:** uBlock Origin (ad blocker; Chrome no longer supports it, so use uBlock Origin Lite there) and your password manager's extension, such as Bitwarden.
- **Do:** Turn on "HTTPS-Only Mode" or "Always use secure connections" in your browser's settings. You no longer need an extension for this.

## 8.4 Cookies and Tracking Protection

- **What they are:** Cookies are small files that websites leave in your browser. They keep you signed in and remember your cart, and they are also used to track you.
- **How they are used against you:** You look at a pair of shoes in one store, and then the same shoes follow you around every other site. That is tracking. The worse case: an attacker who steals the right cookie can enter your account without your password.
- **Do:** Block third-party cookies in your browser settings.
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

- **Private window:** Incognito or private mode does not keep your history and cookies after you close it. It does not make you invisible. Your internet provider and the sites you visit can still see you.
- **Do:** If you have to use a shared computer (library, workplace, hotel lobby, polling station), always use a private window.
- **Don't:** Assume a private window protects you completely. It covers traces on that device and little else.
- **Do:** Clear your browsing history regularly. Once a week is a good rhythm.

## 8.6 Using an Ad Blocker

- **Why:** Ads can be worse than annoying. Some spread malware, some show fake download buttons, some lead to scam sites. Fake ads also appear above the real results in search engines, dressed up as your bank or a well-known app.
- **Do:** Install uBlock Origin (uBlock Origin Lite on Chrome). It blocks ads, trackers and many known malicious sites.
- **Do:** Block ads on your phone too. Brave does it by default.

## 8.7 Autofill and Saved Passwords

- **Rule:** On any computer other people can reach, turn off the browser's "Save passwords" feature. Whoever gets to your unlocked machine may get to your passwords.
- **Do:** Use a separate password manager such as Bitwarden instead. (See [Accounts and Passwords](/en/accounts-and-passwords/).)
- **Do:** Delete old passwords stored in the browser once you have moved them.
- **Don't:** Keep your card details in the browser's autofill.
- **A useful warning sign:** Password managers fill in your password only on the site where you saved it. If yours stays silent on a page that looks like your bank, stop and read the address again.

{{< scenario label="Scenario: Signing In on a Shared Computer" >}}
You are volunteering at a polling station and need to send in some figures. The only computer is the school's shared one. Its browser is full of passwords saved by earlier users. You sign in to your own account and do the job. Then the browser asks: "Save this password?" Say no. When you finish, sign out and clear the browsing history. Better still, use a private window from the start, so history and cookies are not kept. But if there is spyware on that computer, a private window will not save you. Use your own device whenever you can.
{{< /scenario >}}

**Real case:** In 2022 the security company McAfee described five malicious Chrome extensions installed 1.4 million times in total. The most popular ones used the name "Netflix Party". They looked harmless, but in the background they tracked the sites people visited and tampered with cookies to collect commissions on purchases they had nothing to do with. The lesson: be wary of extensions you don't know, and keep the number small.

**Think of it this way:** Your browser is a window in your home. The wider you open the curtains, the more you see, and the more you can be seen. Extensions are the accessories you hang on it. Each does something useful, but too many of them and you can no longer tell what is looking in.

{{< checklist title="Browser Security Checklist" >}}
- My browser is on the latest version
- Third-party cookies are blocked
- Tracking protection is on
- An ad blocker is installed (uBlock Origin, or uBlock Origin Lite on Chrome)
- No passwords are saved in the browser (I use a password manager)
- I have five extensions or fewer
- Card details are not stored in autofill
- I clear my browsing history once a week
{{< /checklist >}}

{{< accordion question="Does a private window hide me completely?" id="does-private-window-hide-me" >}}
No. A private window only stops your own device from keeping history and cookies. Your internet provider, the Wi-Fi network and the sites you visit can still see you. A VPN hides your browsing from the provider and the Wi-Fi network, but any site you sign in to still knows who you are. Private windows are good for leaving no traces on a shared computer. They do not make you invisible online.
{{< /accordion >}}

{{< accordion question="Is it safe to let the browser save my passwords?" id="browser-saved-passwords" >}}
A separate password manager is the better choice. With the built-in feature in Chrome, Safari or Edge, a person who has your unlocked computer, or knows its password, may be able to view your saved passwords or simply walk into your accounts. A dedicated manager such as Bitwarden keeps them encrypted behind its own master password and can lock itself after a few minutes. That said, a browser's password manager on a device only you use is still much safer than reusing the same password.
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
