---
title: 'Zero Trust Architecture'
description: 'Zero trust principles, NIST SP 800-207, "never trust, always verify", identity-centric design, microsegmentation, ZTNA and life after the VPN.'
lastmod: 2026-12-23
slug: 'zero-trust-architecture'
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

The old logic was "inside is safe, outside is dangerous." Anyone who got onto the company network was trusted, and an employee who connected by VPN could reach every system. The border was strong and everyone inside roamed free. From the 2010s onward that logic collapsed: cloud, remote work, SaaS, mobile devices, supplier access. There was no "inside" anymore. Once attackers got past the border, they moved around as they pleased. Zero trust says no to that assumption.

Zero trust is the philosophy of "never trust, always verify." Unlike classic perimeter security (firewall, VPN), it checks every access request, whether it comes from inside or outside. The reference document is NIST SP 800-207 (August 2020). It describes an architecture that shifts the focus from the network perimeter to users, devices and resources. For hands-on examples, NIST published the practice guide SP 1800-35 in June 2025.

## 54.1 "Never Trust, Always Verify"

Classic security: "Anyone who comes through the door is family." Once inside, they go wherever they like.

Zero trust: "Even after coming through the door, you prove who you are at every room. And you only enter the rooms you need."

In practice, this philosophy rests on the following assumptions:

1. **The network isn't trusted:** The internal network can be as dangerous as the external one. Being on the "corporate network" earns you nothing.
2. **Every device is verified:** Company device or personal device? Up to date or infected? This is checked at every access.
3. **Every user is verified:** The CEO goes through the same process as the intern. Job titles don't grant access; need and context do.
4. **Verification is continuous:** Signing in once isn't enough. When the context changes (location, device, behavior), access is reassessed.
5. **Least privilege:** A user reaches only the resource needed for the task. Not "all servers" but "only the finance database, read only, for one hour."

## 54.2 Three Pillars of Zero Trust

Models differ in how many pillars they count. These three are the ones to start with.

### 1. Identity

Proving who you are takes more than a password. Modern authentication includes:

- **Multi-factor authentication (MFA):** A password plus another factor. Hardware security keys and passkeys (FIDO2) resist phishing. Codes sent by SMS are the weakest option, though still better than a password alone
- **Adaptive or risk-based checks:** Ask for an extra factor when a sign-in looks unusual (new location, new hour, new device)
- **Single sign-on (SSO):** One sign-in for all applications, with a context check at each one
- **Identity provider:** Microsoft Entra ID (formerly Azure AD), Okta, Google Workspace
- **Passwordless:** We cover passkeys and WebAuthn in detail in [Authentication and Session Management](/en/authentication-and-sessions/)

### 2. Device (Endpoint)

The device is a security dimension of its own, no matter who is using it.

- **Device health:** Is the operating system up to date? Is antivirus or EDR running? Is the disk encrypted? Is it infected?
- **Managed vs. personal (BYOD):** A managed device can prove its state, a personal one usually can't. Give them different levels of access
- **MDM (mobile device management):** Manage devices remotely, wipe them, enforce policy
- **Health attestation:** Cryptographic proof that the device is healthy

### 3. Network and Resources

The resource being accessed.

- **Microsegmentation:** The network is divided into small compartments. An attacker who gets into one can't move on to the others.
- **Service-to-service authentication:** Services verify each other just as people do (mTLS, SPIFFE/SPIRE)
- **Software-defined perimeter (SDP):** Resources stay hidden and open up only for authorized users
- **ZTNA (zero trust network access):** Replaces the VPN. Instead of the whole network, it gives access to individual applications

{{< scenario label="Classic VPN vs. Zero Trust" >}}
**Classic VPN:** An employee connects through the VPN and reaches the entire company network: finance server, HR database, code repository, admin panel. An attacker who steals that VPN account gets the same broad access.

**Zero trust (ZTNA):** The employee connects through a ZTNA client and requests access only to the finance app. The system asks: (1) Has the user passed MFA? (2) Is this a company device, and is it up to date? (3) Is the location normal? (4) Is it within working hours? If everything checks out, only the finance app opens. The other systems aren't even visible. If something looks wrong, access is refused or the session is ended automatically.
{{< /scenario >}}

## 54.3 The Tenets of NIST SP 800-207

NIST's zero trust publication sets out seven tenets. In short:

1. All data sources and computing services count as resources, on site or in the cloud
2. All communication is secured, regardless of network location
3. Access to each resource is granted per session, with the least privilege needed
4. Access is decided by dynamic policy that considers identity, application, device state and behavior
5. The organization monitors and measures the integrity and security of all its assets; no asset is inherently trusted
6. Authentication and authorization are dynamic and strictly enforced before access is allowed
7. The organization collects as much information as possible about assets, network and communications, and uses it to improve security

## 54.4 Roadmap

Zero trust is a transformation, not a project with an end date. It happens in stages.

**Stage 1: Visibility.** What do you have? Who accesses which resource? Look for shadow IT, unauthorized access and unused accounts. The simplest first step is to collect and analyze logs.

**Stage 2: Identity first.** SSO and MFA for all applications. A password manager. An account life cycle that covers people who join, change jobs or leave.

**Stage 3: Device security.** MDM, EDR, health checks. Separate company devices from personal ones.

**Stage 4: Microsegmentation.** Divide the network. Apply a different policy to each segment. Monitor east-west (internal) traffic too.

**Stage 5: Phase out the VPN with ZTNA.** Access per application. Each user reaches only the applications their job requires.

**Stage 6: Continuous monitoring.** Anomaly detection, UEBA (user and entity behavior analytics), risk scoring.

{{< alert level="info" >}}
Zero trust isn't a product, and you can't buy it off the shelf, whatever the brochure says. It's an architectural philosophy in which several solutions work together across identity, devices and network.
{{< /alert >}}

## 54.5 ZTNA Solutions

There's a broad choice of ZTNA products that can replace a VPN. These are examples, not recommendations:

- **Commercial:** Zscaler, Cloudflare Access, Akamai, Netskope, Cisco
- **Open source building blocks:** Pomerium, Ory Oathkeeper, Keycloak, SPIRE
- **From the cloud providers:** AWS Verified Access, Microsoft Entra Private Access, Google Cloud's Identity-Aware Proxy

What ZTNA does better than a VPN:

- It breaks the pattern of "one stolen account = the whole network"
- It's easier on users (no wrestling with a VPN client)
- It allows fine-grained access policies (role + context + device health)
- It produces richer access logs (who used which application, and when)

{{< dodont >}}
+ **Put identity at the center:** One identity provider as the single entry point for all applications
+ **Make MFA mandatory everywhere:** All employees, not just administrators
+ **Check device health:** Before granting access, confirm that the device is up to date and not infected
+ **Divide the network with microsegmentation:** The attacker can't spread
+ **Write policies based on role and context:** "Finance team + company device + working hours + expected country"
+ **Collect logs and telemetry:** Every access, every device check, every anomaly
- **Don't remove the VPN overnight:** Applications and teams that aren't ready will be cut off
- **Don't rely on passwords alone:** Zero trust with password-only sign-in is a contradiction
- **Don't assume a company device is safe:** Company devices get infected too
- **Don't overcomplicate policies:** A pile of policies nobody can manage can't be audited either
- **Don't forget old devices:** Industrial control systems, IoT and medical devices are part of zero trust too
{{< /dodont >}}

## 54.6 Zero Trust, Data Protection Law and ISO/IEC 27001

No data protection law orders you to adopt zero trust. But both the GDPR (Article 32) and KVKK (Article 12) require technical and organizational measures appropriate to protecting personal data, and zero trust helps you meet and document that duty. It also maps directly to controls in Annex A of ISO/IEC 27001:2022:

- **Least privilege** (A.5.15, A.5.18, A.8.2): a core principle of zero trust
- **Access logs** (A.8.15): ZTNA provides rich logs
- **Encryption** (A.8.24): mTLS encrypts internal traffic
- **Network segregation** (A.8.22): achieved through microsegmentation

It pays off when something goes wrong, too. If you can show in a breach notification that segmentation kept the damage to one application, and prove it with logs, you are in a much stronger position with regulators and customers. The logs themselves contain personal data about your employees, so set a retention period and limit who can read them.

{{< checklist title="Zero Trust Maturity Checklist" >}}
- SSO and MFA are mandatory for all applications
- No access without a device health check (MDM/EDR)
- Microsegmentation covers at least the three most critical segments
- At least one application has moved from the VPN to ZTNA
- Access logs are collected in the SIEM and anomaly alerts are on
- There's an mTLS or SPIRE pilot between services
- Policies are based on role, device, location and time
- There's a monthly access review
- No policy still relies on the assumption that "the internal network is safe"
- Full network access through the VPN has been removed or limited to a small, segmented area
{{< /checklist >}}

**Real incident:** Google launched its BeyondCorp initiative after Operation Aurora, an attack in 2009. Attackers believed to be linked to China targeted Google and, according to the company, at least twenty other large companies, and stole intellectual property. The classic idea that "the internal network is safe" had failed. Google redesigned the way employees and devices reach internal applications. The goal: every employee should be able to work from an untrusted network without a VPN client, with access decided by identity and device and not by network location. BeyondCorp became one of the best-known examples of zero trust.

**Analogy:** Classic security is like a castle: high walls (firewall) and a heavy gate (VPN). Anyone inside is safe. But if a spy gets in, they stroll through the kitchen, the treasury and the king's chamber.

Zero trust is like a hotel. The lobby is open to all, but every room key is different. Guests enter only their own room. Cleaners get in only during cleaning hours and only where they are assigned. The manager can open the safe but not the guest rooms. You swipe a card at every door and every entry is logged. If a spy gets into one room, that is the only room they get.

## Related Chapters

- [Authentication and Session Management](/en/authentication-and-sessions/): MFA, passkeys, session security
- [Access Control and API Security](/en/access-control-and-api-security/): authorization, IDOR, RBAC
- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/): STRIDE, PASTA
- [Shadow IT](/en/shadow-it/): unknown applications, visibility
- [Incident Response](/en/incident-response/): what to do in a breach
- [Cloud Security](/en/cloud-security/): zero trust in the cloud

{{< accordion question="How long does the move to zero trust take?" id="zt-duration" >}}
Plan in years, not months. Reaching full maturity often takes three to five years, depending on size and on how much legacy technology you have. A typical roadmap: Year 1: SSO, MFA and a device inventory. Year 2: critical applications move to ZTNA and microsegmentation begins. Year 3: mTLS between services, policy automation. Years 4 and 5: the entire network, the old VPN goes or shrinks to a small area, continuous monitoring. The first tangible gains, such as MFA against phishing, can arrive within the first three to six months.
{{< /accordion >}}

{{< accordion question="Our budget is small. Where should we start?" id="zt-budget" >}}
These steps have the greatest effect for the least money: (1) SSO and MFA, first for all admin accounts and then for everyone (many identity providers have a free or low-cost starter plan). (2) Simple context policies, for example blocking sign-ins from countries where you have no staff. (3) Collecting access logs (Wazuh is an open source option). (4) A device inventory and MDM, which may already be included in the office suite you pay for. (5) Cloud ZTNA: Cloudflare, for instance, has a free plan for small teams (check the current limit). Lay this foundation in the first year and deepen the investment later.
{{< /accordion >}}

{{< accordion question="Should we get rid of the VPN completely?" id="zt-vpn" >}}
Phase it out step by step. Low-risk applications (web-based, SaaS) move to ZTNA first, followed by internal applications. Older equipment (industrial control systems, medical devices) may not support anything else and may keep needing a VPN. The realistic goal is to shrink the VPN, not to abolish it at any price. Where special cases such as legacy factory equipment justify one, keep it small and segmented. And patch it quickly, because VPN gateways are a favorite target.
{{< /accordion >}}
