---
title: 'Security Testing and DevSecOps'
description: 'SAST, DAST and SCA, fuzzing, security in the CI/CD pipeline, and container and IaC security, with practical examples using Bandit, ZAP, pip-audit and Trivy.'
lastmod: 2026-12-23
slug: 'security-testing-and-devsecops'
hero: '/img/hero/obje-el-sikisma.webp'
---

In 2021, a CI/CD tool called Codecov was hit by a supply chain attack. The attacker modified a Codecov script and stole secrets from the pipelines of companies that used it. Nobody noticed for about 2 months. The lesson: you may have security tests in your pipeline, but the pipeline itself needs protection too.

Writing secure code isn't enough. You also need automated checks that keep testing it. DevSecOps makes security a natural part of development: tests run automatically while developers write code, while the CI/CD pipeline runs and while you deploy to production.

**Rule of thumb:** Security testing shouldn't be an inspection that begins when you say "done". Build it into the process from the moment you say "go". Tests should run as soon as a developer pushes code, and a serious finding should stop the deployment.

**Quick tip:** Run `pip install bandit && bandit -r src/` today. Any HIGH severity findings are waiting for you to fix them.

## 67.1 SAST (Static Application Security Testing)

SAST analyzes source code without running it. It scans the code for known vulnerability patterns. It tells you things like "this `os.system()` call includes user input, which is a command injection risk".

### A SAST Tool for Python: Bandit

```bash
# Install Bandit
pip install bandit

# Scan a single file
bandit app.py

# Scan the whole project
bandit -r src/

# Save the result as JSON
bandit -r src/ -f json -o bandit-report.json
```

Sample Bandit output:

```
Issue: [B602:subprocess_popen_with_shell_equals_true] subprocess call with shell=True
   Severity: HIGH   Confidence: HIGH
   Location: app/utils.py:45
   More Info: https://bandit.readthedocs.io/en/latest/plugins/b602_subprocess_popen_shell_true.html

45  subprocess.call("convert " + filename, shell=True)
```

This finding says that line 45 builds a shell command with `shell=True`. If `filename` comes from a user, that is a command injection hole. The Severity and Confidence ratings help you decide what to fix first.

{{< alert level="tip" >}}
SAST tools produce false positives. Not every Bandit finding is a real vulnerability. Start with the findings that are HIGH severity and HIGH confidence. Review the LOW confidence ones, but don't panic. To reduce the noise over time, create a baseline file and exclude known false positives.
{{< /alert >}}

**Other SAST tools:**

| Tool | Language | Type | Notes |
|------|-----|------|---------|
| Bandit | Python | Open source | Fast, simple |
| Semgrep | Multiple | Open source | You can write custom rules |
| SonarQube | Multiple | Free/Paid | Code quality + security |
| Fortify | Multiple | Paid | Enterprise, detailed |
| CodeQL | Multiple | GitHub | GitHub code scanning |

## 67.2 DAST (Dynamic Application Security Testing)

DAST scans a running application from the outside. It doesn't need the source code. It sends HTTP requests to the application and tests it live for flaws such as SQL injection, XSS and CSRF. This is "black box" testing: you see the application the way an attacker does.

### ZAP (Zed Attack Proxy, formerly OWASP ZAP)

```bash
# ZAP baseline scan (Docker). The report is written to the current folder.
# Scan ONLY your own systems or systems you have written permission to test
docker run -v "$(pwd)":/zap/wrk/:rw -t zaproxy/zap-stable zap-baseline.py \
    -t https://staging.example.com \
    -r zap-report.html

# Full scan (slower, more detailed)
docker run -v "$(pwd)":/zap/wrk/:rw -t zaproxy/zap-stable zap-full-scan.py \
    -t https://staging.example.com \
    -r zap-report.html
```

The baseline scan is passive: it crawls the site and looks at the responses. The full scan actually attacks. Between them, ZAP can find:
- SQL injection (it sends `' OR 1=1` to a form and analyzes the response)
- XSS (it sends `<script>alert(1)</script>` to a form)
- Missing security headers (HSTS, X-Frame-Options, CSP)
- Some authentication weaknesses
- Session management flaws

**SAST vs DAST:**

| Feature | SAST | DAST |
|---------|------|------|
| What it scans | Source code | Running application |
| When | On commit or push | Staging or pre-production |
| Speed | Seconds to minutes | Up to hours |
| False positives | High | Low |
| Type of finding | Code pattern | Live vulnerability |
| Depends on language | Yes | No (black box) |

Use both. SAST catches problems early, during development. DAST confirms which ones are real, in staging.

## 67.3 SCA (Software Composition Analysis)

SCA scans the third-party libraries in your project for known vulnerabilities. Most of the code in a modern application comes from open source libraries. The code you wrote may be secure, but one known vulnerability in a dependency can put the whole system at risk.

### Scanning Python Dependencies

```bash
# pip-audit: compares Python dependencies with a database of known vulnerabilities
pip install pip-audit
pip-audit

# Sample output (shortened):
# Name   Version  ID             Fix Versions
# flask  1.1.0    PYSEC-2023-62  2.2.5, 2.3.2
#                 (also known as: CVE-2023-30861)

# safety: An alternative scanner
pip install safety
safety scan  # asks you to create an account; replaced the old 'safety check' command
```

**Analyzing requirements.txt:**

```bash
# Check whether all dependencies are up to date
pip list --outdated

# Packages with known vulnerabilities
pip-audit --requirement requirements.txt

# Generate an SBOM (Software Bill of Materials)
pip install cyclonedx-bom
cyclonedx-py requirements requirements.txt -o sbom.json
# This command lists only what is written in requirements.txt.
# To include the dependencies of your dependencies, run this in the project's virtual environment:
#   cyclonedx-py environment -o sbom.json
# When a new CVE comes out, you check the SBOM: "do we have this library?"
```

{{< alert level="info" >}}
During the Log4Shell crisis (CVE-2021-44228), the real question was "where do we use this library?". With an SBOM, you can answer that in minutes. Without one, you have to search every project one by one. More in [Supply Chain Security](/en/supply-chain-security/).
{{< /alert >}}

## 67.4 Fuzzing

Fuzzing means feeding a program random or semi-random data to make it crash or misbehave. It finds flaws that SAST and DAST miss, because it automatically produces the kind of input that nobody would think of trying.

```python
# A simple fuzzing example (atheris library)
import atheris
import sys

def test_parser(data: bytes):
    """Fuzz the parser function"""
    try:
        # Give the random data to the parser
        parsed = my_parser(data)
        assert parsed is not None
    except (ValueError, TypeError):
        pass  # Expected errors
    # Unexpected crashes are caught and reported

# Turn on coverage tracking and start fuzzing
atheris.instrument_all()
atheris.Setup(sys.argv, test_parser)
atheris.Fuzz()
```

**Types of fuzzing:**

| Type | How it works | Example |
|-----|--------------|-------|
| Dumb fuzzing | Completely random bytes | `/dev/urandom` |
| Smart fuzzing | Knows the format and follows its rules | With a JSON grammar |
| Coverage-guided | Tracks which inputs open new code paths | AFL, libFuzzer |
| Grammar-based | Generates input from grammar rules | SQL statements |

AFL (American Fuzzy Lop), its successor AFL++ and libFuzzer are the best-known coverage-guided fuzzers. Security researchers use fuzzing to find zero-day vulnerabilities.

{{< accordion question="Should fuzzing run in production or in test?" id="fuzz-prod" >}}
Never in production. Fuzzing deliberately sends invalid and malformed data to a program. That can corrupt a production database or take down a service. Always run it in a test or staging environment, on an isolated machine. You can add it to your CI pipeline, but as a separate job that runs for a long time, for example overnight.
{{< /accordion >}}

## 67.5 The CI/CD Security Pipeline

The CI/CD pipeline is the heart of DevSecOps. Every commit and every pull request goes through security tests automatically. Repetitive checks are automated, so human reviewers can focus on architecture and business logic.

### GitHub Actions Example

```yaml
# .github/workflows/security.yml
name: Security Pipeline

on: [push, pull_request]

permissions:
  contents: read  # Principle of least privilege

jobs:
  # 1. SAST: Static code analysis
  bandit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1, pinned by SHA
      - name: Scan with Bandit, fail on HIGH severity
        run: |
          pip install bandit
          bandit -r src/ --severity-level high

  # 2. SCA: Dependency scan
  dependency-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
      - name: Run pip-audit
        run: |
          pip install pip-audit
          pip-audit --requirement requirements.txt

  # 3. Secret scan (pin by commit SHA: both @main and version tags can be changed)
  secret-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
        with:
          fetch-depth: 0  # Full Git history
      - name: Scan for secrets with TruffleHog
        uses: trufflesecurity/trufflehog@3dc82c45120c916f3c5bbc5d56f4a75bbb70cb47  # v3.101.0

  # 4. Container scan (Docker image)
  container-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
      - name: Build the Docker image
        run: docker build -t app:${{ github.sha }} .
      - name: Scan the image with Trivy
        uses: aquasecurity/trivy-action@ed142fd0673e97e23eac54620cfb913e5ce36c25  # v0.36.0
        with:
          image-ref: app:${{ github.sha }}
          severity: CRITICAL,HIGH
          exit-code: 1  # the pipeline stops on CRITICAL/HIGH
```

In this pipeline:
1. `bandit` scans the code statically
2. `pip-audit` checks the dependencies
3. `trufflehog` looks for leaked secrets
4. `trivy` scans the Docker image

A HIGH finding from Bandit, any known vulnerable dependency, a leaked secret or a HIGH/CRITICAL finding from Trivy fails the pipeline, and the code doesn't reach production. (For this to work, use GitHub branch protection to make these jobs required.)

**Why a SHA and not a tag?** In March 2026, attackers compromised the `trivy-action` repository and pointed nearly all version tags older than 0.35.0 at code that stole CI secrets (CVE-2026-33634). Pipelines using a tag such as `@0.20.0` ran the malicious code without a single line of their own changing. A commit SHA can't be redirected to different code. Use Dependabot or Renovate to keep your SHAs up to date.

{{< alert level="tip" >}}
Roll the pipeline out in stages. For the first week, run it in "report" mode: it warns but doesn't stop the build. Once the team is used to the tools, switch to "enforced" mode and let it stop the build. This softens the "security broke my build" pushback.
{{< /alert >}}

{{< own-tool >}}
**[Zülüflü](https://timurg.org/en/products/zuluflu): the pipeline from this chapter, already built**

Instead of setting up the steps above one by one and wiring them together, you add a single line to your CI. 17 checks run in order across 8 phases, and the findings end up in one dashboard and one report. If a finding crosses your threshold, the pipeline stops.

| Phase | What it finds |
|-------|---------------|
| 1. Input gate ([Enfiye](https://timurg.org/en/products/enfiye)) | Malicious or disguised files, and files and AI models that run code |
| 2. Secrets ([Keyik](https://timurg.org/en/products/keyik)) | Passwords, keys and personal data left in code and Git history |
| 3. Code analysis | Vulnerabilities and quality problems in source code |
| 4. Component list | The ingredients list of your software (SBOM) |
| 5. Dependencies ([Dr. Repo](https://timurg.org/en/products/drrepo), [Lefteris](https://timurg.org/en/products/lefteris)) | Packages with known vulnerabilities, abandoned packages, license conflicts |
| 6. Build and image | Mistakes in Dockerfiles, container images and infrastructure definitions |
| 7. Supply chain ([Mühür](https://timurg.org/en/products/muhur)) | Software whose signature or origin can't be verified |
| 8. DAST | Open ports, forgotten files and panels in a running app |

- **Your code stays with you:** Scans run on your own server or computer, and it also installs on networks with no internet access. Data leaves only if you turn on a cloud AI model or an outside notification channel.
- **An incomplete scan never looks clean:** The report lists files that weren't scanned, tools that didn't run and findings that were silenced.
- **It gives you audit evidence:** Findings and reports are mapped to CRA, NIS2, DORA and PCI DSS.

<a href="https://timurg.org/en/products/zuluflu" class="i-btn-link">See Zülüflü</a> <a href="https://timurg.org/en/products" class="i-btn-link">All products</a>
{{< /own-tool >}}

## 67.6 Container and IaC Security

Modern infrastructure is built on Docker containers and on Infrastructure as Code (IaC) such as Terraform and CloudFormation. These can have vulnerabilities too.

### Scanning Docker Images

```dockerfile
# BAD Dockerfile
# full image: very large, bigger attack surface; the tag is not pinned
FROM python:3.12
# the .env file is copied too!
COPY . /app
# no USER: runs as root
CMD ["python", "/app/app.py"]
```

```dockerfile
# GOOD Dockerfile (replace <digest> with the image's real SHA-256 digest)
# Pin by digest, not by tag
FROM python:3.12-slim@sha256:<digest>
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
# create a non-root user
RUN useradd -m appuser
# exclude .env, .git and __pycache__ with .dockerignore
COPY . .
# drop root and run as appuser (the code files belong to root, appuser can't change them)
USER appuser
HEALTHCHECK --interval=30s CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://localhost:8000/health', timeout=3)"]
CMD ["python", "app.py"]
```

In a Dockerfile, put comments on their own line. A `# ...` at the end of a `FROM` or `USER` line isn't treated as a comment, and the build fails.

**Scanning containers with Trivy:**

```bash
# Scan a Docker image for known vulnerabilities
trivy image app:latest

# Show only CRITICAL and HIGH vulnerabilities
trivy image --severity CRITICAL,HIGH app:latest

# Sample output:
# app:latest (debian)
# Total: 2 (HIGH: 1, CRITICAL: 1)
#
# CRITICAL: curl    (CVE-2023-38545)
# HIGH:     openssl (CVE-2023-5363)
```

### Scanning IaC (Terraform)

```bash
# Trivy: scan Terraform code for security problems
# (the old tfsec tool has moved into Trivy)
trivy config src/terraform/

# Typical findings:
#   Block Public Access is off on an S3 bucket
#   A security group is open to 0.0.0.0/0

# checkov: An alternative IaC scanner
checkov -d src/terraform/
```

{{< accordion question="What is a distroless image, and why is it safer?" id="distroless" >}}
A distroless image is a minimal Docker image with NO package manager (apt, yum), shell or debugging tools. It contains only your application and the libraries it needs to run. The advantage: even if an attacker gets into the container, there is no shell and no package manager, so it is much harder to run commands or bring in new tools. The attack surface is minimal. Google Distroless and Chainguard Images are the best-known providers.
{{< /accordion >}}

{{< accordion question="How do I add an SBOM to the pipeline?" id="sbom-pipeline" >}}
Generate an SBOM on every build and store it as an artifact. Use Syft (for container images) or the CycloneDX tools (per language). Keep it current: each new build gets a new SBOM, and the old one is archived. When a new CVE comes out, take the latest SBOM and check whether the affected package is in it. A project without an SBOM can spend days searching by hand in a dependency crisis.
{{< /accordion >}}

{{< dodont >}}
+ Add SAST, SCA and secret scanning to the pipeline
+ Run Docker containers as a non-root user
+ Use a slim or distroless base image
+ Generate an SBOM on every build
- Don't copy the .env file into the Docker image
- Don't use the latest tag (the version isn't fixed)
- Don't leave the pipeline in report mode forever
- Don't dismiss SAST findings as false positives without reviewing them
{{< /dodont >}}

{{< scenario label="Scenario: Without a Pipeline" >}}
A developer adds an old version of an image processing library for a new feature. That version has a known critical vulnerability that allows remote code execution. The team is in a hurry to ship, skips the pipeline and merges straight into main. A week later, an automated scanner finds the flaw in the company's public API, and an attacker uses it to run code on the server. An SCA step would have said "this version has a CRITICAL vulnerability, upgrade to the current one" and blocked the merge. A pipeline costs you a few minutes of delay and prevents a far more expensive breach.
{{< /scenario >}}

{{< checklist title="DevSecOps Pipeline Checklist" >}}
- SAST (Bandit/Semgrep) runs automatically on every PR
- SCA (pip-audit) checks dependencies against a vulnerability database
- Secret scanning (TruffleHog) runs in a pre-commit hook and in the pipeline
- DAST (ZAP) runs weekly in staging
- Docker images are scanned with Trivy
- IaC (Terraform) is checked with Trivy or checkov
- Every action in GitHub Actions is pinned by commit SHA
- Containers run as a non-root user
- An SBOM is generated and stored on every build
- The pipeline is in enforced mode (HIGH/CRITICAL = stop)
- A baseline is defined for false positives
{{< /checklist >}}

Regular testing is also a legal expectation. Article 32 of the GDPR lists, among its example security measures, a process for regularly testing and evaluating how well your measures work. Turkey's KVKK puts it differently: Article 12 requires the data controller to carry out, or have carried out, the necessary audits. The EU's Cyber Resilience Act goes further for makers of products with digital elements, and the [Supply Chain Security](/en/supply-chain-security/) chapter covers its dates. Which rules apply depends on your country and your product.

**Real incident:** Back to Codecov. The script that the attacker modified was the Bash Uploader, which customers ran inside their own CI/CD environments. Whatever secrets those environments held (API keys, tokens, credentials in environment variables) could be sent to the attacker's server. It took about 2 months to notice. A CI/CD tool is a target even when its whole purpose is to improve your code. That's why supply chain security is a must.

**Analogy:** DevSecOps is like quality control on a car assembly line. As each part (code) is fitted (commit), it is checked (SAST). When the car is assembled (staging), a test driver takes it out (DAST). Before it leaves the factory (deployment), it gets a final inspection (container scan). No step can be skipped. Skip one, and sooner or later the car breaks down on the road.

## Related Chapters

- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
- [Injection Attacks and Defense](/en/injection-attacks/)
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/)
- [Threat Modeling Frameworks](/en/threat-modeling-frameworks/)
- [Coding Safely with AI](/en/coding-safely-with-ai/)
