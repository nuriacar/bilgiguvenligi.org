---
title: 'Social Engineering'
description: 'How social engineering works: the psychological levers it pulls, twelve attack techniques from phishing to deepfakes, and how to defend yourself.'
slug: 'social-engineering'
hero: '/img/hero/sosyal-muhendislik.webp'
---

A message arrives on your phone: "Hi Mum, I dropped my phone in the sink, this is my new number. Can you help me with something urgent?" You think of your child. You reply at once. There is a bill that has to be paid today, and the banking app won't work on the new phone. Could you send the money? You do. An hour later your child calls from the old number, and everything is fine. In that moment you understand: you were scammed. This was a social engineering attack. A few short messages went straight for the thing that makes you who you are: the people you care about.

**Through the attacker's eyes:** Social engineering is not the art of picking locks, it is the art of persuasion. An attacker who can't pick a lock can still send an "urgent" message. An attacker who can't guess your password can still send you a "reset your password" link. Your best protection is healthy doubt. If a stranger opens with "Hi, remember me?", you don't owe them a reply.

{{< alert level="tip" >}}The strongest firewall is you. Technical protection only goes so far if the person behind it can be talked into opening the door.{{< /alert >}}

## 3.1 What Is Social Engineering?

Social engineering means using human psychology instead of technical tools to steal information, gain access or push someone into doing something. The attacker doesn't pick the lock, they get you to open it. They don't guess your password, they get you to tell them. They don't break into your computer, they get you to download the file.

That is what makes it so dangerous: it takes no technical skill, only the ability to persuade. A software flaw gets patched sooner or later, but human nature stays the same. This is why social engineering is one of the most common forms of attack.

According to Verizon's 2026 Data Breach Investigations Report, the human element was present in 62% of breaches: people being tricked, making mistakes or having their credentials stolen. Even the best firewall struggles to protect someone who opens the door from the inside.

## 3.2 The Weak Spots in Human Psychology

Social engineering exploits six basic features of human nature. Knowing them is the first step in recognizing an attack.

**1. Respect for authority:** When someone says "This is the police, I need your details", most people don't question it. Stanley Milgram's well-known obedience experiments, published in 1963, showed how far ordinary people will go when an authority figure tells them to. A uniform, a title or an official-looking email address is often enough.

**2. Urgency:** "Your account will be closed in 24 hours" creates panic, and panic pushes out clear thinking. When we sense danger, we react quickly and reason slowly. By the time you have calmed down, it may be too late.

**3. Social proof:** "Everyone has already done it" is reassuring. During an election campaign, a message saying "all our volunteers have installed this app" may be enough to make you install it. Perhaps nobody has. The fact that many people seem to be doing something does not make it right.

**4. Trust and liking:** It is hard to refuse someone who knows you and appreciates you. A social engineer builds trust first and asks later. "Emma", who has been chatting with you for weeks, may be a scammer. Once there is enough trust, the real request arrives.

**5. Fear:** The strongest motivator of all. A message saying "we have your child" makes people act within seconds. Fear switches off logic and forces quick decisions. "There is a warrant for your arrest" and "someone has broken into your account" work the same way. Take a deep breath first, then check.

**6. Curiosity:** "Is this you in this video?" gets clicked because curiosity is so hard to resist. It feels harmless, and that is why it works so well. If you want to know what is behind a link, find out by another route instead of tapping it.

These levers are used alone or in combination. "The CEO needs this document right now" uses authority and urgency at once.

Knowing about them is not enough, you also need practice. Ask a friend to send you a harmless fake phishing message one day and see whether you fall for it. Organizations do the same thing on a larger scale and call it a phishing simulation.

## 3.3 Twelve Attack Techniques

### 1. Direct Request

The simplest technique of all: the attacker just asks. "Hi, this is tech support. Could you give me your password? We need to update the system." It is absurdly simple and works surprisingly often. New employees and interns are especially vulnerable, because they don't yet know what is normal.

**Example:** The phone rings at the office. "This is Daniel from IT. We're migrating accounts tonight and I need your password to move yours." The employee gives it, because it sounds like something IT might ask for. Daniel does not work in IT.

### 2. Baiting

The attacker sets a trap with something tempting: a USB stick, free software, a download link. It plays on curiosity or greed.

**Example:** You find a USB stick in the company parking lot. There is no label. You are curious, so you plug it in. Inside is an Excel file called "Salaries". You open it, and a malicious macro starts running in the background. In another version, the attacker hands out branded USB sticks at a conference with booby-trapped files on them. In published experiments, researchers who dropped USB sticks in public places found that a large share of them were picked up and plugged in. Some sticks don't even need you to open a file: they attack the moment they are connected. This is known as BadUSB. So "I'll plug it in but I won't open anything" is no protection.

### 3. Quid Pro Quo

The attacker offers a service or a benefit and asks for something in return. "Free tech support" and "you've won a gift" are the classics.

**Example:** A caller says, "We're offering free maintenance to speed up your computer." They connect remotely, then say, "Please type in your administrator password so we can run the scan." You type it in. The attacker now has full control.

### 4. Scareware

Fake warnings and alarms create panic. "Your computer is infected" or "Your account has been hacked" appears on the screen. The frightened user clicks the "solution" offered and installs the real malware with their own hands.

**Example:** You are browsing a website when a pop-up appears: "13 viruses found on your device. Tap here to clean it now." You tap in a panic, and the file you download is the malware. If you once allowed a shady site to send you browser notifications, fake alerts like this can keep coming until you revoke the permission.

**Example:** The phone rings. The caller says they are a police officer, a tax official or a prosecutor. "Your name has come up in a money laundering investigation. To protect your savings, you must move them to a safe account today." The voice is stern, there is a title and a case number, and you are told not to tell anyone. Real police officers and prosecutors don't ask you to transfer money, and there is no such thing as a "safe account". Hang up and call the official number yourself.

### 5. Pretexting

The attacker prepares a detailed story and plays the part convincingly. "I'm calling from your bank and need to verify your identity" or "I'm from the delivery company and need to confirm your address." Everything is planned, and the questions are ready in advance.

**Example:** The attacker first does some research: which bank you use, your birthday, the city you live in. Then they call as your bank. "We've noticed a suspicious transaction. To verify your identity, could you confirm your date of birth and read me the code we've just sent you?" The details they already know make them believable. That code is what lets them into your account.

### 6. Tailgating

This one is physical. The attacker follows an authorized person into a restricted area. They slip through the badge-controlled door someone else has just opened, often with a friendly "My hands are full, could you hold the door?"

**Example:** An employee badges in. A stranger carrying a stack of folders says "Thanks!" and walks in behind them. Nobody asks for ID. Even on camera, they look like any other employee. Once inside, they can plug a USB device into a computer, take documents or connect to the network.

### 7. Watering Hole

The attacker compromises a website the target visits often. When the target opens the site, malware is delivered. Instead of chasing the prey, the attacker waits by the water.

**Example:** Malicious code is planted on a forum used by people in a particular profession. Visitors with outdated browsers are infected with spyware. The attacker knows whom they are after and has guessed where those people go.

### 8. Shoulder Surfing

The attacker simply watches your screen or keyboard while you enter a password, write a message or read something sensitive. It is common in crowded places such as cafes, trains and airports.

**Example:** You unlock your phone at a busy bar. Someone standing behind you watches you enter the passcode, then steals the phone. With the passcode, they can get into far more than your photos. The passenger next to you on the train can read your screen just as easily. Hidden cameras aimed at a keypad belong in this category too.

### 9. Dumpster Diving

Discarded documents, notes, printouts and hardware are collected from the trash. People underestimate the value of what they throw away. A password on a sticky note, a customer list in a printed report or an old hard drive can be worth gold.

**Example:** Printouts in a company's trash contain usernames and phone numbers. A sticky note has a password on it. The files on an old hard drive can still be read. The attacker uses all of this to plan a way in.

### 10. Eavesdropping

Phone calls and conversations in public places are overheard. Business talk, passwords and meeting details shared loudly in a cafe, a restaurant or a lobby can be noted down or recorded.

**Example:** Someone on the phone in a restaurant says, "Just use Sophie1984 as the password." The next table hears it. Another person says, "The meeting is at two tomorrow in the director's office," and has just given away the time and place. Never discuss sensitive details out loud in public.

### 11. Phishing

The most common social engineering technique. A fake email, text or message leads you to a malicious link or to a fake page where you type in your details. It imitates a bank, a social network, a delivery company or a government agency. It usually relies on urgency and fear: "Your account will be closed", "Final day to pay", "Legal action has been started against you".

**Example:** An email arrives: "Important notice from your bank. We have detected a suspicious transaction. Click to verify." The link opens a fake page. You type in your password, and it goes to the attacker. The page is a perfect copy of the real one, with one small difference in the address bar: "yourbank-secure.com" instead of "yourbank.com", or "yourbank.com.verify-login.net", where the real site is "verify-login.net".

**Spear phishing:** A phishing message prepared for one specific person. The attacker gathers information about the target and personalizes the message. "Dear Councillor, please find attached the minutes of today's meeting" is far more convincing than a generic email. Politicians, journalists and executives are prime targets.

**Whaling:** Spear phishing aimed at the biggest fish: a CEO, a minister, a managing director. The message is more polished, and the potential damage is greater.

**Vishing (voice phishing):** Phishing by phone. The caller plays a bank employee, a delivery company or tech support. The number can be faked, so your screen may show your bank's real number. AI voice cloning has now joined the toolkit: you hear a voice you know, but it is fake. Protection: hang up on anyone who says they are calling from your bank and call back on the number printed on your card. For more, see [Deepfakes](/en/deepfakes/).

**Smishing (SMS phishing):** Phishing by text message. "Your package could not be delivered, tap to update your address", "You have an unpaid toll", "New sign-in to your account". Many people are less suspicious of texts than of emails. A fake text can even appear in the same thread as real messages from your bank, because sender names can be spoofed. Shortened links (bit.ly, tinyurl.com) hide where they really lead. Protection: don't tap the link, go to the organization's official website or app yourself.

**Quishing (QR code phishing):** The link is hidden in a QR code: a sticker over the real code on a parking meter, a code in an email, a letter in your mailbox. Your phone shows the address before it opens it. Read it. For payments, use the official app or type the address yourself.

**Pharming:** The sneakiest kind. You type your bank's correct address and still end up on a fake site, because malware on your computer or a hijacked router has changed your DNS settings. You didn't click a bad link and you did nothing careless. Protection: never ignore a certificate warning in your browser, change your router's default admin password, keep the router updated and use a trusted DNS service (such as Cloudflare 1.1.1.1 or Google 8.8.8.8).

### 12. Deepfakes

Artificial intelligence is used to imitate a real person's face, voice or movements. With voice cloning, you hear someone you know on the phone. With video, you see someone say something they never said. Deepfakes are the newest form of social engineering and one of the most dangerous.

**Example:** You pick up the phone and hear your daughter's voice: "Dad, I've had an accident, please send money, quickly." The voice was generated by AI. Or you see your boss's face on a video call and receive instructions to make a transfer. The video is fake. For more on the threat and how to protect yourself, see [Deepfakes](/en/deepfakes/).

## 3.4 How to Protect Yourself

**Make verification a habit:** Verify every request. If someone says they are calling from your bank, hang up and call back on the official number. Instead of tapping a link in a message, type the address yourself. If a request comes by email, confirm it by phone, on a number you already have rather than the one in the email.

**Slow down and think:** Be suspicious of any message that makes you feel rushed. "Within 24 hours" is there to stop you from thinking. Stop, think, verify. A genuine emergency will survive a two-minute check.

**Set rules for sharing information:** Don't share your password with anyone. Tech support doesn't need it. Never read out a one-time code to someone who called you. Don't give your national ID or Social Security number, card details or account number in response to an incoming call or message. At work, send sensitive information only through verified channels.

**Stay alert in the physical world:** Position your screen so that others can't see it. Cover the keypad when you enter a PIN. Shred sensitive documents before you throw them away. Never plug in a USB stick you found. At badge-controlled doors, notice who is coming in behind you.

**Learn and teach:** The best defense is recognizing the techniques. Keep up with new kinds of phishing, and tell your colleagues, your parents and your children about them.

**Use technical protection:** Turn on two-factor authentication (2FA). Even if your password is stolen, the second step can stop the attacker. Use passkeys where you can: they only work on the real site, so a fake page has nothing to steal. Turn on your email filters, don't download attachments from unknown senders, and block pop-ups in your browser.

{{< dodont >}}
+ Verify requests through a different channel
+ Be suspicious of messages that rush you
+ Turn on two-factor authentication (2FA)
+ Shred sensitive documents before throwing them away
- Don't share your password with anyone, including tech support
- Don't plug in a USB stick you found
- Don't tap links in messages you were not expecting
- Don't trust a caller just because they sound official
- Don't act in a panic because someone says "urgent"
- Don't leave sensitive information on your screen in a cafe or on a train
- Don't hold secure doors open for strangers
- Don't download attachments without checking them
{{< /dodont >}}

{{< scenario label="Scenario: The phishing text" >}}
You are a candidate in a local election. A text arrives: "Electoral Commission: a document is missing from your nomination papers. Deadline for corrections: today, 6 p.m. Fix it here: [link]." It looks official and it is urgent. It is also exactly what a phishing message looks like. Don't tap the link. Go to your election authority's official website by typing the address yourself, or call the office that handled your papers and ask. If something really is missing, they will tell you.
{{< /scenario >}}

{{< accordion question="How should I react to a direct request?" id="direct-request" >}}
Be suspicious of anyone who asks for a password or sensitive information. Tech support never needs your password. Even if the request seems to come from your manager, verify it through a different channel: if they ask by phone, confirm in person or call back on their known number, and if they ask by email, call them. Don't fulfill a request you can't verify.
{{< /accordion >}}

{{< accordion question="How do I recognize a phishing message?" id="phishing-recognize" >}}
Look for these six signs:

1. Check the sender's full address. Even if it looks familiar, a letter or two may be different. A correct address is not proof either, because it can be faked or the account may have been taken over.
2. Be suspicious if the message creates urgency or fear.
3. Hover over the link without clicking and see where it really goes. On a phone, press and hold the link to preview the address, and take care not to open it.
4. Look for language mistakes, but don't relax if there are none. AI writes flawless messages.
5. Be suspicious if you are asked for personal information, a password or a code.
6. Be suspicious of vague threats such as "your account will be closed" and of greetings such as "Dear customer".

If you are still not sure, contact the organization through its official website or app.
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
One person's mistake can put the whole organization at risk. A single click on a phishing email can give an attacker a way into the network. Regular training and simulations help people recognize an attack and, just as important, report it quickly. New employees, interns and executives need particular attention. Don't punish people who click. People who are afraid of punishment keep quiet, and silence gives the attacker time.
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

**Think of it this way:** Social engineering is like a polite pickpocket. He bumps into you, apologizes and helps you straighten your coat. While you are thinking how kind he was, your wallet is already gone.

## Related Chapters

- [Deepfakes](/en/deepfakes/)
- [Online Scams](/en/online-scams/)
- [Social Media Security](/en/social-media-security/)
- [Core Concepts](/en/core-concepts/)
- [Threats and Blackmail](/en/threats-and-blackmail/)
