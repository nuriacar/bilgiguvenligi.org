---
title: 'DevSecOps Tools'
description: 'Zülüflü, which brings software security checks into one pipeline, plus Keyik, Mühür, Dr. Repo, Lefteris, Enfiye and 5GraphiTe: what question each one answers and when it helps you.'
lastmod: 2026-12-23
slug: 'devsecops-tools'
hero: '/img/hero/kontrol-kartlari.webp'
---

You shipped the new version on Friday evening. On Monday morning you found out that a key you'd typed into the code for a test had shipped with it. Nobody meant any harm, and nobody was lazy. It's just that nobody looked.

**Rule of thumb:** People forget, pipelines don't. Let a machine run the same checks on every release.

We develop the tools on this page. They run the checks from our [secure coding chapters](/en/security-testing-and-devsecops/) for you on every release. They need a license.

## Zülüflü: Everything in One Pipeline

[Zülüflü](https://timurg.org/en/products/zuluflu) is a ready-made DevSecOps pipeline. You add one line to your CI, 17 checks run in order across 8 phases, and the findings end up in one report. If a finding crosses your threshold, the release doesn't go out.

| Phase | The question it asks | Who looks |
|-------|----------------------|-----------|
| 1. Input gate | Is this file what it looks like? | Enfiye |
| 2. Secrets | Has a password, key or personal data slipped into the code? | Keyik |
| 3. Code analysis | Is there a hole in the code we wrote? | Code scanners |
| 4. Component list | What's inside this software? | SBOM generator |
| 5. Dependencies | Are our packages vulnerable, abandoned or under a conflicting license? | Dr. Repo, Lefteris and vulnerability scanners |
| 6. Build and image | Are the Dockerfile, container and infrastructure settings right? | Image and infrastructure scanners |
| 7. Supply chain | Was this software really made by who it says? | Mühür |
| 8. DAST | Is there a door left open in the running app? | Live app scanners |

- **Your code stays with you:** Scans run on your own server or computer. Data leaves only if you turn on a cloud AI model or an outside notification channel. It also installs on networks with no internet access.
- **An incomplete scan never looks clean:** The report lists files that weren't scanned, tools that didn't run and findings that were silenced.
- **Its reports are ready for an audit:** It maps findings to GDPR, KVKK, PCI DSS, ISO 27001, DORA, NIS2 and CRA.

## Parts You Can Use on Their Own

If you don't need the whole pipeline, take only the part that helps you.

### Keyik: Is There a Secret Left in the Code?

[Keyik](https://timurg.org/en/products/keyik) looks for secrets in your code and Git history. It also decodes the ones hidden in encodings such as Base64. It verifies card numbers, IBANs and Turkish ID numbers by their check digits and masks them in the report. Its VS Code extension warns you while you type, and a Git hook stops a commit that contains a secret.

On a public test set of 11,000 files with real leaks, it found 21% more real secrets than a popular free tool and raised 29% fewer false alarms.

### Mühür: Did This Software Really Come from There?

[Mühür](https://timurg.org/en/products/muhur) doesn't stop at the signature. It also checks that the file came from the code repository it claims. It rejected 12 out of 12 forged proofs from a different repository, and a popular free verifier let all 12 through. For every file you get from a supplier, it writes down whether to accept or reject it, and why.

### Dr. Repo: Is Anyone Still Looking After This Package?

[Dr. Repo](https://timurg.org/en/products/drrepo) looks at the repositories behind your dependencies. Have they been archived, abandoned or left to a single person? On 20 labeled packages, it told abandoned from active 20 times out of 20.

### Lefteris: Do the Licenses Conflict?

[Lefteris](https://timurg.org/en/products/lefteris) doesn't just name a dependency's license, it tells you whether it conflicts with yours. It was right on 98% of 52 open projects with known licenses. A popular free tool managed 92%.

### Enfiye: Is This File What It Looks Like?

[Enfiye](https://timurg.org/en/products/enfiye) recognizes a file by its content, not its name. It catches programs disguised as text files, zip bombs and malicious code embedded in AI models.

## 5GraphiTe: A Threat Model for Your 5G Network

[5GraphiTe](https://timurg.org/en/products/5graphite) isn't part of the pipeline, it's a separate tool. If you use 5G as a carrier, bank, factory, hospital or energy company, it builds a threat model of your network with the [PASTA](/en/stride-and-pasta/) method.

- **Fits your setup:** It filters threats by whether your network is NSA or SA.
- **What to fix first:** When you try out a safeguard, it works out how far the risk drops.
- **For audits:** It maps threats to DORA, NIS2, GDPR, NIST CSF and ISO controls.

## Which One Do You Need?

| Your situation | Where to start |
|----------------|----------------|
| You have several projects and the checks are scattered | Zülüflü |
| You worry about keys ending up in code | Keyik |
| You receive software from suppliers | Mühür |
| You use hundreds of open-source packages | Dr. Repo and Lefteris |
| You take in files or AI models from outside | Enfiye |
| You run or use a 5G network | 5GraphiTe |

For details and license requests: [Timurg products](https://timurg.org/en/products).

The numbers here are our own measurements, made in November 2026 with AI switched off. The list of test sets and the method are shared on request.

## Related Chapters

- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/)
- [Supply Chain Security](/en/supply-chain-security/)
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/)
- [Coding Safely with AI](/en/coding-safely-with-ai/)
- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [Digital Security for Organizations](/en/organizations/)
