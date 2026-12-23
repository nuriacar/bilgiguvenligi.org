---
title: 'Other Critical Web Vulnerabilities'
description: 'SSRF, mass assignment, insecure deserialization, security misconfiguration, frontend framework security (React, Angular, Vue) and the rest of the OWASP Top 10.'
lastmod: 2026-12-23
slug: 'other-web-vulnerabilities'
hero: '/img/hero/internet-tarayici-guvenligi.webp'
---

We covered SQL injection, XSS and CSRF in [Injection Attacks and Defense](/en/injection-attacks/). The OWASP Top 10 doesn't stop there. Stealing credentials from a cloud server's metadata service through SSRF, becoming an admin through mass assignment, running code remotely through insecure deserialization, falling into the "bypass security" trap of frontend frameworks: these are flaws found in real production systems. The Capital One breach of 2019, which affected more than 100 million people, began with SSRF.

This chapter gathers the critical web vulnerabilities that [Injection Attacks and Defense](/en/injection-attacks/) and [Authentication and Session Management](/en/authentication-and-sessions/) leave out: SSRF, mass assignment, insecure deserialization, security misconfiguration and frontend framework security. For each one you get a wrong and a right version in code.

## 62.1 SSRF (Server-Side Request Forgery)

SSRF turns your server into a proxy for the attacker. The attacker asks the server to make a request on their behalf. Because the server sits behind the firewall, it can reach things the attacker can't reach directly: internal services, cloud metadata, admin interfaces.

**Scenario:** Your site has a "load profile photo from URL" feature. A user enters `https://example.com/avatar.jpg` and the server downloads it. An attacker enters `http://169.254.169.254/latest/meta-data/iam/security-credentials/`. That's the AWS EC2 metadata service, which can be reached from the server. The attacker collects the server's IAM credentials and can do everything in your AWS account that the server's role allows. If the role is too broad, that means the whole account.

```python
# BAD: open to SSRF, requests any URL
import requests
from flask import Flask, request

app = Flask(__name__)

@app.route('/fetch_avatar')
def fetch_avatar():
    url = request.args.get('url')
    # the attacker can enter an internal IP/localhost/metadata address
    r = requests.get(url)
    return r.content

# GOOD: allowlist + check every IP + connect to the IP you checked
import ipaddress
import socket
from urllib.parse import urlparse

import urllib3
from flask import Response, abort

ALLOWED_DOMAINS = {'cdn.example.com', 'avatars.githubusercontent.com'}
# no SVG: it can contain scripts
ALLOWED_TYPES = {'image/png', 'image/jpeg', 'image/webp'}
MAX_BYTES = 5 * 1024 * 1024

def resolve_public_ip(hostname):
    """Resolve the address; reject it if even one IP is internal"""
    infos = socket.getaddrinfo(
        hostname, 443, socket.AF_INET, socket.SOCK_STREAM
    )
    ips = [info[4][0] for info in infos]
    for ip in ips:
        addr = ipaddress.ip_address(ip)
        # is_global: returns False for private networks,
        # localhost, 169.254.x.x and 100.64.x.x
        if not addr.is_global or addr.is_multicast:
            abort(400, 'Internal IP blocked')
    return ips[0]

@app.route('/fetch_avatar')
def fetch_avatar():
    parsed = urlparse(request.args.get('url', ''))
    host = parsed.hostname

    # 1. HTTPS and port 443 are required
    if parsed.scheme != 'https' or parsed.port not in (None, 443):
        abort(400, 'Only HTTPS allowed')

    # 2. Domain allowlist
    if host not in ALLOWED_DOMAINS:
        abort(400, 'Domain not allowed')

    # 3. Resolve DNS once and check the IP
    ip = resolve_public_ip(host)
    path = parsed.path or '/'
    if parsed.query:
        path += '?' + parsed.query

    # 4. Connect to the IP you checked (protection against DNS rebinding).
    #    The certificate is still verified against the domain name.
    pool = urllib3.HTTPSConnectionPool(
        ip, port=443, server_hostname=host, assert_hostname=host,
        cert_reqs='CERT_REQUIRED', timeout=5, retries=False,
    )
    # 5. Don't follow redirects: they could point to an internal address
    r = pool.request('GET', path, headers={'Host': host},
                     redirect=False, preload_content=False)

    # 6. Return only images and limit the size
    if r.status != 200 or r.headers.get('Content-Type') not in ALLOWED_TYPES:
        abort(400, 'Not an image')
    data = r.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        abort(400, 'Too large')
    return Response(data, mimetype=r.headers['Content-Type'])
```

{{< alert level="warning" >}}
SSRF is critical in cloud environments. If your AWS servers still accept IMDSv1, a single SSRF flaw can hand over the server's credentials. Require IMDSv2, which asks for a token obtained with a PUT request, by setting `HttpTokens=required` for the metadata service. Other cloud providers have metadata services too, so check their settings as well.
{{< /alert >}}

## 62.2 Mass Assignment (Overposting)

This flaw comes from a framework "convenience": form data is assigned to the model automatically. The attacker adds an extra field to the request, `is_admin=true`. The server processes that field too, and the user becomes an admin.

**Scenario:** The registration form has `name`, `email` and `password`. The backend:

```python
# BAD: All input goes directly into the model
@app.route('/register', methods=['POST'])
def register():
    user = User(**request.json)  # what if the attacker adds {"is_admin": true}?
    db.session.add(user)
    db.session.commit()
    return 'OK'

# Attacker's payload: {"name": "x", "email": "x@x.com",
# "password": "x", "is_admin": true}
# The user was created as an admin!
```

```python
# GOOD: Use an allowlist and take only the expected fields
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    user = User(
        name=data.get('name'),
        email=data.get('email'),
        password=hash_password(data.get('password'))
        # is_admin, is_premium, role: NEVER here
    )
    db.session.add(user)
    db.session.commit()
    return 'OK'

# Another solution: a Python dataclass or Pydantic
from pydantic import BaseModel, ConfigDict

class RegisterDTO(BaseModel):
    # The default behavior is to ignore extra fields
    # SILENTLY; reject them with forbid
    model_config = ConfigDict(extra='forbid')

    name: str
    email: str
    password: str
    # no is_admin here; if it is sent, ValidationError
```

{{< dodont >}}
+ **Select fields with an allowlist:** Take only the form fields you expect
+ **Use the DTO pattern:** Define an input model with Pydantic or a dataclass
+ **Declare field permissions explicitly:** State which fields can be written and which are read-only (`read_only_fields` in Django REST Framework, strong parameters in Rails)
+ **Keep an audit log:** Log permission changes and raise an alert on unusual ones
- **Don't assign in bulk:** Unpacking request.json straight into the model is the most dangerous pattern
- **Don't trust the ORM's "auto-fill":** A field missing from the form isn't a protected field
- **Don't assume it is safe because the form doesn't show it:** Attackers write their own requests
- **Don't treat mass assignment as a "minor" bug:** Admin rights, free premium accounts and changed email addresses all come from here
{{< /dodont >}}

## 62.3 Insecure Deserialization

Serialization turns an object into data you can store or send. Deserialization turns it back into an object. If you deserialize data you can't trust, an attacker may be able to run code on your server.

**Affected formats:**
- **Python pickle:** Using it with untrusted data is UNACCEPTABLE
- **PHP unserialize:** A long history of object injection attacks
- **Java ObjectInputStream:** The Apache Commons Collections RCE chain
- **Node.js:** `node-serialize`
- **YAML:** `yaml.load()` with an unsafe loader (the safe one is `yaml.safe_load()`)

```python
# BAD: pickle with untrusted data
import pickle
import base64

@app.route('/session')
def session_data():
    cookie = request.cookies.get('session')
    data = pickle.loads(base64.b64decode(cookie))  # RCE!
    return data['username']

# The attacker pickles an object of this class and puts it in the cookie:
# class Attack:
#     def __reduce__(self):
#         return (os.system, ('id',))
# The moment the server opens the cookie,
# os.system('id') runs. It could be any command
```

```python
# GOOD: signed JSON + schema validation
import os
from flask import abort
from itsdangerous import BadSignature, URLSafeTimedSerializer
from pydantic import BaseModel, ValidationError

signer = URLSafeTimedSerializer(os.environ['SECRET_KEY'], salt='session')

class SessionData(BaseModel):
    username: str
    # no role here: read permissions from the database on every request

# At sign-in:
# response.set_cookie(
#     'session', signer.dumps({'username': username}),
#     httponly=True, secure=True, samesite='Lax')

@app.route('/session')
def session_data():
    try:
        # Raises BadSignature if the signature is wrong or older than 1 hour.
        # DON'T use unsigned JSON: a user could edit the
        # cookie and become someone else.
        raw = signer.loads(request.cookies.get('session', ''), max_age=3600)
        session = SessionData(**raw)  # type checking, no RCE
    except (BadSignature, ValidationError):
        abort(401)
    return session.username
```

{{< alert level="critical" >}}
pickle.loads() with untrusted data means remote code execution. It's one of the easiest ways to hand your server to an attacker. Never read user data with pickle. Use JSON or Protobuf. If the data is kept on the user's side, as in a cookie, always sign it.
{{< /alert >}}

## 62.4 Security Misconfiguration

Misconfiguration is second in the OWASP Top 10:2025 (A02). Here the code has no flaw, but the system is vulnerable anyway.

### Common examples

- **Debug on in production:** Django `DEBUG=True`, Flask `app.debug=True`. Stack traces leak, and Flask's interactive debugger can even let an attacker run code
- **Default passwords:** admin/admin, root/root, sa/sa. An open door waiting for someone to walk in
- **Unneeded features left on:** Admin panel open to the internet, pingback, directory listing
- **Missing or weak TLS:** HTTP still open, mixed content, weak cipher suites
- **Detailed error messages:** `500 Internal Server Error: psycopg2.errors.UniqueViolation: duplicate key value violates unique constraint "users_email_key"`. The structure of your database leaks
- **Public S3 bucket:** `acl:public-read`. Anyone can download the data
- **Overly broad cloud IAM:** A policy with `Action: *`, `Resource: *`. One stolen credential takes over the whole account

```python
# BAD: Production config
app.config['DEBUG'] = True  # stack traces leak
app.config['SECRET_KEY'] = 'dev'  # weak secret
CORS(app, origins='*')  # any origin

# GOOD: Production config
app.config['DEBUG'] = False
app.config['SECRET_KEY'] = os.environ['SECRET_KEY']  # strong, from an env var
CORS(app, origins=['https://example.com'], supports_credentials=True)
```

### Security Headers and CSP

Your server can tell the browser "allow these things on this page and block the rest". It does that with response headers. The strongest one is **CSP** (Content Security Policy). It stops a script that has slipped into your page from running. It's the second door against XSS. The first is still escaping your output.

```python
import secrets
from flask import g

@app.before_request
def create_nonce():
    g.csp_nonce = secrets.token_urlsafe(16)  # New for every request

@app.after_request
def security_headers(response):
    response.headers['Content-Security-Policy'] = (
        "default-src 'self'; "
        f"script-src 'self' 'nonce-{g.csp_nonce}'; "
        "object-src 'none'; base-uri 'self'; form-action 'self'; "
        "frame-ancestors 'none'"  # No other site can open your page in a frame
    )
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Referrer-Policy'] = 'strict-origin-when-cross-origin'
    response.headers['Strict-Transport-Security'] = 'max-age=31536000'
    return response
```

In your template, give your own inline script the same value: `<script nonce="{{ g.csp_nonce }}">`. A script added by an attacker can't know the value, so it doesn't run.

| Header | What it does |
|--------|--------------|
| `Content-Security-Policy` | Decides where scripts, images and frames may come from |
| `frame-ancestors` (part of CSP) | Prevents clickjacking. Add `X-Frame-Options: DENY` for old browsers |
| `Strict-Transport-Security` | Tells the browser to always use HTTPS for this site. Don't add `includeSubDomains` until your subdomains are ready |
| `X-Content-Type-Options: nosniff` | Stops the browser from guessing file types |
| `Referrer-Policy` | Shortens what other sites learn about the page a visitor came from |

**How do you add it to a live site?** Start with the name `Content-Security-Policy-Report-Only`. The browser won't block anything, it only writes to the console. See what would break, fix it, then switch to the real header. If you put `'unsafe-inline'` in `script-src`, you lose most of the protection CSP gives you against XSS.

### Docker and Container Misconfiguration

```dockerfile
# BAD Dockerfile
FROM ubuntu:latest
RUN apt-get update && apt-get install -y python3
COPY . /app
CMD ["python3", "/app/server.py"]
# runs as root, the latest tag is ambiguous, dependencies differ on every build

# GOOD Dockerfile (replace <digest> with the image's real SHA-256 digest)
FROM python:3.12-slim@sha256:<digest> AS builder
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim@sha256:<digest>
WORKDIR /app
# brings everything installed with --prefix: the
# libraries and the gunicorn command
COPY --from=builder /install /usr/local
COPY . .
RUN useradd -m appuser
# not root
USER appuser
# the slim image has no curl, so use Python
HEALTHCHECK --interval=30s CMD ["python", "-c", \
  "import urllib.request; \
  urllib.request.urlopen('http://localhost:8000/health', timeout=3)"]
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "app:app"]
```

In a Dockerfile, a comment needs its own line. If you write `USER appuser  # not root`, Docker takes the comment for part of the instruction and the build fails. Add `.env` and the `.git` folder to your `.dockerignore` file.

## 62.5 Frontend Framework Security

Modern frontend frameworks (React, Vue, Angular) give you basic protection against XSS, but their "bypass" features are dangerous.

### React

```jsx
// BAD: dangerouslySetInnerHTML (XSS)
function Comment({ text }) {
  return <div dangerouslySetInnerHTML={{ __html: text }} />;
}

// Attacker's text: <img src=x onerror=alert(document.cookie)>
// React renders this HTML and the XSS runs

// GOOD: JSX escapes automatically
function Comment({ text }) {
  return <div>{text}</div>;  // text, not HTML: safe automatically
}

// For Markdown: convert it to HTML first, then
// sanitize the result with DOMPurify
import DOMPurify from 'dompurify';
import { marked } from 'marked';
function Comment({ text }) {
  const clean = DOMPurify.sanitize(marked.parse(text));
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
```

### Vue

```vue
<!-- BAD: v-html (XSS) -->
<template>
  <div v-html="userContent"></div>
</template>

<!-- GOOD: {{ }} interpolation -->
<template>
  <div>{{ userContent }}</div>  <!-- escaped -->
</template>
```

### Angular

```typescript
// BAD: bypassSecurityTrustHtml
constructor(private sanitizer: DomSanitizer) {}
content = this.sanitizer.bypassSecurityTrustHtml(this.userData);
// Bypass means "assume you can trust this", and usually you can't

// GOOD: default binding (Angular protects automatically)
content = this.userData;
// [innerHTML]="content": Angular sanitizes it
```

{{< alert level="warning" >}}
One rule covers all three frameworks: read "bypass" as "danger". `dangerouslySetInnerHTML`, `v-html` and `bypassSecurityTrust*` all create an XSS flaw when the data hasn't been sanitized. Think twice before you use them. Most of the time you don't need to.
{{< /alert >}}

There's one more trap that automatic escaping doesn't cover: links. If a user can set the target of a link, they can enter an address that starts with `javascript:`. Accept only `https:` (and `mailto:` if you need it).

## 62.6 How This Maps to the OWASP Top 10

The numbers below follow the **OWASP Top 10:2025**. The order was different in the 2021 edition: SSRF, for example, was a category of its own (A10:2021), and injection was A03:2021. When you read an older report, check its year.

OWASP categories covered in this chapter:

- **A01:2025 - Broken Access Control:** This chapter (SSRF) and [Access Control and API Security](/en/access-control-and-api-security/) (IDOR, authorization)
- **A02:2025 - Security Misconfiguration:** This chapter
- **A08:2025 - Software or Data Integrity Failures:** This chapter (insecure deserialization, mass assignment)

For the other OWASP categories:
- A03:2025 - Software Supply Chain Failures: [Supply Chain Security](/en/supply-chain-security/)
- A04:2025 - Cryptographic Failures: [Cryptography and Secrets Management](/en/cryptography-and-secrets/)
- A05:2025 - Injection: [Injection Attacks and Defense](/en/injection-attacks/)
- A06:2025 - Insecure Design: [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
- A07:2025 - Authentication Failures: [Authentication and Session Management](/en/authentication-and-sessions/)
- A09:2025 - Security Logging and Alerting Failures: [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/), [Incident Response](/en/incident-response/)
- A10:2025 - Mishandling of Exceptional Conditions: [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/), [Secure Coding Fundamentals](/en/secure-coding-fundamentals/) (fail-safe defaults)

{{< checklist title="Other Web Vulnerabilities Checklist" >}}
- SSRF: URL input goes through scheme + domain + IP checks, and the connection goes to the IP that was checked
- AWS IMDSv2 is required (the metadata service asks for a token)
- Mass assignment: fields are selected with an allowlist or DTO
- Untrusted data isn't processed with pickle, eval or exec; JSON + a schema is used
- DEBUG is off in production
- Admin panels are closed to the internet (behind a VPN or ZTNA)
- The frontend has no bypasses such as v-html or dangerouslySetInnerHTML, or the data goes through DOMPurify
- CORS: specific origins are defined instead of a wildcard
- Cloud IAM follows least privilege, buckets are private
- Docker: not root, digest pinned, multi-stage
{{< /checklist >}}

**Real incident:** In 2019, the US bank Capital One lost the data of more than 100 million people. A misconfigured WAF allowed SSRF. The attacker used it to pull IAM credentials from the EC2 metadata service and read the bank's S3 buckets. The break-in happened in March 2019 and was discovered in July. The price: an 80 million dollar regulatory fine and a 190 million dollar settlement in a class action. One SSRF flaw, combined with an IAM role that had too many permissions, turned into a huge breach.

**Analogy:** Your web application is like a hotel. SQL injection is a receptionist who can't keep a secret. The flaws in this chapter are:

- **SSRF:** A guest tells a staff member "bring me the safe from behind that locked door". The staff member fetches it without asking whether the guest is allowed to have it.
- **Mass assignment:** On the check-in form, next to "room 101", the guest writes "room type: presidential suite". The receptionist enters all of it into the system.
- **Insecure deserialization:** The guest has a package delivered to the hotel. The staff open it, and there is a bomb inside.
- **Misconfiguration:** The code on every door is 1234, the manager's office opens onto the street and the fire exit is blocked.
- **Frontend bypass:** A guest says "I'm already approved", and the guard answers "of course" and waves them through.

The answer to each of them rests on the same principles: don't trust by default, validate every input, grant the least privilege, and monitor.

## Related Chapters

- [Injection Attacks and Defense](/en/injection-attacks/): SQL, command, XSS, CSRF
- [Authentication and Session Management](/en/authentication-and-sessions/): login, sessions, JWT
- [Access Control and API Security](/en/access-control-and-api-security/): RBAC, IDOR, rate limiting
- [Cloud Security](/en/cloud-security/): IAM, S3, IMDS, misconfiguration
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/): encryption, keys
- [Supply Chain Security](/en/supply-chain-security/): dependencies, SBOM
- [Security Testing and DevSecOps](/en/security-testing-and-devsecops/): SAST, DAST, fuzzing
- [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/): error messages, logs, race conditions
- [File Uploads and External Data](/en/file-uploads-and-external-data/): file uploads, webhooks, XML, zip files

{{< accordion question="Can SSRF be eliminated completely?" id="ssrf-elimination" >}}
It's hard, but you can reduce the risk a great deal. (1) A URL allowlist with only the domains you need. (2) An IP check that rejects private (RFC 1918), link-local and localhost addresses. (3) DNS pinning: look the name up once, then connect to that IP, which prevents DNS rebinding. (4) AWS IMDSv2, the metadata service that requires a token. (5) A network policy that restricts outbound traffic from the application server. (6) A proxy layer, so that the application never goes out to the internet directly. No single measure is 100% effective. You need defense in depth.
{{< /accordion >}}

{{< accordion question="What should I use instead of pickle?" id="pickle-alternatives" >}}
It depends on the data. (1) Structured data: JSON + Pydantic. (2) Binary data: MessagePack or Protobuf. (3) Configuration: YAML, with `safe_load`! (4) Cache: Redis with JSON serialization. (5) Sessions: a server-side session store or a signed cookie. Never read untrusted data with pickle, PHP unserialize or Java ObjectInputStream. If a legacy system forces you to use pickle, verify the data with an HMAC signature before you load it, and read only pickles you wrote yourself.
{{< /accordion >}}

{{< accordion question="React, Vue and Angular already protect against XSS. Why should I bother?" id="framework-xss" >}}
The frameworks protect text interpolation by escaping it automatically. But when you have to render HTML (a rich text editor, Markdown, user content), you end up using a bypass. At that point: (1) Use a sanitizing library such as DOMPurify. (2) For Markdown, use a marked + DOMPurify pipeline, sanitizing after the conversion. (3) Add a CSP (Content-Security-Policy) as an extra layer. (4) Keep your framework up to date, because new versions fix known bypasses. The framework is your first line of defense, but it isn't enough on its own.
{{< /accordion >}}
