---
title: 'Glossary'
description: 'A glossary of digital security terms in plain English'
lastmod: 2026-12-23
slug: 'glossary'
hero: '/img/hero/sozluk.webp'
---

**Rule of thumb:** Never be embarrassed about not knowing a term. Knowing what you don't know is the first step to security.

{{< alert level="info" >}}
This glossary briefly explains the terms you'll meet in this guide, mostly in a sentence or two. For more, see the chapter linked in the entry.
{{< /alert >}}

{{< accordion question="Numbers" id="letter-numbers" >}}

- <span id="2fa"></span>**2FA** (Two-Factor Authentication): A second step when you sign in. On top of your password, you prove who you are with something else, such as a code from an app or a security key.
- <span id="3-2-1"></span>**3-2-1 Backup Rule**: The golden rule of backups: 3 copies, on 2 different media, with 1 copy in another location. Ransomware encrypts your live data and any backup on the same network; the off-site copy is your last line of defense.

{{< /accordion >}}

{{< accordion question="A" id="letter-a" >}}

- <span id="abac"></span>**ABAC** (Attribute-Based Access Control): Access decisions based on attributes such as time, location or device, and not on the role alone.
- <span id="acl"></span>**ACL** (Access Control List): A list of who may access what. The version for networks is called a NACL.
- <span id="adware"></span>**Adware**: Software that keeps showing you ads, redirects your browser and slows down your device. It looks like a mere nuisance, but its real business is often tracking you and collecting your data.
- <span id="aes"></span>**AES** (Advanced Encryption Standard): The most widely used encryption method in the world. The same key locks and unlocks the data.
- <span id="ale"></span>**ALE** (Annualized Loss Expectancy): What a risk is expected to cost you per year: the cost of one incident (SLE) times how often it happens in a year (ARO).
- <span id="anonymization"></span>**Anonymization**: Changing data so that nobody can tell anymore who it's about. Just removing the name is rarely enough.
- <span id="api"></span>**API** (Application Programming Interface): The door through which two programs talk to each other. Your weather app gets its forecast from an API.
- <span id="apk"></span>**APK** (Android Package): The installation file of an Android app. An APK downloaded from outside Google Play hasn't been through the store's review, which makes it a common way to spread malware.
- <span id="apt"></span>**APT** (Advanced Persistent Threat): A skilled, well-resourced attacker who targets a specific victim and stays inside the system for a long time. Often linked to states.
- <span id="asvs"></span>**ASVS** (Application Security Verification Standard): OWASP's detailed security checklist for web applications.
- <span id="attack-surface"></span>**Attack Surface**: All the places where an attacker could try to get in. Every account and app you don't use makes it bigger.
- <span id="attack-tree"></span>**Attack Tree**: A way of modeling attack scenarios as a tree, with the attacker's goal at the top and the ways to reach it as branches. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="attack-vector"></span>**Attack Vector**: The path or method an attacker uses to reach a target: an email, a USB stick, a website and so on.
- <span id="authentication"></span>**Authentication**: The answer to "Who are you?": a password, a fingerprint, a security key.
- <span id="authenticator-app"></span>**Authenticator App**: An app that creates short-lived login codes on your phone. Safer than codes by text message.
- <span id="authorization"></span>**Authorization**: The answer to "What are you allowed to do?" Being signed in doesn't mean you may see everything.

{{< /accordion >}}

{{< accordion question="B" id="letter-b" >}}

- <span id="backdoor"></span>**Backdoor**: A hidden way into a system that skips the normal login. Attackers leave one so they can come back.
- <span id="badusb"></span>**BadUSB**: A device that looks like an ordinary USB stick but behaves like a keyboard once plugged in. It can plant malware on your computer within seconds. Never plug in a USB stick you found.
- <span id="baiting"></span>**Baiting**: Luring a victim with a reward or a file that sparks curiosity. One of the methods of [Social Engineering](/en/social-engineering/).
- <span id="bec"></span>**BEC** (Business Email Compromise): Fraud through corporate email. The attacker poses as a CEO, CFO or supplier to get money transferred. Losses reported to the FBI in 2023 came to 2.9 billion dollars. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="bimi"></span>**BIMI** (Brand Indicators for Message Identification): A standard that shows a brand's logo next to its emails in your inbox. The email has to pass DMARC, a check against forged senders, and it only works once the domain enforces its DMARC policy.
- <span id="biometrics"></span>**Biometrics**: Proving who you are with a physical trait such as your fingerprint or face. Convenient, but someone could hold your phone up to your face while you sleep; use it together with a strong passcode.
- <span id="bola"></span>**BOLA** (Broken Object Level Authorization): The name for IDOR in the world of APIs. It's number one on the OWASP API Security Top 10.
- <span id="bot"></span>**Bot**: Automated software. On social media, bots pose as people and create fake engagement for manipulation, propaganda and spam. See [Bot Accounts](/en/bot-accounts/).
- <span id="botnet"></span>**Botnet**: An army of hijacked devices whose owners don't know about it. Used for spam and DDoS attacks.
- <span id="brute-force"></span>**Brute Force**: Trying every possible combination automatically until the password is found. A short password can fall within minutes; a random one of 12 or more characters is a very different challenge.
- <span id="byod"></span>**BYOD** (Bring Your Own Device): Employees using their personal devices for work. It needs clear rules and careful management.

{{< /accordion >}}

{{< accordion question="C" id="letter-c" >}}

- <span id="cdn"></span>**CDN** (Content Delivery Network): A network that keeps copies of a website around the world and serves you the nearest one.
- <span id="cert-csirt"></span>**CERT / CSIRT** (Computer Emergency Response Team / Computer Security Incident Response Team): A team that handles security incidents and publishes warnings. Many countries have a national one, and large organizations often have their own.
- <span id="certificate-pinning"></span>**Certificate Pinning**: Teaching a mobile app to trust only certain certificates, the digital ID cards of servers. Someone who sits in the middle with a different one gets turned away. See [Mobile App Security](/en/mobile-app-security/).
- <span id="cia"></span>**CIA** (Confidentiality, Integrity, Availability): The three basic principles of information security: only the right people can see your data, nobody can secretly change it, and it's there when you need it. Nothing to do with the intelligence agency.
- <span id="ci-cd"></span>**CI/CD** (Continuous Integration / Continuous Deployment): The automated pipeline that tests and ships code, from the moment it is written until it reaches production.
- <span id="cis"></span>**CIS** (Center for Internet Security): A nonprofit that publishes free checklists (CIS Benchmarks) for setting up systems securely.
- <span id="cisa"></span>**CISA** (Cybersecurity and Infrastructure Security Agency): The US agency for cybersecurity. It publishes warnings and free guides.
- <span id="ciso"></span>**CISO** (Chief Information Security Officer): The senior person in an organization who is responsible for information security.
- <span id="cloud-misconfiguration"></span>**Cloud Misconfiguration**: Cloud resources set up the wrong way. Classic examples are a storage folder left open to the whole internet, too many people with too many rights, and a control panel anyone can reach. A significant share of cloud security incidents starts with this kind of customer mistake. See [Cloud Security](/en/cloud-security/).
- <span id="cname"></span>**CNAME** (Canonical Name): A DNS record that points one domain name to another. Forget about one and someone may take over your subdomain.
- <span id="code-review"></span>**Code Review**: Another developer checking code, here with an eye on security. Automated tools (SAST) catch many mistakes, but errors in business logic usually need a human eye.
- <span id="container"></span>**Container**: A box that packs an application together with everything it needs. Docker is the best-known example.
- <span id="cookie"></span>**Cookie**: A small file that sites leave in your browser to recognize you. If a sign-in cookie is stolen, someone can enter your account without your password. Block third-party cookies.
- <span id="cors"></span>**CORS** (Cross-Origin Resource Sharing): Browsers normally stop one website from reading data from another. CORS is how a site says "this one is allowed". Set up badly, it lets an attacker's site read your users' data.
- <span id="credential-stuffing"></span>**Credential Stuffing**: Taking lists of leaked passwords and trying them automatically on other sites. If you reuse a password, one leak can open all your accounts within seconds.
- <span id="cryptocurrency"></span>**Cryptocurrency**: Digital money, such as Bitcoin, that moves without a bank. Payments generally can't be reversed, which is why ransomware gangs and scammers ask for it. Never believe anyone who says "send me Bitcoin and I'll double it".
- <span id="cryptography"></span>**Cryptography**: The science of encryption. It makes data unreadable so that only the right person can open it.
- <span id="csp"></span>**CSP** (Content Security Policy): A list a website gives your browser: "only load content from these places". If someone sneaks bad code into the page (XSS), it limits the damage.
- <span id="cspm"></span>**CSPM** (Cloud Security Posture Management): A tool that keeps checking your cloud accounts and tells you when something is set up the wrong way. Examples: Prowler, ScoutSuite, Wiz.
- <span id="csrf"></span>**CSRF** (Cross-Site Request Forgery): You're signed in to a site, you open a bad page in another tab, and that page makes your browser do something on the first site without you knowing. CSRF tokens and SameSite cookies prevent it.
- <span id="cve"></span>**CVE** (Common Vulnerabilities and Exposures): The shared numbering for known security flaws, such as CVE-2021-44228: the year, then a serial number.
- <span id="cvss"></span>**CVSS** (Common Vulnerability Scoring System): A score from 0 to 10 that shows how serious a flaw is. 9 and above is critical.
- <span id="cvv"></span>**CVV** (Card Verification Value): The short security code on your bank card. Never tell it to anyone by phone or message.
- <span id="cwe"></span>**CWE** (Common Weakness Enumeration): A list of types of software weakness. A CVE names one flaw, a CWE names the kind of mistake behind it.
- <span id="cyberbullying"></span>**Cyberbullying**: Hurting someone online on purpose, again and again. See [Cyberbullying and Digital Abuse](/en/cyberbullying-and-digital-abuse/).

{{< /accordion >}}

{{< accordion question="D" id="letter-d" >}}

- <span id="dac"></span>**DAC** (Discretionary Access Control): A model where the owner of a file decides who can open it.
- <span id="dast"></span>**DAST** (Dynamic Application Security Testing): Testing an application from the outside while it runs, the way an attacker would, to find weak spots. The tester doesn't need to see the code.
- <span id="data-breach"></span>**Data Breach**: Personal data being lost, exposed or accessed without authorization. Under the GDPR, an organization must notify its data protection authority within 72 hours of becoming aware, unless a risk to people is unlikely, and must tell the people affected without undue delay if the risk is high. Under Turkey's KVKK, it must notify the Board within 72 hours and the people affected as soon as reasonably possible.
- <span id="data-broker"></span>**Data Broker**: A company that gathers data about people and sells it. Firms you have never heard of trade your profile. In many places you can ask them to stop or to delete your data.
- <span id="data-controller"></span>**Data Controller**: The person or organization that decides why and how personal data is processed. Both the GDPR and KVKK place most duties on the controller.
- <span id="data-minimization"></span>**Data Minimization**: The principle of collecting as little personal data as possible, and only what the purpose requires.
- <span id="data-processor"></span>**Data Processor**: A company that processes personal data on behalf of a controller and on its instructions, such as a payroll service or a hosting provider.
- <span id="dbir"></span>**DBIR** (Data Breach Investigations Report): Verizon's yearly report on data breaches, based on thousands of incidents.
- <span id="ddos"></span>**DDoS** (Distributed Denial of Service): Bringing a site down with traffic sent from thousands of devices at once.
- <span id="deepfake"></span>**Deepfake**: Fake video, images or audio made with artificial intelligence that imitate a person's face or voice. See [Deepfakes](/en/deepfakes/).
- <span id="dependency-confusion"></span>**Dependency Confusion**: Exploiting a name clash between public and private packages. The attacker publishes a higher version under the same name in a public registry, and your build pulls in the malicious code. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="deserialization"></span>**Deserialization**: Programs pack data up to store or send it. Deserialization is unpacking it again. If the package comes from someone you don't trust, it can be a trap: doing this with untrusted data (Python pickle, PHP unserialize, Java ObjectInputStream) can lead to remote code execution. JSON with schema validation is the safer alternative.
- <span id="devsecops"></span>**DevSecOps**: An approach that brings development (Dev), security (Sec) and operations (Ops) together, so that security tests run automatically from writing code to production.
- <span id="dfd"></span>**DFD** (Data Flow Diagram): A diagram that shows how data moves through a system. The basic tool of threat modeling.
- <span id="digital-footprint"></span>**Digital Footprint**: The sum of the traces you leave online with every click, search and page visit. Together they form a digital copy of you, so leave them deliberately.
- <span id="digital-forensics"></span>**Digital Forensics**: Collecting and examining traces on devices without damaging them. If you suspect something, talk to an expert before you reset your phone: a reset wipes the traces.
- <span id="digital-signature"></span>**Digital Signature**: A mathematical seal that shows who a document or message came from and that nobody changed it on the way.
- <span id="disinformation"></span>**Disinformation**: False information spread on purpose to do harm. When people pass it on by mistake, it's called misinformation.
- <span id="dkim"></span>**DKIM** (DomainKeys Identified Mail): A standard that adds a cryptographic signature to email. The recipient checks it against a public key published in DNS. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="dlp"></span>**DLP** (Data Loss Prevention): Tools that stop sensitive data from being copied or sent out of a company without permission.
- <span id="dmarc"></span>**DMARC** (Domain-based Message Authentication, Reporting and Conformance): A rule that helps stop people from sending email in your name. It builds on two other checks, SPF and DKIM, and answers the question "what should we do with mail that fails the check?" (none, quarantine or reject).
- <span id="dns"></span>**DNS** (Domain Name System): The internet's phone book. It turns web addresses into IP addresses.
- <span id="docker"></span>**Docker**: A tool that packs an application and everything it needs into one box (a container) that runs anywhere. Set up badly, it gives attackers more ways in.
- <span id="dom"></span>**DOM** (Document Object Model): The tree a browser builds from a web page. JavaScript changes the page through it.
- <span id="domain-name"></span>**Domain Name**: The address of a website, such as example.com. Lookalike addresses are the most common phishing trick; check the address letter by letter before you sign in.
- <span id="doxxing"></span>**Doxxing**: Publishing someone's private details (address, phone number, photos) online for revenge or to set a mob on them. Women, dissidents and journalists are frequent targets.
- <span id="dpia"></span>**DPIA** (Data Protection Impact Assessment): A written assessment the GDPR requires before processing that is likely to put people's rights at high risk.
- <span id="dpo"></span>**DPO** (Data Protection Officer): The person who advises an organization on data protection and monitors compliance. The GDPR makes the role mandatory for public bodies and for organizations whose core activities involve large-scale monitoring or large-scale use of sensitive data.
- <span id="dread"></span>**DREAD**: A model that scores threats by damage, reproducibility, exploitability, affected users and discoverability. Microsoft, where it began, no longer uses it; don't rely on it alone.
- <span id="dumpster-diving"></span>**Dumpster Diving**: Collecting information from documents, disks or notes thrown in the trash. Destroy documents before you throw them away.

{{< /accordion >}}

{{< accordion question="E" id="letter-e" >}}

- <span id="eavesdropping"></span>**Eavesdropping**: Gathering information by listening in on network traffic or on a physical space.
- <span id="ecb"></span>**ECB** (Electronic Codebook): An encryption mode that turns the same data into the same result every time. That gives patterns away, so avoid it.
- <span id="ecdsa"></span>**ECDSA** (Elliptic Curve Digital Signature Algorithm): A digital signature method that gives the same security as RSA with much shorter keys.
- <span id="edr"></span>**EDR** (Endpoint Detection and Response): Like antivirus, but smarter: it watches what happens on computers, spots an attack while it's going on and helps you stop it.
- <span id="eea"></span>**EEA** (European Economic Area): The EU countries plus Iceland, Liechtenstein and Norway. The GDPR applies in all of them.
- <span id="elevation-of-privilege"></span>**Elevation of Privilege**: An ordinary user gaining higher permissions than they should have. One of the STRIDE threat categories.
- <span id="end-to-end-encryption"></span>**End-to-End Encryption**: Encryption that lets only you and the recipient read a message. The server in between, and the company that runs it, can't. It's the default in Signal; in Telegram you only get it in a "Secret Chat".
- <span id="enisa"></span>**ENISA** (European Union Agency for Cybersecurity): The EU's cybersecurity agency. It runs the European Vulnerability Database (EUVD).
- <span id="evil-twin"></span>**Evil Twin**: A fake Wi-Fi network with the same name as the one in your cafe or hotel. Pick the wrong one and all your traffic passes through the attacker. Keep your VPN on.
- <span id="exif"></span>**EXIF** (Exchangeable Image File Format): Hidden data inside a photo file. It can carry the location, the time and the device used.
- <span id="explicit-consent"></span>**Explicit Consent**: Permission you give freely, for a specific purpose, after being told what happens with your data. A box that was ticked for you doesn't count.
- <span id="exploit"></span>**Exploit**: A method or piece of code that uses a vulnerability to break into a system. It can be used again and again until the hole is patched.

{{< /accordion >}}

{{< accordion question="F" id="letter-f" >}}

- <span id="false-positive"></span>**False Positive**: Calling something harmless dangerous. If it happens too often, people stop looking at the real warnings too.
- <span id="fernet"></span>**Fernet**: A ready-made encryption tool for programmers who use Python. It takes care of the tricky parts, so there's less to get wrong. Under the hood it uses AES-128-CBC + HMAC-SHA256.
- <span id="fido2"></span>**FIDO2** (Fast IDentity Online 2): The standard behind phishing-resistant sign-in without passwords. Passkeys and hardware security keys use it.
- <span id="firewall"></span>**Firewall**: A defense tool that filters network traffic and blocks unauthorized connections. Make sure it is on in both your router and your computer.
- <span id="firmware"></span>**Firmware**: The built-in software of devices such as routers and cameras. If you don't update it, known holes stay open to attackers.
- <span id="ftc"></span>**FTC** (Federal Trade Commission): The US consumer protection agency. You can report scams to it.
- <span id="fuzzing"></span>**Fuzzing**: A testing technique that feeds a program random or semi-random data to trigger crashes and unexpected behavior. An automated way to find vulnerabilities.

{{< /accordion >}}

{{< accordion question="G" id="letter-g" >}}

- <span id="gdpr"></span>**GDPR** (General Data Protection Regulation): The European Union's data protection law. It can also bind organizations outside the EU if they offer goods or services to people in the EU or monitor their behavior there.
- <span id="gpg"></span>**GPG** (GNU Privacy Guard): A free, open source version of PGP for encrypting and signing files and emails.
- <span id="gps-tracking"></span>**GPS Tracking**: Taking location data from a device and using it to follow someone. Check which apps have access to your location.
- <span id="gpu"></span>**GPU** (Graphics Processing Unit): The processor on a graphics card. It does many calculations at once, so it's also used to crack passwords.
- <span id="grc"></span>**GRC** (Governance, Risk and Compliance): Managing an organization's rules, risks and legal duties together.

{{< /accordion >}}

{{< accordion question="H" id="letter-h" >}}

- <span id="hallucination"></span>**Hallucination**: An LLM producing false information with full confidence. A real risk in areas such as law, health and finance. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="hardware-security-key"></span>**Hardware Security Key**: A physical key for signing in that looks like a small USB stick (YubiKey, for example). It won't work on a fake site, which makes it one of the best defenses against phishing.
- <span id="hash"></span>**Hash**: A one-way fingerprint made by running a password or other data through a mathematical function. A site can't read your password back from it, but the hash of a weak password can be cracked within seconds.
- <span id="hmac"></span>**HMAC** (Hash-based Message Authentication Code): A hash made with a secret key. It shows that data wasn't changed and came from someone who has the key.
- <span id="hsm"></span>**HSM** (Hardware Security Module): A special device that stores encryption keys and uses them without ever letting them out.
- <span id="hsts"></span>**HSTS** (HTTP Strict Transport Security): A setting that tells the browser: always use an encrypted connection for this site.
- <span id="https"></span>**HTTPS / TLS / SSL**: The protocols that encrypt the connection between you and a site. If the address doesn't start with `https://`, or the browser says "Not secure", never enter bank, card or sign-in details. HTTPS doesn't prove that a site is genuine, so check the address too.
- <span id="hybrid-warfare"></span>**Hybrid Warfare**: War waged with disinformation, cyberattacks and manipulation alongside or instead of tanks. It targets your mind rather than the battlefield.

{{< /accordion >}}

{{< accordion question="I" id="letter-i" >}}

- <span id="iaas-paas"></span>**IaaS / PaaS** (Infrastructure / Platform as a Service): Renting servers (IaaS) or running your app on a ready-made platform (PaaS).
- <span id="iac"></span>**IaC** (Infrastructure as Code): Setting up servers and networks from files instead of by hand. Terraform is the best-known tool.
- <span id="iam"></span>**IAM** (Identity and Access Management): Deciding who can do what, especially in the cloud (AWS IAM, Azure RBAC, Google Cloud IAM). The main rule: nobody gets more rights than they need. See [Cloud Security](/en/cloud-security/).
- <span id="iban"></span>**IBAN** (International Bank Account Number): The number people use to send money to your account. Don't let anyone else use your account: you could end up part of a crime.
- <span id="ic3"></span>**IC3** (Internet Crime Complaint Center): The FBI's place to report internet crime. It publishes loss figures every year.
- <span id="ico"></span>**ICO** (Information Commissioner's Office): The UK's data protection authority, formally the Information Commission since September 2026.
- <span id="identity-theft"></span>**Identity Theft**: Using someone's personal details to open accounts, borrow money or act in their name.
- <span id="idor"></span>**IDOR** (Insecure Direct Object Reference): A flaw that shows you someone else's data when you change a number in the address. The server forgot to ask: is this record yours?
- <span id="ids-ips"></span>**IDS/IPS** (Intrusion Detection/Prevention System): Systems that watch network traffic to detect (IDS) or block (IPS) attacks.
- <span id="imap"></span>**IMAP** (Internet Message Access Protocol): The rules that let a mail app read your mailbox on the server.
- <span id="imds"></span>**IMDS** (Instance Metadata Service): The internal address where a cloud server gets its own credentials. A favorite target of SSRF attacks.
- <span id="imei"></span>**IMEI** (International Mobile Equipment Identity): Your phone's unique number. Dial *#06# to see it and write it down: you'll need it to have a stolen phone blocked.
- <span id="imsi-catcher"></span>**IMSI Catcher**: A fake cell tower that pulls in your phone to track its location and, in some cases, intercept calls and texts. Also known as a "Stingray".
- <span id="incident-response"></span>**Incident Response**: The planned process that follows a security incident: detect, contain, recover and learn. See [Incident Response](/en/incident-response/).
- <span id="information-disclosure"></span>**Information Disclosure**: Information leaking to people who aren't authorized to see it. One of the STRIDE threat categories.
- <span id="input-validation"></span>**Input Validation**: Checking that data from a user looks the way it should before you use it.
- <span id="insider-threat"></span>**Insider Threat**: A threat from inside the organization: a malicious or careless employee, contractor or former staff member with access to its data.
- <span id="iot"></span>**IoT** (Internet of Things): Smart devices connected to the internet, such as cameras, light bulbs and thermostats. Their security is often weak. Put them on your guest network so that a hacked bulb can't reach everything else.
- <span id="ip-address"></span>**IP Address**: The address of your connection on the internet. Every site you visit sees one. A VPN can hide yours.
- <span id="ipc"></span>**IPC** (Inter-Process Communication): How apps on the same device pass data to each other.
- <span id="ir-playbook"></span>**IR Playbook**: A step-by-step script for a type of incident, such as ransomware, a data leak or DDoS. See [Incident Response](/en/incident-response/).
- <span id="iso-27001"></span>**ISO 27001** (International Organization for Standardization): The international standard for how an organization manages information security.
- <span id="isp"></span>**ISP** (Internet Service Provider): The company that sells you your internet connection. It can often see which sites you visit.

{{< /accordion >}}

{{< accordion question="J" id="letter-j" >}}

- <span id="jailbreak"></span>**Jailbreak**: Removing a phone's built-in security restrictions. Attackers do it to dig in on a device. Don't do it to your own phone either; it brings its defenses down.
- <span id="jailbreak-llm"></span>**Jailbreak (LLM)**: Getting past an LLM's safety guardrails. Prompts such as "DAN" talk the model into producing harmful content. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="jwt"></span>**JWT** (JSON Web Token): A kind of entry pass. After you sign in, your browser shows it to the site with each request, and a digital signature proves it's real. Anyone who holds it can read what's inside (it's Base64-encoded, not encrypted), so developers should never put sensitive data in it.

{{< /accordion >}}

{{< accordion question="K" id="letter-k" >}}

- <span id="keylogger"></span>**Keylogger**: Software that secretly records every key you press and sends it to the attacker. However long your password is, it is stolen key by key, and an on-screen keyboard may not save you.
- <span id="kill-switch"></span>**Kill Switch**: A VPN feature that cuts your internet access the moment the VPN drops. Without it, you may carry on unprotected without noticing.
- <span id="kpi"></span>**KPI** (Key Performance Indicator): A metric that shows whether you are reaching your goals.
- <span id="kri"></span>**KRI** (Key Risk Indicator): A metric that warns you in advance that a risk is becoming more likely.
- <span id="kvkk"></span>**KVKK**: Turkey's Personal Data Protection Law (Law No. 6698), also used as the name of the authority that enforces it. It resembles the GDPR, but it is a separate law with its own rules and deadlines.
- <span id="kyc"></span>**KYC** (Know Your Customer): How banks check who you are. Scammers also ask for ID photos and call it a "KYC update", so be careful.

{{< /accordion >}}

{{< accordion question="L" id="letter-l" >}}

- <span id="lateral-movement"></span>**Lateral Movement**: When an attacker who's inside one device moves on to others in the same network.
- <span id="least-privilege"></span>**Least Privilege**: Giving a user or system only the minimum permissions needed to do the job.
- <span id="linddun"></span>**LINDDUN** (Linking, Identifying, Non-repudiation, Detecting, Data Disclosure, Unawareness, Non-compliance): A threat modeling method that focuses on privacy. Think of it as STRIDE's privacy sibling.
- <span id="llm"></span>**LLM** (Large Language Model): The technology behind ChatGPT, Claude and Gemini. It brings new security risks such as prompt injection, hallucination and data leaks. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="lockdown-mode"></span>**Lockdown Mode**: An iPhone security mode for people at high risk that switches off or limits some features to leave attackers fewer openings. On Android 16 and later, look for Advanced Protection.
- <span id="lotl"></span>**LotL** (Living off the Land): The attacker brings no malware. They use tools that are already on your computer (PowerShell, WMI, BitLocker and so on), like a burglar who uses your own ladder.

{{< /accordion >}}

{{< accordion question="M" id="letter-m" >}}

- <span id="mac-address"></span>**MAC Address**: The network ID of your device's hardware. Don't rely on MAC filtering in your router, because the address is easy to fake. Your real protection is a strong password with WPA2 or WPA3.
- <span id="malware"></span>**Malware**: The umbrella term for all software written to do harm: viruses, trojans, ransomware, spyware and more.
- <span id="man-in-the-middle"></span>**Man-in-the-Middle**: An attack in which someone gets between two parties to read or change what they send each other.
- <span id="mass-assignment"></span>**Mass Assignment**: A web app that saves everything a form sends, without checking whether the user was allowed to change it. If an attacker adds `is_admin=true` to the form, they become an admin. An allowlist or DTO prevents it. See [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/).
- <span id="masvs"></span>**MASVS** (Mobile Application Security Verification Standard): OWASP's security checklist for mobile apps.
- <span id="md5"></span>**MD5** (Message Digest 5): An old hash algorithm. It's broken, so don't use it for security.
- <span id="mdm"></span>**MDM** (Mobile Device Management): A system that lets a company set up and protect its phones and tablets from one place, for example to lock or wipe a lost one.
- <span id="mdr"></span>**MDR** (Managed Detection and Response): An outside service that watches for attacks and responds to them for you.
- <span id="metadata"></span>**Metadata**: Data about data, such as when a file was created, by whom and where. For messages: who talked to whom, and when.
- <span id="mfa"></span>**MFA** (Multi-Factor Authentication): Proving who you are with two or more different kinds of evidence: something you know, something you have, something you are. 2FA is MFA with exactly two.
- <span id="model-poisoning"></span>**Model Poisoning**: Manipulating an LLM's training data so that the model gives bad output for certain inputs. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="mta-sts"></span>**MTA-STS** (MTA Strict Transport Security): A standard that says email must be encrypted (with TLS) while it travels between mail servers. It stops attackers from talking the servers into sending it unprotected. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="mttc"></span>**MTTC** (Mean Time to Contain): The average time from noticing an attack to stopping it from spreading.
- <span id="mttd"></span>**MTTD** (Mean Time to Detect): The average time between a break-in and its detection. A good target: under 24 hours.
- <span id="mttr"></span>**MTTR** (Mean Time to Respond): The average time between detection and containment. A good target: under 1 hour.
- <span id="mvt"></span>**MVT** (Mobile Verification Toolkit): An open-source tool from Amnesty International that looks for traces of Pegasus and similar spyware, for example in a phone backup. Have an expert you trust run it.

{{< /accordion >}}

{{< accordion question="N" id="letter-n" >}}

- <span id="network-segmentation"></span>**Network Segmentation**: Splitting a network into separate parts, so that someone who breaks into one can't easily reach the others. A guest network at home is the simple version.
- <span id="nfc"></span>**NFC** (Near Field Communication): A wireless link that works over a few centimeters. It's what makes tap-to-pay possible.
- <span id="nis2"></span>**NIS2** (Network and Information Security Directive 2): The EU directive that sets security and incident reporting rules for important organizations.
- <span id="nist"></span>**NIST** (National Institute of Standards and Technology): A US agency whose guides on passwords, encryption and risk are followed around the world.
- <span id="nonce"></span>**Nonce**: A number that encryption uses once and never again, so the same message looks different every time. If a program repeats one (in AES-GCM, for example), the protection collapses.
- <span id="nvd"></span>**NVD** (National Vulnerability Database): NIST's public database with details on CVE records.

{{< /accordion >}}

{{< accordion question="O" id="letter-o" >}}

- <span id="oauth"></span>**OAuth 2.0**: A way to let one app do things for you in another, without giving it your password. It's what stands behind "Allow this app to post for you?"
- <span id="ofac"></span>**OFAC** (Office of Foreign Assets Control): The US Treasury office for sanctions. Paying a ransom to a group on its list can be illegal.
- <span id="oidc"></span>**OIDC** (OpenID Connect): The technology behind buttons like "Sign in with Google". It's built on top of OAuth 2.0 and answers the question "is this person really who they claim to be?"
- <span id="opsec"></span>**OpSec** (Operational Security): The habit of not letting small, harmless-looking details add up and give you away.
- <span id="orm"></span>**ORM** (Object-Relational Mapping): A tool that lets programmers work with a database through code objects instead of writing SQL.
- <span id="owasp"></span>**OWASP** (Open Worldwide Application Security Project): A nonprofit community that publishes open security standards, guides and tools for applications.

{{< /accordion >}}

{{< accordion question="P" id="letter-p" >}}

- <span id="parameterized-query"></span>**Parameterized Query**: A way of querying a database that prevents SQL injection. It keeps data separate from the SQL command, so user input is never read as code.
- <span id="passkey"></span>**Passkey**: A cryptographic replacement for passwords. The private key stays with you, unlocked by your face, fingerprint or PIN; the site only holds the public key. It resists phishing because it won't work on a fake site. See [Authentication and Session Management](/en/authentication-and-sessions/).
- <span id="password-manager"></span>**Password Manager**: An app that keeps all your passwords in an encrypted vault. You remember one strong main password, it does the rest.
- <span id="pasta"></span>**PASTA** (Process for Attack Simulation and Threat Analysis): A seven-step, risk-centered threat modeling framework. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="patch"></span>**Patch**: An update that closes a security hole. That's often what the "update" notice on your phone is about.
- <span id="path-traversal"></span>**Path Traversal**: Tricking a site into opening files it should keep to itself, by typing "go up a folder" again and again, as in `../../etc/passwd`. Developers prevent it by checking the file name and where it really leads.
- <span id="pegasus"></span>**Pegasus**: Commercial spyware developed by NSO Group. It can infect a phone without a single tap. See [Spyware](/en/spyware/).
- <span id="penetration-test"></span>**Penetration Test** (pentest): A simulated attack carried out by ethical hackers to find a system's weak points. It proves which vulnerabilities can really be exploited.
- <span id="pgp"></span>**PGP** (Pretty Good Privacy): A long-standing way to encrypt and sign emails and files. Strong, but fiddly to use.
- <span id="pharming"></span>**Pharming**: A sneaky relative of phishing: you type the right address and still land on a fake site, because the DNS settings have been tampered with. Never ignore your browser's HTTPS warnings.
- <span id="phishing"></span>**Phishing**: Tricking you with a fake message or website to steal your information. It abuses your trust. See [Social Engineering](/en/social-engineering/).
- <span id="picerl"></span>**PICERL** (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned): The six-step incident response model from SANS.
- <span id="pii"></span>**PII** (Personally Identifiable Information): Information that identifies you: name, ID number, phone, address. "Personal data" in the GDPR covers more than this.
- <span id="pin"></span>**PIN** (Personal Identification Number): The short number that unlocks your card, SIM or device. Don't use your birthday.
- <span id="pkce"></span>**PKCE** (Proof Key for Code Exchange): An extra safety step for signing in through another app (OAuth 2.0). The app makes up a one-time secret for each request, so a stolen sign-in code is useless by itself.
- <span id="pretexting"></span>**Pretexting**: A social engineering method in which the attacker makes up a story first, wins your trust and then takes the information.
- <span id="private-key-public-key"></span>**Private Key / Public Key**: Two keys that work as a pair. You can give the public one to anybody. The private one stays with you.
- <span id="profiling"></span>**Profiling**: Building a picture of your personality, habits and preferences from your digital traces. That picture is then used to aim ads, fake news or phishing at you.
- <span id="prompt-injection"></span>**Prompt Injection**: Slipping commands into an LLM, the AI counterpart of SQL injection. The most dangerous kind is indirect: instructions hidden in the data the model reads. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="pseudonymization"></span>**Pseudonymization**: Replacing a name with a code. The list that links codes to people is kept elsewhere, so the data is still personal.

{{< /accordion >}}

{{< accordion question="Q" id="letter-q" >}}

- <span id="qr-code"></span>**QR Code** (Quick Response): A square code you scan with your camera. There's usually a link inside, so check where it goes before you open it.
- <span id="quid-pro-quo"></span>**Quid Pro Quo**: An attacker offering a service or favor and asking for information in return. A form of [Social Engineering](/en/social-engineering/).

{{< /accordion >}}

{{< accordion question="R" id="letter-r" >}}

- <span id="race-condition"></span>**Race Condition**: A flaw that appears when two things happen at the same moment and get in each other's way. For example, someone sends many requests at once, and they all slip through before the counter that limits them has caught up.
- <span id="rag"></span>**RAG** (Retrieval-Augmented Generation): The AI looks things up in a collection of documents before it answers you. Take care with access rights: people must not see documents they aren't allowed to open. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="ram"></span>**RAM** (Random Access Memory): A device's short-term memory. It's wiped when you switch off, so traces of an attack are lost with it.
- <span id="ransomware"></span>**Ransomware**: Malware that encrypts your files and demands money. Don't pay; restore from a backup. See [Viruses and Malware](/en/viruses-and-malware/).
- <span id="rasp"></span>**RASP** (Runtime Application Self-Protection): Protection built into an app that watches it while it runs and stops attacks.
- <span id="rate-limiting"></span>**Rate Limiting**: Capping how many requests a user can make in a given time. A first line of defense against brute force attacks and abuse.
- <span id="rbac"></span>**RBAC** (Role-Based Access Control): You give rights to a role, such as "cashier" or "accountant", instead of to each person one by one.
- <span id="rce"></span>**RCE** (Remote Code Execution): When an attacker can run commands on your server or device from far away. One of the most serious kinds of flaw.
- <span id="rdp"></span>**RDP** (Remote Desktop Protocol): The way to connect to a Windows computer from elsewhere. Left open to the internet, it's a favorite door for ransomware.
- <span id="recovery-code"></span>**Recovery Code**: A single-use backup code that gets you into your account when you don't have your phone. Write it on paper and keep it somewhere safe.
- <span id="red-team"></span>**Red Team**: A team that behaves like a real attacker and tries to break in. Unlike an automated scan, it improvises and uses real attack techniques.
- <span id="repudiation"></span>**Repudiation**: Being able to deny an action later because there is no reliable trace of it. One of the STRIDE threat categories.
- <span id="residual-risk"></span>**Residual Risk**: The risk that's left after you've taken all your precautions. It's never zero.
- <span id="reverse-engineering"></span>**Reverse Engineering**: Taking a finished program apart to understand how it works.
- <span id="reverse-image-search"></span>**Reverse Image Search**: Finding out where else a photo appears online. The easiest way to catch a fake profile or an old picture sold as news.
- <span id="risk"></span>**Risk**: The combination of how likely an event is and how much harm it would do. See [Risk Fundamentals](/en/risk-fundamentals/).
- <span id="risk-appetite"></span>**Risk Appetite**: How much risk an organization is willing to take on purpose to reach its goals.
- <span id="risk-tolerance"></span>**Risk Tolerance**: How far above its risk appetite an organization can go before it has to act.
- <span id="rlhf"></span>**RLHF** (Reinforcement Learning from Human Feedback): Training an AI model with people's judgments of which answer is better.
- <span id="root-cause-analysis"></span>**Root Cause Analysis**: Going beyond "What happened?" to "Why did it happen?" Skip it and the same thing happens again.
- <span id="rootkit"></span>**Rootkit**: Malware that settles deep in the operating system and hides from antivirus software. It's very hard to detect.
- <span id="router"></span>**Router**: The device that brings the internet into your home. If its factory password is still "admin/admin", an attacker can take over your whole network without cracking anything.
- <span id="rsa"></span>**RSA** (Rivest-Shamir-Adleman): A long-standing way to encrypt and sign with a public and a private key. It's named after its three inventors.

{{< /accordion >}}

{{< accordion question="S" id="letter-s" >}}

- <span id="saas"></span>**SaaS** (Software as a Service): Software you use in the browser without installing it, such as Gmail or Google Drive.
- <span id="salt"></span>**Salt**: A random value, unique to each user, that is added before a password is hashed. Two people with the same password then get different hashes, so attackers can't use ready-made lists of cracked hashes (rainbow tables).
- <span id="saml"></span>**SAML** (Security Assertion Markup Language): A standard that lets people at work sign in once and use many applications.
- <span id="sandbox"></span>**Sandbox**: A safe, isolated environment for running a suspicious file. It's built to keep a harmful file away from your real system.
- <span id="sast"></span>**SAST** (Static Application Security Testing): A tool that reads the code of a program without running it and points out known kinds of mistakes, a bit like a spell checker.
- <span id="sbom"></span>**SBOM** (Software Bill of Materials): The "ingredients label" of software: which dependency, which version, which license. When something like Log4Shell appears, you know at once which systems are affected. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="sca"></span>**SCA** (Software Composition Analysis): Scanning the third-party libraries in your project for known vulnerabilities.
- <span id="scareware"></span>**Scareware**: Fake warnings that frighten you into buying or installing software you don't need.
- <span id="sdk"></span>**SDK** (Software Development Kit): A ready-made set of tools for adding a service to your own app.
- <span id="sdl"></span>**SDL** (Security Development Lifecycle): A framework developed by Microsoft that builds security into software development.
- <span id="sdlc"></span>**SDLC** (Software Development Life Cycle): All the stages software goes through, from requirements to maintenance.
- <span id="sdp"></span>**SDP** (Software-Defined Perimeter): A way to hide systems from everyone and open them only to people who are allowed in.
- <span id="secrets-management"></span>**Secrets Management**: Storing and managing API keys, passwords and encryption keys securely instead of writing them into code, with tools such as Vault or a KMS. See [Cryptography and Secrets Management](/en/cryptography-and-secrets/).
- <span id="seed-phrase"></span>**Seed Phrase**: The 12 or 24 words that bring back a crypto wallet. Whoever knows them has the money: don't photograph them, don't tell anyone.
- <span id="sender-reputation"></span>**Sender Reputation**: The trust score that mail providers keep for an IP address or domain that sends email. With a low score, your mail lands in spam. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="session-hijacking"></span>**Session Hijacking**: Getting into your account without the password by stealing the cookie of a session that's already open.
- <span id="sextortion"></span>**Sextortion**: Blackmail that threatens to publish intimate images, real or fake. Don't pay, save the evidence and get help. See [Threats and Blackmail](/en/threats-and-blackmail/).
- <span id="sha"></span>**SHA** (Secure Hash Algorithm): A family of algorithms that turn data into a fixed-length hash. SHA-256 is safe, SHA-1 no longer is. Neither is right for storing passwords.
- <span id="shadow-it"></span>**Shadow IT**: Software, services and devices that employees use without the IT department knowing. See [Shadow IT](/en/shadow-it/).
- <span id="shared-responsibility"></span>**Shared Responsibility Model**: The split of duties between a cloud provider and its customer. The provider secures the cloud infrastructure; the customer secures what they put on it. See [Cloud Security](/en/cloud-security/).
- <span id="shift-left"></span>**Shift-Left**: Moving security to the very start of the process, into design and development. The earlier you catch a mistake, the cheaper it is to fix.
- <span id="shoulder-surfing"></span>**Shoulder Surfing**: Stealing a password or PIN by looking over your shoulder. Take care in public places.
- <span id="siem"></span>**SIEM** (Security Information and Event Management): A system that collects the logs (the diaries your computers keep) in one place and looks for anything suspicious.
- <span id="sigstore"></span>**Sigstore**: A set of tools for signing software, so that others can check where it came from and that nobody changed it: Cosign (signing), Rekor (transparency log), Fulcio (certificate authority). See [Supply Chain Security](/en/supply-chain-security/).
- <span id="sim"></span>**SIM** (Subscriber Identity Module): The card that carries your phone number. An eSIM is the same thing built into the phone.
- <span id="sim-swap"></span>**SIM Swap**: Moving your phone number to a SIM card the attacker controls, to get into your accounts through text message codes.
- <span id="sla"></span>**SLA** (Service Level Agreement): A written promise about how quickly something gets done, such as "critical patches within 48 hours".
- <span id="slsa"></span>**SLSA** (Supply-chain Levels for Software Artifacts): A security framework for the software supply chain. Its build levels run up to 3, each one hardening the build process further. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="smb"></span>**SMB** (Server Message Block): How Windows shares files and printers. WannaCry spread through a flaw in it.
- <span id="smishing"></span>**Smishing**: Phishing by text message. "We couldn't deliver your package, tap here" pulls you to a fake site. Don't tap the short link.
- <span id="sms"></span>**SMS** (Short Message Service): A plain text message, not encrypted. The sender's name can be faked, so "from your bank" proves nothing.
- <span id="smtp"></span>**SMTP** (Simple Mail Transfer Protocol): The rules that carry email from one server to another.
- <span id="soar"></span>**SOAR** (Security Orchestration, Automation and Response): Tools that automate repetitive steps in incident response. See [Incident Response](/en/incident-response/).
- <span id="soc"></span>**SOC** (Security Operations Center): The security team that watches an organization's systems day and night.
- <span id="social-engineering"></span>**Social Engineering**: Tricking the person instead of the system, using hurry, fear and trust. See [Social Engineering](/en/social-engineering/).
- <span id="spdx-cyclonedx"></span>**SPDX / CycloneDX** (System Package Data Exchange): The two common formats for writing a software bill of materials (SBOM).
- <span id="spear-phishing"></span>**Spear Phishing**: Phishing prepared especially for you. The attacker has done their homework and the message is convincing. Politicians and senior executives are prime targets.
- <span id="spf"></span>**SPF** (Sender Policy Framework): A DNS record that says "only these servers may send mail for my domain". See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="spoofing"></span>**Spoofing**: Faking an identity: making a phone number, email address or web address look like someone else's.
- <span id="spyware"></span>**Spyware**: Hidden software that watches your device, records sound and reads your screen. See [Spyware](/en/spyware/).
- <span id="sql"></span>**SQL** (Structured Query Language): The language used to ask a database questions.
- <span id="sql-injection"></span>**SQL Injection**: Breaking into a database by slipping commands into an SQL query through user input. Parameterized queries prevent it. See [Injection Attacks and Defense](/en/injection-attacks/).
- <span id="ss7"></span>**SS7** (Signalling System No. 7): The old system phone networks use to talk to each other. Because of its flaws, text messages can be intercepted.
- <span id="ssh"></span>**SSH** (Secure Shell): An encrypted way to connect to a distant server and give it commands.
- <span id="ssid"></span>**SSID**: The visible name of a Wi-Fi network. Hiding it doesn't make you safer; use a strong password instead.
- <span id="sso"></span>**SSO** (Single Sign-On): Signing in once and using many applications. Convenient, but that one account needs very good protection.
- <span id="ssrf"></span>**SSRF** (Server-Side Request Forgery): An outsider can't get past the firewall, but the server is already behind it. So the attacker tricks the server into fetching things for them from the internal network or from cloud metadata services.
- <span id="stalkerware"></span>**Stalkerware**: Spyware sold to ordinary people for secretly monitoring someone else's phone, often a partner's. Removing it can alert the person who installed it, so think about your safety first. See [Spyware](/en/spyware/).
- <span id="stalking"></span>**Stalking**: Following, watching or contacting someone again and again so that they feel afraid or can't live in peace. It's a crime in many countries.
- <span id="stopncii"></span>**StopNCII** (Stop Non-Consensual Intimate Image Abuse): A free service that helps stop intimate images of adults from being shared on participating platforms. The image never leaves your device.
- <span id="stride"></span>**STRIDE**: A threat modeling framework developed by Microsoft. It defines six categories of threat. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="supply-chain-attack"></span>**Supply Chain Attack**: Attacking an organization through one of its suppliers or third-party services instead of directly.
- <span id="swot"></span>**SWOT** (Strengths, Weaknesses, Opportunities, Threats): A one-page table of strengths, weaknesses, opportunities and threats.
- <span id="slopsquatting"></span>**Slopsquatting**: Publishing a malicious package under a name that AI tools tend to invent. Open the package page yourself before you install anything.

{{< /accordion >}}

{{< accordion question="T" id="letter-t" >}}

- <span id="tabletop-exercise"></span>**Tabletop Exercise**: A drill in which the incident response team talks through a scenario. At least 2 a year are recommended. See [Incident Response](/en/incident-response/).
- <span id="tailgating"></span>**Tailgating**: An unauthorized person slipping through a secure door right behind you.
- <span id="tails"></span>**Tails**: An operating system that runs from a USB stick and is designed to leave no trace on the computer. A tool for journalists and activists at high risk.
- <span id="take-it-down"></span>**Take It Down**: A free NCMEC service for intimate images taken when the person was under 18. The image never leaves the device.
- <span id="tampering"></span>**Tampering**: Unauthorized changes to data. One of the STRIDE threat categories.
- <span id="tde"></span>**TDE** (Transparent Data Encryption): A feature that automatically encrypts database files on the disk.
- <span id="threat-intelligence"></span>**Threat Intelligence**: Up-to-date knowledge about who is attacking and how, so you can put your defenses in the right place.
- <span id="threat-model"></span>**Threat Model**: The answer to four questions: what do you want to protect, who might come after it, how could they do it, and what happens if they succeed? See [Personal Threat Modeling](/en/personal-threat-modeling/).
- <span id="threat-tree"></span>**Threat Tree**: A way of modeling threats at a strategic level, built around the question "what could happen?" See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="timing-attack"></span>**Timing Attack**: Extracting secrets by measuring how long an operation takes. For example, the time a password comparison takes can reveal how many characters are right. Constant-time comparison prevents it.
- <span id="tls-rpt"></span>**TLS-RPT** (TLS Reporting): Reports that tell the owner of a domain when an email couldn't be delivered over an encrypted connection. Used together with MTA-STS.
- <span id="tor"></span>**Tor**: A network and browser that hide who you are by passing your traffic through several computers around the world. It's slow, and best kept for special cases such as protecting a source.
- <span id="totp"></span>**TOTP** (Time-based One-Time Password): The code, usually 6 digits, that apps such as Google Authenticator generate. It changes every 30 seconds.
- <span id="tpm"></span>**TPM** (Trusted Platform Module): A special chip in a computer that keeps encryption keys safe. BitLocker and Windows Hello use it.
- <span id="trojan"></span>**Trojan**: Software that looks useful but carries something harmful inside. It comes dressed up as a "free game", "video downloader" or "speed booster".
- <span id="trust-boundary"></span>**Trust Boundary**: The line where data passes between a place you trust and one you don't. That's where you check it.
- <span id="ttp"></span>**TTP** (Tactics, Techniques and Procedures): The way an attacker works. Like a fingerprint, it can give away who they are.
- <span id="typosquatting"></span>**Typosquatting**: Registering names that look like popular ones and waiting for typing mistakes. In code, that means fake packages such as `request` instead of `requests`; on the web, lookalike domains. See [Supply Chain Security](/en/supply-chain-security/).

{{< /accordion >}}

{{< accordion question="U" id="letter-u" >}}

- <span id="ueba"></span>**UEBA** (User and Entity Behavior Analytics): Monitoring that spots unusual behavior, such as an account downloading thousands of files at 3 a.m.
- <span id="upnp"></span>**UPnP** (Universal Plug and Play): A feature that lets devices at home open doors in your router by themselves. Turn it off if you don't need it.
- <span id="url"></span>**URL** (Uniform Resource Locator): The full address of a web page. It's the thing to check before you click a link.
- <span id="usb"></span>**USB** (Universal Serial Bus): The common way to connect devices by cable. Don't plug in a USB stick you found on the ground.
- <span id="uuid"></span>**UUID** (Universally Unique Identifier): A long random number that is very hard to guess. It doesn't replace an access check.

{{< /accordion >}}

{{< accordion question="V" id="letter-v" >}}

- <span id="vault"></span>**Vault**: A system that stores secrets (API keys, passwords, encryption keys) centrally and securely. HashiCorp Vault is the best-known example. Applications fetch keys from it when needed instead of carrying them in code.
- <span id="verbis"></span>**VERBIS**: Turkey's public registry of data controllers. Under KVKK, controllers must register before they start processing personal data, unless they are exempt. The GDPR has no equivalent general registry; it asks organizations to keep internal records of processing instead.
- <span id="virus"></span>**Virus**: Classic malware that infects files, changes them and copies itself. It usually runs when you open a file. Less common today, but still around.
- <span id="vishing"></span>**Vishing**: Phishing by phone. The caller plays the bank, the police or tech support, and the number on your screen can be faked. Hang up and dial the official number yourself.
- <span id="vmc-cmc"></span>**VMC / CMC** (Verified Mark Certificate / Common Mark Certificate): Certificates an organization gets so that its logo can appear next to its emails.
- <span id="vpc"></span>**VPC** (Virtual Private Cloud): Your own private network inside a cloud provider.
- <span id="vpn"></span>**VPN** (Virtual Private Network): An encrypted tunnel for your internet traffic. It hides your activity from the local network and your internet provider, but the VPN provider takes their place, so choose one you trust.
- <span id="vulnerability"></span>**Vulnerability**: A security weakness in a system. See [Core Concepts](/en/core-concepts/).

{{< /accordion >}}

{{< accordion question="W" id="letter-w" >}}

- <span id="waf"></span>**WAF** (Web Application Firewall): A filter in front of a website that stops known attacks. It doesn't make up for broken code.
- <span id="watering-hole"></span>**Watering Hole**: Infecting a website you visit often so that it infects you in turn. Rather than going straight for the target, the attacker waits in ambush along the way.
- <span id="webauthn"></span>**WebAuthn**: The W3C standard behind passkeys. It lets browsers sign you in without a password. See [Authentication and Session Management](/en/authentication-and-sessions/).
- <span id="webview"></span>**WebView**: A small browser window inside an app. Set up badly, it can open a door to the app's data.
- <span id="whaling"></span>**Whaling**: Spear phishing aimed at the biggest targets: CEOs, ministers, senior executives. More convincing, and more damaging.
- <span id="wpa"></span>**WPA2 / WPA3**: The encryption standards for Wi-Fi. Make sure your router uses one of them; the old WEP can be cracked in minutes.
- <span id="wps"></span>**WPS** (Wi-Fi Protected Setup): A feature for connecting to a router quickly with a button or PIN. The PIN method is easy to break; turn WPS off in your router settings.
- <span id="webhook"></span>**Webhook**: A message one system sends to your address by itself when something happens. If you don't check its signature, you'll accept fake ones too.

{{< /accordion >}}

{{< accordion question="X" id="letter-x" >}}

- <span id="xss"></span>**XSS** (Cross-Site Scripting): Injecting JavaScript into a web page. The user's browser takes the code for part of the page and runs it, which can expose cookies and hand over the session. See [Injection Attacks and Defense](/en/injection-attacks/).
- <span id="xxe"></span>**XXE** (XML External Entity): Making an XML document say "read that file as well" to steal files from a server. Switching off DTDs in the parser prevents it.

{{< /accordion >}}

{{< accordion question="Z" id="letter-z" >}}

- <span id="zero-click"></span>**Zero-Click**: An attack that infects a device without the user doing anything at all.
- <span id="zero-day"></span>**Zero-Day**: A vulnerability the vendor doesn't know about yet, or hasn't yet patched.
- <span id="zero-trust"></span>**Zero Trust**: The idea of "never trust, always verify". The old way was one strong gate (firewall, VPN), and whoever got in was trusted. Here everyone is checked at every door, every time. The reference standard is NIST SP 800-207. See [Zero Trust Architecture](/en/zero-trust-architecture/).
- <span id="ztna"></span>**ZTNA** (Zero Trust Network Access): The modern replacement for VPN access: you reach individual applications instead of the whole network. Examples: Cloudflare Access, Zscaler, Netskope.
- <span id="zip-bomb"></span>**Zip Bomb**: An archive that looks small but fills the disk when you unpack it.
- <span id="zip-slip"></span>**Zip Slip**: Putting `../` in a file name inside an archive so that the file lands outside the target folder.

{{< /accordion >}}

## Related Chapters

- [Core Concepts](/en/core-concepts/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Social Engineering](/en/social-engineering/)
