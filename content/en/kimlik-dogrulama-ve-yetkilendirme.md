---
title: 'Authentication and Session Management'
description: 'Password storage with bcrypt and Argon2, session management, JWT security, OAuth 2.0, MFA and passkeys, with Python examples of secure authentication.'
lastmod: 2026-12-23
slug: 'authentication-and-sessions'
hero: '/img/hero/hesap-parola.webp'
---

In 2009, the social app company RockYou lost the passwords of 32 million users. They were sitting in the database in plain text, with no protection at all. That leak became the raw material for one of the most widely used password lists in the world, and attackers still feed those passwords into their guessing tools today.

**Rule of thumb:** Never store a password in plain text. Hash it, salt it, and use a slow algorithm. Don't think "my database is safe". Assume it will leak one day, and decide now what the thief will find in it.

**Quick tip:** Look at the password column in your database. If you see plain text or MD5, fix it tonight.

## 59.1 Password Storage

There's one right way to store passwords: a slow, salted hash function with an adjustable cost. Fast algorithms (MD5, SHA-1, SHA-256) are WRONG for passwords. Why? Because they let an attacker try billions of guesses per second. A single high-end graphics card can compute more than 100 billion MD5 hashes per second. At that speed, every possible eight-character password made of letters and digits is tried in under an hour. Add symbols and it still takes less than a day.

### Bad Approaches

```python
import hashlib

# WRONG 1: Storing plain text
def save_password_bad_v1(password):
    db.execute("INSERT INTO users (password) VALUES (?)", (password,))
    # If the database leaks, every password is exposed

# WRONG 2: MD5 (broken, far too fast)
def save_password_bad_v2(password):
    hashed = hashlib.md5(password.encode()).hexdigest()
    db.execute("INSERT INTO users (password) VALUES (?)", (hashed,))
    # MD5 allows 100 billion guesses per second
    # Common passwords fall instantly to a rainbow table

# WRONG 3: SHA-256 without a salt (fast, open to rainbow tables)
def save_password_bad_v3(password):
    hashed = hashlib.sha256(password.encode()).hexdigest()
    db.execute("INSERT INTO users (password) VALUES (?)", (hashed,))
    # SHA-256 allows billions of guesses per second
    # No salt, so the same password always gives the same hash
```

All three are wrong, and even the hashed ones fail because they are FAST. You don't want speed when you hash passwords. You want the opposite. If each guess takes the attacker a third of a second instead of a billionth, trying every random eight-character password stops being realistic. A password like "123456" will still fall at once, because it is among the first guesses. That's why you should also reject passwords that appear on lists of leaked ones.

### The Right Approach: bcrypt

```python
import bcrypt

def hash_password(password: str) -> bytes:
    """Hash the password securely with bcrypt"""
    # 1. Convert the password to bytes
    password_bytes = password.encode('utf-8')

    # bcrypt processes at most 72 bytes. Older versions silently
    # cut off the rest, bcrypt 5.0+ raises ValueError. Set the
    # limit yourself and tell the user.
    if len(password_bytes) > 72:
        raise ValueError("Password can't be longer than 72 bytes")

    # 2. bcrypt generates the salt automatically
    # The 12 in gensalt(12) is the cost factor
    # Each increase doubles the hashing time
    # 12 = roughly 0.3 seconds (the default)
    salt = bcrypt.gensalt(rounds=12)
    
    # 3. Hash it
    hashed = bcrypt.hashpw(password_bytes, salt)
    return hashed

def verify_password(password: str, hashed: bytes) -> bool:
    """Verify the password the user entered"""
    password_bytes = password.encode('utf-8')
    if len(password_bytes) > 72:
        return False
    # checkpw compares the hash with the input
    # The comparison is constant-time, which prevents timing attacks
    return bcrypt.checkpw(password_bytes, hashed)

# Usage
hashed_pw = hash_password("UsersPassword123")
# Save hashed_pw to the database

# Verifying a sign-in
if verify_password(input_password, stored_hashed_pw):
    print("Password correct")
else:
    print("Password wrong")
```

With bcrypt, the salt is embedded in the hash. The same password gives a different hash every time. You can raise the cost factor (rounds=12) over the years, so the protection keeps up as hardware gets faster.

### The Modern Choice: Argon2

```python
# Argon2 is a more modern password hashing algorithm than bcrypt
# It won the Password Hashing Competition in 2015
import argon2
from argon2 import PasswordHasher

ph = PasswordHasher(
    time_cost=3,       # Number of iterations (higher = slower = safer)
    memory_cost=65536, # 64 MB of memory (slows down GPU attacks)
    parallelism=4,     # Number of parallel threads
)

def hash_password_argon2(password: str) -> str:
    return ph.hash(password)

def verify_password_argon2(password: str, hash_str: str) -> bool:
    try:
        return ph.verify(hash_str, password)
    except argon2.exceptions.VerifyMismatchError:
        return False  # Wrong password
    except argon2.exceptions.InvalidHashError:
        return False  # Malformed hash
```

Argon2 stands up better to attacks with GPUs and custom chips because it needs a lot of memory. A graphics card that computes 100 billion MD5 hashes per second can run only as many Argon2 calculations at once as fit in its memory, and here each one takes 64 MB.

Node.js and PHP have ready-made functions too, so don't write your own:

```javascript
// Node.js (npm install argon2)
import argon2 from 'argon2';

const hash = await argon2.hash(password);
const ok = await argon2.verify(hash, password);
```

```php
<?php
$hash = password_hash($password, PASSWORD_DEFAULT);
$ok = password_verify($password, $hash);
```

Which one should you pick? For a new project, use Argon2id, the variant this library uses by default and the first choice in OWASP's guidance. If your system already uses bcrypt with a sensible cost factor, there is no emergency.

**How do you move away from old hashes?** Don't wait for users to sign in. Hash plain-text passwords right away. Run existing MD5 or SHA-1 values through bcrypt or Argon2 today as well, and delete the old values. The next time a user signs in and the password checks out, hash the password itself with the new algorithm and save that. Remember the old backups too. If the passwords have already leaked, changing the hash isn't enough: make users change their passwords.

{{< alert level="critical" >}}
Whichever algorithm you use, NEVER log the user's password, NEVER display it, NEVER put it in an error message. Don't even log the hash. If you have to debug, work with "password correct/wrong" and never print the password itself.
{{< /alert >}}

**What is a pepper?** A salt is different for each user and is stored inside the hash. A pepper is the same for all users and is stored OUTSIDE the database, in an environment variable or a secret manager (Vault, KMS). It never goes into the code. An attacker who steals only the database doesn't have the pepper and so can't start guessing passwords against the hashes. Plan for its safekeeping: if you lose or replace the pepper, the existing hashes can no longer be verified.

```python
import os
import hmac
import hashlib
import bcrypt

# The pepper is stored in the application's environment variable
# NOT in the database
PEPPER = os.environ['PASSWORD_PEPPER']  # for example: a random 32-byte string

def hash_with_pepper(password: str) -> bytes:
    """Apply HMAC with the pepper first, then hash with bcrypt"""
    # 1. Password + pepper -> HMAC-SHA256
    peppered = hmac.new(
        PEPPER.encode('utf-8'),
        password.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    
    # 2. Hash the peppered value with bcrypt
    return bcrypt.hashpw(peppered.encode('utf-8'), bcrypt.gensalt(12))

def verify_with_pepper(password: str, hashed: bytes) -> bool:
    peppered = hmac.new(
        PEPPER.encode('utf-8'),
        password.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    return bcrypt.checkpw(peppered.encode('utf-8'), hashed)
```

{{< dodont >}}
+ Use Argon2id or bcrypt (rounds=12 or more)
+ Use a separate salt for each user
+ Keep the pepper in an environment variable or a secret manager
+ Review the cost factor every year and raise it if needed
- Don't hash passwords with MD5, SHA-1 or SHA-256
- Don't use the same salt for all users
- Don't log passwords or put them in error messages
- Don't write your own hash function
{{< /dodont >}}

## 59.2 Session Management

The user has signed in. Now you have to answer "is this user still signed in?" on every request. That's what session management does.

### Generating a Secure Session ID

```python
import secrets

def generate_session_id() -> str:
    """Generate a cryptographically secure session ID"""
    # Unlike random, the secrets module
    # uses the operating system's entropy source
    # 32 bytes = 256 bits = a 43-character URL-safe string
    return secrets.token_urlsafe(32)

# BAD: don't use random
import random
bad_id = str(random.randint(100000, 999999))  # Predictable!

# uuid4 is random, but it carries 122 bits and was not designed to be a secret.
# Use secrets for session IDs.
```

### Secure Cookie Settings

```python
from flask import Flask, make_response

app = Flask(__name__)

@app.route('/login', methods=['POST'])
def login():
    # ... password verification ...
    
    session_id = generate_session_id()
    save_session(session_id, user_id)
    
    response = make_response("Signed in")
    response.set_cookie(
        'session_id',
        session_id,
        httponly=True,       # No access from JavaScript (XSS protection)
        secure=True,         # Sent only over HTTPS
        samesite='Lax',      # CSRF protection
        max_age=3600,        # The cookie expires after 1 hour
        path='/',            # Valid for the whole site
    )
    return response
```

| Cookie flag | What it does | Why it matters |
|----------------|---------|-------------|
| `HttpOnly` | JavaScript can't read the cookie | Stops XSS from stealing the cookie |
| `Secure` | The cookie is sent only over HTTPS | Stops eavesdropping (sniffing) |
| `SameSite=Lax` | The cookie is left out of cross-site POSTs and embedded requests | Helps protect against CSRF |
| `max_age` | How long the browser keeps the cookie | Reduces the risk of endless sessions |

The browser enforces `max_age`, and an attacker with a stolen cookie doesn't use your browser. Check the expiry on the server too, and delete the session there when the user signs out.

{{< alert level="warning" >}}
There are two kinds of session timeout: absolute and idle. An absolute timeout signs the user out after a fixed time, however active they are (for example, 8 hours). An idle timeout signs them out after a period without activity. In critical applications, use both: for example, 15 minutes idle plus 8 hours absolute.
{{< /alert >}}

**Session fixation attack:** The attacker gives the user a session ID of the attacker's choosing, for example through a URL. The user signs in with that ID. The attacker then uses the same ID to get into the user's account.

```python
def login_secure(user_id):
    # Invalidate the OLD session ID immediately
    old_session = request.cookies.get('session_id')
    if old_session:
        delete_session(old_session)
    
    # ALWAYS generate a new session ID
    # If the session ID doesn't change at sign-in, you have a fixation flaw
    new_session_id = generate_session_id()
    save_session(new_session_id, user_id)
    return new_session_id
```

## 59.3 JWT (JSON Web Token) Security

A JWT is a digitally signed token that carries session information as JSON. The client sends it to the server with every request. The session data lives in the token rather than on the server (stateless).

A JWT has three parts: `header.payload.signature`

```
eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjMsImV4cCI6MTcwMH0.aBcDeFgHiJkL
|----- header -----| |------------ payload ------------| |-signature|
```

### Correct Usage

```python
import jwt
import datetime
import os

SECRET_KEY = os.environ['JWT_SECRET']  # A very long, random key

def create_jwt(user_id: int) -> str:
    """Create a JWT for a signed-in user"""
    payload = {
        'user_id': user_id,
        'iat': datetime.datetime.now(datetime.timezone.utc),  # Time of issue
        'exp': (datetime.datetime.now(datetime.timezone.utc)
                + datetime.timedelta(minutes=15)),
        'iss': 'myapp',  # Who issued the token
        'aud': 'myapp-users',  # Who the token is for
    }
    # Sign with HS256
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')

def verify_jwt(token: str) -> dict:
    """Verify the token and return the payload"""
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=['HS256'],  # ONLY the expected algorithm
            issuer='myapp',
            audience='myapp-users',
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise Exception("Token has expired")
    except jwt.InvalidTokenError:
        raise Exception("Invalid token")
```

### Critical Vulnerabilities

**1. The `alg: none` flaw:** The most notorious JWT flaw. The attacker changes the token's header to `{"alg": "none"}`. Weak implementations accept the token without checking the signature.

```python
# BAD: switches signature checking off completely (forged tokens are accepted)
# NEVER do this!
payload = jwt.decode(token, options={"verify_signature": False})

# GOOD: accepts only HS256, and verifies issuer and audience too
payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'],
                     issuer='myapp', audience='myapp-users')
# The algorithms parameter is REQUIRED, never leave it out
```

**2. Symmetric/asymmetric confusion:** The server expects RS256 (asymmetric) but reads the algorithm from the token's header. The attacker changes the header to HS256 (symmetric) and signs the token with the public key, which anyone can get. The server uses that same public key as the HMAC key and finds the signature valid. The fix: put only the one algorithm you expect in the `algorithms` list.

**3. Sensitive data in the payload:** The payload of a JWT is Base64url-encoded, not encrypted. DON'T put things like "password" or "credit_card" in it. Anyone who holds the token can read it.

{{< alert level="warning" >}}
A JWT can't be revoked on its own. Once issued, it is valid until it expires. When the user clicks "sign out", the browser deletes the token, but the token still works. If it was stolen, the attacker can use it until it expires. The solution: a short-lived access token (15 minutes) plus a longer-lived refresh token (7 days). Keep the refresh token in the database, hashed, so that you can revoke it.
{{< /alert >}}

## 59.4 OAuth 2.0 and OIDC

OAuth 2.0 is an authorization protocol that lets one application act on a user's behalf in another. Think of the screen that asks "Do you allow this app to post to your account?" OIDC (OpenID Connect) is an authentication layer built on top of OAuth 2.0. It's what sits behind most "Sign in with ..." buttons.

The most common flow is the Authorization Code Flow with PKCE:

```python
# OAuth 2.0 Authorization Code Flow (outline)
import base64
import hashlib
import hmac
import secrets
from urllib.parse import urlencode

import requests

# 1. Generate the state and PKCE values, keep them in the user's session
state = secrets.token_urlsafe(32)
pkce_verifier = secrets.token_urlsafe(64)
digest = hashlib.sha256(pkce_verifier.encode()).digest()
pkce_challenge = base64.urlsafe_b64encode(digest).rstrip(b'=').decode()
session['oauth_state'] = state
session['pkce_verifier'] = pkce_verifier

# 2. Send the user to the authorization server
auth_url = "https://auth.example.com/authorize?" + urlencode({
    "response_type": "code",
    "client_id": CLIENT_ID,
    "redirect_uri": REDIRECT_URI,
    "scope": "openid profile email",
    "state": state,                    # CSRF protection
    "code_challenge": pkce_challenge,  # PKCE
    # If you leave this out, "plain" is assumed!
    "code_challenge_method": "S256",
})
# The browser is redirected to auth_url

# 3. The authorization server comes back with a code
# https://app.example.com/callback?code=xyz123&state=xxx
expected = session.pop('oauth_state', None)
received = request.args.get('state', '')
if not expected or not hmac.compare_digest(
        expected.encode(), received.encode()):
    abort(400, "state mismatch")

# 4. Exchange the code for an access token
response = requests.post("https://auth.example.com/token", data={
    "grant_type": "authorization_code",
    "code": request.args['code'],
    "client_id": CLIENT_ID,
    "code_verifier": session.pop('pkce_verifier'),  # PKCE
    "redirect_uri": REDIRECT_URI,
}, timeout=10)
response.raise_for_status()
access_token = response.json()["access_token"]
```

**PKCE (Proof Key for Code Exchange):** Mobile and single-page applications can't keep a client_secret safe. PKCE generates a fresh secret for each authorization request instead. RFC 9700, the OAuth security guide published in January 2025, requires PKCE for public clients such as mobile and single-page apps and recommends it for confidential clients on the server side. Use it for all of them.

{{< accordion question="Why is the implicit flow no longer recommended?" id="implicit-flow" >}}
Older OAuth 2.0 applications used the "implicit flow", which sends the access token straight back in the URL fragment (`#access_token=...`). The problem: the token can stay in the browser history, leak to other scripts on the page and end up in logs. Modern applications use the authorization code flow with PKCE instead. The token never travels in the URL. It's fetched with a separate POST request.
{{< /accordion >}}

## 59.5 MFA (Multi-Factor Authentication) Architecture

MFA asks for two or more factors before it accepts that users are who they say they are. The factors are:

- **Something you know** (password, PIN)
- **Something you have** (phone, hardware security key)
- **Something you are** (fingerprint, face recognition)

### TOTP (Time-Based One-Time Password)

```python
import time
import pyotp

# 1. Generate a unique secret for the user
secret = pyotp.random_base32()  # 32 base32 characters
# Store this secret with the user, ENCRYPTED (don't
# hash it: you need to read it back)
# Show it to the user as a QR code (scanned with an authenticator app)

# 2. Generate a 6-digit code (changes every 30 seconds)
totp = pyotp.TOTP(secret)
current_code = totp.now()  # for example: "123456"

# 3. At sign-in, verify the code the user entered
user_code = request.form['mfa_code']
step = int(time.time()) // 30
# Reject a second sign-in in the same time step, so
# a stolen code can't be reused
if totp.verify(user_code) and user.last_totp_step != step:
    user.last_totp_step = step  # save to the database
    print("MFA verified")
else:
    print("Wrong code")
    # Apply rate limiting here: lock after 3 wrong codes
```

**Backup codes:** A user who loses their phone can't get into the account. So generate single-use backup codes at enrollment and have the user print them or save them somewhere safe:

```python
import secrets

def generate_backup_codes(count=10) -> list:
    """Generate single-use backup codes"""
    codes = []
    for _ in range(count):
        # Each code has 16 characters, separated by hyphens
        # (for example: A1B2-C3D4-E5F6-0789)
        raw = secrets.token_hex(8).upper()
        formatted = '-'.join([raw[i:i+4] for i in range(0, 16, 4)])
        codes.append(formatted)
    # Show them to the user once. Store them hashed,
    # and delete each one after use.
    return codes
```

{{< alert level="tip" >}}
MFA needs rate limiting. A 6-digit TOTP code has only 1,000,000 combinations. If you allow unlimited attempts, an automated tool will hit a valid code sooner or later. The solution: lock further code attempts for 15 minutes after 3 wrong tries, or add an increasing delay between attempts. Notify the user as well: someone who gets as far as the code already has the password.
{{< /alert >}}

{{< scenario label="Scenario: A Stolen JWT" >}}
An attacker steals a user's JWT through an XSS flaw and uses it to send requests to the API. Because the JWT is stateless, the server can't tell that it was stolen. The token is valid for one hour, and for that hour the attacker can do whatever the user can do. The solution: keep the access token short-lived (15 minutes). For longer sessions, use a refresh token and keep it in the database. If you suspect theft, delete the refresh token from the database, so that the user has to sign in again and the attacker is locked out when the access token expires.
{{< /scenario >}}

{{< accordion question="Why is SMS-based MFA not recommended?" id="sms-mfa" >}}
Codes sent by SMS are open to SIM swapping. The attacker tricks the mobile carrier into moving the user's number to the attacker's own SIM card, and from then on the codes go to the attacker. SMS is also not end-to-end encrypted and can be intercepted through weaknesses in the signaling network between carriers (SS7). NIST classifies codes sent over the phone network as a "restricted" authenticator. An authenticator app (TOTP) is safer. A passkey or a hardware security key such as a YubiKey is safer still, because it also resists phishing: a TOTP code can be typed into a fake site, a passkey can't. If the user has no other option, SMS is better than no MFA at all.
{{< /accordion >}}

{{< checklist title="Authentication Security Checklist" >}}
- Passwords are hashed with Argon2id or bcrypt (rounds=12 or more)
- Each user has a separate salt, plus a pepper kept outside the database
- Session IDs are generated with secrets.token_urlsafe
- Cookies have the HttpOnly + Secure + SameSite flags
- A new session ID is generated at sign-in (fixation protection)
- The algorithms parameter is always set for JWT, alg:none isn't accepted
- There's no sensitive data in the JWT payload
- Access tokens are short-lived (15 min), refresh tokens are in the database
- MFA is available (passkey or TOTP) and rate limiting is on
- Backup codes are generated and work only once
{{< /checklist >}}

**Real incident:** LinkedIn was breached in 2012, and at first about 6.5 million password hashes appeared online. In 2016 it turned out that more than 160 million accounts were affected. The passwords had been hashed with SHA-1, without a salt, so attackers cracked them by the million. The data was sold on underground markets, and people who had reused the same password were exposed on other sites as well. The lesson: a hash alone isn't enough. You need a salt and a slow algorithm.

**Analogy:** Authentication is the guard at the door of a building. You prove who you are and the guard lets you in. Session management is the attendant inside who checks your badge number against a list: "is this badge still valid?" A JWT is a badge with the expiry time printed and stamped on it. Nobody inside looks at a list, they only check the stamp. If someone steals your badge, they walk around in your place until the time on it runs out.

## 59.6 Passkeys and WebAuthn: Life After Passwords

The basic problem with passwords is that people pick bad ones, reuse them and hand them over to scammers. The solution: **get rid of the password altogether**. Passkeys, which Apple, Google and Microsoft jointly committed to in 2022, do exactly that.

**How does a passkey work?**

A passkey is a cryptographic key pair:
- **Public key:** Stored on the server
- **Private key:** Kept by your device or password manager, protected by hardware such as the Secure Enclave or a TPM (Trusted Platform Module), or by end-to-end encryption

When you sign in:
1. The server sends you a challenge
2. Your device signs the challenge with the private key, after you unlock it with your face, fingerprint or screen lock
3. The server verifies the signature with the public key
4. The private key is never sent to the server

**Advantages:**

- **Resistant to phishing:** A passkey is bound to its domain. A Google passkey doesn't work on the fake site `g00gle.com`.
- **Little to steal in a breach:** The server holds only the public key, which is useless to a thief.
- **Easy to use:** There's no password to remember, and signing in takes seconds.
- **Synced:** Apple's iCloud Keychain, Google Password Manager and many other password managers sync passkeys between your devices. A passkey on a hardware security key stays on that key.
- **Works across platforms:** You can use the passkey on your phone to sign in on a computer from another maker by scanning a QR code.

**Disadvantages:**

- Losing your device is a risk (syncing, a second passkey and account recovery reduce it)
- Older systems may not support passkeys
- Some users find it hard to let go of passwords
- Account recovery becomes the weak point: if "forgot my passkey" ends in an SMS code, attackers will go there

**WebAuthn (the W3C standard):**

```javascript
// Browser API: creating a passkey
const credential = await navigator.credentials.create({
  publicKey: {
    challenge: new Uint8Array([/* random value from the server */]),
    rp: { name: "My Company", id: "example.com" },
    user: {
      id: new Uint8Array([/* user id */]),
      name: "alex@example.com",
      displayName: "Alex"
    },
    pubKeyCredParams: [
      { type: "public-key", alg: -7 },   // ES256
      { type: "public-key", alg: -257 }  // RS256
    ],
    authenticatorSelection: {
      // passkey: sign in without typing a username
      residentKey: "required",
      // device unlock is mandatory: biometrics or PIN
      userVerification: "required"
    }
  }
});

// Signing in: using the passkey
const assertion = await navigator.credentials.get({
  publicKey: {
    challenge: new Uint8Array([/* new random value */]),
    allowCredentials: [{ type: "public-key", id: credential.rawId }],
    userVerification: "required"
  }
});

// Send both results to the server. The server must verify the
// challenge, origin, rpId and signature. Don't write this by hand: use
// a library such as simplewebauthn or py_webauthn.
```

**Migration strategy:**

Offer passkeys as an extra option next to your existing passwords, and let users switch when they are ready. Force everyone at once and you'll lose users. Google, Apple and Microsoft also ran both side by side. Offer the passkey at a good moment, such as right after a successful sign-in.

**In organizations:**

Passkeys fit well into a Zero Trust architecture: multi-factor, resistant to phishing and easy to use. In [Zero Trust Architecture](/en/zero-trust-architecture/) we place them in the "identity" pillar.

## Related Chapters

- [Accounts and Passwords](/en/accounts-and-passwords/)
- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
- [Injection Attacks and Defense](/en/injection-attacks/)
- [Access Control and API Security](/en/access-control-and-api-security/)
- [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/)
