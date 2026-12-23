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
- <span id="3-d-secure"></span>**3-D Secure**: The extra approval your bank asks for, by text or in its app, when you pay online by card. Read the store name and the amount before you approve.

{{< /accordion >}}

{{< accordion question="A" id="letter-a" >}}

- <span id="abac"></span>**ABAC** (Attribute-Based Access Control): Access decisions based on attributes such as time, location or device, and not on the role alone.
- <span id="access-block"></span>**Access Block**: A court or authority ordering that a site or page can't be opened from within a country.
- <span id="access-matrix"></span>**Access Matrix**: A table showing who can get into which system with what permissions.
- <span id="policy"></span>**Access Policy / Security Policy**: A written or automatic rule on who may do what.
- <span id="acl"></span>**ACL** (Access Control List): A list of who may access what. The version for networks is called a NACL.
- <span id="active-directory"></span>**Active Directory / Entra ID**: Microsoft's system for managing users and permissions in organizations. If it falls, the whole organization does.
- <span id="adequacy-decision"></span>**Adequacy Decision**: An official ruling that a country protects personal data well enough. With one, data can go there without extra safeguards.
- <span id="admin-account"></span>**Admin Account**: The account that can change every setting. Don't use it for everyday work: if it's taken over, everything goes with it.
- <span id="administrative-fine"></span>**Administrative Fine**: A fine imposed by an authority, not by a criminal court. Data protection authorities hand these out for violations.
- <span id="adware"></span>**Adware**: Software that keeps showing you ads, redirects your browser and slows down your device. It looks like a mere nuisance, but its real business is often tracking you and collecting your data.
- <span id="aes"></span>**AES** (Advanced Encryption Standard): The most widely used encryption method in the world. The same key locks and unlocks the data.
- <span id="ai-act"></span>**AI Act**: The EU law that sorts artificial intelligence systems by risk and sets rules for each level.
- <span id="ai-agent"></span>**AI Agent**: An AI tool that doesn't just answer but also acts for you: it can delete files, send emails or place orders. Keep its permissions narrow.
- <span id="airdrop"></span>**AirDrop / Quick Share**: Features for sending files wirelessly to phones nearby. Don't leave them open to everyone, or strangers can send you files too.
- <span id="ale"></span>**ALE / SLE / ARO** (Annualized Loss Expectancy / Single Loss Expectancy / Annualized Rate of Occurrence): Three values that put a price on a risk. The cost of one incident (SLE) times how often it happens in a year (ARO) gives the yearly loss (ALE). SLE itself is the asset value (AV) times the share of it you would lose (exposure factor, EF).
- <span id="algorithm"></span>**Algorithm**: A set of steps for doing a job. On social media, it decides which posts you see.
- <span id="allowlist"></span>**Allowlist / Blocklist**: An allowlist lets in only what's on the list and refuses the rest. A blocklist does the opposite and is weaker, because anything you forgot gets in.
- <span id="anonymization"></span>**Anonymization**: Changing data so that nobody can tell anymore who it's about. Just removing the name is rarely enough.
- <span id="api"></span>**API** (Application Programming Interface): The door through which two programs talk to each other. Your weather app gets its forecast from an API.
- <span id="gateway"></span>**API Gateway / Gateway**: The door every request goes through first. Identity and rate checks happen here.
- <span id="api-key"></span>**API Key**: A secret value a program uses to identify itself to another service. Put it in your code and anyone who sees the code can use that service as you.
- <span id="apk"></span>**APK** (Android Package): The installation file of an Android app. An APK downloaded from outside Google Play hasn't been through the store's review, which makes it a common way to spread malware.
- <span id="app-links"></span>**App Links / Universal Links**: Verified links that make a web address open only in its real owner's app.
- <span id="apt"></span>**APT** (Advanced Persistent Threat): A skilled, well-resourced attacker who targets a specific victim and stays inside the system for a long time. Often linked to states.
- <span id="argon2"></span>**Argon2 / bcrypt**: Hashing methods made for storing passwords. They are slow on purpose, which makes it hard to work out passwords from stolen hashes.
- <span id="artifact"></span>**Artifact**: A file produced by building code and then shipped: a package, an image or an installer.
- <span id="asic"></span>**ASIC** (Application-Specific Integrated Circuit): A chip built to do one job very fast. It's also used for cracking passwords.
- <span id="inventory"></span>**Asset Inventory / Data Inventory**: A full list of the data, devices or software you have. You can't protect what you don't know about.
- <span id="astroturfing"></span>**Astroturfing**: Making a campaign run with money or fake accounts look like spontaneous public support.
- <span id="asvs"></span>**ASVS** (Application Security Verification Standard): OWASP's detailed security checklist for web applications.
- <span id="attack-surface"></span>**Attack Surface**: All the places where an attacker could try to get in. Every account and app you don't use makes it bigger.
- <span id="attack-tree"></span>**Attack Tree**: A way of modeling attack scenarios as a tree, with the attacker's goal at the top and the ways to reach it as branches. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="attack-vector"></span>**Attack Vector**: The path or method an attacker uses to reach a target: an email, a USB stick, a website and so on.
- <span id="attestation"></span>**Attestation**: Signed proof that a device, app or package is genuine and hasn't been altered.
- <span id="audit-log"></span>**Audit Log / Audit Trail**: A record of who did what and when, kept so that it can't be altered afterwards.
- <span id="authentication"></span>**Authentication**: The answer to "Who are you?": a password, a fingerprint, a security key.
- <span id="authenticator-app"></span>**Authenticator App**: An app that creates short-lived login codes on your phone. Safer than codes by text message.
- <span id="authorization"></span>**Authorization**: The answer to "What are you allowed to do?" Being signed in doesn't mean you may see everything.
- <span id="aws"></span>**AWS / Azure / GCP** (Amazon Web Services / Microsoft Azure / Google Cloud Platform): The three largest cloud platforms. You rent servers, storage and databases; setting them up safely is your job.

{{< /accordion >}}

{{< accordion question="B" id="letter-b" >}}

- <span id="backdoor"></span>**Backdoor**: A hidden way into a system that skips the normal login. Attackers leave one so they can come back.
- <span id="backend"></span>**Backend / Frontend**: The frontend is what the user sees in a browser or on a phone; the backend runs on the server. Security checks belong in the backend, because anything in the frontend can be tampered with.
- <span id="badusb"></span>**BadUSB**: A device that looks like an ordinary USB stick but behaves like a keyboard once plugged in. It can plant malware on your computer within seconds. Never plug in a USB stick you found.
- <span id="baiting"></span>**Baiting**: Luring a victim with a reward or a file that sparks curiosity. One of the methods of [Social Engineering](/en/social-engineering/).
- <span id="base64"></span>**Base64**: A way of writing data as letters and digits. It isn't encryption: anyone can turn it back.
- <span id="bec"></span>**BEC** (Business Email Compromise): Fraud through corporate email. The attacker poses as a CEO, CFO or supplier to get money transferred. Losses reported to the FBI in 2023 came to 2.9 billion dollars. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="benchmark"></span>**Benchmark**: A shared set of tests or rules used to score a system. There are ready-made ones for security settings too, such as the CIS Benchmarks.
- <span id="bimi"></span>**BIMI** (Brand Indicators for Message Identification): A standard that shows a brand's logo next to its emails in your inbox. The email has to pass DMARC, a check against forged senders, and it only works once the domain enforces its DMARC policy.
- <span id="binary"></span>**Binary File**: A program file the computer runs directly and people can't read.
- <span id="bcr"></span>**Binding Corporate Rules** (BCRs): Data protection rules a corporate group gets approved so it can move personal data between its own companies abroad.
- <span id="biometrics"></span>**Biometrics**: Proving who you are with a physical trait such as your fingerprint or face. Convenient, but someone could hold your phone up to your face while you sleep; use it together with a strong passcode.
- <span id="bitlocker"></span>**BitLocker / FileVault**: The disk encryption built into Windows and macOS. When it's on, a thief can't read the files on your stolen computer.
- <span id="black-box"></span>**Black Box / White Box**: Black box testing works from outside, like an attacker who knows nothing about the system. White box testing starts with full knowledge of the inside.
- <span id="bluetooth"></span>**Bluetooth**: The technology that connects nearby devices without a cable. Turn it off when you don't need it and refuse pairing requests you don't recognize.
- <span id="bola"></span>**BOLA** (Broken Object Level Authorization): The name for IDOR in the world of APIs. It's number one on the OWASP API Security Top 10.
- <span id="bot"></span>**Bot**: Automated software. On social media, bots pose as people and create fake engagement for manipulation, propaganda and spam. See [Bot Accounts](/en/bot-accounts/).
- <span id="botnet"></span>**Botnet**: An army of hijacked devices whose owners don't know about it. Used for spam and DDoS attacks.
- <span id="bounce"></span>**Bounce**: An email that comes back undelivered. It's a "hard" bounce if the address doesn't exist, a "soft" one if the problem is temporary, such as a full mailbox.
- <span id="branch-protection"></span>**Branch Protection**: A setting that keeps changes out of the main code until they pass review and tests.
- <span id="breach-notification"></span>**Breach Notification**: Telling the authority and the people affected that personal data has leaked. Under the GDPR and the KVKK, the authority normally has to hear within 72 hours.
- <span id="browser-fingerprint"></span>**Browser Fingerprint / Browser Fingerprinting**: A trace made from your screen size, fonts and settings that identifies you even without cookies.
- <span id="brute-force"></span>**Brute Force**: Trying every possible combination automatically until the password is found. A short password can fall within minutes; a random one of 12 or more characters is a very different challenge.
- <span id="bucket"></span>**Bucket**: A container for files in the cloud, such as Amazon S3. Leave it public and anyone on the internet can download what's inside.
- <span id="byod"></span>**BYOD** (Bring Your Own Device): Employees using their personal devices for work. It needs clear rules and careful management.
- <span id="bypass"></span>**Bypass**: Getting around a security measure without breaking it.

{{< /accordion >}}

{{< accordion question="C" id="letter-c" >}}

- <span id="ca"></span>**CA** (Certificate Authority): An organization that confirms a site is who it claims to be and issues its TLS certificate.
- <span id="cache"></span>**Cache**: A temporary copy kept so that things open faster.
- <span id="cdn"></span>**CDN** (Content Delivery Network): A network that keeps copies of a website around the world and serves you the nearest one.
- <span id="ceo"></span>**CEO / CFO** (Chief Executive Officer / Chief Financial Officer): The head of a company and the person in charge of its money. These are the two names scammers borrow most.
- <span id="cert-csirt"></span>**CERT / CSIRT** (Computer Emergency Response Team / Computer Security Incident Response Team): A team that handles security incidents and publishes warnings. Many countries have a national one, and large organizations often have their own.
- <span id="certificate-pinning"></span>**Certificate Pinning**: Teaching a mobile app to trust only certain certificates, the digital ID cards of servers. Someone who sits in the middle with a different one gets turned away. See [Mobile App Security](/en/mobile-app-security/).
- <span id="chacha20"></span>**ChaCha20**: A strong encryption method, an alternative to AES that runs especially fast on phones.
- <span id="chain-of-custody"></span>**Chain of Custody**: An unbroken record of who held the evidence, when and how. If it breaks, the evidence loses weight in court.
- <span id="chargeback"></span>**Chargeback**: Disputing a card payment and asking your bank to get the money back. Bank transfers don't come with this right.
- <span id="chatbot"></span>**Chatbot**: Software you hold a written conversation with. The AI ones sound convincing but can be wrong, so don't tell them secrets.
- <span id="checksum"></span>**Checksum**: A short value calculated from a file to show it wasn't damaged or swapped on the way. If it matches the published one, the file is the same.
- <span id="chunk"></span>**Chunk**: In RAG systems, one of the small pieces a document is split into so it can be searched.
- <span id="cia"></span>**CIA** (Confidentiality, Integrity, Availability): The three basic principles of information security: only the right people can see your data, nobody can secretly change it, and it's there when you need it. Nothing to do with the intelligence agency.
- <span id="ci-cd"></span>**CI/CD** (Continuous Integration / Continuous Deployment): The automated pipeline that tests and ships code, from the moment it is written until it reaches production.
- <span id="cis"></span>**CIS** (Center for Internet Security): A nonprofit that publishes free checklists (CIS Benchmarks) for setting up systems securely.
- <span id="cisa"></span>**CISA** (Cybersecurity and Infrastructure Security Agency): The US agency for cybersecurity. It publishes warnings and free guides.
- <span id="ciso"></span>**CISO** (Chief Information Security Officer): The senior person in an organization who is responsible for information security.
- <span id="clickjacking"></span>**Clickjacking**: Laying an invisible page over the one you see so that you press a button you didn't mean to.
- <span id="clipboard"></span>**Clipboard**: Where copied text sits for a while. Other apps may be able to read it, so clear it after copying a password.
- <span id="cloud"></span>**Cloud**: Someone else's computers, used over the internet. If your files are there, they're only as safe as your account.
- <span id="cloud-misconfiguration"></span>**Cloud Misconfiguration**: Cloud resources set up the wrong way. Classic examples are a storage folder left open to the whole internet, too many people with too many rights, and a control panel anyone can reach. A significant share of cloud security incidents starts with this kind of customer mistake. See [Cloud Security](/en/cloud-security/).
- <span id="region"></span>**Cloud Region / AWS Region**: Where a cloud provider's servers are located. It decides which country your data sits in.
- <span id="cname"></span>**CNAME** (Canonical Name): A DNS record that points one domain name to another. Forget about one and someone may take over your subdomain.
- <span id="code-review"></span>**Code Review**: Another developer checking code, here with an eye on security. Automated tools (SAST) catch many mistakes, but errors in business logic usually need a human eye.
- <span id="command-injection"></span>**Command Injection**: Typing operating system commands into an application's input so that the server runs them.
- <span id="shell"></span>**Command Shell / Shell Command / Shell**: The program that takes typed commands. An attacker who reaches it controls the server.
- <span id="compartmentalization"></span>**Compartmentalization**: Keeping work, private life and risky things on separate devices or accounts. If one falls, the others survive.
- <span id="complicity"></span>**Complicity**: Taking part in someone else's crime. Letting a scammer use your bank account can count.
- <span id="conditional-access"></span>**Conditional Access**: A rule that decides on a sign-in by looking at place, device and risk, such as asking for an extra check when it comes from a new country.
- <span id="container"></span>**Container**: A box that packs an application together with everything it needs. Docker is the best-known example.
- <span id="image"></span>**Container Image / Disk Image**: An exact mold of a container or disk. Containers are started from one; in forensics, it's a bit-by-bit copy of a drive.
- <span id="cookie"></span>**Cookie**: A small file that sites leave in your browser to recognize you. If a sign-in cookie is stolen, someone can enter your account without your password. Block third-party cookies.
- <span id="coppa"></span>**COPPA** (Children's Online Privacy Protection Act): The US law that requires parental consent before online services collect data from children under 13.
- <span id="cors"></span>**CORS** (Cross-Origin Resource Sharing): Browsers normally stop one website from reading data from another. CORS is how a site says "this one is allowed". Set up badly, it lets an attacker's site read your users' data.
- <span id="countermeasure"></span>**Countermeasure / Mitigation**: A step taken to reduce a risk.
- <span id="press-freedom"></span>**CPJ / RSF / EFF** (Committee to Protect Journalists / Reporters Without Borders / Electronic Frontier Foundation): Organizations that defend journalists and digital rights and offer free help and guides.
- <span id="cra"></span>**CRA** (Cyber Resilience Act): The EU law that requires software and connected devices sold there to be designed securely and kept updated.
- <span id="crack"></span>**Cracked Software**: A paid program altered for pirate use. It's a favorite carrier of malware.
- <span id="credential"></span>**Credential / Credentials**: What gets you into a system: a username and password, a key or a token.
- <span id="credential-stuffing"></span>**Credential Stuffing**: Taking lists of leaked passwords and trying them automatically on other sites. If you reuse a password, one leak can open all your accounts within seconds.
- <span id="criminal-complaint"></span>**Criminal Complaint**: Formally reporting a crime to the police or prosecutor.
- <span id="cryptocurrency"></span>**Cryptocurrency**: Digital money, such as Bitcoin, that moves without a bank. Payments generally can't be reversed, which is why ransomware gangs and scammers ask for it. Never believe anyone who says "send me Bitcoin and I'll double it".
- <span id="cryptography"></span>**Cryptography**: The science of encryption. It makes data unreadable so that only the right person can open it.
- <span id="csf"></span>**CSF** (Cybersecurity Framework): NIST's guide that groups security work under six functions: Govern, Identify, Protect, Detect, Respond, Recover.
- <span id="csp"></span>**CSP** (Content Security Policy): A list a website gives your browser: "only load content from these places". If someone sneaks bad code into the page (XSS), it limits the damage.
- <span id="cspm"></span>**CSPM** (Cloud Security Posture Management): A tool that keeps checking your cloud accounts and tells you when something is set up the wrong way. Examples: Prowler, ScoutSuite, Wiz.
- <span id="csrf"></span>**CSRF** (Cross-Site Request Forgery): You're signed in to a site, you open a bad page in another tab, and that page makes your browser do something on the first site without you knowing. CSRF tokens and SameSite cookies prevent it.
- <span id="cve"></span>**CVE** (Common Vulnerabilities and Exposures): The shared numbering for known security flaws, such as CVE-2021-44228: the year, then a serial number.
- <span id="cvss"></span>**CVSS** (Common Vulnerability Scoring System): A score from 0 to 10 that shows how serious a flaw is. 9 and above is critical.
- <span id="cvv"></span>**CVV** (Card Verification Value): The short security code on your bank card. Never tell it to anyone by phone or message.
- <span id="cwe"></span>**CWE** (Common Weakness Enumeration): A list of types of software weakness. A CVE names one flaw, a CWE names the kind of mistake behind it.
- <span id="cyberbullying"></span>**Cyberbullying**: Hurting someone online on purpose, again and again. See [Cyberbullying and Digital Abuse](/en/cyberbullying-and-digital-abuse/).
- <span id="cyber-insurance"></span>**Cyber Insurance**: Insurance that covers the costs of a cyberattack. Read its terms before an incident, not after.
- <span id="cyberstalking"></span>**Cyberstalking**: Persistently watching and harassing someone online.

{{< /accordion >}}

{{< accordion question="D" id="letter-d" >}}

- <span id="dac"></span>**DAC** (Discretionary Access Control): A model where the owner of a file decides who can open it.
- <span id="darknet"></span>**Darknet / Dark Web**: The part of the internet you reach only with special software such as Tor. Stolen data is often sold there.
- <span id="dast"></span>**DAST** (Dynamic Application Security Testing): Testing an application from the outside while it runs, the way an attacker would, to find weak spots. The tester doesn't need to see the code.
- <span id="data-at-rest"></span>**Data at Rest / Data in Transit**: Data sitting on a disk or in a database, and data travelling over a network. Each needs its own encryption.
- <span id="database"></span>**Database**: The system where information is stored in order and searched. In leaks, this is usually what gets stolen.
- <span id="data-breach"></span>**Data Breach**: Personal data being lost, exposed or accessed without authorization. Under the GDPR, an organization must notify its data protection authority within 72 hours of becoming aware, unless a risk to people is unlikely, and must tell the people affected without undue delay if the risk is high. Under Turkey's KVKK, it must notify the Board within 72 hours and the people affected as soon as reasonably possible.
- <span id="data-broker"></span>**Data Broker**: A company that gathers data about people and sells it. Firms you have never heard of trade your profile. In many places you can ask them to stop or to delete your data.
- <span id="data-controller"></span>**Data Controller**: The person or organization that decides why and how personal data is processed. Both the GDPR and KVKK place most duties on the controller.
- <span id="data-disposal"></span>**Data Disposal / Retention Period**: Deleting, destroying or anonymizing personal data once the time you're allowed to keep it (the retention period) is over.
- <span id="dump"></span>**Data Dump / RAM Dump**: A copy of a whole database or of the memory, written to a file.
- <span id="data-minimization"></span>**Data Minimization**: The principle of collecting as little personal data as possible, and only what the purpose requires.
- <span id="data-processor"></span>**Data Processor**: A company that processes personal data on behalf of a controller and on its instructions, such as a payroll service or a hosting provider.
- <span id="data-residency"></span>**Data Residency**: The country where data is physically kept. If it's abroad, the rules on international transfers apply.
- <span id="data-subject"></span>**Data Subject**: The person the personal data is about: you. You can ask what is held, have it corrected and have it deleted.
- <span id="dbir"></span>**DBIR** (Data Breach Investigations Report): Verizon's yearly report on data breaches, based on thousands of incidents.
- <span id="ddos"></span>**DDoS** (Distributed Denial of Service): Bringing a site down with traffic sent from thousands of devices at once.
- <span id="debug"></span>**Debug Mode / Debug**: Hunting for faults in software. Debug mode left on in a live system shows its inner details to outsiders.
- <span id="decompile"></span>**Decompile**: Turning a finished program back into readable code. It's why you never put secrets inside an app.
- <span id="deepfake"></span>**Deepfake**: Fake video, images or audio made with artificial intelligence that imitate a person's face or voice. See [Deepfakes](/en/deepfakes/).
- <span id="deep-link"></span>**Deep Link**: A link that opens a particular screen inside an app. It can be abused if the app doesn't check what arrives with it.
- <span id="defense-in-depth"></span>**Defense in Depth**: Stacking up layers instead of trusting one measure. If one is breached, the next one holds.
- <span id="degaussing"></span>**Degaussing**: Wiping a hard disk (HDD) for good with a powerful magnet. It doesn't work on an SSD.
- <span id="dependency-confusion"></span>**Dependency Confusion**: Exploiting a name clash between public and private packages. The attacker publishes a higher version under the same name in a public registry, and your build pulls in the malicious code. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="dependency"></span>**Dependency / Transitive Dependency**: A ready-made package your software needs in order to run. The packages that package relies on are transitive dependencies.
- <span id="deployment"></span>**Deployment**: Putting a new version of software on the servers people use.
- <span id="deserialization"></span>**Deserialization**: Programs pack data up to store or send it. Deserialization is unpacking it again. If the package comes from someone you don't trust, it can be a trap: doing this with untrusted data (Python pickle, PHP unserialize, Java ObjectInputStream) can lead to remote code execution. JSON with schema validation is the safer alternative.
- <span id="des"></span>**DES / RC4**: Old, broken encryption methods. Don't use them; AES has taken their place.
- <span id="devsecops"></span>**DevSecOps**: An approach that brings development (Dev), security (Sec) and operations (Ops) together, so that security tests run automatically from writing code to production.
- <span id="dfd"></span>**DFD** (Data Flow Diagram): A diagram that shows how data moves through a system. The basic tool of threat modeling.
- <span id="digital-footprint"></span>**Digital Footprint**: The sum of the traces you leave online with every click, search and page visit. Together they form a digital copy of you, so leave them deliberately.
- <span id="digital-forensics"></span>**Digital Forensics**: Collecting and examining traces on devices without damaging them. If you suspect something, talk to an expert before you reset your phone: a reset wipes the traces.
- <span id="digital-signature"></span>**Digital Signature**: A mathematical seal that shows who a document or message came from and that nobody changed it on the way.
- <span id="digital-will"></span>**Digital Will**: A document saying what should happen to your accounts and files after you die.
- <span id="disinformation"></span>**Disinformation**: False information spread on purpose to do harm. When people pass it on by mistake, it's called misinformation.
- <span id="distroless"></span>**Distroless**: A container image holding only what the application needs to run, without even a shell. It leaves an attacker no tools.
- <span id="dkim"></span>**DKIM** (DomainKeys Identified Mail): A standard that adds a cryptographic signature to email. The recipient checks it against a public key published in DNS. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="dlp"></span>**DLP** (Data Loss Prevention): Tools that stop sensitive data from being copied or sent out of a company without permission.
- <span id="dmarc"></span>**DMARC** (Domain-based Message Authentication, Reporting and Conformance): A rule that helps stop people from sending email in your name. It builds on two other checks, SPF and DKIM, and answers the question "what should we do with mail that fails the check?" (none, quarantine or reject).
- <span id="dns"></span>**DNS** (Domain Name System): The internet's phone book. It turns web addresses into IP addresses.
- <span id="dns-rebinding"></span>**DNS Rebinding**: Changing the address a domain points to after it has been checked, in order to reach the internal network.
- <span id="docker"></span>**Docker**: A tool that packs an application and everything it needs into one box (a container) that runs anywhere. Set up badly, it gives attackers more ways in.
- <span id="dom"></span>**DOM** (Document Object Model): The tree a browser builds from a web page. JavaScript changes the page through it.
- <span id="domain-name"></span>**Domain Name**: The address of a website, such as example.com. Lookalike addresses are the most common phishing trick; check the address letter by letter before you sign in.
- <span id="dora"></span>**DORA** (Digital Operational Resilience Act): The EU regulation on how banks, insurers and other financial firms must withstand cyber incidents.
- <span id="dos"></span>**DoS** (Denial of Service): Overloading a system until nobody can use it. When many devices do it at once, it's a DDoS.
- <span id="doxxing"></span>**Doxxing**: Publishing someone's private details (address, phone number, photos) online for revenge or to set a mob on them. Women, dissidents and journalists are frequent targets.
- <span id="dpia"></span>**DPIA** (Data Protection Impact Assessment): A written assessment the GDPR requires before processing that is likely to put people's rights at high risk.
- <span id="dpo"></span>**DPO** (Data Protection Officer): The person who advises an organization on data protection and monitors compliance. The GDPR makes the role mandatory for public bodies and for organizations whose core activities involve large-scale monitoring or large-scale use of sensitive data.
- <span id="dread"></span>**DREAD**: A model that scores threats by damage, reproducibility, exploitability, affected users and discoverability. Microsoft, where it began, no longer uses it; don't rely on it alone.
- <span id="dtd"></span>**DTD** (Document Type Definition): The part of an XML file that defines its structure. XXE attacks come in through it, so it gets switched off.
- <span id="dto"></span>**DTO** (Data Transfer Object): An object that spells out which fields are accepted from outside. It prevents mass assignment.
- <span id="dual-authorization"></span>**Dual Authorization / Two-Person Approval**: Requiring two different people to approve critical actions such as money transfers.
- <span id="dumpster-diving"></span>**Dumpster Diving**: Collecting information from documents, disks or notes thrown in the trash. Destroy documents before you throw them away.
- <span id="dwell-time"></span>**Dwell Time**: How long an attacker has been inside before anyone notices.

{{< /accordion >}}

{{< accordion question="E" id="letter-e" >}}

- <span id="eavesdropping"></span>**Eavesdropping**: Gathering information by listening in on network traffic or on a physical space.
- <span id="ecb"></span>**ECB** (Electronic Codebook): An encryption mode that turns the same data into the same result every time. That gives patterns away, so avoid it.
- <span id="ecdsa"></span>**ECDSA** (Elliptic Curve Digital Signature Algorithm): A digital signature method that gives the same security as RSA with much shorter keys.
- <span id="edevlet"></span>**e-Devlet**: Türkiye's online gateway to public services (turkiye.gov.tr).
- <span id="edr"></span>**EDR** (Endpoint Detection and Response): Like antivirus, but smarter: it watches what happens on computers, spots an attack while it's going on and helps you stop it.
- <span id="eea"></span>**EEA** (European Economic Area): The EU countries plus Iceland, Liechtenstein and Norway. The GDPR applies in all of them.
- <span id="elevation-of-privilege"></span>**Elevation of Privilege**: An ordinary user gaining higher permissions than they should have. One of the STRIDE threat categories.
- <span id="embedding"></span>**Embedding**: Text turned into numbers that capture its meaning. RAG systems use it to find the right document.
- <span id="encoding"></span>**Encoding**: Turning data into another written form. It hides nothing: no key is needed to turn it back.
- <span id="encryption"></span>**Encryption**: Turning data into something nobody can read without the key.
- <span id="endpoint"></span>**Endpoint**: It has two meanings: a device on the network (computer, phone), and an address where an API takes requests.
- <span id="end-to-end-encryption"></span>**End-to-End Encryption**: Encryption that lets only you and the recipient read a message. The server in between, and the company that runs it, can't. It's the default in Signal; in Telegram you only get it in a "Secret Chat".
- <span id="enisa"></span>**ENISA** (European Union Agency for Cybersecurity): The EU's cybersecurity agency. It runs the European Vulnerability Database (EUVD).
- <span id="environment-variable"></span>**Environment Variable / Environment Variables**: A value handed to a program from outside its code, for settings and keys. It's often kept in a `.env` file, which must never go into the repository.
- <span id="escaping"></span>**Escaping / Output Encoding**: Defusing special characters that came from a user so they show up as text instead of running as code.
- <span id="esim"></span>**eSIM** (Embedded SIM): A SIM built into the phone and loaded by software. Nobody can pull it out, but your number can still be moved to someone else's device.
- <span id="esu"></span>**ESU** (Extended Security Updates): The program that keeps security patches coming for a while after a Windows version is retired.
- <span id="eval"></span>**Eval**: A command that runs text as code. Use it on text from a user and an attacker can run their own.
- <span id="evil-twin"></span>**Evil Twin**: A fake Wi-Fi network with the same name as the one in your cafe or hotel. Pick the wrong one and all your traffic passes through the attacker. Keep your VPN on.
- <span id="exif"></span>**EXIF** (Exchangeable Image File Format): Hidden data inside a photo file. It can carry the location, the time and the device used.
- <span id="expert-witness"></span>**Expert Witness**: A specialist a court asks for an opinion on technical matters.
- <span id="explicit-consent"></span>**Explicit Consent**: Permission you give freely, for a specific purpose, after being told what happens with your data. A box that was ticked for you doesn't count.
- <span id="exploit"></span>**Exploit**: A method or piece of code that uses a vulnerability to break into a system. It can be used again and again until the hole is patched.

{{< /accordion >}}

{{< accordion question="F" id="letter-f" >}}

- <span id="fact-checking"></span>**Fact-Checking / Fact-Checkers**: Checking a claim against several reliable sources.
- <span id="factory-reset"></span>**Factory Reset**: Returning a device to the state it was bought in. It erases everything, so back up first.
- <span id="fail-fast"></span>**Fail Fast**: Stopping with an error right at the start instead of running on with a missing or wrong setting.
- <span id="fail-safe"></span>**Fail-Safe Defaults**: The principle of keeping the door shut when something goes wrong: unless permission was given, the answer is no.
- <span id="fallback"></span>**Fallback**: The second way that takes over when the main one fails. If it's weak, that's the one attackers pick.
- <span id="false-positive"></span>**False Positive**: Calling something harmless dangerous. If it happens too often, people stop looking at the real warnings too.
- <span id="fca"></span>**FCA / ESMA** (Financial Conduct Authority / European Securities and Markets Authority): The UK and EU bodies that keep registers of authorized financial firms.
- <span id="fernet"></span>**Fernet**: A ready-made encryption tool for programmers who use Python. It takes care of the tricky parts, so there's less to get wrong. Under the hood it uses AES-128-CBC + HMAC-SHA256.
- <span id="fido2"></span>**FIDO2** (Fast IDentity Online 2): The standard behind phishing-resistant sign-in without passwords. Passkeys and hardware security keys use it.
- <span id="fine-tuning"></span>**Fine-Tuning**: Training a ready-made AI model further on your own data.
- <span id="firewall"></span>**Firewall**: A defense tool that filters network traffic and blocks unauthorized connections. Make sure it is on in both your router and your computer.
- <span id="firmware"></span>**Firmware**: The built-in software of devices such as routers and cameras. If you don't update it, known holes stay open to attackers.
- <span id="fork"></span>**Fork**: Copying a software project and carrying it on separately.
- <span id="framework"></span>**Framework**: In software, a ready-made base to build on, such as Django or React. In security, a structured set of steps to follow, such as the NIST CSF.
- <span id="ftc"></span>**FTC** (Federal Trade Commission): The US consumer protection agency. You can report scams to it.
- <span id="function-calling"></span>**Function Calling**: An AI model's ability to run an outside tool, for example to send an email. Keep its permissions narrow.
- <span id="fuzzing"></span>**Fuzzing**: A testing technique that feeds a program random or semi-random data to trigger crashes and unexpected behavior. An automated way to find vulnerabilities.

{{< /accordion >}}

{{< accordion question="G" id="letter-g" >}}

- <span id="gaslighting"></span>**Gaslighting**: Steering someone by making them doubt what they saw and remember.
- <span id="gcm"></span>**GCM / CBC** (Galois/Counter Mode / Cipher Block Chaining): Modes of running AES. GCM also notices when data has been altered; CBC on its own doesn't.
- <span id="gdpr"></span>**GDPR** (General Data Protection Regulation): The European Union's data protection law. It can also bind organizations outside the EU if they offer goods or services to people in the EU or monitor their behavior there.
- <span id="geotagging"></span>**Geotagging**: Adding the place to a photo or post. It gives away your home and your routine.
- <span id="get-post"></span>**GET / POST / PUT**: Kinds of request a browser sends to a server: GET asks for information, POST and PUT send or change it.
- <span id="commit"></span>**Git Commit**: A change to code saved in Git. It stays in the history, so a password that went in can still be seen after you delete it.
- <span id="workflow"></span>**GitHub Actions / Workflow**: GitHub's tool for steps that run by themselves when something happens, called workflows.
- <span id="github"></span>**GitHub / GitLab** (Git): Sites where teams build code together. They run on Git, the tool that keeps every version of the code.
- <span id="gpg"></span>**GPG** (GNU Privacy Guard): A free, open source version of PGP for encrypting and signing files and emails.
- <span id="gpl"></span>**GPL** (GNU General Public License): An open source license: if you distribute software that uses the code, you have to open yours on the same terms.
- <span id="gps"></span>**GPS** (Global Positioning System): The system that finds your position from satellites.
- <span id="gps-tracking"></span>**GPS Tracking**: Taking location data from a device and using it to follow someone. Check which apps have access to your location.
- <span id="gpu"></span>**GPU** (Graphics Processing Unit): The processor on a graphics card. It does many calculations at once, so it's also used to crack passwords.
- <span id="grc"></span>**GRC** (Governance, Risk and Compliance): Managing an organization's rules, risks and legal duties together.
- <span id="grooming"></span>**Grooming**: An adult winning a child's trust online in order to abuse them.
- <span id="gsm"></span>**GSMA / GSM** (Global System for Mobile Communications): GSM is the mobile phone network standard; the GSMA is the association of mobile operators.
- <span id="guardrail"></span>**Guardrail / Guardrails**: A layer that checks what goes into and comes out of an AI model and stops what's dangerous. It helps, but it isn't enough on its own.

{{< /accordion >}}

{{< accordion question="H" id="letter-h" >}}

- <span id="hacker"></span>**Hacker**: Someone who finds ways to use a system differently from how it was designed. Some report the holes, others commit crimes.
- <span id="hacking"></span>**Hacking**: Using a system in a way it wasn't meant for, or getting in without permission.
- <span id="hallucination"></span>**Hallucination**: An LLM producing false information with full confidence. A real risk in areas such as law, health and finance. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="hardcoded"></span>**Hardcoded**: Written straight into the code, as with a password or key. Whoever sees the code sees it too.
- <span id="hardening"></span>**Hardening**: Shrinking the attack surface by switching off what isn't needed and tightening the settings.
- <span id="hardware-security-key"></span>**Hardware Security Key**: A physical key for signing in that looks like a small USB stick (YubiKey, for example). It won't work on a fake site, which makes it one of the best defenses against phishing.
- <span id="hardware-wallet"></span>**Hardware Wallet**: A small device that keeps cryptocurrency keys away from the internet.
- <span id="hash"></span>**Hash**: A one-way fingerprint made by running a password or other data through a mathematical function. A site can't read your password back from it, but the hash of a weak password can be cracked within seconds.
- <span id="hashtag"></span>**Hashtag / Trending Topic**: A word with a # that gathers posts on one subject, and the list of what's most talked about right now. Fake accounts can inflate both.
- <span id="hmac"></span>**HMAC** (Hash-based Message Authentication Code): A hash made with a secret key. It shows that data wasn't changed and came from someone who has the key.
- <span id="hook"></span>**Hook / Pre-commit**: A bit of code that runs by itself at a set moment. A pre-commit hook looks for secrets before the code is saved.
- <span id="hotspot"></span>**Hotspot**: Sharing your phone's mobile internet with other devices. It's safer than an unknown Wi-Fi network.
- <span id="hr"></span>**HR** (Human Resources): The department that handles hiring and staff matters.
- <span id="hs256"></span>**HS256 / RS256**: Ways to sign a JWT. With HS256, signer and checker share one secret key; with RS256, a private key signs and a public key checks.
- <span id="hsm"></span>**HSM** (Hardware Security Module): A special device that stores encryption keys and uses them without ever letting them out.
- <span id="hsts"></span>**HSTS** (HTTP Strict Transport Security): A setting that tells the browser: always use an encrypted connection for this site.
- <span id="html"></span>**HTML / JavaScript**: The language that gives a web page its structure, and the programming language that makes it do things.
- <span id="header"></span>**HTTP Header / Email Header / Security Headers**: The part of a web request or email you don't normally see: where it came from and how to handle it.
- <span id="httponly"></span>**HttpOnly / SameSite**: Cookie settings. HttpOnly hides the cookie from code on the page; SameSite limits sending it along with requests from other sites.
- <span id="https"></span>**HTTPS / TLS / SSL**: The protocols that encrypt the connection between you and a site. If the address doesn't start with `https://`, or the browser says "Not secure", never enter bank, card or sign-in details. HTTPS doesn't prove that a site is genuine, so check the address too.
- <span id="hybrid-warfare"></span>**Hybrid Warfare**: War waged with disinformation, cyberattacks and manipulation alongside or instead of tanks. It targets your mind rather than the battlefield.
- <span id="hypervisor"></span>**Hypervisor**: Software that runs many virtual computers on one physical machine.

{{< /accordion >}}

{{< accordion question="I" id="letter-i" >}}

- <span id="iaas-paas"></span>**IaaS / PaaS** (Infrastructure / Platform as a Service): Renting servers (IaaS) or running your app on a ready-made platform (PaaS).
- <span id="iac"></span>**IaC** (Infrastructure as Code): Setting up servers and networks from files instead of by hand. Terraform is the best-known tool.
- <span id="iam"></span>**IAM** (Identity and Access Management): Deciding who can do what, especially in the cloud (AWS IAM, Azure RBAC, Google Cloud IAM). The main rule: nobody gets more rights than they need. See [Cloud Security](/en/cloud-security/).
- <span id="role"></span>**IAM Role**: A set of permissions tied to a job instead of a person, such as admin, editor or viewer.
- <span id="iban"></span>**IBAN** (International Bank Account Number): The number people use to send money to your account. Don't let anyone else use your account: you could end up part of a crime.
- <span id="ic3"></span>**IC3** (Internet Crime Complaint Center): The FBI's place to report internet crime. It publishes loss figures every year.
- <span id="ico"></span>**ICO** (Information Commissioner's Office): The UK's data protection authority, formally the Information Commission since September 2026.
- <span id="ics"></span>**ICS** (Industrial Control System): A system that runs the machinery in factories, power plants and water networks.
- <span id="identity-theft"></span>**Identity Theft**: Using someone's personal details to open accounts, borrow money or act in their name.
- <span id="idor"></span>**IDOR** (Insecure Direct Object Reference): A flaw that shows you someone else's data when you change a number in the address. The server forgot to ask: is this record yours?
- <span id="ids-ips"></span>**IDS/IPS** (Intrusion Detection/Prevention System): Systems that watch network traffic to detect (IDS) or block (IPS) attacks.
- <span id="ifcn"></span>**IFCN / EFCSN** (International Fact-Checking Network / European Fact-Checking Standards Network): Two networks that set the principles fact-checking organizations follow.
- <span id="imap"></span>**IMAP** (Internet Message Access Protocol): The rules that let a mail app read your mailbox on the server.
- <span id="imds"></span>**IMDS** (Instance Metadata Service): The internal address where a cloud server gets its own credentials. A favorite target of SSRF attacks.
- <span id="imei"></span>**IMEI** (International Mobile Equipment Identity): Your phone's unique number. Dial *#06# to see it and write it down: you'll need it to have a stolen phone blocked.
- <span id="immutable"></span>**Immutable**: Can't be changed or deleted once written. Not even ransomware can damage a backup like that.
- <span id="imsi-catcher"></span>**IMSI Catcher**: A fake cell tower that pulls in your phone to track its location and, in some cases, intercept calls and texts. Also known as a "Stingray".
- <span id="incident-response"></span>**Incident Response**: The planned process that follows a security incident: detect, contain, recover and learn. See [Incident Response](/en/incident-response/).
- <span id="influence-operation"></span>**Influence Operation**: A planned, hidden effort to steer what people think about something.
- <span id="information-disclosure"></span>**Information Disclosure**: Information leaking to people who aren't authorized to see it. One of the STRIDE threat categories.
- <span id="infostealer"></span>**Infostealer**: Malware that collects your saved passwords and browser sessions and sends them to the attacker, often within minutes.
- <span id="inhope"></span>**INHOPE**: An international network of hotlines for reporting child sexual abuse material online.
- <span id="input-validation"></span>**Input Validation**: Checking that data from a user looks the way it should before you use it.
- <span id="insider-threat"></span>**Insider Threat**: A threat from inside the organization: a malicious or careless employee, contractor or former staff member with access to its data.
- <span id="insurance-policy"></span>**Insurance Policy**: The contract that says what insurance covers and on what terms.
- <span id="iot"></span>**IoT** (Internet of Things): Smart devices connected to the internet, such as cameras, light bulbs and thermostats. Their security is often weak. Put them on your guest network so that a hacked bulb can't reach everything else.
- <span id="ipa"></span>**IPA** (iOS App Store Package): The installation file of an iPhone app. The Android equivalent is the APK.
- <span id="ip-address"></span>**IP Address**: The address of your connection on the internet. Every site you visit sees one. A VPN can hide yours.
- <span id="ipc"></span>**IPC** (Inter-Process Communication): How apps on the same device pass data to each other.
- <span id="ir-playbook"></span>**IR Playbook**: A step-by-step script for a type of incident, such as ransomware, a data leak or DDoS. See [Incident Response](/en/incident-response/).
- <span id="iso-27001"></span>**ISO 27001** (International Organization for Standardization): The international standard for how an organization manages information security.
- <span id="isp"></span>**ISP** (Internet Service Provider): The company that sells you your internet connection. It can often see which sites you visit.
- <span id="it"></span>**IT** (Information Technology): An organization's computers, networks and software, and the team that looks after them.
- <span id="iv"></span>**IV** (Initialization Vector): A value, never reused, that makes the same text encrypt differently every time.

{{< /accordion >}}

{{< accordion question="J" id="letter-j" >}}

- <span id="jailbreak"></span>**Jailbreak**: Removing a phone's built-in security restrictions. Attackers do it to dig in on a device. Don't do it to your own phone either; it brings its defenses down.
- <span id="jailbreak-llm"></span>**Jailbreak (LLM)**: Getting past an LLM's safety guardrails. Prompts such as "DAN" talk the model into producing harmful content. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="joiner-mover-leaver"></span>**Joiner / Mover / Leaver**: Updating someone's access when they join, change jobs or leave.
- <span id="json"></span>**JSON / XML / YAML**: Formats that programs use to exchange data and to write settings files.
- <span id="jwt"></span>**JWT** (JSON Web Token): A kind of entry pass. After you sign in, your browser shows it to the site with each request, and a digital signature proves it's real. Anyone who holds it can read what's inside (it's Base64-encoded, not encrypted), so developers should never put sensitive data in it.

{{< /accordion >}}

{{< accordion question="K" id="letter-k" >}}

- <span id="keychain"></span>**Keychain / Keystore**: The places where iOS and Android keep passwords and keys encrypted. That's where an app's secrets belong.
- <span id="keylogger"></span>**Keylogger**: Software that secretly records every key you press and sends it to the attacker. However long your password is, it is stolen key by key, and an on-screen keyboard may not save you.
- <span id="key-rotation"></span>**Key Rotation / Rotation**: Replacing passwords and keys at set intervals or after a leak.
- <span id="kill-switch"></span>**Kill Switch**: A VPN feature that cuts your internet access the moment the VPN drops. Without it, you may carry on unprotected without noticing.
- <span id="kms"></span>**KMS** (Key Management Service): The cloud provider's service that stores encryption keys and records every use of them.
- <span id="kpi"></span>**KPI** (Key Performance Indicator): A metric that shows whether you are reaching your goals.
- <span id="kri"></span>**KRI** (Key Risk Indicator): A metric that warns you in advance that a risk is becoming more likely.
- <span id="kubernetes"></span>**Kubernetes**: A platform that runs and manages large numbers of containers across many servers.
- <span id="kvkk"></span>**KVKK**: Turkey's Personal Data Protection Law (Law No. 6698), also used as the name of the authority that enforces it. It resembles the GDPR, but it is a separate law with its own rules and deadlines.
- <span id="kyc"></span>**KYC** (Know Your Customer): How banks check who you are. Scammers also ask for ID photos and call it a "KYC update", so be careful.

{{< /accordion >}}

{{< accordion question="L" id="letter-l" >}}

- <span id="lateral-movement"></span>**Lateral Movement**: When an attacker who's inside one device moves on to others in the same network.
- <span id="least-privilege"></span>**Least Privilege**: Giving a user or system only the minimum permissions needed to do the job.
- <span id="legacy-contact"></span>**Legacy Contact**: The person you choose in advance to have access to your account after you die.
- <span id="legitimate-interest"></span>**Legitimate Interest / Legitimate Interests**: A legal ground for using personal data without consent when the organization has a real need and your rights don't outweigh it.
- <span id="linddun"></span>**LINDDUN** (Linking, Identifying, Non-repudiation, Detecting, Data Disclosure, Unawareness, Non-compliance): A threat modeling method that focuses on privacy. Think of it as STRIDE's privacy sibling.
- <span id="liveness"></span>**Liveness Detection**: Checking that the face on camera is a real person and not a photo or video.
- <span id="llm"></span>**LLM** (Large Language Model): The technology behind ChatGPT, Claude and Gemini. It brings new security risks such as prompt injection, hallucination and data leaks. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="localhost"></span>**Localhost**: The address by which a computer refers to itself. It can't be reached from outside.
- <span id="lockdown-mode"></span>**Lockdown Mode**: An iPhone security mode for people at high risk that switches off or limits some features to leave attackers fewer openings. On Android 16 and later, look for Advanced Protection.
- <span id="lockfile"></span>**Lockfile**: A file that pins the exact version and hash of every package a project uses.
- <span id="log"></span>**Log File / Logging**: The diary of what happens on a system. It's how you piece an attack together later, so keep passwords out of it.
- <span id="lookalike-domain"></span>**Lookalike / Lookalike Domain**: A fake web address that closely resembles the real one: one letter changed, one hyphen added.
- <span id="lotl"></span>**LotL** (Living off the Land): The attacker brings no malware. They use tools that are already on your computer (PowerShell, WMI, BitLocker and so on), like a burglar who uses your own ladder.

{{< /accordion >}}

{{< accordion question="M" id="letter-m" >}}

- <span id="mac-address"></span>**MAC Address**: The network ID of your device's hardware. Don't rely on MAC filtering in your router, because the address is easy to fake. Your real protection is a strong password with WPA2 or WPA3.
- <span id="maintainer"></span>**Maintainer**: The person who reviews and publishes the code of an open source project. If their account is stolen, everyone using the project is hit.
- <span id="malware"></span>**Malware**: The umbrella term for all software written to do harm: viruses, trojans, ransomware, spyware and more.
- <span id="mandatory-access-control"></span>**Mandatory Access Control** (MAC): A model where central rules, not the file's owner, decide who can access what.
- <span id="man-in-the-middle"></span>**Man-in-the-Middle**: An attack in which someone gets between two parties to read or change what they send each other.
- <span id="mas"></span>**MAS** (Mobile Application Security): OWASP's mobile app security project. MAS-L1 is the basic level, MAS-L2 the advanced one, and MAS-R covers resistance to reverse engineering.
- <span id="masking"></span>**Masking**: Showing data with part of it hidden, like 5xxx xxxx xxxx 1234.
- <span id="mass-assignment"></span>**Mass Assignment**: A web app that saves everything a form sends, without checking whether the user was allowed to change it. If an attacker adds `is_admin=true` to the form, they become an admin. An allowlist or DTO prevents it. See [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/).
- <span id="masvs"></span>**MASVS** (Mobile Application Security Verification Standard): OWASP's security checklist for mobile apps.
- <span id="mcp"></span>**MCP** (Model Context Protocol): A common way to connect AI tools to files, databases and other programs. Every MCP server you add is like a program you install, so only use sources you trust.
- <span id="md5"></span>**MD5** (Message Digest 5): An old hash algorithm. It's broken, so don't use it for security.
- <span id="mdm"></span>**MDM** (Mobile Device Management): A system that lets a company set up and protect its phones and tablets from one place, for example to lock or wipe a lost one.
- <span id="mdr"></span>**MDR** (Managed Detection and Response): An outside service that watches for attacks and responds to them for you.
- <span id="metadata"></span>**Metadata**: Data about data, such as when a file was created, by whom and where. For messages: who talked to whom, and when.
- <span id="mfa"></span>**MFA** (Multi-Factor Authentication): Proving who you are with two or more different kinds of evidence: something you know, something you have, something you are. 2FA is MFA with exactly two.
- <span id="microsegmentation"></span>**Microsegmentation**: Splitting a network into very small parts and checking every move between them, so an attacker who gets into one can't easily reach the next.
- <span id="mime"></span>**MIME Type / MIME**: A label giving a file's type, such as image/png. Attackers can change it, so don't trust it alone.
- <span id="misinformation"></span>**Misinformation**: False information spread without bad intent. When it's deliberate, it's disinformation.
- <span id="mitre"></span>**MITRE**: The US nonprofit that runs the CVE and CWE lists.
- <span id="ml-kem"></span>**ML-KEM / ML-DSA** (Post-Quantum Cryptography): The key exchange and signature methods NIST chose to withstand future quantum computers.
- <span id="model-poisoning"></span>**Model Poisoning**: Manipulating an LLM's training data so that the model gives bad output for certain inputs. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="money-mule"></span>**Money Mule**: Someone who passes on stolen money through their own bank account. You can face criminal charges even if you were tricked with a "commission".
- <span id="mta"></span>**MTA** (Mail Transfer Agent): The program that carries email from server to server.
- <span id="mta-sts"></span>**MTA-STS** (MTA Strict Transport Security): A standard that says email must be encrypted (with TLS) while it travels between mail servers. It stops attackers from talking the servers into sending it unprotected. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="mtls"></span>**mTLS** (Mutual TLS): TLS in which both ends of a connection prove who they are with a certificate. With ordinary HTTPS only the site does.
- <span id="mttc"></span>**MTTC** (Mean Time to Contain): The average time from detecting an attack to stopping it from spreading completely.
- <span id="mttd"></span>**MTTD** (Mean Time to Detect): The average time between a break-in and its detection. A good target: under 24 hours.
- <span id="mttr"></span>**MTTR** (Mean Time to Respond): The average time between detecting an attack and starting to respond. A good target: under 1 hour. Some teams use the same letters for "mean time to recover".
- <span id="multi-cloud"></span>**Multi-Cloud**: Using more than one cloud provider at the same time.
- <span id="multi-stage"></span>**Multi-Stage Build / Multi-Stage**: Making a Docker image in two steps: the build tools stay behind in the first, and only what's needed goes into the final image.
- <span id="mvt"></span>**MVT** (Mobile Verification Toolkit): An open-source tool from Amnesty International that looks for traces of Pegasus and similar spyware, for example in a phone backup. Have an expert you trust run it.

{{< /accordion >}}

{{< accordion question="N" id="letter-n" >}}

- <span id="nacl"></span>**NACL / NACLs** (Network Access Control List): In the cloud, the list of what may enter and leave a subnet.
- <span id="ncmec"></span>**NCMEC / CEOP** (National Center for Missing & Exploited Children / Child Exploitation and Online Protection): The US and UK bodies you can report child sexual abuse online to.
- <span id="network-segmentation"></span>**Network Segmentation**: Splitting a network into separate parts, so that someone who breaks into one can't easily reach the others. A guest network at home is the simple version.
- <span id="nfc"></span>**NFC** (Near Field Communication): A wireless link that works over a few centimeters. It's what makes tap-to-pay possible.
- <span id="nft"></span>**NFT** (Non-Fungible Token): A blockchain record that shows who holds a digital item. Lose access to the wallet and you lose the NFT.
- <span id="nis2"></span>**NIS2** (Network and Information Security Directive 2): The EU directive that sets security and incident reporting rules for important organizations.
- <span id="nist"></span>**NIST** (National Institute of Standards and Technology): A US agency whose guides on passwords, encryption and risk are followed around the world.
- <span id="nonce"></span>**Nonce**: A number that encryption uses only once, so the same message looks different every time. If a program repeats one with the same key (in AES-GCM, for example), the protection collapses.
- <span id="npm"></span>**npm / pip / PyPI**: The tools and registries that JavaScript and Python developers get ready-made code packages from.
- <span id="nsa"></span>**NSA** (National Security Agency): The US electronic intelligence agency.
- <span id="nvd"></span>**NVD** (National Vulnerability Database): NIST's public database with details on CVE records.

{{< /accordion >}}

{{< accordion question="O" id="letter-o" >}}

- <span id="oauth"></span>**OAuth 2.0**: A way to let one app do things for you in another, without giving it your password. It's what stands behind "Allow this app to post for you?"
- <span id="scope"></span>**OAuth Scope / Token Scope**: The limit on what a key or app is allowed to do. The narrower, the better.
- <span id="obfuscation"></span>**Obfuscation**: Making code hard to read. It slows down reverse engineering but doesn't stop it.
- <span id="observability"></span>**Observability**: Being able to tell what's going on inside a system from its logs and measurements.
- <span id="ofac"></span>**OFAC** (Office of Foreign Assets Control): The US Treasury office for sanctions. Paying a ransom to a group on its list can be illegal.
- <span id="offline"></span>**Offline**: Not connected to the internet or a network.
- <span id="oidc"></span>**OIDC** (OpenID Connect): The technology behind buttons like "Sign in with Google". It's built on top of OAuth 2.0 and answers the question "is this person really who they claim to be?"
- <span id="one-click"></span>**One-Click**: An attack that infects you when you tap a link. If no tap is needed at all, it's zero-click.
- <span id="onion"></span>**.onion** (Tor Address): A site address that opens only in Tor Browser.
- <span id="open-source"></span>**Open Source**: Software whose code anyone can inspect. That it can be checked doesn't mean somebody has checked it.
- <span id="opsec"></span>**OpSec** (Operational Security): The habit of not letting small, harmless-looking details add up and give you away.
- <span id="origin"></span>**Origin Server / Origin IP / Origin Header**: The origin server is the real one behind a CDN. In the browser, an origin is a site's identity (protocol, domain and port), which CORS checks.
- <span id="orm"></span>**ORM** (Object-Relational Mapping): A tool that lets programmers work with a database through code objects instead of writing SQL.
- <span id="osce"></span>**OSCE / ODIHR** (Organization for Security and Co-operation in Europe / Office for Democratic Institutions and Human Rights): An international organization and its office that observes elections.
- <span id="owasp"></span>**OWASP** (Open Worldwide Application Security Project): A nonprofit community that publishes open security standards, guides and tools for applications.

{{< /accordion >}}

{{< accordion question="P" id="letter-p" >}}

- <span id="package-manager"></span>**Package Manager**: A tool that downloads and updates ready-made code packages, such as npm or pip.
- <span id="registry"></span>**Package Registry / Container Registry**: The store where software packages or container images are published and downloaded, such as npm or PyPI.
- <span id="parameterized-query"></span>**Parameterized Query**: A way of querying a database that prevents SQL injection. It keeps data separate from the SQL command, so user input is never read as code.
- <span id="passkey"></span>**Passkey**: A cryptographic replacement for passwords. The private key stays with you, unlocked by your face, fingerprint or PIN; the site only holds the public key. It resists phishing because it won't work on a fake site. See [Authentication and Session Management](/en/authentication-and-sessions/).
- <span id="passwordless"></span>**Passwordless**: Signing in with a passkey or fingerprint instead of a password.
- <span id="password-manager"></span>**Password Manager**: An app that keeps all your passwords in an encrypted vault. You remember one strong main password, it does the rest.
- <span id="pasta"></span>**PASTA** (Process for Attack Simulation and Threat Analysis): A seven-step, risk-centered threat modeling framework. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="patch"></span>**Patch**: An update that closes a security hole. That's often what the "update" notice on your phone is about.
- <span id="path-traversal"></span>**Path Traversal**: Tricking a site into opening files it should keep to itself, by typing "go up a folder" again and again, as in `../../etc/passwd`. Developers prevent it by checking the file name and where it really leads.
- <span id="payload"></span>**Payload**: The part of a message or attack that does the work: the data inside a JWT, or the harmful code in an attack.
- <span id="payment-receipt"></span>**Payment Receipt**: A bank's document showing money was sent. It's easy to fake, so check the money in your account instead.
- <span id="pci-dss"></span>**PCI DSS** (Payment Card Industry Data Security Standard): The rules every business that handles card data has to follow.
- <span id="pegasus"></span>**Pegasus**: Commercial spyware developed by NSO Group. It can infect a phone without a single tap. See [Spyware](/en/spyware/).
- <span id="penetration-test"></span>**Penetration Test** (pentest): A simulated attack carried out by ethical hackers to find a system's weak points. It proves which vulnerabilities can really be exploited.
- <span id="pepper"></span>**Pepper**: A secret value added to password hashes and kept outside the database, so it still helps if the database is stolen.
- <span id="persistence"></span>**Persistence Mechanism / Persistence**: The way an attacker stays inside even after a restart or a password change.
- <span id="pgp"></span>**PGP** (Pretty Good Privacy): A long-standing way to encrypt and sign emails and files. Strong, but fiddly to use.
- <span id="pharming"></span>**Pharming**: A sneaky relative of phishing: you type the right address and still land on a fake site, because the DNS settings have been tampered with. Never ignore your browser's HTTPS warnings.
- <span id="phishing"></span>**Phishing**: Tricking you with a fake message or website to steal your information. It abuses your trust. See [Social Engineering](/en/social-engineering/).
- <span id="picerl"></span>**PICERL** (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned): The six-step incident response model from SANS.
- <span id="pickle"></span>**Pickle**: Python's format for saving objects. Opening a pickle file you don't trust means running the code inside it.
- <span id="pii"></span>**PII** (Personally Identifiable Information): Information that identifies you: name, ID number, phone, address. "Personal data" in the GDPR covers more than this.
- <span id="pile-on"></span>**Pile-on**: Large numbers of accounts attacking one person at once. It's often organized.
- <span id="pin"></span>**PIN** (Personal Identification Number): The short number that unlocks your card, SIM or device. Don't use your birthday.
- <span id="pinning"></span>**Pinning**: Tying a version, certificate or file hash to one exact value and refusing anything else.
- <span id="pipeline"></span>**Pipeline**: The automatic steps that take code from testing to going live.
- <span id="pkce"></span>**PKCE** (Proof Key for Code Exchange): An extra safety step for signing in through another app (OAuth 2.0). The app makes up a one-time secret for each request, so a stolen sign-in code is useless by itself.
- <span id="plugin"></span>**Plugin / Browser Extension / Browser Extensions**: A small piece of software that adds a feature to a browser or program. One with broad permissions can read everything you see on a page.
- <span id="poll-watcher"></span>**Poll Watcher / Election Observer**: Someone who watches voting and counting, for a party or candidate, or for an independent organization. What they may do depends on the country.
- <span id="polling-station-staff"></span>**Poll Worker**: An official who runs the voting at a polling station.
- <span id="ponzi"></span>**Ponzi**: A fraud that pays returns with newcomers' money instead of real earnings. It collapses when newcomers run out.
- <span id="pop-up"></span>**Pop-up**: A window that opens by itself. If it says a virus was found, don't believe it; close it.
- <span id="post-mortem"></span>**Post-mortem**: Writing up what happened and what was learned once an incident is over, without hunting for someone to blame.
- <span id="pretexting"></span>**Pretexting**: A social engineering method in which the attacker makes up a story first, wins your trust and then takes the information.
- <span id="privacy-notice"></span>**Privacy Notice**: The text in which an organization tells you up front what data it collects, why, who gets it and what your rights are. It isn't the same as asking for your consent.
- <span id="private-key-public-key"></span>**Private Key / Public Key**: Two keys that work as a pair. You can give the public one to anybody. The private one stays with you.
- <span id="production"></span>**Production Environment / Staging**: Production is the real system people use; staging is its rehearsal copy.
- <span id="profiling"></span>**Profiling**: Building a picture of your personality, habits and preferences from your digital traces. That picture is then used to aim ads, fake news or phishing at you.
- <span id="prompt"></span>**Prompt**: The question or instruction you type for an AI model.
- <span id="prompt-injection"></span>**Prompt Injection**: Slipping commands into an LLM, the AI counterpart of SQL injection. The most dangerous kind is indirect: instructions hidden in the data the model reads. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="protocol"></span>**Protocol**: The shared rules devices follow when they talk to each other.
- <span id="provenance"></span>**Provenance**: A record of where a package or data came from and how it was made.
- <span id="proxy"></span>**Proxy**: A go-between that forwards your requests. Whoever runs it can see unencrypted traffic.
- <span id="pseudonymization"></span>**Pseudonymization**: Replacing a name with a code. The list that links codes to people is kept elsewhere, so the data is still personal.
- <span id="puk"></span>**PUK** (PIN Unblocking Key): The code you need after three wrong SIM PIN tries. Ten wrong PUK tries lock the SIM for good.
- <span id="pull-request"></span>**Pull Request / PR**: Offering a code change for review before it goes into the main code.

{{< /accordion >}}

{{< accordion question="Q" id="letter-q" >}}

- <span id="qr-code"></span>**QR Code** (Quick Response): A square code you scan with your camera. There's usually a link inside, so check where it goes before you open it.
- <span id="quantitative"></span>**Quantitative / Qualitative**: Measuring risk in numbers and money (quantitative), or grading it low, medium or high (qualitative).
- <span id="quarantine"></span>**Quarantine**: Moving a suspicious file or email somewhere it can't do harm. In DMARC it means sending it to spam.
- <span id="quid-pro-quo"></span>**Quid Pro Quo**: An attacker offering a service or favor and asking for information in return. A form of [Social Engineering](/en/social-engineering/).
- <span id="quishing"></span>**Quishing** (QR Code Phishing): Phishing with the fake link hidden in a QR code.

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
- <span id="recovery-key"></span>**Recovery Key**: A long code that opens an encrypted disk or account when your password won't. Write it down and keep it somewhere separate.
- <span id="red-team"></span>**Red Team**: A team that behaves like a real attacker and tries to break in. Unlike an automated scan, it improvises and uses real attack techniques.
- <span id="refresh-token"></span>**Refresh Token / Access Token**: The access token opens the door and expires quickly; the longer-lived refresh token gets you a new one.
- <span id="remote-wipe"></span>**Remote Wipe**: Erasing a lost device over the internet. It has to be set up beforehand.
- <span id="repository"></span>**Repository / Repo**: Where a project's code and its history are kept. If it's public, everything in it can be seen.
- <span id="reproducible-build"></span>**Reproducible Build / Reproducible Builds**: The same code always producing exactly the same file. It proves nothing was slipped in on the way.
- <span id="repudiation"></span>**Repudiation**: Being able to deny an action later because there is no reliable trace of it. One of the STRIDE threat categories.
- <span id="residual-risk"></span>**Residual Risk**: The risk that's left after you've taken all your precautions. It's never zero.
- <span id="rest"></span>**REST** (Representational State Transfer): A way for programs to exchange data through web addresses. Most web APIs work like this.
- <span id="restraining-order"></span>**Restraining Order / Protective Order**: A court order that bans someone violent or threatening from approaching or contacting you.
- <span id="results-sheet"></span>**Result Sheet**: The signed form recording a polling station's result.
- <span id="reverse-engineering"></span>**Reverse Engineering**: Taking a finished program apart to understand how it works.
- <span id="reverse-image-search"></span>**Reverse Image Search**: Finding out where else a photo appears online. The easiest way to catch a fake profile or an old picture sold as news.
- <span id="rfc"></span>**RFC** (Request for Comments): The numbered documents that set out the internet's technical rules.
- <span id="right-to-be-forgotten"></span>**Right to Be Forgotten / Right to Erasure**: Your right to have personal data deleted, including asking search engines to drop certain results.
- <span id="risk"></span>**Risk**: The combination of how likely an event is and how much harm it would do. See [Risk Fundamentals](/en/risk-fundamentals/).
- <span id="risk-appetite"></span>**Risk Appetite**: How much risk an organization is willing to take on purpose to reach its goals.
- <span id="risk-owner"></span>**Risk Owner**: The named person responsible for watching a risk and dealing with it.
- <span id="risk-register"></span>**Risk Register**: The list of all risks with their owner, score and response.
- <span id="risk-tolerance"></span>**Risk Tolerance**: How far above its risk appetite an organization can go before it has to act.
- <span id="rlhf"></span>**RLHF** (Reinforcement Learning from Human Feedback): Training an AI model with people's judgments of which answer is better.
- <span id="robocall"></span>**Robocall**: An automatic call that plays a recorded or artificial voice to thousands of people.
- <span id="root"></span>**Root Access / Root User / Rooting**: The top permission, able to do anything on a system. Unlocking it on an Android phone is called rooting, and it lowers the phone's defenses.
- <span id="root-cause-analysis"></span>**Root Cause Analysis**: Going beyond "What happened?" to "Why did it happen?" Skip it and the same thing happens again.
- <span id="rootkit"></span>**Rootkit**: Malware that settles deep in the operating system and hides from antivirus software. It's very hard to detect.
- <span id="router"></span>**Router**: The device that brings the internet into your home. If its factory password is still "admin/admin", an attacker can take over your whole network without cracking anything.
- <span id="rsa"></span>**RSA** (Rivest-Shamir-Adleman): A long-standing way to encrypt and sign with a public and a private key. It's named after its three inventors.
- <span id="rua"></span>**rua**: The email address in a DMARC record that receives the daily reports.
- <span id="rufadaa"></span>**RUFADAA** (Revised Uniform Fiduciary Access to Digital Assets Act): A model US law, adopted by most states, on who can reach your digital accounts after you die.
- <span id="runtime"></span>**Runtime**: While the program is running. Checks made then catch what reading the code misses.

{{< /accordion >}}

{{< accordion question="S" id="letter-s" >}}

- <span id="saas"></span>**SaaS** (Software as a Service): Software you use in the browser without installing it, such as Gmail or Google Drive.
- <span id="safe-mode"></span>**Safe Mode**: Starting a device with only its basic programs, which helps you find and remove a troublesome app.
- <span id="safety-check"></span>**Safety Check**: An iPhone feature that shows who has access to you and lets you cut it off quickly.
- <span id="safe-word"></span>**Safe Word**: A secret word you agree on with your family in advance. If a familiar voice urgently asks for money, ask for the word first: voices can be faked.
- <span id="salt"></span>**Salt**: A random value, unique to each user, that is added before a password is hashed. Two people with the same password then get different hashes, so attackers can't use ready-made lists of cracked hashes (rainbow tables).
- <span id="saml"></span>**SAML** (Security Assertion Markup Language): A standard that lets people at work sign in once and use many applications.
- <span id="sandbox"></span>**Sandbox**: A safe, isolated environment for running a suspicious file. It's built to keep a harmful file away from your real system.
- <span id="sanitization"></span>**Sanitize / Sanitization**: Stripping the dangerous parts out of content that came from a user.
- <span id="sans"></span>**SANS** (SANS Institute): A US-based security training organization, known for its six-step incident response model.
- <span id="sast"></span>**SAST** (Static Application Security Testing): A tool that reads the code of a program without running it and points out known kinds of mistakes, a bit like a spell checker.
- <span id="sbom"></span>**SBOM** (Software Bill of Materials): The "ingredients label" of software: which dependency, which version, which license. When something like Log4Shell appears, you know at once which systems are affected. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="sca"></span>**SCA** (Software Composition Analysis): Scanning the third-party libraries in your project for known vulnerabilities.
- <span id="scareware"></span>**Scareware**: Fake warnings that frighten you into buying or installing software you don't need.
- <span id="screenlogger"></span>**Screenlogger**: Spyware that secretly captures your screen and sends it off.
- <span id="sdk"></span>**SDK** (Software Development Kit): A ready-made set of tools for adding a service to your own app.
- <span id="sdl"></span>**SDL** (Security Development Lifecycle): A framework developed by Microsoft that builds security into software development.
- <span id="sdlc"></span>**SDLC** (Software Development Life Cycle): All the stages software goes through, from requirements to maintenance.
- <span id="sdp"></span>**SDP** (Software-Defined Perimeter): A way to hide systems from everyone and open them only to people who are allowed in.
- <span id="secret"></span>**Secret Scanning / Secret Scanner** (Secrets): Searching code for secrets such as passwords, API keys and tokens left in it by mistake.
- <span id="secrets-management"></span>**Secrets Management**: Storing and managing API keys, passwords and encryption keys securely instead of writing them into code, with tools such as Vault or a KMS. See [Cryptography and Secrets Management](/en/cryptography-and-secrets/).
- <span id="secure-enclave"></span>**Secure Enclave**: The part of the chip in Apple devices that keeps keys apart from the main processor.
- <span id="security-by-obscurity"></span>**Security by Obscurity / Security Through Obscurity**: Relying on nobody knowing how the system works. The day they find out, the protection is gone.
- <span id="security-group"></span>**Security Group / Security Groups**: The set of rules that decides which connections a cloud server accepts, and from where.
- <span id="seed-phrase"></span>**Seed Phrase**: The 12 or 24 words that bring back a crypto wallet. Whoever knows them has the money: don't photograph them, don't tell anyone.
- <span id="self-hosted"></span>**Self-Hosted**: Running a service on your own server instead of someone else's. Updates and backups are then up to you.
- <span id="self-signed"></span>**Self-Signed**: A certificate signed by its own owner instead of a certificate authority. Nobody has checked the identity.
- <span id="sender-reputation"></span>**Sender Reputation**: The trust score that mail providers keep for an IP address or domain that sends email. With a low score, your mail lands in spam. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="seo"></span>**SEO** (Search Engine Optimization): Work done to push a page up the search results.
- <span id="separation-of-duties"></span>**Separation of Duties**: Making sure no one person can start and finish a critical task. Whoever requests the money isn't the one who approves it.
- <span id="server"></span>**Server**: A computer, usually always on, that provides services such as websites and apps to others.
- <span id="serverless"></span>**Serverless**: The provider runs the server and you only upload the code, as with AWS Lambda.
- <span id="service-mesh"></span>**Service Mesh**: A layer that makes services talk to each other encrypted and with their identity checked.
- <span id="session"></span>**Session Cookie / Session Token / Session ID**: What a site uses to remember you after you sign in. If it's stolen, the attacker gets in without your password.
- <span id="session-fixation"></span>**Session Fixation**: Getting a victim to use a session ID the attacker already knows, then sharing the account once they sign in.
- <span id="session-hijacking"></span>**Session Hijacking**: Getting into your account without the password by stealing the cookie of a session that's already open.
- <span id="severity"></span>**Severity**: How dangerous a vulnerability is: low, medium, high or critical.
- <span id="sextortion"></span>**Sextortion**: Blackmail that threatens to publish intimate images, real or fake. Don't pay, save the evidence and get help. See [Threats and Blackmail](/en/threats-and-blackmail/).
- <span id="sha"></span>**SHA** (Secure Hash Algorithm): A family of algorithms that turn data into a fixed-length hash. SHA-256 is safe, SHA-1 no longer is. Neither is right for storing passwords.
- <span id="shadowban"></span>**Shadowban**: A platform showing your posts to fewer people without telling you.
- <span id="shadow-it"></span>**Shadow IT**: Software, services and devices that employees use without the IT department knowing. See [Shadow IT](/en/shadow-it/).
- <span id="shared-responsibility"></span>**Shared Responsibility Model**: The split of duties between a cloud provider and its customer. The provider secures the cloud infrastructure; the customer secures what they put on it. See [Cloud Security](/en/cloud-security/).
- <span id="shift-left"></span>**Shift-Left**: Moving security to the very start of the process, into design and development. The earlier you catch a mistake, the cheaper it is to fix.
- <span id="shoulder-surfing"></span>**Shoulder Surfing**: Stealing a password or PIN by looking over your shoulder. Take care in public places.
- <span id="sideload"></span>**Sideload / Sideloading**: Installing an app from somewhere other than the official store. It's one of the commonest ways in for spyware.
- <span id="siem"></span>**SIEM** (Security Information and Event Management): A system that collects the logs (the diaries your computers keep) in one place and looks for anything suspicious.
- <span id="sigstore"></span>**Sigstore**: A set of tools for signing software, so that others can check where it came from and that nobody changed it: Cosign (signing), Rekor (transparency log), Fulcio (certificate authority). See [Supply Chain Security](/en/supply-chain-security/).
- <span id="sim"></span>**SIM** (Subscriber Identity Module): The card that carries your phone number. An eSIM is the same thing built into the phone.
- <span id="sim-swap"></span>**SIM Swap**: Moving your phone number to a SIM card the attacker controls, to get into your accounts through text message codes.
- <span id="single-point-of-failure"></span>**Single Point of Failure**: The one part that stops the whole system when it breaks.
- <span id="sla"></span>**SLA** (Service Level Agreement): A written promise about how quickly something gets done, such as "critical patches within 48 hours".
- <span id="slopsquatting"></span>**Slopsquatting**: Publishing a malicious package under a name that AI tools tend to invent. Open the package page yourself before you install anything.
- <span id="slsa"></span>**SLSA** (Supply-chain Levels for Software Artifacts): A security framework for the software supply chain. Its build levels run up to 3, each one hardening the build process further. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="smb"></span>**SMB** (Server Message Block): How Windows shares files and printers. WannaCry spread through a flaw in it.
- <span id="smishing"></span>**Smishing**: Phishing by text message. "We couldn't deliver your package, tap here" pulls you to a fake site. Don't tap the short link.
- <span id="sms"></span>**SMS** (Short Message Service): A plain text message, not encrypted. The sender's name can be faked, so "from your bank" proves nothing.
- <span id="smtp"></span>**SMTP** (Simple Mail Transfer Protocol): The rules that carry email from one server to another.
- <span id="snapshot"></span>**Snapshot**: A copy of a disk or virtual server as it was at one moment.
- <span id="sniffing"></span>**Sniffing**: Capturing and reading traffic on a network. With an encrypted connection there's nothing to read.
- <span id="soar"></span>**SOAR** (Security Orchestration, Automation and Response): Tools that automate repetitive steps in incident response. See [Incident Response](/en/incident-response/).
- <span id="soc"></span>**SOC** (Security Operations Center): The security team that watches an organization's systems day and night.
- <span id="social-engineering"></span>**Social Engineering**: Tricking the person instead of the system, using hurry, fear and trust. See [Social Engineering](/en/social-engineering/).
- <span id="build"></span>**Software Build / Build Pipeline**: Turning source code into a program that runs, and the automated steps that do it.
- <span id="spam"></span>**Spam**: Bulk messages sent without permission.
- <span id="spdx-cyclonedx"></span>**SPDX / CycloneDX** (System Package Data Exchange): The two common formats for writing a software bill of materials (SBOM).
- <span id="spear-phishing"></span>**Spear Phishing**: Phishing prepared especially for you. The attacker has done their homework and the message is convincing. Politicians and senior executives are prime targets.
- <span id="special-category-data"></span>**Special Category Data / Special Categories**: Data that could lead to discrimination if it leaked: health, religion, political opinions, fingerprints. The law protects it more strictly.
- <span id="spf"></span>**SPF** (Sender Policy Framework): A DNS record that says "only these servers may send mail for my domain". See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="spiffe"></span>**SPIFFE / SPIRE**: A standard and its open source tool for giving server programs an identity, so that services can recognize each other.
- <span id="spoofing"></span>**Spoofing**: Faking an identity: making a phone number, email address or web address look like someone else's.
- <span id="spyware"></span>**Spyware**: Hidden software that watches your device, records sound and reads your screen. See [Spyware](/en/spyware/).
- <span id="sql"></span>**SQL** (Structured Query Language): The language used to ask a database questions.
- <span id="sql-injection"></span>**SQL Injection**: Breaking into a database by slipping commands into an SQL query through user input. Parameterized queries prevent it. See [Injection Attacks and Defense](/en/injection-attacks/).
- <span id="ss7"></span>**SS7** (Signalling System No. 7): The old system phone networks use to talk to each other. Because of its flaws, text messages can be intercepted.
- <span id="ssd"></span>**SSD / HDD** (Solid-State Drive / Hard Disk Drive): Two kinds of drive. You can wipe an HDD by overwriting it, but not reliably an SSD; for that, use encryption and the maker's own erase tool.
- <span id="sse"></span>**SSE** (Server-Side Encryption): The cloud provider encrypting your file itself as it writes it to disk.
- <span id="ssh"></span>**SSH** (Secure Shell): An encrypted way to connect to a distant server and give it commands.
- <span id="ssid"></span>**SSID**: The visible name of a Wi-Fi network. Hiding it doesn't make you safer; use a strong password instead.
- <span id="sso"></span>**SSO** (Single Sign-On): Signing in once and using many applications. Convenient, but that one account needs very good protection.
- <span id="ssrf"></span>**SSRF** (Server-Side Request Forgery): An outsider can't get past the firewall, but the server is already behind it. So the attacker tricks the server into fetching things for them from the internal network or from cloud metadata services.
- <span id="stack-trace"></span>**Stack Trace**: Detailed output showing where a program was when it failed. Shown to users, it hands clues to attackers.
- <span id="stalkerware"></span>**Stalkerware**: Spyware sold to ordinary people for secretly monitoring someone else's phone, often a partner's. Removing it can alert the person who installed it, so think about your safety first. See [Spyware](/en/spyware/).
- <span id="stalking"></span>**Stalking**: Following, watching or contacting someone again and again so that they feel afraid or can't live in peace. It's a crime in many countries.
- <span id="scc"></span>**Standard Contractual Clauses** (SCCs): Contract terms approved by the authority and signed when personal data is sent abroad.
- <span id="stateless"></span>**Stateless**: The server doesn't remember you; every request proves who you are again. JWTs work this way.
- <span id="stopncii"></span>**StopNCII** (Stop Non-Consensual Intimate Image Abuse): A free service that helps stop intimate images of adults from being shared on participating platforms. The image never leaves your device.
- <span id="xss-types"></span>**Stored XSS / Reflected XSS / DOM-Based XSS**: Stored XSS is saved on the server, reflected XSS arrives in a link, and DOM-based XSS runs only in the browser.
- <span id="stride"></span>**STRIDE**: A threat modeling framework developed by Microsoft. It defines six categories of threat. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="sts"></span>**STS** (Security Token Service): The AWS service that hands out short-lived credentials. If they're stolen, they soon stop working.
- <span id="subdomain"></span>**Subdomain / Subdomain Takeover**: A part added in front of a domain name, such as `mail.example.com`. An attacker may be able to claim one you've forgotten (a subdomain takeover).
- <span id="subnet"></span>**Subnet**: One section of a larger network. The database goes in a section closed to the outside.
- <span id="suid"></span>**SUID** (Set User ID): A Linux permission that runs a program with its owner's rights. Given wrongly, it leads to elevation of privilege.
- <span id="supply-chain-attack"></span>**Supply Chain Attack**: Attacking an organization through one of its suppliers or third-party services instead of directly.
- <span id="svg"></span>**SVG** (Scalable Vector Graphics): An image format that can also carry code, which is why an uploaded SVG can't be trusted like a photo.
- <span id="swot"></span>**SWOT** (Strengths, Weaknesses, Opportunities, Threats): A one-page table of strengths, weaknesses, opportunities and threats.
- <span id="symmetric-encryption"></span>**Symmetric Encryption / Asymmetric Encryption**: With symmetric encryption, the same key locks and unlocks, and it's fast. With asymmetric encryption there are two: the public key locks, the private key unlocks.
- <span id="sysdiagnose"></span>**sysdiagnose**: The iPhone's detailed system log. Experts look here for traces of spyware.
- <span id="system-prompt"></span>**System Prompt**: The instructions a developer gives an AI model at the start. It can leak, so never put secrets in it.

{{< /accordion >}}

{{< accordion question="T" id="letter-t" >}}

- <span id="tabletop-exercise"></span>**Tabletop Exercise**: A drill in which the incident response team talks through a scenario. At least 2 a year are recommended. See [Incident Response](/en/incident-response/).
- <span id="tailgating"></span>**Tailgating**: An unauthorized person slipping through a secure door right behind you.
- <span id="tails"></span>**Tails**: An operating system that runs from a USB stick and is designed to leave no trace on the computer. A tool for journalists and activists at high risk.
- <span id="take-it-down"></span>**Take It Down**: A free NCMEC service for intimate images taken when the person was under 18. The image never leaves the device.
- <span id="tampering"></span>**Tampering**: Unauthorized changes to data. One of the STRIDE threat categories.
- <span id="tde"></span>**TDE** (Transparent Data Encryption): A feature that automatically encrypts database files on the disk.
- <span id="telnet"></span>**Telnet**: An old, unencrypted way of connecting to devices remotely. SSH has replaced it.
- <span id="template-engine"></span>**Template Engine**: A tool that builds pages by filling data into a ready-made mold. Most defuse the incoming data automatically.
- <span id="tenant"></span>**Tenant**: Your own section of a shared cloud service.
- <span id="terraform"></span>**Terraform**: A tool for describing and building cloud infrastructure as code.
- <span id="library"></span>**Third-Party Library / Software Library**: Ready-made code by someone else that you add to your program. If it has a hole, so do you.
- <span id="third-party"></span>**Third Party / Third-Party**: Another company or piece of software, beyond you and the service you're using.
- <span id="threat-actor"></span>**Threat Actor**: A person or group that could harm you: a scammer, a rival, an angry acquaintance, a state.
- <span id="threat-intelligence"></span>**Threat Intelligence**: Up-to-date knowledge about who is attacking and how, so you can put your defenses in the right place.
- <span id="threat-model"></span>**Threat Model**: The answer to four questions: what do you want to protect, who might come after it, how could they do it, and what happens if they succeed? See [Personal Threat Modeling](/en/personal-threat-modeling/).
- <span id="threat-tree"></span>**Threat Tree**: A way of modeling threats at a strategic level, built around the question "what could happen?" See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="timeout"></span>**Timeout**: A connection or session closing by itself after a set time without activity.
- <span id="timing-attack"></span>**Timing Attack**: Extracting secrets by measuring how long an operation takes. For example, the time a password comparison takes can reveal how many characters are right. Constant-time comparison prevents it.
- <span id="tls-certificate"></span>**TLS Certificate**: The digital document that proves a site controls its address and lets the connection be encrypted. Fake sites can have one too, so still read the address.
- <span id="tls-rpt"></span>**TLS-RPT** (TLS Reporting): Reports that tell the owner of a domain when an email couldn't be delivered over an encrypted connection. Used together with MTA-STS.
- <span id="token"></span>**Token**: A digital ticket proving you've signed in. In AI, it's one of the small pieces text is processed in.
- <span id="tor"></span>**Tor**: A network and browser that hide who you are by passing your traffic through several computers around the world. It's slow, and best kept for special cases such as protecting a source.
- <span id="bridge"></span>**Tor Bridge**: A way into the Tor network whose address isn't on the public list, for places where Tor is blocked.
- <span id="totp"></span>**TOTP** (Time-based One-Time Password): The code, usually 6 digits, that apps such as Google Authenticator generate. It changes every 30 seconds.
- <span id="tpm"></span>**TPM** (Trusted Platform Module): A special chip in a computer that keeps encryption keys safe. BitLocker and Windows Hello use it.
- <span id="trade-secret"></span>**Trade Secret**: Confidential information that gives a company an edge because its rivals don't have it.
- <span id="trojan"></span>**Trojan**: Software that looks useful but carries something harmful inside. It comes dressed up as a "free game", "video downloader" or "speed booster".
- <span id="troll"></span>**Troll**: Someone who picks fights and provokes people online on purpose. Don't reply; it feeds them.
- <span id="trust-boundary"></span>**Trust Boundary**: The line where data passes between a place you trust and one you don't. That's where you check it.
- <span id="ttp"></span>**TTP** (Tactics, Techniques and Procedures): The way an attacker works. Like a fingerprint, it can give away who they are.
- <span id="txt"></span>**TXT Record**: A line of text in a domain's DNS settings. SPF, DKIM and DMARC live here.
- <span id="typosquatting"></span>**Typosquatting**: Registering names that look like popular ones and waiting for typing mistakes. In code, that means fake packages such as `request` instead of `requests`; on the web, lookalike domains. See [Supply Chain Security](/en/supply-chain-security/).

{{< /accordion >}}

{{< accordion question="U" id="letter-u" >}}

- <span id="ueba"></span>**UEBA** (User and Entity Behavior Analytics): Monitoring that spots unusual behavior, such as an account downloading thousands of files at 3 a.m.
- <span id="deposit"></span>**Upfront Deposit**: Money paid in advance for a purchase or rental. Don't send one for something you haven't seen.
- <span id="upnp"></span>**UPnP** (Universal Plug and Play): A feature that lets devices at home open doors in your router by themselves. Turn it off if you don't need it.
- <span id="url"></span>**URL** (Uniform Resource Locator): The full address of a web page. It's the thing to check before you click a link.
- <span id="usb"></span>**USB** (Universal Serial Bus): The common way to connect devices by cable. Don't plug in a USB stick you found on the ground.
- <span id="uuid"></span>**UUID** (Universally Unique Identifier): A long random number that is very hard to guess. It doesn't replace an access check.

{{< /accordion >}}

{{< accordion question="V" id="letter-v" >}}

- <span id="vault"></span>**Vault**: A system that stores secrets (API keys, passwords, encryption keys) centrally and securely. HashiCorp Vault is the best-known example. Applications fetch keys from it when needed instead of carrying them in code.
- <span id="verbis"></span>**VERBIS**: Turkey's public registry of data controllers. Under KVKK, controllers must register before they start processing personal data, unless they are exempt. The GDPR has no equivalent general registry; it asks organizations to keep internal records of processing instead.
- <span id="tag"></span>**Version Tag / Release Tag**: A name given to a version of code or an image. It can be moved to point at different code, so it's no guarantee on its own.
- <span id="virtual-machine"></span>**Virtual Machine**: A separate computer that runs as software inside yours. It's useful for keeping suspicious files apart.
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
- <span id="webhook"></span>**Webhook**: A message one system sends to your address by itself when something happens. If you don't check its signature, you'll accept fake ones too.
- <span id="webview"></span>**WebView**: A small browser window inside an app. Set up badly, it can open a door to the app's data.
- <span id="wep"></span>**WEP** (Wired Equivalent Privacy): Old Wi-Fi encryption that can be cracked in minutes. Your router should use WPA2 or WPA3.
- <span id="wet-signature"></span>**Wet Signature**: A signature made by hand on paper.
- <span id="whaling"></span>**Whaling**: Spear phishing aimed at the biggest targets: CEOs, ministers, senior executives. More convincing, and more damaging.
- <span id="wildcard"></span>**Wildcard**: The asterisk (*) that means "everything". Used in permissions, it opens more doors than it should.
- <span id="wireguard"></span>**WireGuard / OpenVPN**: Two widely used open source ways of making a VPN connection.
- <span id="wmi"></span>**WMI / PowerShell** (Windows Management Instrumentation): Windows' built-in management tools. Attackers can use them to work without installing anything new.
- <span id="worm"></span>**Worm**: Malware that copies itself to other devices on the network without anyone clicking anything.
- <span id="wpa"></span>**WPA2 / WPA3**: The encryption standards for Wi-Fi. Make sure your router uses one of them; the old WEP can be cracked in minutes.
- <span id="wps"></span>**WPS** (Wi-Fi Protected Setup): A feature for connecting to a router quickly with a button or PIN. The PIN method is easy to break; turn WPS off in your router settings.
- <span id="write-blocker"></span>**Write Blocker**: A device that stops anything being written to a drive under examination. It helps prove the evidence wasn't altered.

{{< /accordion >}}

{{< accordion question="X" id="letter-x" >}}

- <span id="xprotect"></span>**XProtect / Play Protect**: The malware scanning built into macOS and Android.
- <span id="xss"></span>**XSS** (Cross-Site Scripting): Injecting JavaScript into a web page. The user's browser takes the code for part of the page and runs it, which can expose cookies and hand over the session. See [Injection Attacks and Defense](/en/injection-attacks/).
- <span id="xxe"></span>**XXE** (XML External Entity): Making an XML document say "read that file as well" to steal files from a server. Switching off DTDs in the parser prevents it.

{{< /accordion >}}

{{< accordion question="Z" id="letter-z" >}}

- <span id="zero-click"></span>**Zero-Click**: An attack that infects a device without the user doing anything at all.
- <span id="zero-day"></span>**Zero-Day**: A vulnerability the vendor doesn't know about yet, or hasn't yet patched.
- <span id="zero-trust"></span>**Zero Trust**: The idea of "never trust, always verify". The old way was one strong gate (firewall, VPN), and whoever got in was trusted. Here everyone is checked at every door, every time. The reference standard is NIST SP 800-207. See [Zero Trust Architecture](/en/zero-trust-architecture/).
- <span id="zip-bomb"></span>**Zip Bomb**: An archive that looks small but fills the disk when you unpack it.
- <span id="zip-slip"></span>**Zip Slip**: Putting `../` in a file name inside an archive so that the file lands outside the target folder.
- <span id="ztna"></span>**ZTNA** (Zero Trust Network Access): The modern replacement for VPN access: you reach individual applications instead of the whole network. Examples: Cloudflare Access, Zscaler, Netskope.

{{< /accordion >}}

## Related Chapters

- [Core Concepts](/en/core-concepts/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Social Engineering](/en/social-engineering/)
