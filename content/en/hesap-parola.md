---
title: 'Accounts and Passwords'
description: 'Password rules, passkeys, two-factor authentication, recovery options, government accounts, and keeping your email and browser sign-ins safe.'
lastmod: 2026-12-23
slug: 'accounts-and-passwords'
hero: '/img/hero/hesap-parola.webp'
---

How many accounts do you have? You go quiet for a moment and start counting. Email, bank, tax office, Instagram, X, WhatsApp, online stores, utilities, parking app, your child's school portal, work... Dozens of them. A separate password for each. That's more than anyone can remember. So most of us use the same password in several places. "Nothing will happen," we tell ourselves. Until that password leaks from one of them. Until you wake up one morning and find someone else running your Instagram.

**Rule of thumb:** If you use the same password in two places, you aren't really using a password at all.

## 7.1 How Are Passwords Cracked?

A well-built website doesn't keep your password the way you typed it. It puts the password through a kind of mathematical meat grinder and keeps what comes out, which is called a **hash**. It only works in one direction: you can turn a password into a hash, but you can't turn the hash back into the password. That's why a site sends you a reset link when you click "Forgot password" instead of telling you your old one. It doesn't know it either. If a site ever emails you your old password, that's a bad sign about the site.

Here's how the attack works. Someone breaks into a site, takes the hashes it has stored and tests them against lists of millions of passwords. Common choices such as "123456", "qwerty" or "password123" fall within seconds. Billions of passwords from earlier leaks are on those lists too. Even if yours looks complicated, once it has leaked it's on the list and will be found quickly. This is called a **dictionary attack**.

If your password is short, an attacker can also try every possible combination of characters, one after another. This is a **brute-force attack**. Every extra character multiplies the work: a short password may last minutes, while a long, random one would take longer than anyone can wait. That's why longer is stronger. Now for the rules.

## 7.2 Password Rules

- **Don't:** Use the same password in more than one place. Your email, bank and social media passwords must all be different. If one falls, the rest should stay standing.
- **Do:** Make your passwords long. Treat 12 characters as the floor and go for 15 or more where you can. Length and randomness matter more than swapping an "a" for an "@".
- **Do:** Use a password manager (Bitwarden, 1Password and others). You remember one strong master password, and it remembers the rest.
- **Do:** For the few passwords you must memorize, string together several random, unrelated words. A song lyric, a quote or your pet's name isn't random.
- **Do:** Choose a passkey when a site offers one. A **passkey** is a digital key that takes the place of your password. It stays on your device or in your password manager, and you unlock it with your fingerprint, face or PIN. It only works on the real site, so a fake sign-in page has nothing to steal.

{{< dodont >}}
+ [minimum] Use a different password for every account
+ Use at least 12 characters, ideally 15 or more
+ [best] Use a password manager (Bitwarden, 1Password) and passkeys wherever they're offered
- Don't use the same password in more than one place
- Don't build passwords from your name, birthday or pet
- Don't stick your password to the monitor on a note
{{< /dodont >}}

## 7.3 Government and Digital ID Accounts

Many countries now have one sign-in that opens tax records, health data, benefits and official documents: Login.gov in the US, GOV.UK One Login in the UK, DigiD in the Netherlands, e-Devlet in Turkey. Whoever gets into that account can learn almost everything about you and may be able to file requests in your name.

- **Rule:** Never give this password to anyone. Your assistant, your accountant, your cousin: it makes no difference.
- **Do:** If someone handles your paperwork for you, look for the official way to give them permission. Many services let you name a person who signs in with their own account.
- **Exception:** If you really had no choice and shared it, change the password the moment the job is done.
- **Do:** Turn on two-factor authentication. Even someone who knows your password then needs the second step.

{{< alert level="warning" >}}
Never share the password to your government or digital ID account. Not with an assistant, not with a helper, not with family. If you had to, change it the moment the job is done.
{{< /alert >}}

## 7.4 Two-Factor Authentication (2FA)

- **What it means:** After your password, the site asks for one more thing: a code, a tap on your phone, or a physical key. A stolen password alone no longer opens the door.
- **Do:** Turn on 2FA today for Google or Apple, Facebook, Instagram, X, WhatsApp, your bank and your government account.
- **Which method:** Choose an authenticator app (Google Authenticator, Authy and others) over SMS where you can. If a criminal moves your number to another SIM card (**SIM swapping**), SMS codes go to them. SMS is still far better than nothing.
- **Strongest:** Passkeys and hardware security keys. An authenticator code can still be typed into a fake page. A passkey or security key will refuse to work there.

### How to Turn On Two-Factor Authentication

**Google Account:**
1. Go to myaccount.google.com > Security & sign-in
2. Under "How you sign in to Google", choose 2-Step Verification and turn it on
3. Follow the prompts to add your second step
4. (Preferred) Add an authenticator app or a passkey, then save your backup codes

**Instagram:**
1. Profile > Menu (three lines) > Accounts Center
2. Password and security > Two-factor authentication > choose your account
3. Choose "Authentication app" rather than SMS or WhatsApp
4. Scan the QR code with your authenticator app

**WhatsApp:**
1. Settings > Account > Two-step verification
2. Turn it on and set a password. Older versions ask for a six-digit PIN. If you still have a PIN, upgrade it when the app offers
3. Add a recovery email in case you forget it
4. While you're there, look at Settings > Account > Passkeys

**X (Twitter):**
1. Settings and privacy > Security and account access
2. Security > Two-factor authentication
3. Choose "Authentication app" or "Security key" (SMS is reserved for paying subscribers)

{{< checklist title="Turning On Two-Factor Authentication" >}}
- 2-Step Verification is on for my Google Account
- Instagram uses an authenticator app
- WhatsApp two-step verification is on
- X uses an authenticator app or security key
- My government or digital ID account has 2FA
- My email account has 2FA
- My recovery codes are stored somewhere safe
{{< /checklist >}}

## 7.5 Recovery Options

- **Do:** Add a recovery phone number and a backup email address to your accounts. Check once in a while that both still belong to you.
- **Don't:** Keep recovery codes in a plain note on your phone.
- **Do:** Write recovery codes on paper and keep them somewhere safe, such as a home safe.

{{< scenario label="Scenario: The Account Support Call" >}}
The phone rings: "I'm calling from Google support. We noticed a suspicious sign-in on your account. We're sending you a code to secure it, please read it to me." In reality the attacker is trying to sign in to your account right now, and Google is sending you the real verification code. The code is the only thing the attacker is missing. Never read a code to anyone, whoever they say they are.
{{< /scenario >}}

## 7.6 Email Security

- **Rule:** Your email account is the key to your whole digital life. Whoever gets into it can reset the passwords of your other accounts, because that's where the reset links arrive.
- **Do:** Give your email the strongest password you have, and don't use it anywhere else.
- **Do:** Keep 2FA on for email, always.
- **Don't:** Click links in messages such as "Your account has been suspended, click here". If you think it might be true, type the site's address yourself and check from there.
- **Do:** Look through your inbox and account settings regularly. Don't open attachments from senders you don't know, above all .exe, .zip and .pdf files.
- **Do:** Check your forwarding rules now and then. People who break in like to set up a rule that quietly sends them a copy of your mail.

## 7.7 Browser and Automatic Sign-In

- **Rule:** Anyone who sits down at your unlocked computer can walk straight into accounts the browser signs in to for you. Turn off "Save passwords" and "Auto sign-in" on any computer that other people use.
- **Do:** Move saved passwords into a separate password manager, then delete them from the browser. Still, saving passwords in the browser is better than using one password everywhere.
- **Do:** Sign out of accounts when you finish on a shared computer. Closing the browser isn't enough.

{{< accordion question="Which password manager should I choose?" id="pwd-mgr" >}}
**Free options:**
- **Bitwarden:** Open source (anyone can look at its code), with a free plan that's enough for most people. It works on all your devices, and outside experts check it.
- **KeePassXC:** Keeps everything on your own computer and uses no cloud. For people who want full control. You can carry the file on a USB drive, but backing it up is your job.

**Paid options:**
- **1Password:** Easy to use, has a family plan, and offers a Travel Mode that temporarily removes chosen vaults from your devices.
- **Dashlane:** Includes breach and dark web alerts. It no longer has a free plan.

**Our advice:** Start with Bitwarden if you want something free. Consider 1Password if you have the budget. The biggest risk is having no password manager at all.
{{< /accordion >}}

**Example scenario:** A journalist's X account is taken over. She had used the same password on a small shopping site, and that site leaked. The attacker adds the password to a list and lets an automated tool try it on one platform after another. This is called **credential stuffing**. On X, the door opens. The attacker changes the password at once, turns on two-factor authentication and locks her out. Her followers and years of work are gone in a moment, and getting the account back takes weeks. The reason is simple: one password in more than one place.

**Attack chain:** First the attacker guesses your password or finds it in a leaked list. Then they sign in like any normal user. Once inside, their session stays open, and malware on your own device can also steal your **session cookies**, the small files that keep you signed in. Changing the password doesn't always close those sessions. So whenever you change a password, also choose "Sign out of all devices". With 2FA on, an attacker who knows only the password is usually stopped at the second step.

**Real case:** In 2019 the security company UpGuard found more than 540 million Facebook-related records left exposed by third-party apps. They weren't passwords. They were things like comments, likes and account names. But a smaller file found at the same time, left behind by an old app, held about 22,000 passwords in plain text. The warning was clear: anyone who had used one of those passwords elsewhere was at risk.

**Think of it this way:** A password manager is a locked key cabinet with a separate key for every door you own. One key opens the cabinet, and inside is the right key for each door. Without it, you end up with one key for every lock, and when that key is copied, every door opens.

Setting up a password manager today beats waking up one morning to find your account gone.

## Related Chapters

- [Device Security](/en/device-security/)
- [Hacked Account: Emergency Protocol](/en/hacked-account-recovery/)
- [Social Engineering](/en/social-engineering/)
- [Safe Payments and Shopping](/en/safe-payments-and-shopping/)
- [Authentication and Session Management](/en/authentication-and-sessions/)
- [If Your Partner or Ex Is Tracking You](/en/if-your-partner-is-tracking-you/)
