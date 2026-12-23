---
title: 'Safe Data and File Sharing'
description: 'Disappearing messages, file protection, VPNs, encrypted file sharing tools and safer ways to pass on sensitive information.'
slug: 'safe-file-sharing'
hero: '/img/hero/veri-paylasimi.webp'
---

{{< alert level="critical" >}}Don't use a free VPN you know nothing about. Running a VPN costs money, and many free ones earn it by collecting or selling data about you. Some record which sites you visit. There are a few exceptions, such as the free plan of Proton VPN.{{< /alert >}}

Imagine you have just finished a campaign strategy document. Polling results, candidate lists, budget plans... You need to send it to your team. You attach it to an email, add "Urgent" and press send. Simple, fast, practical. But that email is more like a postcard than a sealed letter. Once it leaves you, you don't know how many servers have copied it, who has forwarded it or who has read it.

Messages and files are at the center of a politician's working day, and the same goes for a lawyer, a union organizer or the board of a small charity. Strategy papers, polling, shortlists and internal discussions change hands all the time. This chapter shows you, step by step, how to protect them.

**Attack chain:** Secure messaging apps such as Signal and WhatsApp are end-to-end encrypted, so attackers go around the encryption and target people. First they create a fake profile and pose as someone you know. They chat and build trust. One day they write: "Could you look at this file?" You tap the link and spyware lands on your device. It has no need to break the encryption. It takes screenshots and records what you type. At that point encryption cannot help, because the messages are being read on your own screen.

**Through the attacker's eyes:** "We don't waste time breaking encryption. Looking at your screen is much easier. The strongest safe in the world is useless once someone photographs what is inside." Remember: attackers go for people first, systems second.

## 11.1 Disappearing Messages

Turn on disappearing messages in every chat that contains sensitive political decisions, strategy or personal data. If a phone is stolen or compromised, the attacker will not find years of history. Don't delete records you are legally required to keep, or messages that may matter in an investigation. Keep those separately, somewhere safe.

### Disappearing messages in Signal

1. Open the chat and tap the name of the person or group at the top
2. Tap "Disappearing messages"
3. Choose a time: one day or one week for personal chats, one hour for strategy chats
4. The setting applies to everyone in the chat

### Disappearing messages in WhatsApp

1. Open the chat and tap the name of the person or group at the top
2. Tap "Disappearing messages" and turn it on
3. Choose a time: 24 hours, 7 days or 90 days. For sensitive chats, choose 24 hours
4. In groups, anyone can change this setting by default. An admin can limit it to admins in the group settings

{{< alert level="tip" >}}Disappearing messages don't stop screenshots, and the other person can take one at any time. So share as little as you can, even in a disappearing message. Pass on critical details in person or on an encrypted voice call.{{< /alert >}}

{{< accordion question="Do disappearing messages end up in backups?" id="disappearing-messages-backups" >}}
In Signal, backups are off by default. If you turn on Signal's secure backups, view-once media and messages due to disappear within 24 hours are left out. Messages with a longer timer can be included. In WhatsApp, a backup made before a message disappears will contain that message, although it is deleted when you restore the backup. If your cloud backup is not end-to-end encrypted, those messages may be readable to someone who gets into your cloud account. Turn on WhatsApp's end-to-end encrypted backup under Settings > Chats > Chat backup.
{{< /accordion >}}

## 11.2 Screenshot Protection

You can do everything right and still be undone by one screenshot on the other side. This is a basic weakness of digital messaging, and it cannot be solved completely. You can reduce the risk.

**Signal's "view once" mode:**

1. When you send a photo or video in a chat, tap the "1" icon next to the message box
2. The other person can open it once, and then it is removed
3. They may still be able to capture the screen or photograph it, so don't count on being warned

**Telegram's "Secret Chat" mode:** We don't recommend Telegram for sensitive communication. If you have to use it, use only this mode.

1. Open the person's profile and choose "Start Secret Chat"
2. Secret chats exist only on the two devices where they were started and do not sync to others
3. Screenshots are restricted (more effectively on Android than on iPhone)
4. You can add a self-destruct timer to messages

{{< alert level="warning" >}}No app can block screenshots with complete certainty. The other person can always photograph the screen with a second phone, record it, or capture it on a computer. Share your most sensitive information face to face, not in a message.{{< /alert >}}

## 11.3 Protecting Files and Documents

Send sensitive files such as strategy papers, polling results, contracts or shortlists with a password on them. The password travels through a different channel from the file.

### How to put a password on a PDF

**With Adobe Acrobat (paid version):**

1. Open the PDF in Adobe Acrobat
2. Find the "Protect" tool and choose "Protect Using Password"
3. Set a strong password for viewing (at least 12 characters, and not used anywhere else)
4. Apply it and save the file

**With LibreOffice (free):**

1. Choose File > Export As > Export as PDF
2. On the "Security" tab, click "Set Passwords" and enter a password for opening the file
3. Export the file

**With Preview on a Mac:**

1. Open the PDF in Preview
2. Choose File > Export
3. Click "Permissions", tick the box that requires a password to open the document, and enter it
4. Save under a new name so your original stays as it was

{{< alert level="tip" >}}Send the password through a different channel from the file. If the file goes by email, send the password on Signal. If the file goes on Signal, read the password out over the phone.{{< /alert >}}

**Rules for cloud sharing:**

In Google Drive, Dropbox or OneDrive, share with specific people. Don't use "Anyone with the link": links get forwarded. Once the work is done, remove access, and check from time to time who can still open your files.

## 11.4 VPNs and Protecting Your Internet Traffic

Politicians and their teams, like anyone who works with sensitive information, should use a **virtual private network (VPN)** when connecting outside the office. A VPN encrypts your traffic up to the VPN server. Your internet provider and other people on the same network can no longer see which sites you visit. The VPN company can, so choose one you trust. Use it on every network you don't trust: hotels, cafes, airports, a neighbor's Wi-Fi, the shared network in your building. If you have no VPN, use mobile data instead.

A VPN does not make you anonymous and does not stop phishing or malware. Some countries restrict or ban VPNs, so check the rules before you travel.

### Setting up a VPN, step by step

**1. Choose a provider you can trust:**

Look for a company that has been audited independently, has shown that it keeps no activity logs, and publishes transparency reports.

**2. Create an account and install the app:**

- Mullvad: you are given a 16-digit account number, with no email address needed
- Proton VPN: sign up with a Proton account. The free plan offers limited servers but is safe to use
- Download the app only from the official store (App Store or Google Play) or the provider's own site

**3. Turn it on when you are on a network you don't trust:**

- Open the app and connect to a nearby server
- Check that the VPN symbol appears on your phone
- Make a habit of it: untrusted Wi-Fi means VPN on

**4. Turn on the kill switch:**

- Open the VPN app's settings and turn on "Kill switch"
- If the VPN connection drops, the kill switch cuts your internet access automatically
- That way you don't carry on browsing unprotected without noticing

{{< accordion question="Will a VPN slow down my connection?" id="vpn-speed" >}}
Yes, a little. The VPN encrypts your traffic and sends it through another server, which takes time. Choose a server nearby to keep the loss small. Modern protocols such as WireGuard are fast enough that you may not notice. A small loss of speed is a fair price for the protection.
{{< /accordion >}}

## 11.5 Encrypted File Sharing Tools

There are safe ways to share sensitive files. Aim for two layers: the file is protected, and so is the channel it travels through.

**Sharing files with Signal:**

Signal is a safe channel for files as well as messages. Everything is end-to-end encrypted. There is a size limit, so very large files have to go another way. With disappearing messages turned on, the file is also removed from the chat on both sides when the time is up. A copy the other person has already saved stays where it is.

**Sharing with Bitwarden Send:**

Bitwarden is a password manager, but its "Send" feature also lets you share encrypted text and files.

1. Open the Bitwarden app or web vault
2. Go to "Send" and create a new one
3. Add your file. On the free plan you can send only text. Files need a paid plan (up to 500 MB per file, 100 MB on mobile)
4. Set the deletion date: one day, seven days or a date of your own (about a month at most)
5. Add an access password
6. Send the link to the recipient, and the password through a different channel
7. When the time is up, or when you delete it yourself, the file can no longer be opened

{{< scenario label="Scenario: Sending a strategy document to your team" >}}
Your campaign strategy is ready and has to reach five advisers. First export it as a PDF and put a password on it. Send the password to each person separately on Signal. Then share the protected PDF with Bitwarden Send (paid plan required), set to expire in 24 hours. Don't send the link through the same channel as the password: email the link. Once everyone has downloaded the document, delete the Send without waiting for it to expire. Now both the file and the way it traveled are protected.
{{< /scenario >}}

{{< dodont >}}
+ Turn on disappearing messages in all sensitive chats
+ Use Signal for sensitive conversations
+ Put a password on PDF and Office documents
+ Send the password through a different channel from the file
+ Use a VPN on untrusted networks, with the kill switch on
+ Prefer encrypted sharing tools such as Bitwarden Send
- Don't post sensitive files unprotected in a WhatsApp group
- Don't set a Google Drive link to "Anyone with the link"
- Don't use free VPN apps you know nothing about
- Don't browse on hotel or cafe Wi-Fi without a VPN
- Don't send sensitive information without disappearing messages
- Don't send the password in the same message as the file
{{< /dodont >}}

{{< checklist title="Safe Data and File Sharing Checklist" >}}
- Disappearing messages are on in Signal
- My VPN works and the kill switch is on
- Sensitive files were shared with a password
- I have thought about who could take a screenshot
- Group settings and members have been checked
- Two-factor authentication is on for all my accounts
{{< /checklist >}}

**Example scenario:** A journalist is reporting on organized crime. She talks to her sources by ordinary SMS, which is not end-to-end encrypted. The group exploits a weakness at the phone company and gets access to the text messages. Sources, meeting places and story plans fall into their hands. With an end-to-end encrypted app such as Signal, access at the phone company would not have revealed the messages, because only the sender and the recipient can decrypt them.

**Think of it this way:** An encrypted message is a letter in a sealed envelope. An unencrypted one is a postcard. If you would regret a stranger reading it, don't write it on a postcard.

## Related Chapters

- [Messaging Security](/en/messaging-security/)
- [Device Security](/en/device-security/)
- [Accounts and Passwords](/en/accounts-and-passwords/)
- [Network, Wi-Fi and Smart Device Security](/en/network-and-wifi-security/)
