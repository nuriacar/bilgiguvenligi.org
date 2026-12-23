---
title: 'Glossary'
description: 'A glossary of digital security terms in plain English'
slug: 'glossary'
hero: '/img/hero/sozluk.webp'
---

**Rule of thumb:** Never be embarrassed about not knowing a term. Knowing what you don't know is the first step to security.

{{< alert level="info" >}}
This glossary briefly explains the terms you will meet in this guide, mostly in a sentence or two. For more, see the chapter linked in the entry.
{{< /alert >}}

{{< accordion question="Numbers" id="letter-numbers" >}}

- <span id="2fa"></span>**2FA** (Two-Factor Authentication): A second step when you sign in. On top of your password, you prove who you are with something else, such as a code from an app or a security key.
- <span id="3-2-1"></span>**3-2-1 Backup Rule**: The golden rule of backups: 3 copies, on 2 different media, with 1 copy in another location. Ransomware encrypts your live data and any backup on the same network; the off-site copy is your last line of defense.

{{< /accordion >}}

{{< accordion question="A" id="letter-a" >}}

- <span id="adware"></span>**Adware**: Software that keeps showing you ads, redirects your browser and slows down your device. It looks like a mere nuisance, but its real business is often tracking you and collecting your data.
- <span id="apk"></span>**APK** (Android Package): The installation file of an Android app. An APK downloaded from outside Google Play has not been through the store's review, which makes it a common way to spread malware.
- <span id="apt"></span>**APT** (Advanced Persistent Threat): A skilled, well-resourced attacker who targets a specific victim and stays inside the system for a long time. Often linked to states.
- <span id="attack-tree"></span>**Attack Tree**: A way of modeling attack scenarios as a tree, with the attacker's goal at the top and the ways to reach it as branches. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="attack-vector"></span>**Attack Vector**: The path or method an attacker uses to reach a target: an email, a USB stick, a website and so on.

{{< /accordion >}}

{{< accordion question="B" id="letter-b" >}}

- <span id="badusb"></span>**BadUSB**: A device that looks like an ordinary USB stick but behaves like a keyboard once plugged in. It can plant malware on your computer within seconds. Never plug in a USB stick you found.
- <span id="baiting"></span>**Baiting**: Luring a victim with a reward or a file that sparks curiosity. One of the methods of [Social Engineering](/en/social-engineering/).
- <span id="bec"></span>**BEC** (Business Email Compromise): Fraud through corporate email. The attacker poses as a CEO, CFO or supplier to get money transferred. Losses reported to the FBI in 2023 came to 2.9 billion dollars. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="bimi"></span>**BIMI** (Brand Indicators for Message Identification): A standard that shows a brand's logo next to emails that pass DMARC. It only works once the domain enforces its DMARC policy.
- <span id="biometrics"></span>**Biometrics**: Proving who you are with a physical trait such as your fingerprint or face. Convenient, but someone could hold your phone up to your face while you sleep; use it together with a strong passcode.
- <span id="bot"></span>**Bot**: Automated software. On social media, bots pose as people and create fake engagement for manipulation, propaganda and spam. See [Bot Accounts](/en/bot-accounts/).
- <span id="brute-force"></span>**Brute Force**: Trying every possible combination automatically until the password is found. A short password can fall within minutes; a random one of 12 or more characters is a very different challenge.
- <span id="byod"></span>**BYOD** (Bring Your Own Device): Employees using their personal devices for work. It needs clear rules and careful management.

{{< /accordion >}}

{{< accordion question="C" id="letter-c" >}}

- <span id="cert-csirt"></span>**CERT / CSIRT** (Computer Emergency Response Team / Computer Security Incident Response Team): A team that handles security incidents and publishes warnings. Many countries have a national one, and large organizations often have their own.
- <span id="certificate-pinning"></span>**Certificate Pinning**: Making a mobile app accept only specific certificates, which blocks man-in-the-middle attacks. See [Mobile App Security](/en/mobile-app-security/).
- <span id="cia"></span>**CIA** (Confidentiality, Integrity, Availability): The three basic principles of information security. Nothing to do with the intelligence agency.
- <span id="ci-cd"></span>**CI/CD** (Continuous Integration / Continuous Deployment): The automated pipeline that tests and ships code, from the moment it is written until it reaches production.
- <span id="cloud-misconfiguration"></span>**Cloud Misconfiguration**: Cloud resources set up the wrong way. Public storage buckets, overly broad access policies and open management ports are the classic examples. A significant share of cloud security incidents starts with this kind of customer error. See [Cloud Security](/en/cloud-security/).
- <span id="code-review"></span>**Code Review**: Another developer checking code, here with an eye on security. Automated tools (SAST) catch many mistakes, but errors in business logic usually need a human eye.
- <span id="cookie"></span>**Cookie**: A small file that sites leave in your browser to recognize you. If a sign-in cookie is stolen, someone can enter your account without your password. Block third-party cookies.
- <span id="cors"></span>**CORS** (Cross-Origin Resource Sharing): The browser mechanism that lets a web page read responses from an API on another domain. Configured badly, it lets an attacker's site read your users' data.
- <span id="credential-stuffing"></span>**Credential Stuffing**: Taking lists of leaked passwords and trying them automatically on other sites. If you reuse a password, one leak can open all your accounts within seconds.
- <span id="cryptocurrency"></span>**Cryptocurrency**: Digital money, such as Bitcoin, that moves without a bank. Payments generally can't be reversed, which is why ransomware gangs and scammers ask for it. Never believe anyone who says "send me Bitcoin and I'll double it".
- <span id="cryptography"></span>**Cryptography**: The science of encryption. It makes data unreadable so that only the right person can open it.
- <span id="csp"></span>**CSP** (Content Security Policy): An HTTP header that tells the browser which sources it may load content from. It limits the damage of XSS attacks.
- <span id="cspm"></span>**CSPM** (Cloud Security Posture Management): A tool that continuously scans your cloud accounts and reports misconfigurations. Examples: Prowler, ScoutSuite, Wiz.
- <span id="csrf"></span>**CSRF** (Cross-Site Request Forgery): An attack that makes a user's browser send a request to your site without the user knowing. CSRF tokens and SameSite cookies prevent it.

{{< /accordion >}}

{{< accordion question="D" id="letter-d" >}}

- <span id="dast"></span>**DAST** (Dynamic Application Security Testing): Testing a running application from the outside for vulnerabilities. It needs no source code; it sends HTTP requests to the application.
- <span id="data-breach"></span>**Data Breach**: Personal data being lost, exposed or accessed without authorization. Under the GDPR, an organization must notify its data protection authority within 72 hours of becoming aware, unless a risk to people is unlikely, and must tell the people affected without undue delay if the risk is high. Under Turkey's KVKK, it must notify the Board within 72 hours and the people affected as soon as reasonably possible.
- <span id="data-broker"></span>**Data Broker**: A company that gathers data about people and sells it. Firms you have never heard of trade your profile. In many places you can ask them to stop or to delete your data.
- <span id="data-controller"></span>**Data Controller**: The person or organization that decides why and how personal data is processed. Both the GDPR and KVKK place most duties on the controller.
- <span id="data-minimization"></span>**Data Minimization**: The principle of collecting as little personal data as possible, and only what the purpose requires.
- <span id="data-processor"></span>**Data Processor**: A company that processes personal data on behalf of a controller and on its instructions, such as a payroll service or a hosting provider.
- <span id="ddos"></span>**DDoS** (Distributed Denial of Service): Bringing a site down with traffic sent from thousands of devices at once.
- <span id="deepfake"></span>**Deepfake**: Fake video, images or audio made with artificial intelligence that imitate a person's face or voice. See [Deepfakes](/en/deepfakes/).
- <span id="dependency-confusion"></span>**Dependency Confusion**: Exploiting a name clash between public and private packages. The attacker publishes a higher version under the same name in a public registry, and your build pulls in the malicious code. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="deserialization"></span>**Deserialization**: Turning stored data back into an object. Doing this with untrusted data (Python pickle, PHP unserialize, Java ObjectInputStream) can lead to remote code execution. JSON with schema validation is the safer alternative.
- <span id="devsecops"></span>**DevSecOps**: An approach that brings development (Dev), security (Sec) and operations (Ops) together, so that security tests run automatically from writing code to production.
- <span id="dfd"></span>**DFD** (Data Flow Diagram): A diagram that shows how data moves through a system. The basic tool of threat modeling.
- <span id="digital-footprint"></span>**Digital Footprint**: The sum of the traces you leave online with every click, search and page visit. Together they form a digital copy of you, so leave them deliberately.
- <span id="dkim"></span>**DKIM** (DomainKeys Identified Mail): A standard that adds a cryptographic signature to email. The recipient checks it against a public key published in DNS. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="dlp"></span>**DLP** (Data Loss Prevention): Technology that stops sensitive data from being copied or sent out of an organization without authorization.
- <span id="dmarc"></span>**DMARC** (Domain-based Message Authentication, Reporting and Conformance): An email policy layer built on SPF and DKIM. It answers the question "what should we do with mail that fails the check?" (none, quarantine or reject).
- <span id="dns"></span>**DNS** (Domain Name System): The internet's phone book. It turns web addresses into IP addresses.
- <span id="docker"></span>**Docker**: A platform that packages an application with everything it needs into a container that runs anywhere. Configured badly, it widens your attack surface.
- <span id="domain-name"></span>**Domain Name**: The address of a website, such as example.com. Lookalike addresses are the most common phishing trick; check the address letter by letter before you sign in.
- <span id="doxxing"></span>**Doxxing**: Publishing someone's private details (address, phone number, photos) online for revenge or to set a mob on them. Women, dissidents and journalists are frequent targets.
- <span id="dpia"></span>**DPIA** (Data Protection Impact Assessment): A written assessment the GDPR requires before processing that is likely to put people's rights at high risk.
- <span id="dpo"></span>**DPO** (Data Protection Officer): The person who advises an organization on data protection and monitors compliance. The GDPR makes the role mandatory for public bodies and for organizations whose core activities involve large-scale monitoring or large-scale use of sensitive data.
- <span id="dread"></span>**DREAD**: A model that scores threats by damage, reproducibility, exploitability, affected users and discoverability. Microsoft, where it began, no longer uses it; don't rely on it alone.
- <span id="dumpster-diving"></span>**Dumpster Diving**: Collecting information from documents, disks or notes thrown in the trash. Destroy documents before you throw them away.

{{< /accordion >}}

{{< accordion question="E" id="letter-e" >}}

- <span id="eavesdropping"></span>**Eavesdropping**: Gathering information by listening in on network traffic or on a physical space.
- <span id="edr"></span>**EDR** (Endpoint Detection and Response): Security technology that detects and responds to threats on devices in real time.
- <span id="elevation-of-privilege"></span>**Elevation of Privilege**: An ordinary user gaining higher permissions than they should have. One of the STRIDE threat categories.
- <span id="end-to-end-encryption"></span>**End-to-End Encryption**: Encryption that lets only you and the recipient read a message. The server in between, and the company that runs it, cannot. It is the default in Signal; in Telegram you only get it in a "Secret Chat".
- <span id="evil-twin"></span>**Evil Twin**: A fake Wi-Fi network with the same name as the one in your cafe or hotel. Pick the wrong one and all your traffic passes through the attacker. Keep your VPN on.
- <span id="exif"></span>**EXIF** (Exchangeable Image File Format): Hidden data inside a photo file. It can carry the location, the time and the device used.
- <span id="exploit"></span>**Exploit**: A method or piece of code that uses a vulnerability to break into a system. It can be used again and again until the hole is patched.

{{< /accordion >}}

{{< accordion question="F" id="letter-f" >}}

- <span id="fernet"></span>**Fernet**: An encryption tool in Python's cryptography library, using AES-128-CBC + HMAC-SHA256. It handles key generation and IVs for you.
- <span id="firewall"></span>**Firewall**: A defense tool that filters network traffic and blocks unauthorized connections. Make sure it is on in both your router and your computer.
- <span id="firmware"></span>**Firmware**: The built-in software of devices such as routers and cameras. If you don't update it, known holes stay open to attackers.
- <span id="fuzzing"></span>**Fuzzing**: A testing technique that feeds a program random or semi-random data to trigger crashes and unexpected behavior. An automated way to find vulnerabilities.

{{< /accordion >}}

{{< accordion question="G" id="letter-g" >}}

- <span id="gdpr"></span>**GDPR** (General Data Protection Regulation): The European Union's data protection law. It can also bind organizations outside the EU if they offer goods or services to people in the EU or monitor their behavior there.
- <span id="gps-tracking"></span>**GPS Tracking**: Taking location data from a device and using it to follow someone. Check which apps have access to your location.

{{< /accordion >}}

{{< accordion question="H" id="letter-h" >}}

- <span id="hallucination"></span>**Hallucination**: An LLM producing false information with full confidence. A real risk in areas such as law, health and finance. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="hash"></span>**Hash**: A one-way fingerprint made by running a password or other data through a mathematical function. A site can't read your password back from it, but the hash of a weak password can be cracked within seconds.
- <span id="https"></span>**HTTPS / TLS / SSL**: The protocols that encrypt the connection between you and a site. If the address doesn't start with `https://`, or the browser says "Not secure", never enter bank, card or sign-in details. HTTPS does not prove that a site is genuine, so check the address too.
- <span id="hybrid-warfare"></span>**Hybrid Warfare**: War waged with disinformation, cyberattacks and manipulation alongside or instead of tanks. It targets your mind rather than the battlefield.

{{< /accordion >}}

{{< accordion question="I" id="letter-i" >}}

- <span id="iam"></span>**IAM** (Identity and Access Management): Managing who can do what, especially in the cloud: AWS IAM, Azure RBAC, Google Cloud IAM. Least privilege is the key principle. See [Cloud Security](/en/cloud-security/).
- <span id="ids-ips"></span>**IDS/IPS** (Intrusion Detection/Prevention System): Systems that watch network traffic to detect (IDS) or block (IPS) attacks.
- <span id="imsi-catcher"></span>**IMSI Catcher**: A fake cell tower that pulls in your phone to track its location and, in some cases, intercept calls and texts. Also known as a "Stingray".
- <span id="incident-response"></span>**Incident Response**: The planned process that follows a security incident: detect, contain, recover and learn. See [Incident Response](/en/incident-response/).
- <span id="information-disclosure"></span>**Information Disclosure**: Information leaking to people who are not authorized to see it. One of the STRIDE threat categories.
- <span id="insider-threat"></span>**Insider Threat**: A threat from inside the organization: a malicious or careless employee, contractor or former staff member with access to its data.
- <span id="iot"></span>**IoT** (Internet of Things): Smart devices connected to the internet, such as cameras, light bulbs and thermostats. Their security is often weak. Put them on your guest network so that a hacked bulb can't reach everything else.
- <span id="ip-address"></span>**IP Address**: The address of your connection on the internet. Every site you visit sees one. A VPN can hide yours.
- <span id="ir-playbook"></span>**IR Playbook**: A step-by-step script for a type of incident, such as ransomware, a data leak or DDoS. See [Incident Response](/en/incident-response/).

{{< /accordion >}}

{{< accordion question="J" id="letter-j" >}}

- <span id="jailbreak"></span>**Jailbreak**: Removing a phone's built-in security restrictions. Attackers do it to dig in on a device. Don't do it to your own phone either; it brings its defenses down.
- <span id="jailbreak-llm"></span>**Jailbreak (LLM)**: Getting past an LLM's safety guardrails. Prompts such as "DAN" talk the model into producing harmful content. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="jwt"></span>**JWT** (JSON Web Token): A digitally signed token that carries session information as JSON and goes from browser to server with each request. The payload is Base64-encoded, not encrypted; never put sensitive data in it.

{{< /accordion >}}

{{< accordion question="K" id="letter-k" >}}

- <span id="keylogger"></span>**Keylogger**: Software that secretly records every key you press and sends it to the attacker. However long your password is, it is stolen key by key, and an on-screen keyboard may not save you.
- <span id="kill-switch"></span>**Kill Switch**: A VPN feature that cuts your internet access the moment the VPN drops. Without it, you may carry on unprotected without noticing.
- <span id="kpi"></span>**KPI** (Key Performance Indicator): A metric that shows whether you are reaching your goals.
- <span id="kri"></span>**KRI** (Key Risk Indicator): A metric that warns you in advance that a risk is becoming more likely.
- <span id="kvkk"></span>**KVKK**: Turkey's Personal Data Protection Law (Law No. 6698), also used as the name of the authority that enforces it. It resembles the GDPR, but it is a separate law with its own rules and deadlines.

{{< /accordion >}}

{{< accordion question="L" id="letter-l" >}}

- <span id="least-privilege"></span>**Least Privilege**: Giving a user or system only the minimum permissions needed to do the job.
- <span id="llm"></span>**LLM** (Large Language Model): The technology behind ChatGPT, Claude and Gemini. It brings new security risks such as prompt injection, hallucination and data leaks. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="lockdown-mode"></span>**Lockdown Mode**: An iPhone security mode for people at high risk that switches off or limits some features to leave attackers fewer openings. On Android 16 and later, look for Advanced Protection.
- <span id="lotl"></span>**LotL** (Living off the Land): An attack that uses legitimate tools already on the system (PowerShell, WMI, BitLocker and so on) instead of downloading malware.

{{< /accordion >}}

{{< accordion question="M" id="letter-m" >}}

- <span id="mac-address"></span>**MAC Address**: The network ID of your device's hardware. Don't rely on MAC filtering in your router, because the address is easy to fake. Your real protection is a strong password with WPA2 or WPA3.
- <span id="malware"></span>**Malware**: The umbrella term for all software written to do harm: viruses, trojans, ransomware, spyware and more.
- <span id="man-in-the-middle"></span>**Man-in-the-Middle**: An attack in which someone gets between two parties to read or change what they send each other.
- <span id="mass-assignment"></span>**Mass Assignment**: Frameworks automatically copying form data into a model. If an attacker adds `is_admin=true` to the form, they become an admin. An allowlist or DTO prevents it. See [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/).
- <span id="mdm"></span>**MDM** (Mobile Device Management): A system for managing an organization's mobile devices under its security policies.
- <span id="metadata"></span>**Metadata**: Data about data, such as when a file was created, by whom and where. For messages: who talked to whom, and when.
- <span id="mfa"></span>**MFA** (Multi-Factor Authentication): Proving who you are with two or more different kinds of evidence: something you know, something you have, something you are. 2FA is MFA with exactly two.
- <span id="model-poisoning"></span>**Model Poisoning**: Manipulating an LLM's training data so that the model gives bad output for certain inputs. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="mta-sts"></span>**MTA-STS** (MTA Strict Transport Security): A standard that requires TLS when email travels between servers. It protects against downgrade attacks. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="mttd"></span>**MTTD** (Mean Time to Detect): The average time between a break-in and its detection. A good target: under 24 hours.
- <span id="mttr"></span>**MTTR** (Mean Time to Respond): The average time between detection and containment. A good target: under 1 hour.
- <span id="mvt"></span>**MVT** (Mobile Verification Toolkit): An open-source tool from Amnesty International that looks for traces of Pegasus and similar spyware, for example in a phone backup. Have an expert you trust run it.

{{< /accordion >}}

{{< accordion question="N" id="letter-n" >}}

- <span id="nonce"></span>**Nonce**: A number used only once per encryption operation. If a nonce is repeated in AES-GCM, the protection collapses.

{{< /accordion >}}

{{< accordion question="O" id="letter-o" >}}

- <span id="oauth"></span>**OAuth 2.0**: An authorization protocol that lets one app act on your behalf in another. It is what stands behind "Allow this app to post for you?"
- <span id="oidc"></span>**OIDC** (OpenID Connect): An identity layer built on top of OAuth 2.0. It answers the question "is this person really who they claim to be?"
- <span id="owasp"></span>**OWASP** (Open Worldwide Application Security Project): A nonprofit community that publishes open security standards, guides and tools for applications.

{{< /accordion >}}

{{< accordion question="P" id="letter-p" >}}

- <span id="parameterized-query"></span>**Parameterized Query**: A way of querying a database that prevents SQL injection. It keeps data separate from the SQL command, so user input is never read as code.
- <span id="passkey"></span>**Passkey**: A cryptographic replacement for passwords. The private key stays with you, unlocked by your face, fingerprint or PIN; the site only holds the public key. It resists phishing because it won't work on a fake site. See [Authentication and Session Management](/en/authentication-and-sessions/).
- <span id="pasta"></span>**PASTA** (Process for Attack Simulation and Threat Analysis): A seven-step, risk-centered threat modeling framework. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="path-traversal"></span>**Path Traversal**: Reaching forbidden folders with paths such as `../../etc/passwd`. Validating file names and resolving paths prevents it.
- <span id="pegasus"></span>**Pegasus**: Commercial spyware developed by NSO Group. It can infect a phone without a single tap. See [Spyware](/en/spyware/).
- <span id="penetration-test"></span>**Penetration Test** (pentest): A simulated attack carried out by ethical hackers to find a system's weak points. It proves which vulnerabilities can really be exploited.
- <span id="pharming"></span>**Pharming**: A sneaky relative of phishing: you type the right address and still land on a fake site, because the DNS settings have been tampered with. Never ignore your browser's HTTPS warnings.
- <span id="phishing"></span>**Phishing**: Tricking you with a fake message or website to steal your information. It abuses your trust. See [Social Engineering](/en/social-engineering/).
- <span id="pkce"></span>**PKCE** (Proof Key for Code Exchange): A protocol that makes OAuth 2.0 safer for mobile and single-page apps. It creates a one-time verification value for each request, so a stolen authorization code is useless by itself.
- <span id="pretexting"></span>**Pretexting**: A social engineering method in which the attacker makes up a story first, wins your trust and then takes the information.
- <span id="profiling"></span>**Profiling**: Building a picture of your personality, habits and preferences from your digital traces. That picture is then used to aim ads, fake news or phishing at you.
- <span id="prompt-injection"></span>**Prompt Injection**: Slipping commands into an LLM, the AI counterpart of SQL injection. The most dangerous kind is indirect: instructions hidden in the data the model reads. See [LLM and AI Security](/en/llm-and-ai-security/).

{{< /accordion >}}

{{< accordion question="Q" id="letter-q" >}}

- <span id="quid-pro-quo"></span>**Quid Pro Quo**: An attacker offering a service or favor and asking for information in return. A form of [Social Engineering](/en/social-engineering/).

{{< /accordion >}}

{{< accordion question="R" id="letter-r" >}}

- <span id="race-condition"></span>**Race Condition**: A flaw that appears when two operations use the same resource at the same time. For example, a rate limit counter can be bypassed if it isn't locked across processes.
- <span id="rag"></span>**RAG** (Retrieval-Augmented Generation): Having an LLM answer with documents fetched from an external knowledge base. Mind the access rights: users must not see documents they aren't allowed to open. See [LLM and AI Security](/en/llm-and-ai-security/).
- <span id="ransomware"></span>**Ransomware**: Malware that encrypts your files and demands money. Don't pay; restore from a backup. See [Viruses and Malware](/en/viruses-and-malware/).
- <span id="rate-limiting"></span>**Rate Limiting**: Capping how many requests a user can make in a given time. A first line of defense against brute force attacks and abuse.
- <span id="rbac"></span>**RBAC** (Role-Based Access Control): Managing user permissions through roles rather than person by person.
- <span id="red-team"></span>**Red Team**: A team that behaves like a real attacker and tries to break in. Unlike an automated scan, it improvises and uses real attack techniques.
- <span id="repudiation"></span>**Repudiation**: Being able to deny an action later because there is no reliable trace of it. One of the STRIDE threat categories.
- <span id="risk"></span>**Risk**: The combination of how likely an event is and how much harm it would do. See [Risk Fundamentals](/en/risk-fundamentals/).
- <span id="rootkit"></span>**Rootkit**: Malware that settles deep in the operating system and hides from antivirus software. It is very hard to detect.
- <span id="router"></span>**Router**: The device that brings the internet into your home. If its factory password is still "admin/admin", an attacker can take over your whole network without cracking anything.

{{< /accordion >}}

{{< accordion question="S" id="letter-s" >}}

- <span id="salt"></span>**Salt**: A random value, unique to each user, that is added before a password is hashed. The same password then gives a different hash for each user, which defeats rainbow table attacks.
- <span id="sandbox"></span>**Sandbox**: A safe, isolated environment for running a suspicious file. It is built to keep a harmful file away from your real system.
- <span id="sast"></span>**SAST** (Static Application Security Testing): Security testing that analyzes source code without running it, looking for known vulnerability patterns.
- <span id="sbom"></span>**SBOM** (Software Bill of Materials): The "ingredients label" of software: which dependency, which version, which license. When something like Log4Shell appears, you know at once which systems are affected. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="sca"></span>**SCA** (Software Composition Analysis): Scanning the third-party libraries in your project for known vulnerabilities.
- <span id="scareware"></span>**Scareware**: Fake warnings that frighten you into buying or installing software you don't need.
- <span id="sdl"></span>**SDL** (Security Development Lifecycle): A framework developed by Microsoft that builds security into software development.
- <span id="sdlc"></span>**SDLC** (Software Development Life Cycle): All the stages software goes through, from requirements to maintenance.
- <span id="secrets-management"></span>**Secrets Management**: Storing and managing API keys, passwords and encryption keys securely instead of writing them into code, with tools such as Vault or a KMS. See [Cryptography and Secrets Management](/en/cryptography-and-secrets/).
- <span id="sender-reputation"></span>**Sender Reputation**: The trust score that mail providers keep for an IP address or domain that sends email. With a low score, your mail lands in spam. See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="sextortion"></span>**Sextortion**: Blackmail that threatens to publish intimate images, real or fake. Don't pay, save the evidence and get help. See [Threats and Blackmail](/en/threats-and-blackmail/).
- <span id="shadow-it"></span>**Shadow IT**: Software, services and devices that employees use without the IT department knowing. See [Shadow IT](/en/shadow-it/).
- <span id="shared-responsibility"></span>**Shared Responsibility Model**: The split of duties between a cloud provider and its customer. The provider secures the cloud infrastructure; the customer secures what they put on it. See [Cloud Security](/en/cloud-security/).
- <span id="shift-left"></span>**Shift-Left**: Moving security to the very start of the process, into design and development. The earlier you catch a mistake, the cheaper it is to fix.
- <span id="shoulder-surfing"></span>**Shoulder Surfing**: Stealing a password or PIN by looking over your shoulder. Take care in public places.
- <span id="siem"></span>**SIEM** (Security Information and Event Management): A system that collects and analyzes logs from all your systems in one place.
- <span id="sigstore"></span>**Sigstore**: A modern toolset for signing software artifacts: Cosign (signing), Rekor (transparency log), Fulcio (certificate authority). See [Supply Chain Security](/en/supply-chain-security/).
- <span id="sim-swap"></span>**SIM Swap**: Moving your phone number to a SIM card the attacker controls, to get into your accounts through text message codes.
- <span id="slsa"></span>**SLSA** (Supply-chain Levels for Software Artifacts): A security framework for the software supply chain. Its build levels run up to 3, each one hardening the build process further. See [Supply Chain Security](/en/supply-chain-security/).
- <span id="smishing"></span>**Smishing**: Phishing by text message. "We couldn't deliver your package, tap here" pulls you to a fake site. Don't tap the short link.
- <span id="soar"></span>**SOAR** (Security Orchestration, Automation and Response): Tools that automate repetitive steps in incident response. See [Incident Response](/en/incident-response/).
- <span id="spear-phishing"></span>**Spear Phishing**: Phishing prepared especially for you. The attacker has done their homework and the message is convincing. Politicians and senior executives are prime targets.
- <span id="spf"></span>**SPF** (Sender Policy Framework): A DNS record that says "only these servers may send mail for my domain". See [Email Infrastructure Security](/en/email-infrastructure-security/).
- <span id="spoofing"></span>**Spoofing**: Faking an identity: making a phone number, email address or web address look like someone else's.
- <span id="spyware"></span>**Spyware**: Hidden software that watches your device, records sound and reads your screen. See [Spyware](/en/spyware/).
- <span id="sql-injection"></span>**SQL Injection**: Breaking into a database by slipping commands into an SQL query through user input. Parameterized queries prevent it. See [Injection Attacks and Defense](/en/injection-attacks/).
- <span id="ssid"></span>**SSID**: The visible name of a Wi-Fi network. Hiding it doesn't make you safer; use a strong password instead.
- <span id="ssrf"></span>**SSRF** (Server-Side Request Forgery): Tricking a server into sending requests to the internal network or to cloud metadata services. The server sits behind the firewall, and the attacker abuses that position.
- <span id="stalkerware"></span>**Stalkerware**: Spyware sold to ordinary people for secretly monitoring someone else's phone, often a partner's. Removing it can alert the person who installed it, so think about your safety first. See [Spyware](/en/spyware/).
- <span id="stride"></span>**STRIDE**: A threat modeling framework developed by Microsoft. It defines six categories of threat. See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="supply-chain-attack"></span>**Supply Chain Attack**: Attacking an organization through one of its suppliers or third-party services instead of directly.

{{< /accordion >}}

{{< accordion question="T" id="letter-t" >}}

- <span id="tabletop-exercise"></span>**Tabletop Exercise**: A drill in which the incident response team talks through a scenario. At least 2 a year are recommended. See [Incident Response](/en/incident-response/).
- <span id="tailgating"></span>**Tailgating**: An unauthorized person slipping through a secure door right behind you.
- <span id="tails"></span>**Tails**: An operating system that runs from a USB stick and is designed to leave no trace on the computer. A tool for journalists and activists at high risk.
- <span id="tampering"></span>**Tampering**: Unauthorized changes to data. One of the STRIDE threat categories.
- <span id="threat-model"></span>**Threat Model**: The answer to three questions: who might target you, why and how? See [Personal Threat Modeling](/en/personal-threat-modeling/).
- <span id="threat-tree"></span>**Threat Tree**: A way of modeling threats at a strategic level, built around the question "what could happen?" See [STRIDE and PASTA](/en/stride-and-pasta/).
- <span id="timing-attack"></span>**Timing Attack**: Extracting secrets by measuring how long an operation takes. For example, the time a password comparison takes can reveal how many characters are right. Constant-time comparison prevents it.
- <span id="tls-rpt"></span>**TLS-RPT** (TLS Reporting): A mechanism that reports TLS failures in email delivery. Used together with MTA-STS.
- <span id="tor"></span>**Tor**: A network and browser that hide who you are by passing your traffic through several computers around the world. It is slow, and best kept for special cases such as protecting a source.
- <span id="totp"></span>**TOTP** (Time-based One-Time Password): The code, usually 6 digits, that apps such as Google Authenticator generate. It changes every 30 seconds.
- <span id="trojan"></span>**Trojan**: Software that looks useful but carries something harmful inside. It comes dressed up as a "free game", "video downloader" or "speed booster".
- <span id="typosquatting"></span>**Typosquatting**: Registering names that look like popular ones and waiting for typing mistakes. In code, that means fake packages such as `request` instead of `requests`; on the web, lookalike domains. See [Supply Chain Security](/en/supply-chain-security/).

{{< /accordion >}}

{{< accordion question="V" id="letter-v" >}}

- <span id="vault"></span>**Vault**: A system that stores secrets (API keys, passwords, encryption keys) centrally and securely. HashiCorp Vault is the best-known example. Applications fetch keys from it when needed instead of carrying them in code.
- <span id="verbis"></span>**VERBIS**: Turkey's public registry of data controllers. Under KVKK, controllers must register before they start processing personal data, unless they are exempt. The GDPR has no equivalent general registry; it asks organizations to keep internal records of processing instead.
- <span id="virus"></span>**Virus**: Classic malware that infects files, changes them and copies itself. It usually runs when you open a file. Less common today, but still around.
- <span id="vishing"></span>**Vishing**: Phishing by phone. The caller plays the bank, the police or tech support, and the number on your screen can be faked. Hang up and dial the official number yourself.
- <span id="vpn"></span>**VPN** (Virtual Private Network): An encrypted tunnel for your internet traffic. It hides your activity from the local network and your internet provider, but the VPN provider takes their place, so choose one you trust.
- <span id="vulnerability"></span>**Vulnerability**: A security weakness in a system. See [Core Concepts](/en/core-concepts/).

{{< /accordion >}}

{{< accordion question="W" id="letter-w" >}}

- <span id="watering-hole"></span>**Watering Hole**: Infecting a website you visit often so that it infects you in turn. Rather than going straight for the target, the attacker waits in ambush along the way.
- <span id="webauthn"></span>**WebAuthn**: The W3C standard behind passkeys. It lets browsers sign you in without a password. See [Authentication and Session Management](/en/authentication-and-sessions/).
- <span id="whaling"></span>**Whaling**: Spear phishing aimed at the biggest targets: CEOs, ministers, senior executives. More convincing, and more damaging.
- <span id="wpa"></span>**WPA2 / WPA3**: The encryption standards for Wi-Fi. Make sure your router uses one of them; the old WEP can be cracked in minutes.
- <span id="wps"></span>**WPS** (Wi-Fi Protected Setup): A feature for connecting to a router quickly with a button or PIN. The PIN method is easy to break; turn WPS off in your router settings.

{{< /accordion >}}

{{< accordion question="X" id="letter-x" >}}

- <span id="xss"></span>**XSS** (Cross-Site Scripting): Injecting JavaScript into a web page. The user's browser takes the code for part of the page and runs it, which can expose cookies and hand over the session. See [Injection Attacks and Defense](/en/injection-attacks/).

{{< /accordion >}}

{{< accordion question="Z" id="letter-z" >}}

- <span id="zero-click"></span>**Zero-Click**: An attack that infects a device without the user doing anything at all.
- <span id="zero-day"></span>**Zero-Day**: A vulnerability the vendor doesn't know about yet, or has not yet patched.
- <span id="zero-trust"></span>**Zero Trust**: The philosophy of "never trust, always verify". Unlike classic perimeter security (firewall, VPN), it checks every access request, every time. The reference standard is NIST SP 800-207. See [Zero Trust Architecture](/en/zero-trust-architecture/).
- <span id="ztna"></span>**ZTNA** (Zero Trust Network Access): The modern replacement for VPN access: you reach individual applications instead of the whole network. Examples: Cloudflare Access, Zscaler, Netskope.

{{< /accordion >}}

## Related Chapters

- [Core Concepts](/en/core-concepts/)
- [Personal Threat Modeling](/en/personal-threat-modeling/)
- [Social Engineering](/en/social-engineering/)
