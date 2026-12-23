---
title: 'Messaging Security'
description: 'Safer messaging apps, end-to-end encryption, scam messages and calls, and how to check who you are really talking to.'
slug: 'messaging-security'
hero: '/img/hero/mesajlasma.webp'
---

You are sipping your coffee at breakfast when a message lands on your phone. "Your parcel could not be delivered." You weren't expecting a parcel, but maybe your partner ordered something, or one of the kids... Your thumb hovers over the link. Between tapping and not tapping there is one second. That second changes everything. The message may be a trap. You land on a fake site, enter your card details and lose your money. Or worse, your phone itself is compromised.

Is it really that easy? Yes. Every day, people skip that one second of doubt and tap. The message carries the name of a brand they know, creates a rush, and leaves no time to think.

**Attack chain:** Attackers love messaging apps. A message arrives: "Have you seen this?" with a link. The link opens a fake sign-in page. You type your password. The attacker uses it on the real site. Now your messages, contacts and photos are in their hands. This chain is one of the most common ways people lose their accounts. The defense is simple: check the source before you tap, and use two-factor authentication.

**Quick tip:** Takes five seconds. In WhatsApp, go to Settings > Privacy and set "Profile photo" and "About" to "My contacts".

## 9.1 WhatsApp Web and Desktop

- **Rule:** If you use WhatsApp on a computer, lock the screen or close WhatsApp completely when you get up.
- **Don't:** Walk away from your desk with WhatsApp Web open. Anyone passing by can read all your chats.
- **Check:** WhatsApp > Settings > Linked devices. If you see a device you don't recognize, tap it and log it out immediately.

## 9.2 Group Invitations

- **Do:** Go to WhatsApp Settings > Privacy > Groups and choose "My contacts".
- **Result:** Strangers can no longer drop you into groups without asking. Fake investment groups rely on exactly this.

{{< dodont >}}
+ Set group invitations to "My contacts"
+ Before opening a link from a group, check with the sender through another channel
+ Leave groups you don't trust
- Don't let everyone add you to groups
- Don't tap unknown links in groups
- Don't leave the group setting on "Everyone"
{{< /dodont >}}

## 9.3 The "Can You Send Me the Code?" Scam

- **Scenario:** "I sent my code to your number by mistake, can you read it to me?" or "I'm verifying my account, forward me the code you just got."
- **Rule:** Never tell anyone a verification code that arrives on your phone. Even if the message comes from someone you know, their account may already be stolen. Whoever gives away the code gives away their own account.

{{< alert level="warning" >}}
If someone asks you for a code that just arrived on your phone, stop. That code was probably sent because someone is trying to take over your account. Never share verification codes with anyone.
{{< /alert >}}

## 9.4 Unknown Links

- **Rule:** Don't tap links that come with lines like "Shocking news", "Is this you in this video?" or "Look what they wrote about you", whether by WhatsApp, SMS or email.
- **Why:** These links are bait. They are there to steal your account or put spyware on your phone.

## 9.5 Social Engineering and Phone Scams

For a closer look at the tactics in this section and how to defend against them, see [Social Engineering](/en/social-engineering/).

- **Scenario 1:** The caller says they are from your bank, the tax office, the police or Microsoft support. They want your password, a code, personal details or remote access to your computer.
- **Scenario 2:** Calls built to cause panic: "Your son is in the hospital, send money now" or "There is a warrant for your arrest unless you pay."
- **Scenario 3:** Delivery texts: "Your parcel is on hold, confirm your address here" or "Pay a small customs fee to release your package." They borrow the names of DHL, FedEx, USPS, Royal Mail or whichever carrier you know.
- **Scenario 4:** Unpaid bill texts: a road toll, a parking fine, an electricity bill, a tax refund waiting for you. You panic, tap the link and type your card details.
- **Scenario 5:** The "wrong number" text. A friendly stranger apologizes, the chat continues for weeks, and one day an unmissable investment comes up.
- **Rule:** No real bank, police force or public authority will call and ask for your password, PIN or verification code. None will ask you to move your money to a "safe account" or pay with gift cards.
- **Do:** Hang up. Find the organization's number yourself, on its official site or the back of your card, and call to check.
- **Don't:** Give the caller any information in a panic. If the matter is real, it will still be there when you call back through the official channel.
- **Report it:** In the UK and the US you can forward scam texts to 7726 free of charge. In the US also report to ReportFraud.ftc.gov, and in the UK send suspicious emails to report@phishing.gov.uk. Elsewhere, ask your mobile provider or national consumer agency where to report.

**Example scenario:** The scams that work best imitate something you were already expecting. In December it is a parcel. In tax season it is a refund. After a holiday by car it is an unpaid toll. The text uses a familiar logo, and the site behind the link is a near-perfect copy. Someone types in their card details and the money is gone. Don't pay through a link in a text. Check the parcel or the bill yourself on the company's official site.

{{< scenario label="Scenario: The Parcel Delivery Text" >}}
A text arrives: "Your parcel could not be delivered. Please pay the redelivery fee: parcel-redelivery-fee.example". The page looks exactly like the carrier's real one, but it is a fake. It asks for a tiny amount, and that is the trick: the target is your card details, not the fee. Never trust a payment link that arrives by text. If in doubt, type the carrier's address yourself and look up your tracking number there.
{{< /scenario >}}

## 9.6 Shoulder Surfing

- **Rule:** On public transport, in cafes, in meetings or in any crowd, look around before you unlock your phone or type a password.
- **Do:** Fit a privacy screen protector. It makes the display hard to read from the side.
- **Don't:** Type passwords or read sensitive messages while standing in a line or sitting on a bus. The person directly behind you can still see the screen.

## 9.7 Clipboard Security

- **Rule:** A password, code or personal detail you copy stays on your phone's clipboard. Another app may be able to read it.
- **Do:** After copying a password, copy something harmless to replace it. Many password managers clear the clipboard automatically. Better still, let the manager fill the password in, so you don't need to copy it.

{{< checklist title="WhatsApp Security Checklist" >}}
- Two-step verification is on
- Group invitations are set to "My contacts"
- Linked devices checked, nothing unknown
- Message content is hidden on the lock screen
- WhatsApp Web is logged out when not in use
- Security notifications are turned on
{{< /checklist >}}

## 9.8 Comparing Secure Messaging Apps

The app you use matters a great deal. With some, the company in the middle can read your messages. With others, each message is a sealed envelope that only you and the other person can open. That is what **end-to-end encryption** means.

<table>
<caption>Comparison of secure messaging apps</caption>
<thead>
<tr>
  <th scope="col">Feature</th>
  <th scope="col">Signal</th>
  <th scope="col">WhatsApp</th>
  <th scope="col">Telegram</th>
  <th scope="col">Session</th>
</tr>
</thead>
<tbody>
<tr>
  <td><strong>Are messages end-to-end encrypted?</strong></td>
  <td>Yes, always</td>
  <td>Yes, personal and group chats</td>
  <td>No. Only in "Secret Chats"</td>
  <td>Yes, always</td>
</tr>
<tr>
  <td><strong>Can the company read messages?</strong></td>
  <td>No</td>
  <td>No (but it can know who you talk to and when)</td>
  <td>Technically yes, in normal chats</td>
  <td>No</td>
</tr>
<tr>
  <td><strong>Phone number required?</strong></td>
  <td>Yes, to sign up (you can hide it behind a username)</td>
  <td>Yes</td>
  <td>Yes</td>
  <td>No (anonymous)</td>
</tr>
<tr>
  <td><strong>Open source?</strong></td>
  <td>Yes</td>
  <td>No</td>
  <td>Partly</td>
  <td>Yes</td>
</tr>
<tr>
  <td><strong>Who is behind it?</strong></td>
  <td>Independent nonprofit foundation</td>
  <td>Meta (Facebook)</td>
  <td>Company based in Dubai</td>
  <td>Swiss foundation (Session Technology Foundation)</td>
</tr>
</tbody>
</table>

**Which one should you use?**

- **Signal (the safest choice):** Everything is end-to-end encrypted. It is run by an independent nonprofit and lives largely on donations. No ads, no selling of data. First choice for political work and sensitive conversations. Weak point: its future depends on people supporting it.
- **Session (high privacy):** Needs no phone number, so your account is not tied to your identity. For situations where nobody should know who you are. Weak point: its foundation came close to shutting down in 2026, and a small team now carries development under a new arrangement. Check its current status at getsession.org before you rely on it.
- **WhatsApp (handy, with a catch):** Everyone has it, which makes it practical, and the messages themselves are encrypted. But it belongs to Meta, a company that earns money from advertising and can see who you talk to and when. Fine for everyday life, not the right place for sensitive political work.
- **Telegram (not recommended for sensitive talk):** Normal chats and all groups are not end-to-end encrypted. Messages sit on the company's servers in a form it can technically access. You have to start a "Secret Chat" by hand each time. Don't use it for sensitive political communication.

> **Important:** No app can protect you once the phone itself is compromised. [Device Security](/en/device-security/) is the foundation for everything else.

**Think of it this way:** Messaging apps are like rooms you talk in. In some, the owner of the building can listen at the door. In others the door is locked, and only you and the other person hold a key. You decide which room to talk in.

### How to Set Up Signal

1. **Download:** Get Signal from Google Play or the App Store.
2. **Register:** Sign up with your phone number. A verification code arrives by SMS.
3. **Create a profile:** Add a name and photo (optional; a nickname is fine).
4. **Hide your number:** In Settings > Privacy > Phone number, decide who can see it and find you by it. Create a username to share instead.
5. **Turn on disappearing messages:** Open a chat > tap the chat name > "Disappearing messages" > choose one day or less.
6. **Screen security:** Settings > Privacy > turn on "Screen security" (on iPhone, "Hide Screen in App Switcher"). It hides your chats in your own app switcher. Recent versions can also block screenshots on your phone, but that does not protect you from the other person: they can change their own settings or photograph the screen.
7. **Hide lock screen previews:** Settings > Notifications > show no name or content. Messages then stay off your lock screen.
8. **Backups (optional):** If you turn on backups, write the recovery key down and keep it somewhere safe. Without it the backup cannot be opened.

### How to Check Who You Are Talking To

Encryption is only useful if the right person is at the other end. Signal calls the check a **safety number** and WhatsApp calls it a **security code**. Open the contact's details, find that screen, and compare the number or scan the QR code when you meet in person. If the app later tells you the code has changed, the person probably has a new phone. For sensitive conversations, call and make sure before you continue.

## 9.9 Tor Browser, Tails and Proton Mail

Sometimes an ordinary messaging app is not enough. Journalists protecting sources and activists at high risk need stronger tools.

### Tor Browser

Tor Browser lets you browse without revealing who you are. With an ordinary browser such as Chrome or Safari, your internet provider can see which sites you connect to. Tor sends your traffic through several computers around the world, so no single one of them knows both who you are and where you are going.

- **What it does:** A site you visit does not see your IP address, so it does not learn where you are connecting from.
- **How to use it:** Download it from torproject.org and use it like a normal browser. The first time, just press "Connect".
- **Important:** Tor protects only what happens inside Tor Browser. If you open Tor and then browse in Chrome, you are not protected. While on Tor, don't open downloaded files, don't add extensions and don't sign in to personal accounts.
- **.onion addresses:** Special sites reachable only through Tor. SecureDrop, which news organizations use to receive documents from sources, runs on .onion addresses.

> **Rule:** Tor Browser is slow, and that is normal. You trade speed for privacy. It is a tool for particular situations, not for everyday browsing. Some countries block or restrict Tor, so check the situation where you are.

### Tails (The Amnesic Incognito Live System)

Tails is an operating system that runs from a USB stick and is designed to leave no trace on the computer.

- **What it does:** You start the computer from the USB stick. When you finish, you shut down and pull it out. Nothing is stored on the computer. By default nothing is saved on the stick either.
- **Who uses it:** Journalists, activists and people at high risk.
- **What is inside:** Tor Browser, encrypted communication tools and office software. All internet traffic goes through Tor.
- **How to install it:** Download it from tails.net, follow the instructions to write it to a USB stick, and start the computer from that stick.

### Proton Mail

Proton Mail is an encrypted email service. An ordinary provider such as Gmail, Yahoo or Outlook can technically access your email. Proton Mail encrypts the messages in your mailbox so that it cannot read them. If the other person also uses Proton Mail, only the two of you can read the content.

- **What it does:** Even the provider cannot read the content of your stored email. The company is based in Switzerland.
- **How to use it:** Open a free account at proton.me and use it like normal email. Messages between two Proton Mail users are end-to-end encrypted automatically. When you write to another service such as Gmail, they are not, unless you choose a password-protected email.
- **Important:** Subject lines and the addresses of sender and recipient are not end-to-end encrypted. Keep sensitive words out of the subject. The free plan has limited storage, and advanced features need a paid plan.

{{< alert level="tip" >}}
Tor, Tails and Proton Mail are tools for special situations. For most people Signal is enough. It is still worth knowing these exist, for the day you need them.
{{< /alert >}}

## Related Chapters

- [Safe Data and File Sharing](/en/safe-file-sharing/)
- [Device Security](/en/device-security/)
- [Accounts and Passwords](/en/accounts-and-passwords/)
- [The Two-Phone System](/en/two-phone-system/)
