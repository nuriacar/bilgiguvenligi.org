---
title: 'Social Engineering'
description: 'How social engineering works: the psychological levers it pulls, twelve attack techniques from phishing to deepfakes, and how to defend yourself.'
lastmod: 2026-12-23
slug: 'social-engineering'
hero: '/img/hero/sosyal-muhendislik.webp'
---

A message arrives on your phone: "Hi Mum, I dropped my phone in the sink, this is my new number. Can you help me with something urgent?" You think of your child. You reply at once. There's a bill that has to be paid today, and the banking app won't work on the new phone. Could you send the money? You do. An hour later your child calls from the old number, and everything is fine. That's when it hits you: you were scammed. This was a social engineering attack. A few short messages went straight for the thing that makes you who you are: the people you care about.

**Through the attacker's eyes:** Social engineering isn't the art of picking locks, it's the art of talking people into things. An attacker who can't pick a lock can still send an "urgent" message. An attacker who can't guess your password can still send you a "reset your password" link. Your best protection is healthy doubt. If a stranger opens with "Hi, remember me?", you don't owe them a reply.

{{< alert level="tip" >}}The strongest firewall is you. The best locks in the world don't help much if someone can talk you into opening the door.{{< /alert >}}

## 3.1 What Is Social Engineering?

Social engineering means working on people instead of machines. The attacker uses your feelings to steal information, get in somewhere or push you into doing something. They don't pick the lock, they get you to open it. They don't guess your password, they get you to tell them. They don't break into your computer, they get you to download the file.

That's what makes it so dangerous: you don't need any technical skill for it, you only need to be convincing. A hole in software gets fixed sooner or later, but human nature stays the same. That's why social engineering is one of the most common kinds of attack.

According to Verizon's 2026 Data Breach Investigations Report, people played a part in 62% of breaches: they were tricked, made a mistake or had their passwords stolen. Even the best firewall struggles to protect someone who opens the door from the inside.

## 3.2 The Weak Spots in Human Psychology

Social engineering plays on six very human weak spots. We all have them. Once you know them, it's much easier to spot an attack.

**1. Respect for authority:** When someone says "This is the police, I need your details", most people don't question it. Stanley Milgram's well-known obedience experiments, published in 1963, showed how far ordinary people will go when an authority figure tells them to. A uniform, a title or an official-looking email address is often enough.

**2. Urgency:** "Your account will be closed in 24 hours" makes you panic, and when you panic you stop thinking clearly. When we sense danger, we react first and think later. By the time you've calmed down, it may be too late.

**3. Social proof:** "Everyone has already done it" is reassuring. During an election campaign, a message saying "all our volunteers have installed this app" may be enough to make you install it. Perhaps nobody has. Lots of people doing something doesn't make it right.

**4. Trust and liking:** It's hard to say no to someone who knows you and likes you. A social engineer wins your trust first and asks later. "Emma", who has been chatting with you for weeks, may be a scammer. Once you trust her enough, the real request arrives.

**5. Fear:** Nothing moves us faster. A message saying "we have your child" makes people act within seconds. Fear switches off logic and makes you decide in a hurry. "There's a warrant for your arrest" and "someone has broken into your account" work the same way. Take a deep breath first, then check.

**6. Curiosity:** "Is this you in this video?" gets clicked because curiosity is so hard to resist. It feels harmless, and that's why it works so well. If you want to know what's behind a link, find out some other way instead of tapping it.

Attackers use these one at a time or mix them. "The CEO needs this document right now" is authority and urgency at once.

Knowing about them isn't enough, you also need practice. Ask a friend to send you a harmless fake phishing message one day and see whether you fall for it. Companies do the same thing with their staff and call it a phishing simulation.

## 3.3 Twelve Attack Techniques

### 1. Direct Request

The simplest technique of all: the attacker just asks. "Hi, this is tech support. Could you give me your password? We need to update the system." It's absurdly simple, and it works surprisingly often. People who are new at a job fall for it most easily, because they don't know yet what's normal there.

**Example:** The phone rings at the office. "This is Daniel from IT. We're migrating accounts tonight and I need your password to move yours." The employee gives it, because it sounds like something IT might ask for. Daniel doesn't work in IT.

### 2. Baiting

The attacker sets a trap with something tempting: a USB stick, free software, a download link. It plays on curiosity or greed.

**Example:** You find a USB stick in the company parking lot. There's no label. You're curious, so you plug it in. Inside is an Excel file called "Salaries". You open it, and a harmful macro (a small program hidden in the file) starts running in the background. In another version, the attacker hands out branded USB sticks at a conference with booby-trapped files on them. In published experiments, researchers dropped USB sticks in public places, and people picked up a large share of them and plugged them in. Some sticks don't even need you to open a file: they attack the moment they're connected. This is known as BadUSB. So "I'll plug it in but I won't open anything" won't save you.

### 3. Quid Pro Quo

The name means "something for something". The attacker offers you a favor and asks for something in return. "Free tech support" and "you've won a gift" are the classics.

**Example:** A caller says, "We're offering free maintenance to speed up your computer." They connect remotely, then say, "Please type in your administrator password so we can run the scan." You type it in. Now the computer is theirs.

### 4. Scareware

Fake warnings and alarms are there to make you panic. "Your computer is infected" or "Your account has been hacked" pops up on the screen. You get scared, click the "solution" and install the real malware (harmful software) with your own hands.

**Example:** You're browsing a website when a pop-up appears: "13 viruses found on your device. Tap here to clean it now." You tap in a panic, and the file you download is the malware. If you once allowed a shady site to send you browser notifications, fake alerts like this can keep coming until you turn that permission off.

**Example:** The phone rings. The caller says they're a police officer, a tax official or a prosecutor. "Your name has come up in a money laundering investigation. To protect your savings, you must move them to a safe account today." The voice is stern, there's a title and a case number, and you're told not to tell anyone. Real police officers and prosecutors don't ask you to transfer money, and there's no such thing as a "safe account". Hang up and call the official number yourself.

### 5. Pretexting

The attacker makes up a detailed story and plays the part well. "I'm calling from your bank and need to verify your identity" or "I'm from the delivery company and need to confirm your address." Everything is planned, and the questions are ready in advance.

**Example:** The attacker first does some research: which bank you use, your birthday, the city you live in. Then they call as your bank. "We've noticed a suspicious transaction. To verify your identity, could you confirm your date of birth and read me the code we've just sent you?" The details they already know make them believable. That code is what lets them into your account.

### 6. Tailgating

This one happens in person. The attacker follows someone into a place they shouldn't be in. They slip through the badge-controlled door that person has just opened, often with a friendly "My hands are full, could you hold the door?"

**Example:** An employee badges in. A stranger carrying a stack of folders says "Thanks!" and walks in behind them. Nobody asks for ID. Even on camera, they look like any other employee. Once inside, they can plug a USB device into a computer, take documents or connect to the network.

### 7. Watering Hole

The attacker breaks into a website you visit often and plants something harmful there. You open the site, and it lands on your device. Instead of chasing the prey, the attacker waits by the water.

**Example:** Someone plants harmful code on a forum used by people in one line of work. Anyone who visits with an outdated browser ends up with spyware. The attacker knows who they're after and has guessed where those people go.

### 8. Shoulder Surfing

The attacker simply watches your screen or keyboard while you enter a password, write a message or read something sensitive. It's common in crowded places such as cafes, trains and airports.

**Example:** You unlock your phone at a busy bar. Someone standing behind you watches you enter the passcode, then steals the phone. With the passcode, they can get into far more than your photos. The passenger next to you on the train can read your screen just as easily. Hidden cameras aimed at a keypad belong in this category too.

### 9. Dumpster Diving

Someone goes through the trash for documents, notes, printouts and old hardware. We don't realize how much the things we throw away are worth. A password on a sticky note, a customer list in a printed report or an old hard drive can be worth gold.

**Example:** Printouts in a company's trash contain usernames and phone numbers. A sticky note has a password on it. The files on an old hard drive can still be read. The attacker uses all of this to plan a way in.

### 10. Eavesdropping

Someone listens in on your calls and conversations in public. If you talk loudly in a cafe, a restaurant or a lobby about work, passwords or meetings, someone may be writing it down or recording it.

**Example:** Someone on the phone in a restaurant says, "Just use Sophie1984 as the password." The next table hears it. Another person says, "The meeting is at two tomorrow in the director's office," and has just given away the time and place. Never say private things like these out loud in public.

### 11. Phishing

The most common social engineering technique. A fake email, text or message sends you to a harmful link or to a fake page where you type in your details. It pretends to be from a bank, a social network, a delivery company or a government agency. It usually tries to rush you or scare you: "Your account will be closed", "Final day to pay", "Legal action has been started against you".

**Example:** An email arrives: "Important notice from your bank. We have detected a suspicious transaction. Click to verify." The link opens a fake page. You type in your password, and it goes to the attacker. The page is a perfect copy of the real one, with one small difference in the address bar: "yourbank-secure.com" instead of "yourbank.com", or "yourbank.com.verify-login.net", where the real site is "verify-login.net".

**Spear phishing:** A phishing message written for one person only. The attacker finds out about you first and writes something that fits you. "Dear Councillor, please find attached the minutes of today's meeting" is far more convincing than a generic email. Politicians, journalists and executives are prime targets.

**Whaling:** Spear phishing aimed at the biggest fish: a CEO, a minister, a managing director. The message is more polished, and the damage can be bigger.

**Vishing (voice phishing):** Phishing by phone. The caller plays a bank employee, a delivery company or tech support. The number can be faked, so your screen may show your bank's real number. Now there's AI voice cloning too: you hear a voice you know, but it's fake. Protection: hang up on anyone who says they're calling from your bank and call back on the number printed on your card. For more, see [Deepfakes](/en/deepfakes/).

**Smishing (SMS phishing):** Phishing by text message. "Your package couldn't be delivered, tap to update your address", "You have an unpaid toll", "New sign-in to your account". Many people are less suspicious of texts than of emails. A fake text can even appear in the same thread as real messages from your bank, because sender names can be spoofed. Shortened links (bit.ly, tinyurl.com) hide where they really lead. Protection: don't tap the link, go to the organization's official website or app yourself.

**Quishing (QR code phishing):** The link is hidden in a QR code: a sticker over the real code on a parking meter, a code in an email, a letter in your mailbox. Your phone shows the address before it opens it. Read it. For payments, use the official app or type the address yourself.

**Pharming:** The sneakiest kind. You type your bank's correct address and still end up on a fake site, because malware on your computer or a hijacked router has changed your DNS settings. (DNS is the internet's phone book: it turns a site's name into its real address.) You didn't click a bad link and you did nothing wrong. Protection: never ignore a certificate warning in your browser, change your router's default admin password, keep the router updated and use a trusted DNS service (such as Cloudflare 1.1.1.1 or Google 8.8.8.8).

### 12. Deepfakes

Artificial intelligence is used to imitate a real person's face, voice or movements. With voice cloning, you hear someone you know on the phone. With video, you see someone say something they never said. Deepfakes are the newest form of social engineering and one of the most dangerous.

**Example:** You pick up the phone and hear your daughter's voice: "Dad, I've had an accident, please send money, quickly." The voice was generated by AI. Or you see your boss's face on a video call and he tells you to make a transfer. The video is fake. To learn more and see how to protect yourself, go to [Deepfakes](/en/deepfakes/).

## 3.4 How to Protect Yourself

**Make checking a habit:** Check every request. If someone says they're calling from your bank, hang up and call back on the official number. Instead of tapping a link in a message, type the address yourself. If a request comes by email, confirm it by phone, on a number you already have rather than the one in the email.

**Slow down and think:** Be suspicious of any message that makes you feel rushed. "Within 24 hours" is there to stop you from thinking. Stop, think, verify. A real emergency can wait two minutes while you check.

**Set rules for sharing information:** Don't share your password with anyone. Tech support doesn't need it. Never read out a one-time code to someone who called you. Don't give your national ID or Social Security number, card details or account number in response to an incoming call or message. At work, only send private information in ways you know are safe.

**Stay alert in the physical world:** Turn your screen so that others can't see it. Cover the keypad when you enter a PIN. Shred sensitive documents before you throw them away. Never plug in a USB stick you found. At badge-controlled doors, notice who is coming in behind you.

**Learn and teach:** The best defense is knowing the tricks. Keep up with new kinds of phishing, and tell your colleagues, your parents and your children about them.

**Use technical protection:** Turn on two-factor authentication (2FA). Even if your password is stolen, the second step can stop the attacker. Use passkeys where you can (you sign in with your fingerprint, face or screen lock instead of a password): they only work on the real site, so a fake page has nothing to steal. Turn on your email filters, don't download attachments from unknown senders, and block pop-ups in your browser.

{{< dodont >}}
+ Verify requests through a different channel
+ Be suspicious of messages that rush you
+ Turn on two-factor authentication (2FA)
+ Shred sensitive documents before throwing them away
- Don't share your password with anyone, including tech support
- Don't plug in a USB stick you found
- Don't tap links in messages you weren't expecting
- Don't trust a caller just because they sound official
- Don't act in a panic because someone says "urgent"
- Don't leave sensitive information on your screen in a cafe or on a train
- Don't hold secure doors open for strangers
- Don't download attachments without checking them
{{< /dodont >}}

{{< scenario label="Scenario: The phishing text" >}}
You're a candidate in a local election. A text arrives: "Electoral Commission: a document is missing from your nomination papers. Deadline for corrections: today, 6 p.m. Fix it here: [link]." It looks official and it's urgent. It's also exactly what a phishing message looks like. Don't tap the link. Go to your election authority's official website by typing the address yourself, or call the office that handled your papers and ask. If something really is missing, they'll tell you.
{{< /scenario >}}

{{< accordion question="How should I react to a direct request?" id="direct-request" >}}
Be suspicious of anyone who asks for a password or sensitive information. Tech support never needs your password. Even if it seems to come from your boss, check it another way: if they ask by phone, confirm in person or call back on the number you know, and if they ask by email, call them. If you can't check it, don't do it.
{{< /accordion >}}

{{< accordion question="How do I recognize a phishing message?" id="phishing-recognize" >}}
Look for these six signs:

1. Check the sender's full address. Even if it looks familiar, a letter or two may be different. A correct address isn't proof either, because it can be faked or the account may have been taken over.
2. Be suspicious if the message creates urgency or fear.
3. Hover over the link without clicking and see where it really goes. On a phone, press and hold the link to preview the address, and take care not to open it.
4. Look for language mistakes, but don't relax if there are none. AI writes flawless messages.
5. Be suspicious if you're asked for personal information, a password or a code.
6. Be suspicious of vague threats such as "your account will be closed" and of greetings such as "Dear customer".

If you're still not sure, contact the organization through its official website or app.
{{< /accordion >}}

{{< accordion question="How do I protect myself against deepfakes?" id="deepfake-defense" >}}
Agree on a secret safe word with your family and close colleagues now, before you need it. When an urgent request comes in by phone, ask for the word. If the caller doesn't know it, hang up and call the person back on the number you already have. For more, see [Deepfakes](/en/deepfakes/).
{{< /accordion >}}

{{< accordion question="What can I do about physical social engineering?" id="physical-se" >}}
- Notice who follows you through badge-controlled doors, and send people without ID to reception.
- Shred documents before throwing them away.
- Never plug in a USB stick you found.
- Shield your screen in cafes and on public transport, and cover the keypad when you enter a PIN.
- Don't leave your desk without locking your computer.
- Don't hand your phone or computer to strangers.
{{< /accordion >}}

{{< accordion question="How do I protect myself against watering hole attacks?" id="watering-hole" >}}
- Keep your browser and operating system up to date. This is the most important step.
- Keep browser extensions to a minimum.
- Use an ad blocker.
- Leave the web protection in your security software turned on.
- Don't download files from sites you don't know.
- Use a standard user account for everyday work, not an administrator account.
{{< /accordion >}}

{{< accordion question="Why does security awareness training matter at work?" id="corporate-training" >}}
One person's mistake can put everyone at risk. A single click on a phishing email can let an attacker into the whole network. Regular training and practice help people spot an attack and, just as important, tell someone quickly. Take extra care with new employees, interns and executives. Don't punish people who click. People who are afraid of punishment keep quiet, and silence gives the attacker time.
{{< /accordion >}}

{{< checklist title="Social Engineering Defense Checklist" >}}
- Verify requests through a different channel
- Don't give in to urgency: stop and think
- Don't give out personal information (passwords, codes, ID numbers, card details)
- Check the source independently
- Limit physical access (doors, computers, phones)
- Shred documents instead of just throwing them away
- Watch for shoulder surfers and shield your screen
- Don't open links you don't recognize, and check the sender
{{< /checklist >}}

**Think of it this way:** Social engineering is like a polite pickpocket. He bumps into you, apologizes and helps you straighten your coat. While you're thinking how kind he was, your wallet is already gone.

## Related Chapters

- [Deepfakes](/en/deepfakes/)
- [Online Scams](/en/online-scams/)
- [Social Media Security](/en/social-media-security/)
- [Core Concepts](/en/core-concepts/)
- [Threats and Blackmail](/en/threats-and-blackmail/)
- [Explain It to Your Parents: The Fridge Page](/en/explain-it-to-your-parents/)
