---
title: 'Backup and Data Recovery'
description: 'How to back up your phone and computer, the 3-2-1 rule, cloud and physical backups, testing, restoring and recovering lost files.'
lastmod: 2026-12-23
slug: 'backup-and-recovery'
hero: '/img/hero/yedekleme-ve-veri-kurtarma.webp'
---

One morning your phone won't turn on. The screen is a black slab. Or your laptop shows a message: "Your files are locked. Send $500 in Bitcoin." Or you dropped your phone, the glass shattered, and it never came back to life. The first thing that goes through your head: "My photos, my messages, my notes, my contacts. Is it all gone?"

It can be. It doesn't have to be. With a good backup, you lose a phone and an afternoon, and that's all. A backup is insurance for your digital life. You set it up, you forget it's there, and you only find out what it's worth on the day something goes wrong.

**Rule of thumb:** Data without a backup is data waiting to be lost.

## 19.1 The 3-2-1 Backup Rule

- **The rule:** 3 copies, on 2 different types of storage, with 1 copy somewhere else.
- **How it works:** Keep 3 copies of your data (the original plus 2 backups). Keep them on 2 different kinds of storage (your phone and a computer or an external drive, for example). Keep 1 copy somewhere else entirely (the cloud, or a drive at a relative's home).
- **Example:** The photos on your phone:
  1. On your phone (the original)
  2. On your computer (backup 1, different storage)
  3. In the cloud (backup 2, different place)

{{< dodont >}}
+ [best] Follow the 3-2-1 rule: 3 copies, 2 types of storage, 1 in another place
+ Set up an automatic backup at least once a week
+ Check once a month that your backups work
+ Keep backups encrypted and protected by a password
- Don't keep your data only on your phone
- Don't put it off with "I'll do it someday"
{{< /dodont >}}

## 19.2 Backing Up Your Phone

### iPhone

- **iCloud Backup:** Settings > [your name] > iCloud > iCloud Backup > turn it on. It runs automatically. It's easy, but it depends on your account: if someone takes over your Apple Account, they may reach the backup too. For stronger protection, look at Advanced Data Protection in the iCloud settings. It locks your backups and most other iCloud data so that only you can open them. If you lose your recovery methods, not even Apple can help you. It isn't offered everywhere: Apple withdrew it for new users in the UK in 2025.
- **Backup to a computer (Finder or iTunes/Apple Devices):** Connect the phone, select it, choose to back up to this computer, and tick "Encrypt local backup". This is the most private option. Don't lose that password: without it the backup can't be opened.

### Android

- **Google backup:** Settings > Google > All services > Backup > turn it on. It covers app data, call history, contacts, settings and messages. Some of this is end-to-end encrypted with your screen lock, which is one more reason to use a strong one.
- **Google Photos:** Backs up your photos and videos to the cloud automatically. Your screen lock doesn't protect this part, so keep your Google Account well locked.
- **External drive:** Connect the phone to a computer and copy your files over. If the drive is encrypted, this is the most private option.

{{< alert level="warning" >}}
Cloud backup is handy, but there's a risk: if someone takes over your account, the whole backup can leak. If you're a public official, work with secret sources or have another reason to be a target, an encrypted external drive is the safer place for sensitive things.
{{< /alert >}}

## 19.3 Backup Methods Compared

<table>
<caption>Backup and Data Recovery: Summary Table</caption>
<thead>
<tr><th scope="col">Method</th><th scope="col">Ease</th><th scope="col">Security</th><th scope="col">Risk</th></tr>
</thead>
<tbody>
<tr><td>iCloud backup</td><td>Automatic, easy</td><td>Medium (high with Advanced Data Protection)</td><td>If the account is taken over, the archive can leak</td></tr>
<tr><td>iTunes/Finder backup</td><td>Manual</td><td>High</td><td>Only if you turn on encryption and keep the password</td></tr>
<tr><td>Google backup</td><td>Automatic</td><td>Medium</td><td>Depends on your Google Account</td></tr>
<tr><td>External drive</td><td>Manual</td><td>Very high (if encrypted)</td><td>Can be lost, stolen or broken</td></tr>
<tr><td>Cloud (encrypted by you)</td><td>More complex</td><td>High</td><td>Needs the right tool (such as Cryptomator)</td></tr>
</tbody>
</table>

## 19.4 Backing Up Your Computer

- **Windows:** Search for "File History" from the Start menu, choose an external drive and turn it on. Or copy your files to an external drive by hand.
- **Mac:** Use Time Machine for regular backups to an external drive: System Settings > General > Time Machine, then add a backup disk. Choose the option to encrypt it.
- **Rule:** Encrypt your computer backup too. Anyone who finds an unencrypted drive can read everything on it.

## 19.5 Testing and Restoring

- **Rule:** Thinking you have a backup isn't the same as having one. A broken backup won't help you.
- **Do:** Once a month, check that the backup really works. Pick any file and try to get it back.
- **Don't:** Don't say "backed up, done" and walk away without looking. An empty backup isn't a backup.

{{< scenario label="Scenario: You Dropped Your Phone and It Won't Turn On" >}}
Your phone slips out of your hand on the stairs. The screen is shattered and nothing happens when you press the button. On it is a year of photos: the trip you took with your parents, your child's first steps. But you had automatic backups on. You buy a new phone, sign in and restore from iCloud or Google. Over the next hour your photos, contacts and settings come back one after another. You've lost a phone. You haven't lost the year.
{{< /scenario >}}

## 19.6 Recovering Deleted Files

- **Deleted files:** Stop using the device straight away. On many drives a deleted file is still there until new data is written over it. On modern phones and SSDs this window can be very short, so don't count on it.
- **Android:** Look in the trash of Google Photos or your Gallery app first. Recovery apps such as DiskDigger can sometimes find deleted pictures, but on a normal phone (one that isn't "rooted", meaning unlocked for full system access) they can't do much.
- **iPhone:** Deleted photos stay in the "Recently Deleted" album for 30 days.
- **Computer:** Check the Recycle Bin or Trash, then the trash folder of your cloud service. After that, Recuva (Windows) or TestDisk and PhotoRec can recover some deleted files. Install the tool on a different drive from the one you're trying to recover.
- **Rule:** If the data really matters, stop trying things yourself and go to a professional data recovery company. Ask for the price first. It can be very expensive.

**Analogy:** A backup is like photocopying a book and keeping the copy somewhere else. If the book burns, gets wet or goes missing, you still have the text. If there's no copy, the book is gone.

{{< checklist title="Backup Checklist" >}}
- Automatic cloud backup is on for my phone
- Important photos are copied to my computer
- My external drive is encrypted
- I tested the backup this month by restoring something
- I follow the 3-2-1 rule (3 copies, 2 types of storage, 1 in another place)
- Time Machine or File History is running on my computer
- I have an offline backup in case of ransomware
- My cloud account has two-factor authentication (2FA)
{{< /checklist >}}

{{< accordion question="Which is safer: a cloud backup or an external drive?" id="cloud-vs-drive" >}}
Each has its own risks. The cloud is easy, but if someone takes over your account, the whole backup can leak. An external drive is private, but it can get stolen or break. Best of all, use both: keep important data on an encrypted external drive and in the cloud. If you're a public official, a journalist or someone else who may be a target, make the encrypted drive your main backup for sensitive files. Always use two-factor authentication on the cloud account.
{{< /accordion >}}

{{< accordion question="Can ransomware encrypt my backup too?" id="ransomware-backup" >}}
Yes, if the backup sits on the same computer or on a drive that is always plugged in. Ransomware goes after every drive it can reach. To protect yourself: 1) Unplug the backup drive when you aren't using it. 2) Keep a cloud backup as well, under a separate account and with version history turned on (so you can go back to older copies). 3) Always have one copy that isn't connected to anything. An attacker can't touch a backup they can't reach.
{{< /accordion >}}

## Related Chapters

- [Secure Erase and Device Handover](/en/secure-erase/)
- [Lost or Stolen Phone](/en/lost-or-stolen-phone/)
- [Device Security](/en/device-security/)
- [Weekly Checklist](/en/weekly-checklist/)
- [Viruses and Malware](/en/viruses-and-malware/)
- [Security for Small Businesses and Shops](/en/small-business/)
