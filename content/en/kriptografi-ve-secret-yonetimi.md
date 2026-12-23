---
title: 'Cryptography and Secrets Management'
description: 'Weak algorithms to avoid, encrypting data with AES and ChaCha20, managing keys and secrets, and secret scanning tools, with practical examples using the Python cryptography library.'
lastmod: 2026-12-23
slug: 'cryptography-and-secrets'
hero: '/img/hero/hesap-parola.webp'
---

Picture this: a cryptocurrency exchange encrypts its customer database. The data is protected with AES-256. But the encryption key sits in the same database, in an unencrypted table. When an attacker breaks in, they get the safe and its key in one go. Encryption with the key stored next to the data is like a lock with the key left in it: useless.

Cryptography makes data unreadable to everyone except the person who holds the right key. Used badly, it creates a false sense of security. A system protected by a weak algorithm can be more dangerous than one with no encryption. An unencrypted system at least tells you "I am not protected". A weakly encrypted one lies and says "you are safe".

**Rule of thumb:** Don't write your own encryption algorithm. Use standard, tested, open cryptography libraries. Rolling your own crypto is one of the most serious mistakes you can make in security.

**Quick tip:** Run `grep -rinE "md5|sha-?1|\bdes\b|3des|rc4|ecb" .` in your codebase. Every line it finds deserves a look: a broken algorithm may be in use there.

## 66.1 Weak Encryption Algorithms

Some algorithms are broken and no longer safe. Keep them out of production.

| Algorithm | Type | Status | Use instead |
|-----------|-----|-------|-----------|
| MD5 | Hash | **Broken** | SHA-256 or stronger, or bcrypt/Argon2 (for passwords) |
| SHA-1 | Hash | **Broken** | SHA-256 or SHA-3 |
| DES | Symmetric | **Broken** (56-bit key) | AES-256 |
| 3DES | Symmetric | **Retired** | AES-256 |
| RC4 | Symmetric | **Broken** | AES-256-GCM or ChaCha20-Poly1305 |
| RSA-1024 | Asymmetric | **Weak** | RSA-2048 or longer, or ECDSA (for signatures) |
| ECB mode | Mode | **Insecure** (leaks patterns) | GCM or CBC+HMAC |

{{< alert level="critical" >}}
Data encrypted in ECB (Electronic Codebook) mode shows its patterns. The famous example is the "ECB penguin": encrypt a picture of a penguin with ECB and you can still see the penguin's outline in the encrypted data. NEVER use ECB. Always use GCM (which encrypts and protects integrity) or CBC + HMAC.
{{< /alert >}}

## 66.2 Encrypting Data (At Rest and In Transit)

You need to encrypt data in two places: where it is stored (at rest) and while it moves (in transit).

### In Transit: TLS (Transport Layer Security)

TLS encrypts data as it crosses the network. HTTPS is TLS used on the web.

```python
# TLS connection with Python requests
import requests

# RIGHT: HTTPS + certificate validation on (the default) + timeout
response = requests.get('https://api.example.com/data', timeout=10)
# requests validates the certificate by default

# BAD: Turning off TLS validation (NEVER!)
response = requests.get('https://api.example.com/data', verify=False)
# verify=False means "accept any certificate"
# Open to man-in-the-middle attacks
```

{{< alert level="warning" >}}
`verify=False` is one of the most common security mistakes in code that uses Python requests. A developer runs into a self-signed certificate error, adds `verify=False` and moves on. That cancels out the protection TLS gives you. The right fix is to add your CA certificate to the system, or to use `verify='/path/to/ca-bundle.crt'`.
{{< /alert >}}

### At Rest: Application-Level Encryption

Sensitive data in a database (national ID and Social Security numbers, credit card numbers, health records) should be encrypted at the application level. Database encryption (TDE, Transparent Data Encryption) protects the disk, but someone who breaks into the database itself can still read everything.

```python
import os
import sqlite3
from cryptography.fernet import Fernet

# 1. Generate the key ONCE, OUTSIDE the application, and store it somewhere safe:
#    python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
# Don't call generate_key() at every startup: you could never open older records again!
# The key is NOT in the database but in KMS / Vault or an environment variable
fernet = Fernet(os.environ['NATIONAL_ID_ENCRYPTION_KEY'])

# 2. Encrypt the sensitive data
def encrypt_national_id(national_id: str) -> bytes:
    """Encrypt the national ID number before saving it to the database"""
    return fernet.encrypt(national_id.encode('utf-8'))

# 3. Decrypt it (only inside the application)
def decrypt_national_id(encrypted: bytes) -> str:
    return fernet.decrypt(encrypted).decode('utf-8')

# Usage
db = sqlite3.connect('app.db')
db.row_factory = sqlite3.Row  # to access columns by name
encrypted_id = encrypt_national_id("12345678901")
db.execute(
    "INSERT INTO citizens (national_id_encrypted) VALUES (?)",
    (encrypted_id,)
)
db.commit()

# Reading
row = db.execute(
    "SELECT national_id_encrypted FROM citizens WHERE id = ?", (user_id,)
).fetchone()
national_id = decrypt_national_id(row['national_id_encrypted'])
```

**What is Fernet?** A high-level encryption API in the Python `cryptography` library, built on AES-128-CBC + HMAC-SHA256. It handles encryption and integrity checking in one step. The IV and timestamp are generated for you, and one call creates a suitable key. That leaves very little room for mistakes.

{{< alert level="info" >}}
**What data protection law says:** The GDPR names encryption and pseudonymization as examples of suitable security measures (Article 32). If a breach happens, you may not have to inform the affected people when the data was unintelligible to the attacker, for example because it was encrypted (Article 34). That only helps if the key didn't leak too. Turkey's KVKK requires "all necessary technical and organizational measures" (Article 12), without naming encryption in that article. The two regimes are separate, and other countries have their own rules. This is general information, not legal advice.
{{< /alert >}}

### Finer Control with AES-GCM

```python
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os

# Generate a 256-bit key
key = AESGCM.generate_key(bit_length=256)
aesgcm = AESGCM(key)

# Encrypt
# nonce: must be UNIQUE for every encryption (never reuse it!)
# a 96-bit nonce is the standard
nonce = os.urandom(12)
plaintext = "Secret message".encode('utf-8')
ciphertext = aesgcm.encrypt(nonce, plaintext, associated_data=None)
# the nonce is not secret: store it with the ciphertext, you need it to decrypt

# Decrypt
decrypted = aesgcm.decrypt(nonce, ciphertext, associated_data=None)
```

{{< accordion question="Is database encryption (TDE) enough?" id="tde-enough" >}}
No. TDE (Transparent Data Encryption) encrypts at the disk level. If the disk is physically stolen, the data is protected. But if an attacker gets in through SQL injection, TDE does nothing, because the database hands over the data already decrypted. Application-level encryption encrypts the data before it is written to the database. The attacker sees only ciphertext and can't read it without the key. Use both: TDE for the disk, application-level encryption for the data.
{{< /accordion >}}

## 66.3 Secrets in Code

One of the most common and most dangerous security mistakes is hardcoding API keys, passwords and connection strings.

### Bad Code (Vulnerable)

```python
# DON'T LEAVE SECRETS IN CODE - EVER!
API_KEY = "sk-1234567890abcdef"
DB_PASSWORD = "SuperSecret123!"
AWS_SECRET = "wJalrXUt+something"
JWT_SECRET = "my-secret-key"

# This code goes into the Git history
# Removing it from the Git history is very hard
# If you push it to GitHub, bots find it within minutes
```

{{< alert level="critical" >}}
A secret pushed to a public GitHub repository can be found by attackers within minutes. Automated scanners watch new commits around the clock. Even if you delete the secret, it stays in the Git history. A leaked AWS key can leave you with a huge bill, because cryptomining bots will use your account.
{{< /alert >}}

### The Right Way: Environment Variables

```python
import os

# Read from environment variables
# The .env file is NOT committed to git (add it to .gitignore!)
API_KEY = os.environ['API_KEY']
DB_PASSWORD = os.environ['DB_PASSWORD']
JWT_SECRET = os.environ['JWT_SECRET']

# DON'T set a default value (it could end up running in production by accident)
# BAD: API_KEY = os.environ.get('API_KEY', 'default-key')
# GOOD: Raise KeyError, so the app does not start with a missing secret
```

**The `.env` file:**

```bash
# .env (this file MUST be in .gitignore)
API_KEY=your-api-key-here
DB_PASSWORD=strong-password-here
JWT_SECRET=32-byte-random-string-here
```

**`.gitignore`:**

```
.env
.env.*
*.pem
*.key
```

### Better: Vault Solutions

Environment variables can leak too (process listings, crash dumps, logs). It's safer to keep secrets in a central vault:

```python
# HashiCorp Vault example
import hvac

# Connect to Vault
client = hvac.Client(
    url='https://vault.internal:8200',
    token=os.environ['VAULT_TOKEN']  # Only this one secret is in the environment
)

# Read the secret from Vault at runtime
secret = client.secrets.kv.read_secret_version(
    path='database/production',
    mount_point='secret'
)
db_password = secret['data']['data']['password']
```

What Vault gives you:
- Secrets aren't logged in plain text (only access to them is)
- Dynamic secrets (short-lived passwords, from engines that support them, such as the database engine)
- Automatic rotation (changes the password at the interval you set)
- An audit trail (who accessed which secret, and when)

{{< dodont >}}
+ Keep secrets in environment variables or a vault
+ Add the .env file to .gitignore
+ If a secret is missing, refuse to start and raise an error (fail fast)
+ Rotate secrets regularly
- Don't hardcode API keys
- Don't define default values for secrets
- Don't commit the .env file
- Don't log secrets or show them in error messages
{{< /dodont >}}

## 66.4 Key Management

Encryption keys are worth more than the data they encrypt. If your key leaks, all the encrypted data can be read. Managing keys is harder than encrypting, and it matters more.

### Generating Keys

```python
import secrets

# Generate CRYPTOGRAPHICALLY SECURE random bytes
# DON'T use the random module (it is predictable)
# the secrets module uses the operating system's entropy source

# 256-bit (32 byte) symmetric key
symmetric_key = secrets.token_bytes(32)

# 128-bit (16 byte) API key (URL-safe string)
api_key = secrets.token_urlsafe(16)

# 128-bit random ID (hex string)
unique_id = secrets.token_hex(16)
```

{{< alert level="warning" >}}
Don't use Python's `random` module for cryptography. `random` relies on a pseudorandom number generator called the Mersenne Twister. If someone works out its internal state, they can predict every "random" number that follows. For cryptography, always use the `secrets` module, which draws on the operating system's secure random source.
{{< /alert >}}

### Key Rotation

A key shouldn't live forever. Even if you don't suspect a leak, rotate it regularly:

```python
# Key rotation strategy
# 1. Generate a new key
# 2. New data is encrypted with the new key
# 3. Old data is re-encrypted with the new key as it is requested
# 4. Once all data has been migrated, the old key is destroyed

# Key versioning
key_versions = {
    'v1': old_encryption_key,  # read-only (transition period)
    'v2': current_encryption_key,  # read + write
}

def encrypt_data(plaintext: bytes) -> tuple:
    """Encrypt the data with the current key and return it with its version"""
    version = 'v2'
    ciphertext = encrypt_with_key(key_versions[version], plaintext)
    return (version, ciphertext)  # the version is stored too

def decrypt_data(version: str, ciphertext: bytes) -> bytes:
    """Decrypt with the key of the right version"""
    key = key_versions[version]
    return decrypt_with_key(key, ciphertext)
```

### HSM (Hardware Security Module)

An HSM offers the highest level of key protection. It's a hardware device that physically protects keys. The key is used inside the HSM and isn't exposed in plain text outside it. HSMs are used in banking, government and military systems.

Managed and software alternatives:
- AWS KMS (Key Management Service)
- Google Cloud KMS
- Azure Key Vault
- HashiCorp Vault (self-hosted)

## 66.5 Secret Scanning Tools

These tools automatically find secrets hardcoded in code:

**TruffleHog:** Scans the commit history of a Git repo for high-entropy strings and known patterns (AWS keys, Stripe keys and so on).

```bash
# Scan a repo with TruffleHog
trufflehog git https://github.com/example/repo.git

# Scans the entire commit history
# Finds a secret you leaked even if it was 2 years ago
```

**git-secrets:** Developed by AWS. It runs as a pre-commit hook and blocks the commit if it contains a secret.

```bash
# Set up git-secrets
git secrets --install
git secrets --register-aws

# Runs as a pre-commit hook
# Checks for AWS key patterns during the commit
# If there is a match, the commit is rejected
```

**Automatic protection with pre-commit:**

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/trufflesecurity/trufflehog
    rev: v3.101.0  # check for the current version: pre-commit autoupdate --freeze
    hooks:
      - id: trufflehog

  - repo: https://github.com/Yelp/detect-secrets
    rev: v1.5.0
    hooks:
      - id: detect-secrets
        args: ['--baseline', '.secrets.baseline']
```

With this configuration, a secret scan runs automatically before every `git commit`. For detect-secrets, first run `detect-secrets scan > .secrets.baseline` once. If a secret is found, the commit is blocked. But the hook runs on the developer's machine and can be skipped (`--no-verify`), so run the same scan in CI and turn on GitHub push protection too.

{{< own-tool >}}
**[Keyik](https://timurg.org/en/products/keyik): a scanner for secrets and personal data**

- **More real secrets, fewer false alarms:** On a public test set of 11,000 files with real leaks, it found 21% more real secrets than a popular free tool and raised 29% fewer false alarms. (The author's own measurement, 23 November 2026, with AI switched off. The method is shared on request.)
- **It decodes hidden secrets:** It finds keys tucked away in Base64, hex or URL encoding, and searches Git history for files that were deleted later.
- **It finds personal data too:** It verifies card numbers, IBANs and Turkish ID numbers by their check digits and masks them in the report.
- **It warns you while you type:** The VS Code extension underlines the line, and a Git hook stops a commit that contains a secret.

You can use it on its own, and it also comes inside the [Zülüflü](https://timurg.org/en/products/zuluflu) pipeline.

<a href="https://timurg.org/en/products/keyik" class="i-btn-link">See Keyik</a>
{{< /own-tool >}}

{{< accordion question="How do I remove a secret from Git history?" id="git-secret-remove" >}}
If you committed a secret and deleted it later, it is still in the Git history. Neither `git rm` nor deleting it in a later commit removes it from there. To rewrite the history, use `git filter-repo` or `BFG Repo-Cleaner` (Git no longer recommends its old `filter-branch` command). This changes the commit hashes, so everyone has to clone the repo again. The first and most important step comes before any of that: rotate the secret right away (create a new key, revoke the old one). Then even if the old secret survives in the history, it is useless.
{{< /accordion >}}

{{< scenario label="Scenario: A Leaked AWS Key" >}}
A developer leaves an AWS access key in the code and pushes it to a public GitHub repo. 4 minutes later, a bot spots the key. It connects to the AWS API, launches 50 large EC2 instances and starts mining cryptocurrency. By the time an AWS alert arrives 6 hours later, the bill is $14,000. The cleanup: revoke the key in the AWS console (1 minute), shut down the instances (5 minutes), contact AWS Support (to ask for a billing adjustment). Far better to prevent it in the first place. A pre-commit hook with a secret scanner would have stopped this at the commit stage.
{{< /scenario >}}

{{< checklist title="Cryptography and Secrets Management Checklist" >}}
- MD5, SHA-1, DES, RC4 and ECB mode aren't in use
- Data at rest is encrypted with AES-256-GCM or Fernet
- Data in transit uses TLS, with no verify=False
- No hardcoded secrets in code
- Secrets are in environment variables or a vault
- .env is in .gitignore
- Secret scanning runs automatically with a pre-commit hook
- A key rotation policy is defined (e.g. every 90 days)
- The secrets module is used for cryptographic randomness
{{< /checklist >}}

**Real incident:** In 2020, the e-commerce database of Ledger, a maker of hardware wallets, was stolen. At the end of the year, the names, postal addresses, phone numbers and orders of about 272,000 customers were published on a hacker forum. The company said that the wallets and the funds weren't affected. But the list gave scammers the home addresses of people who owned cryptocurrency, and customers were targeted with phishing messages. The lesson: your product's cryptography can be solid, but if you don't protect the customer database next to it, people get hurt. Encrypt sensitive fields, keep the key somewhere else, and delete the data you don't need.

**Analogy:** Cryptography is a safe. How strong it is depends on the maker (AES, RSA), so don't try to build your own. Key management is about where you keep the key to that safe. Taping it to the door (hardcoding it) is far riskier than keeping it in a secure key cabinet (a vault).

## Related Chapters

- [Authentication and Session Management](/en/authentication-and-sessions/)
- [Access Control and API Security](/en/access-control-and-api-security/)
- [Shadow IT](/en/shadow-it/)
- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
