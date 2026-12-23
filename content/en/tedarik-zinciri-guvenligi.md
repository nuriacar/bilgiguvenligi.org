---
title: 'Supply Chain Security'
description: 'Software supply chain attacks and defenses: SolarWinds, dependency confusion, typosquatting, the SLSA framework, Sigstore, SBOMs and package manager security.'
lastmod: 2026-12-23
slug: 'supply-chain-security'
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

In 2020, attackers who had broken into SolarWinds injected code into the build process of its Orion software. By the company's own estimate, up to 18,000 customers may have installed the tampered update. Those affected included the US Departments of Commerce, the Treasury and Homeland Security, as well as Microsoft and FireEye. The attackers entered their victims' networks through a "legitimate" update. They didn't attack the customers' code. They exploited the vendor's build pipeline. After this incident, everyone was talking about supply chain attacks. Your software is made of hundreds or thousands of third-party components. Are they all safe? Is your build process safe? This chapter looks for the answers.

Supply chain security means protecting the integrity of your software throughout its life cycle, from source code to build, from distribution to the end user. SLSA (Supply-chain Levels for Software Artifacts), Sigstore and SBOMs have become the industry's common tools for this.

## 68.1 Types of Supply Chain Attack

### 1. Dependency Attack (Third-Party Library)

This is one of the most common supply chain attacks. A library you depend on is compromised.

**The event-stream incident (2018):** The maintainer of the popular npm library `event-stream` handed it over to a volunteer who had offered to help. The new maintainer added a dependency called `flatmap-stream`, which later carried malicious code targeting the Copay Bitcoin wallet. Nobody noticed for weeks, while the package was downloaded millions of times.

**The danger may not be in the package you add, but in a dependency of a dependency (a transitive dependency). An illustrative example:**

```
your-app
  └── express
        └── body-parser
              └── raw-body
                    └── bytes  ← if an attacker takes this over
```

An attacker who takes over a small library like `bytes` reaches a huge number of applications that use it indirectly. This is known as transitive dependency risk.

**Shai-Hulud (September 2025):** A worm began spreading by itself through npm. It stole the npm token of any developer who installed an infected package and used it to add itself to that person's other packages. CISA, the US cybersecurity agency, reported that more than 500 packages were affected. The malicious code could run while the package was still being installed. That's why two of the settings we suggest below matter: turning off install scripts and waiting a few days before taking a new version.

### 2. Dependency Confusion

In 2021, security researcher Alex Birsan published this technique and showed that it worked against more than 35 major companies. It exploits name clashes between public and private packages.

**Scenario:** Your company uses a private package called `mycompany-auth-utils`, in a registry that only you can reach. An attacker publishes a package with the same name in the public registry and gives it a very high version number (e.g. `99.0.0`). Your build compares versions, picks the higher one from the public registry and runs the malicious code.

{{< alert level="critical" >}}
If you have private packages and don't control which registry your package manager pulls from, you are at risk of dependency confusion. On npm, publish your packages under a scope you own, such as `@mycompany/`, and tie that scope to your private registry in `.npmrc`. With pip, don't use `--extra-index-url`. Point it at your own proxy registry with a single `--index-url`. With Maven, restrict the repositories to your own registry.
{{< /alert >}}

### 3. Typosquatting

Fake packages with names that look like popular libraries. An attacker might register `request` instead of `requests` (missing s), `python-dateutils` instead of `python-dateutil` (extra s), `lodahs` instead of `lodash`. A tired developer makes a typo and installs malicious code.

### 4. Build Pipeline Attack

This is what happened to SolarWinds. The attackers got into the build environment and injected malicious code into the build output, the artifact produced from legitimate source code. The source is clean, but the binary that ships isn't.

This type of attack breaks the assumption that "I trust the code", because you can't see the danger even if you read the source. The **SLSA** (Supply-chain Levels for Software Artifacts) framework was created to deal with this problem.

### 5. Compromised Maintainer or Release Process

Someone takes over a maintainer's account, or the process that publishes the package. In December 2024, the GitHub Actions workflow of the popular Python package `ultralytics` was compromised, and versions containing a cryptominer were published on PyPI. Sometimes the maintainer is the problem: in March 2022, the author of `node-ipc` added code that overwrote files on computers in Russia and Belarus as a protest. Relying on a maintainer's good intentions is a single point of failure.

### 6. Malicious PR or Commit

A pull request sent to an open source project can be malicious even if it passes code review. The best-known example is the XZ Utils backdoor, uncovered in 2024. An attacker using the name "Jia Tan" contributed to the project for years, earned maintainer rights and planted a backdoor in versions 5.6.0 and 5.6.1 (CVE-2024-3094). It was caught before it reached the stable releases of the major Linux distributions.

## 68.2 SLSA (Supply-chain Levels for Software Artifacts)

This framework was initiated by Google and is now hosted by the Linux Foundation's Open Source Security Foundation. It defines levels for the security of a build process.

| Level | Requirement | Example |
|--------|-----------|-------|
| **Build L1** | Provenance exists | A record of how the build was made |
| **Build L2** | Hosted build service, signed provenance | GitHub Actions + artifact attestation |
| **Build L3** | Isolated build environment, provenance that can't be forged | Build steps can't reach the signing key |

These levels follow the Build Track of SLSA 1.0 and later. The old 0.1 draft also had an SLSA 4 (two-person review, reproducible builds), which was removed in version 1.0 and left for the future. SLSA 1.2 added a separate Source Track that covers how source code is managed. For most organizations, Build L2 is a good start and Build L3 a good target.

## 68.3 Sigstore and Code Signing

Signing gives your artifacts a cryptographic signature. It's proof that "we produced this binary, and it hasn't been changed".

**The 3 components of Sigstore:**
1. **Cosign:** The tool that signs container images and files
2. **Rekor:** The transparency log (anyone can verify it)
3. **Fulcio:** A certificate authority that issues short-lived certificates (based on OIDC)

```bash
# Sign a container image (keyless: proves your identity
# with OIDC in the browser or in CI)
# Sign the digest, not the tag: a tag can point to a different image later
cosign sign --yes myregistry.com/app@sha256:<digest>

# Verify the signature: also check WHO signed it
cosign verify \
  --certificate-identity \
    "https://github.com/ORG/REPO/.github/workflows/build.yml@refs/heads/main" \
  --certificate-oidc-issuer "https://token.actions.githubusercontent.com" \
  myregistry.com/app@sha256:<digest>
```

The advantage of keyless signing is that each signature uses a short-lived certificate, so there is no long-term key for you to guard. The Kubernetes project signs its own releases with Sigstore too. Be aware that with keyless signing, your identity (your email address or workflow address) is written to the public Rekor log.

A valid signature isn't enough on its own: a file can be properly signed and still come from a different repository. So check the origin along with the signature. That's what `--certificate-identity` above is for. If you receive files from suppliers in bulk, you need one policy that applies the same check to each of them, which is what [Mühür](https://timurg.org/en/products/muhur), a tool we develop, does.

## 68.4 SBOM (Software Bill of Materials)

An SBOM is the ingredients label of a piece of software: which dependency, which version, which license.

**Formats:**
- **SPDX:** Linux Foundation
- **CycloneDX:** OWASP

```bash
# Generate an SBOM (with Syft)
syft dir:. -o cyclonedx-json > sbom.json

# Scan it for vulnerabilities (with Grype)
grype sbom:./sbom.json
```

**Why does an SBOM matter so much?** When Log4Shell was disclosed in December 2021, organizations without an SBOM had to search by hand to find out which of their systems used the library. With an SBOM, that is a single query.

**What does the law say?** It depends on where you sell:

- **European Union:** The Cyber Resilience Act (Regulation (EU) 2024/2847) covers products with digital elements, including software. It applies to makers outside the EU too, if they sell there. Since 11 September 2026, manufacturers have had to report actively exploited vulnerabilities and severe security incidents. The main obligations apply from 11 December 2027. These include drawing up an SBOM in a commonly used, machine-readable format that covers at least the top-level dependencies. Aim for more than that minimum: attacks often come through transitive dependencies.
- **United States:** Executive Order 14028 of 2021 put SBOMs on the agenda for federal procurement. With OMB memorandum M-26-05, issued in January 2026, it is up to each agency whether to ask for one.

Other countries have their own rules. This is general information, not legal advice.

## 68.5 Package Manager Security

Every language has its own package manager and its own threat model.

| Language | Package manager | Lock file | Integrity check |
|-----|-----------------|-----------|-------------------|
| Python | pip, Poetry | requirements.txt with hashes, poetry.lock | hash check |
| Node.js | npm, yarn, pnpm | package-lock.json, yarn.lock, pnpm-lock.yaml | integrity hash |
| Java | Maven, Gradle | none in Maven, gradle.lockfile in Gradle (you have to enable it) | checksum, GPG signature |
| Go | go modules | go.mod + go.sum | hash + checksum database |
| Rust | cargo | Cargo.lock | hash |
| Ruby | bundler | Gemfile.lock | checksum (depends on the Bundler version) |

npm and PyPI can also show which repository and which workflow a package came from, using records based on Sigstore. Check this record for your critical packages.

**Best practices:**
- Commit the lock file (`package-lock.json`, `poetry.lock`)
- Stick to the lock file: `npm ci` / `pip install -r requirements.txt --require-hashes`
- Turn off install scripts: `npm ci --ignore-scripts`, and `--only-binary :all:` with pip. Allow them one by one for the packages that really need them
- Wait a few days before taking a new version: `min-release-age` in npm (11.10 and later), `minimumReleaseAge` in Renovate. Dependabot already holds version updates for 3 days, and you can change that with `cooldown`. Malicious versions are usually spotted and removed in the first days. Don't delay updates that fix a vulnerability
- Use a private registry (Artifactory, Nexus, GitHub Packages)
- Go through a proxy and block direct access to public registries
- Scan dependencies on every build, and review them by hand once a year

**If you installed a malicious package,** deleting it isn't enough. Treat that machine or CI environment as compromised and take it off the network. From a clean device, replace every key and token that was reachable from it. Then follow the steps in [Incident Response](/en/incident-response/).

**A vulnerability scan doesn't show everything.** A package can have no known vulnerability and still cause you trouble. Check three more things (we develop all three of the tools linked here):

- **Is it still maintained?** If a package's repository is archived or left to a single person, nobody will fix its next vulnerability. You can look at the repository yourself, or check all of them at once with [Dr. Repo](https://timurg.org/en/products/drrepo).
- **Does its license fit yours?** A single GPL package inside a closed-source product can cause legal trouble. [Lefteris](https://timurg.org/en/products/lefteris) shows the conflicts.
- **Is the file what it looks like?** A file ending in `.txt` can really be a program. [Enfiye](https://timurg.org/en/products/enfiye) recognizes a file by its content, not its name.

## 68.6 Lock Files and Reproducible Installs

```json
// package-lock.json: version + hash
{
  "name": "myapp",
  "lockfileVersion": 3,
  "packages": {
    "node_modules/express": {
      "version": "4.18.2",
      "resolved": "https://registry.npmjs.org/express/-/express-4.18.2.tgz",
      "integrity": "sha512-..."
    }
  }
}
```

In CI, use `npm ci` instead of `npm install`. It installs exactly what the lock file says and doesn't pull in newer versions. This is the foundation of reproducibility.

## 68.7 Hardening the CI/CD Pipeline

To avoid ending up like SolarWinds:

```yaml
# GitHub Actions example - hardened build
name: Build and Sign
on: [push]

permissions: {}  # default: no permissions at all

jobs:
  build:
    runs-on: ubuntu-24.04  # a specific version, not latest
    permissions:
      contents: read
      id-token: write      # OIDC: for signing
      attestations: write  # for the provenance record
      artifact-metadata: write
    steps:
      # 1. Check out the code (action pinned by commit SHA)
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
        with:
          persist-credentials: false

      # 2. Pin the toolchain
      - uses: actions/setup-python@6d4fd22b20465ccc0f7354476588e8df7c9ca0e0  # v7.1.0
        with:
          python-version: "3.12"

      # 3. Install locked dependencies (the "build"
      #    package must be in this file too)
      - run: pip install --require-hashes -r requirements.txt

      # 4. Build
      - run: python -m build --no-isolation

      # 5. Generate the SBOM
      - uses: anchore/sbom-action@dfcb83b97731532d72be422cbc51ee64adb6fd56  # v0.24.4
        with:
          path: .
          format: cyclonedx-json
          output-file: sbom.cdx.json

      # 6. Generate signed SLSA provenance (signed with Sigstore)
      - uses: actions/attest@1e69f48acb82d1966a394da916b4c1698aa569d6  # v4.2.2
        with:
          subject-path: "dist/*"
```

Whoever uses the artifact can verify the record like this:

```bash
gh attestation verify dist/app.tar.gz --repo ORG/REPO
```

These SHAs belong to the versions available in December 2026. Before you copy them, check the current version and its SHA in each action's own repository. Artifact attestations in private repos require GitHub Enterprise Cloud.

{{< alert level="info" >}}
In GitHub Actions, use a commit SHA instead of `@v4`. A `@v4` tag can be moved: if an attacker points it at malicious code, your pipeline will run that code. This is exactly what happened with `trivy-action` in March 2026 (CVE-2026-33634). A SHA doesn't change. Use Dependabot for third-party actions, and it will suggest new versions.
{{< /alert >}}

{{< dodont >}}
+ **Commit the lock file:** package-lock.json, poetry.lock and go.sum belong in the repo
+ **npm ci / pip install --require-hashes:** Reproducible installs
+ **Generate an SBOM:** In CycloneDX or SPDX format
+ **Scan for vulnerabilities:** Trivy, Grype or Snyk in CI
+ **Pin actions by commit SHA:** The SHA, not the tag
+ **Private registry or proxy:** Block direct access to public registries
+ **Sign with Cosign:** Containers, binaries, packages
+ **Generate SLSA provenance:** Prove how the build was made
+ **Automate dependency updates:** Dependabot, Renovate
- **Don't use npm install in CI:** It can change the lock file
- **Don't use the "latest" tag:** You don't know which version you get, and one day it may be the attacker's
- **Don't reference third-party actions by tag:** A tag can be redirected to different code
- **Don't let private packages be looked up in a public registry:** A fake package with the same name may arrive
- **Don't ignore transitive dependencies:** Attacks often come from there
- **Don't trust a maintainer blindly:** Their account may have been compromised
- **Don't print secrets to the build log:** Anyone who sees the log sees the key
{{< /dodont >}}

{{< checklist title="Supply Chain Security Checklist" >}}
- The lock file is committed (package-lock, poetry.lock, go.sum)
- Installs are reproducible with `npm ci` / `--require-hashes`
- An SBOM is generated (CycloneDX/SPDX), and transitive dependencies are visible
- Dependencies are scanned for vulnerabilities in CI (Trivy/Grype)
- Actions in GitHub Actions are pinned by commit SHA
- Containers and binaries are signed with Cosign
- SLSA Build L2 or L3 provenance is generated
- A private registry or proxy is in use, and package names are scoped
- Install scripts are off by default, and new versions wait a few days
- Dependabot or Renovate handles automatic updates
- Dependencies are audited once a year, with a maintainer check for critical packages
{{< /checklist >}}

**Real incident:** The SolarWinds attack was discovered in December 2020. A state-backed attacker had entered the build process of the Orion software and added a backdoor to versions released between March and June 2020. SolarWinds said that fewer than 18,000 customers may have installed these versions, and that far fewer were actually targeted. The attackers stayed hidden in some customer networks for months, and the cleanup took months more. If you trust a vendor whose build process isn't secure, you are also trusting whoever breaks into that vendor.

**Analogy:** Building software is like cooking. The recipe (source code) is yours, but the ingredients (dependencies) come from the store.

- **Lock file:** An exact shopping list: "this brand, this amount"
- **SBOM:** The ingredients label on the dish, so that anyone with an allergy (a vulnerable system) can check it
- **Sigstore:** The seal that shows an ingredient came from the producer it claims
- **SLSA:** The kitchen's hygiene certificate, which covers how the food was prepared
- **Private registry:** Your own locked pantry
- **Dependency confusion:** A fake product on the store shelf with your own label on it
- **Typosquatting:** A knockoff that changes one letter of a famous brand name

The SolarWinds incident is like diners getting food poisoning at a restaurant they trusted. The recipe was good and so were the ingredients, but someone had tampered with the kitchen.

## Related Chapters

- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/): CI/CD pipeline, SAST and DAST
- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/): code review, shifting left
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/): signing, hashes
- [Cloud Security](/en/cloud-security/): container registry, image scanning
- [Incident Response](/en/incident-response/): after a supply chain breach
- [Coding Safely with AI](/en/coding-safely-with-ai/): checking code written with AI
- [DevSecOps Tools](/en/devsecops-tools/): tools that bring the scans into one pipeline

{{< accordion question="We have hundreds of dependencies. How can we audit them all?" id="supply-audit" >}}
A practical approach: (1) **Generate an SBOM** (with Syft). (2) **Scan for vulnerabilities** (Grype, Trivy, Snyk). (3) **Check popularity and maintenance:** Look harder at packages that haven't been updated for years or have very few downloads. (4) **Analyze the critical path:** Audit the dependencies behind your core functions in depth. (5) **Check licenses:** Licenses such as the GPL come with obligations, so make sure they fit your commercial product. (6) **Renovate or Dependabot:** Stay up to date with automatic PRs. (7) **Yearly external audit:** Focus it on your most critical dependencies. Auditing everything by hand is impossible, so rely on tools and set priorities.
{{< /accordion >}}

{{< accordion question="After Log4Shell we had to scan all our systems, and it took days. How does an SBOM speed this up?" id="supply-sbom-cve" >}}
If you have SBOMs, it takes one command: `grep -r "log4j" sbom/`. A few seconds later you know which application uses it and in which version, and a good SBOM also shows which dependency brought it in. A company without SBOMs asks every team "do you use log4j?", people try to remember, and it drags on for weeks. When CVE-2024-3094 (the XZ Utils backdoor) was announced in 2024, the question was the same: "do we have 5.6.0 or 5.6.1 anywhere?" An SBOM is useful for compliance, but its real value shows on days like these.
{{< /accordion >}}

{{< accordion question="Should I be afraid of using open source libraries?" id="supply-open-source" >}}
No, but be careful. Open source has security advantages: transparency (anyone can read the code), community review and fast patches. It has weak points too: maintainers are often unpaid volunteers, and a project may have no one committed to it in the long run. A strategy: (1) Support the libraries you depend on most (sponsorship, contributions). (2) Keep your own copy of business-critical dependencies, and be ready to fork them if you must. (3) Maintain your own SBOM. (4) Watch health metrics: last commit, issue closing rate, number of contributors. Avoiding open source isn't the answer. Managing it is.
{{< /accordion >}}
