---
title: 'Network, Wi-Fi and Smart Device Security'
description: 'How to secure your home router, guest network and smart devices, and how to use public Wi-Fi and VPNs safely.'
lastmod: 2026-12-23
slug: 'network-and-wifi-security'
hero: '/img/hero/ag-ve-wifi-guvenligi.webp'
---

You come home, and your phone connects to the Wi-Fi by itself. You sit down in a cafe and join a network with no password. You check into a hotel and use the hotel Wi-Fi. It's that easy. But Wi-Fi is radio. The signal passes through walls, reaches your neighbor's home and carries out to the street. Everything you do online passes through the network you're connected to. Most of it is encrypted these days, but whoever controls the network can still see where you go, read what isn't encrypted and try to send you somewhere else.

At home, you have a router of your own. If you never changed its settings, its admin username and password may be printed on a sticker underneath or listed on the internet for anyone to find. It's like leaving a key in the front door. Lots of people never take that key out, and to an attacker it's a welcome sign.

**Rule of thumb:** Your Wi-Fi is the front door of your digital home. Lock it the way you lock the real one.

{{< alert level="warning" >}}
Don't share your main Wi-Fi password with neighbors. On the internet, everyone on your network shows up under the same address (your public IP address). If someone uses it for illegal downloads, threats or fraud, the trail leads first to the person who pays the bill: you. The rules on responsibility differ by country, and in general you aren't criminally liable for what someone else did. But you may still have to answer questions, or receive a letter from a copyright holder's lawyers. Set up a guest network for visitors.
{{< /alert >}}

## 6.1 Router Security

- **Do:** Change the router's admin password. This isn't the Wi-Fi password: it protects the settings page. The default is often printed on the device or published online.
- **Do:** Give your Wi-Fi a password of at least 12 characters. A phrase of several random words works well. Don't use a date of birth, your surname or "12345678".
- **Do:** Turn off remote administration, so nobody can open the settings page from the internet. If your router lets you, allow access only over a cable too.
- **Don't:** Forget about updates. Open the router's settings page or app and turn on automatic updates, or check regularly for new firmware (the software that runs the router). A router that never gets updated is an open door.
- **Rule:** When someone finds a flaw in a router, it gets published on the internet, and attackers read it too. Buy from a brand that keeps sending updates, and replace a router that no longer gets them. If yours came from your internet provider, ask them who takes care of the updates.
- **Do:** Make sure the built-in firewall is on. It's the guard at the door that turns away unwanted visitors. Look under "Security" or "Firewall" in the settings.
- **Do:** Turn off WPS, the feature that connects devices with a button or a PIN. The PIN method can be broken. Turn off UPnP too, if nothing you use needs it. That feature lets devices open doors to the internet by themselves.
- **Optional:** You can make a list of the devices that may connect, using each one's hardware ID, called a MAC address (MAC filtering). It's only a small extra hurdle, because MAC addresses are easy to fake. Your real protection is a strong password with WPA2 or WPA3.
- **Don't:** Plug a disk with important files into the router's USB port. A flaw in the router could let someone read the disk remotely.

## 6.2 Wi-Fi Encryption

- **Rule:** Encryption scrambles your Wi-Fi signal so others can't read it. Your router should use WPA2 or WPA3. Never use WEP, which can be cracked in minutes.
- **Do:** Open the router's settings and choose WPA3 under "Security" or "Encryption". If older devices can't connect, use the mixed WPA2/WPA3 mode or WPA2 (AES).
- **Don't:** Bother hiding the network name (SSID). A hidden network is still easy to detect, and your devices will keep calling out its name wherever they go. Use a strong password instead.
- **Tip:** Pick a network name that doesn't give away your surname, your address or the router model.

{{< dodont >}}
+ [minimum] Change the router's admin password (don't keep the default)
+ Use a Wi-Fi password of at least 12 characters
+ Use WPA2 or WPA3 encryption
+ Keep the router updated
+ Turn on the router's firewall
+ Turn off WPS
- Don't share your main Wi-Fi password with neighbors
- Don't keep a default username and password (admin/admin)
- Don't use WEP encryption, it's cracked in minutes
- Don't use a date of birth, a surname or 12345678 as a password
{{< /dodont >}}

## 6.3 Guest Network

- **Rule:** Create a separate guest network for visitors. On most routers, devices on the guest network can't reach the devices on your main network.
- **Why:** A guest's phone may be infected without the guest knowing it. It isn't your guest you don't trust, it's the phone.
- **Do:** Turn on "Guest network" in the router's settings and give it its own password.
- **Smart home devices (IoT):** Put lamps, cameras, thermostats and coffee machines on the guest network too, or on a separate IoT network if your router offers one. Their security is often weak, and an attacker who takes over a smart lamp may try to move from there to your computer.

**Example:** An attacker joins a hotel's open guest network. They show another guest on the same network a fake "update required" page. She installs the "update", and spyware gets onto her laptop. Her work emails are stolen. The open, unencrypted network made the attacker's job easier. If you have a network for guests, at home or in your shop, protect it with a password and encryption. And if you're the guest, never install an update that a Wi-Fi page offers you.

## 6.4 The Risks of Public Wi-Fi

- **Rule:** Be careful with open Wi-Fi in cafes, airports, hotels, malls and on public transport.
- **How big is the risk?** Smaller than it used to be. Almost all major sites and apps encrypt their traffic (HTTPS), so a stranger in the cafe can't simply read your banking password out of the air. What's left? Sites that don't encrypt, someone steering you to a fake page, and others seeing which sites you visit.
- **The fake network ("evil twin"):** The attacker sets up an open network with the same name as the cafe's. You can't tell them apart. If you pick the wrong one, your traffic passes through the attacker. If they send you to a fake sign-in page, whatever you type there is theirs. Never continue past a certificate warning.
- **Watch the welcome page:** A Wi-Fi sign-in page may ask for a room number or an email address. It has no reason to ask for your email password, your social media sign-in or, on a free network, your card details.
- **Do:** Use mobile data for anything sensitive. Nothing is simpler.
- **Do:** Use a VPN on networks you don't control. It hides your traffic from others on the same network. For how to choose one, see [Device Security](/en/device-security/).
- **Do:** When you're finished, tell your phone to forget the network. Otherwise it may connect automatically next time, including to a fake network with the same name.

{{< alert level="warning" >}}
Don't use public Wi-Fi without a VPN, especially for banking, email and work. If you don't have a VPN, use mobile data. And whatever network you're on, treat a certificate warning as a stop sign.
{{< /alert >}}

## 6.5 Using a VPN

- **What it does:** A VPN creates an encrypted tunnel between your device and the VPN provider's server. Your internet provider, the cafe or an attacker on the network can't see which sites you visit. The VPN provider can, so choose one you trust.
- **Do:** Turn on the VPN on every network you don't control: the cafe, the hotel, the airport, the shared network in your building.
- **Don't:** Use a free VPN you know nothing about. Many of them sell your data or do worse. The free version of Proton VPN is one of the few exceptions. If you're willing to pay, Proton VPN and Mullvad are good choices.
- **Do:** Turn on the "kill switch". If the VPN connection drops, it cuts off the internet until the tunnel is back.
- **Check local law:** Some countries restrict or ban VPNs, or block certain providers. Look this up before you travel, and install the app before you go.

{{< scenario label="Scenario: In a cafe without a VPN" >}}
You're sitting in a cafe with your coffee, connected to the free Wi-Fi. There are 15 other people in the room, and one of them is an attacker. Your banking app and the big websites encrypt their traffic (HTTPS), so they can't read your password out of the air. But they may be able to see which sites you connect to, read what you send to an unencrypted site and steer you to a fake sign-in page. To protect yourself, turn on a VPN or switch to mobile data, and never click past a certificate warning.
{{< /scenario >}}

## 6.6 Home Network Check

{{< checklist title="Home Network Security Checklist" >}}
- The router's admin password has been changed
- The Wi-Fi password has at least 12 characters
- Encryption is set to WPA2 or WPA3
- A guest network is set up
- Smart home devices are on the guest network
- The router's firewall is on
- The router's firmware is up to date
- WPS is turned off
- Remote administration is turned off
{{< /checklist >}}

**Think of it this way:** Your home network is a house with a garden. The router is the gate. The guest network is a table in the garden: visitors can sit there and enjoy themselves without walking through your bedroom. A VPN is a covered walkway from your door to somewhere far away. People on the street can see that you're using it, but not where you're going or what you're carrying.

{{< accordion question="Can someone outside connect to my home Wi-Fi?" id="home-wifi-outside-access" >}}
Yes, especially if you use a weak password or outdated encryption. The signal can be picked up outside your home. With WPA2 or WPA3 and a strong password of 12 characters or more, breaking in is very hard in practice. With WEP, it takes minutes. Change the router's admin password as well, or anyone who does get onto your network can open the settings page and change whatever they like.

To see who is connected, look at the list of devices in the router's settings or app. If you find one you don't recognize, change the Wi-Fi password.
{{< /accordion >}}

{{< accordion question="Are free VPNs safe?" id="free-vpn-safety" >}}
Most of them aren't. Many free VPNs make their money by tracking you and selling your data, or by adding ads and trackers to your traffic. There are a few exceptions, such as the free version of Proton VPN. Good options include Proton VPN, Mullvad and IVPN. Stay away from "free VPN" apps you've never heard of.
{{< /accordion >}}

{{< accordion question="Is it risky to use the Wi-Fi in a cafe?" id="cafe-wifi" >}}
A little, but there's no need to be scared, and it's easy to lower the risk. Reading the news is fine. For banking, email and anything that involves a password, use mobile data or a VPN. If you have neither, leave sensitive tasks until you're on your own network. Ask the staff for the right network name, and don't install anything the Wi-Fi page offers you.
{{< /accordion >}}

{{< accordion question="How do I secure my home router?" id="router-security" >}}
Three basic steps:

1. Change the admin password, so that it's no longer the factory default.
2. Use WPA3 or WPA2 encryption and turn off WPS.
3. Turn on automatic firmware updates, or check for updates regularly.

If your router has a guest network, use it for visitors instead of giving them your main password.
{{< /accordion >}}

## 6.7 Smart Device (IoT) Security

Smart lamps, cameras, thermostats, doorbells, voice assistants, TVs: all of them are connected to the internet. Together they're known as the Internet of Things (IoT), and their security is often poor. They're less powerful than a computer, many manufacturers stop sending updates early, and nobody changes the default password for years.

**Real incident:** In 2016, the Mirai botnet (an army of hijacked devices) took over a huge number of IoT devices around the world, mostly cameras, video recorders and routers. In October of that year, attackers aimed it at Dyn, a company that helps browsers find websites, and major sites such as Twitter, Netflix, Reddit and Spotify were unreachable for hours for many users. There was nothing clever about it. The malware simply tried a list of about 60 common default usernames and passwords, the kind of "admin/admin" combination nobody had bothered to change.

**Why are they risky?**

- **Default passwords:** the manufacturer ships the device with "admin/admin", and the owner never changes it
- **No updates:** many IoT devices rarely or never receive new firmware
- **Open ports:** UPnP can expose a device to the internet automatically
- **Weak or missing encryption:** some devices still use outdated protocols such as Telnet, which sends everything in plain text
- **Hardcoded passwords:** built into the device and impossible to change

**How to protect yourself:**

- **Put IoT devices on the guest network:** Keep them away from your phone and computer. If someone takes over one of them, it's much harder to get any further.
- **Change the passwords:** Make this the first step of every setup. If the device uses an online account, give it a unique password and turn on two-factor authentication.
- **Turn off what you don't need:** If you only use a device at home, it shouldn't be reachable from the internet.
- **Install updates:** Check for firmware updates in the device's app, and turn on automatic updates if you can.
- **Choose the brand carefully:** Before you buy, look up how long the device will get security updates. The cheapest device is often the riskiest.
- **Baby monitors and door cameras:** These are especially sensitive. If the device allows it, use it only on your local network and turn off cloud access. If it depends on the cloud, protect the account with a unique password and 2FA. Don't put a camera in a bedroom or bathroom.
- **Before you sell or give a device away:** Reset it to factory settings and remove it from your account.

{{< alert level="info" >}}
The law is starting to catch up. In the UK, since April 2024, smart devices sold to consumers may no longer come with a shared default password, and manufacturers must state how long they'll provide security updates. In the EU, cybersecurity requirements for internet-connected radio equipment have applied since August 2025, and the broader Cyber Resilience Act applies in full from December 2027. Older devices, and products bought directly from sellers outside these markets, may not meet these standards.
{{< /alert >}}

Smart devices make life easier, but each one can become a back door into your home. A hijacked camera lets an attacker watch your living room. A guest network, new passwords and regular updates are the basic protection.

## Related Chapters

- [Device Security](/en/device-security/)
- [Safe Data and File Sharing](/en/safe-file-sharing/)
- [Travel and Border Security](/en/travel-and-borders/)
- [When Your Family Is Targeted](/en/when-family-is-targeted/)
