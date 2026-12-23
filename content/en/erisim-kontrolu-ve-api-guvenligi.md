---
title: 'Access Control and API Security'
description: 'Access control models such as RBAC and ABAC, IDOR, path traversal, CORS and API rate limiting, with Python examples of a secure design.'
lastmod: 2026-12-23
slug: 'access-control-and-api-security'
hero: '/img/hero/eklenti-ve-uygulama-izinleri.webp'
---

In 2018, a flaw came to light in an API of the US Postal Service (USPS) that exposed the account details of about 60 million users. The cause: anyone signed in to the site could look up the account details of other users. The API asked "are you signed in?" and never asked "are you allowed to see this data?" It is a classic authorization failure from the IDOR (insecure direct object reference) family.

Authentication asks "who are you?" Access control, or authorization, asks "are you allowed to do this?" Being signed in doesn't mean having access to everything. An ordinary user can't see the admin panel. An employee in one department can't read another department's data. Access control draws that line.

**Rule of thumb:** Check permission on every request, for every resource. "The user is signed in" doesn't mean "the user may do anything". Authentication gets you through the front door (see [Authentication and Session Management](/en/authentication-and-sessions/)). Access control decides which rooms you can enter.

**Quick tip:** Look for the `/api/users/{id}` pattern in your API endpoints. If changing `{id}` returns another user's data, you have an IDOR flaw.

## 60.1 Access Control Models

There are four basic access control models:

**DAC (Discretionary Access Control):** The owner of a resource decides who gets access. Think of "share this file with Emma". It's flexible but weak: users can give access to the wrong person.

**MAC (Mandatory Access Control):** The system sets the access rules centrally and users can't change them. It's used in military systems. Nobody without "Secret" clearance can see a document classified "Secret". It's the strictest model.

**RBAC (Role-Based Access Control):** Permissions belong to roles, and users are assigned to roles. An "Editor" can write, a "Viewer" can read. This is the most common model in organizations.

**ABAC (Attribute-Based Access Control):** Permissions come from policies. The system weighs the attributes of the user (department, job), the resource (sensitivity level) and the environment (time, IP address) together. For example: "finance staff can open financial reports Monday to Friday, 9:00 to 18:00, from an office IP address".

### Implementing RBAC (Python)

```python
from functools import wraps
from enum import Enum

class Role(Enum):
    ADMIN = "admin"
    EDITOR = "editor"
    VIEWER = "viewer"

# Role -> permission mapping
ROLE_PERMISSIONS = {
    Role.ADMIN: {"read", "write", "delete", "manage_users"},
    Role.EDITOR: {"read", "write"},
    Role.VIEWER: {"read"},
}

def require_permission(permission: str):
    """Decorator: this route requires a specific permission"""
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            user = get_current_user()  # Get the user from the request
            if not user:
                return {"error": "Not signed in"}, 401
            
            user_permissions = ROLE_PERMISSIONS.get(user.role, set())
            if permission not in user_permissions:
                return {"error": "Access denied"}, 403
            
            return func(*args, **kwargs)
        return wrapper
    return decorator

# Usage
@app.route('/api/users/<id>', methods=['DELETE'])
@require_permission('delete')
def delete_user(id):
    # Only users with the ADMIN role can get here
    User.delete(id)
    return {"status": "deleted"}
```

{{< alert level="tip" >}}
Apply "least role" when you design RBAC. Making someone an "admin" is easy, taking it back is hard. Start with "viewer" and add permissions as the need arises. Review roles regularly too: people change jobs, and their old permissions tend to stay behind.
{{< /alert >}}

## 60.2 IDOR (Insecure Direct Object Reference)

IDOR means a user can directly reach a resource that isn't theirs. The system says "the user is signed in" and never asks "is this user allowed to see this resource?"

### Bad Code (Vulnerable)

```python
@app.route('/api/orders/<int:order_id>')
def get_order(order_id):
    # WARNING: Only order_id is used
    # The user's permission is NOT checked
    order = Order.query.get(order_id)
    return order.to_dict()
```

The attacker changes the URL from `/api/orders/1` to `/api/orders/2`, `/api/orders/3` and so on, and reads other people's orders.

### Good Code (Secure)

```python
@app.route('/api/orders/<int:order_id>')
@require_permission('read')
def get_order(order_id):
    user = get_current_user()
    order = Order.query.get(order_id)
    
    if not order:
        return {"error": "Order not found"}, 404
    
    # IS THIS USER ALLOWED TO ACCESS THIS ORDER?
    if order.user_id != user.id and user.role != Role.ADMIN:
        # 404 instead of 403: don't reveal that it exists
        return {"error": "Order not found"}, 404
    
    return order.to_dict()
```

{{< alert level="warning" >}}
This flaw is number one in the OWASP API Security Top 10, where it is called Broken Object Level Authorization (BOLA). It's so common because developers fall for the idea that "I did authentication, so I don't need an authorization check". For every access to every resource, the question "can this user access this resource?" is MANDATORY.
{{< /alert >}}

**Using UUIDs:** Sequential numeric IDs (1, 2, 3...) give attackers targets that are easy to guess. UUIDs don't "fix" IDOR, but they make it harder to exploit:

```python
import uuid

class Order(db.Model):
    # Use a UUID instead of an int
    # The attacker can't try 1, 2, 3 in order
    id = db.Column(
        db.String(36), primary_key=True,
        default=lambda: str(uuid.uuid4())
    )
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
```

If you switch, the route has to change too: `<uuid:order_id>` instead of `<int:order_id>`, converted with `str()` before the lookup. And keep the authorization check. UUIDs leak through shared links, logs and emails.

## 60.3 Path Traversal

In path traversal, an attacker reaches directories in the file system that should be off limits. The application takes a file name from the user and reads the file. If the attacker sends `../../etc/passwd`, the application ends up reading an operating system file.

### Bad Code (Vulnerable)

```python
import os

@app.route('/download/<filename>')
def download_file(filename):
    # WARNING: The file name from the user goes straight into the file path
    filepath = os.path.join('/app/uploads', filename)
    with open(filepath, 'r') as f:
        return f.read()
```

The attacker sends this as the `filename` parameter:

```
../../../../etc/passwd
```

`os.path.join` turns it into `/app/uploads/../../../../etc/passwd`. The operating system reads `..` as "parent directory" and opens `/etc/passwd`.

Don't be fooled if this exact example seems safe when you try it. Flask's plain `<filename>` doesn't accept slashes, so the request never reaches the function. As soon as the route is written as `<path:filename>`, or the name comes from a query parameter, a form or a JSON body, the attack works. An absolute path does too: `os.path.join` throws away `/app/uploads` when the second part starts with `/`.

### Good Code (Secure)

```python
import os
import re
from pathlib import Path

@app.route('/download/<filename>')
def download_file(filename):
    # 1. Check for a safe file name: only letters,
    #    digits, dots, underscores, hyphens
    if not re.fullmatch(r'[a-zA-Z0-9._-]+', filename):
        return {"error": "Invalid file name"}, 400
    
    # 2. Resolve the absolute path and make sure it stays inside the limits
    base_dir = Path('/app/uploads').resolve()
    filepath = (base_dir / filename).resolve()
    
    # 3. Is the resolved path inside the base directory?
    # DON'T use startswith: "/app/uploads_private"
    # also starts with "/app/uploads"
    if not filepath.is_relative_to(base_dir):
        return {"error": "Access denied"}, 403
    
    if not filepath.is_file():
        return {"error": "File not found"}, 404
    
    # from flask import send_file
    return send_file(filepath, as_attachment=True)
```

**Three layers of defense:**
1. Validate the input against an allowlist (safe characters only)
2. Resolve `..` parts and symbolic links with `Path.resolve()`
3. Check with `is_relative_to()` that the resolved path is inside the base directory (Python 3.9+)

These layers keep the attacker inside the folder. They don't decide whose file it is. If the uploads belong to different users, you need the ownership check from section 60.2 as well.

## 60.4 CORS Security

CORS (Cross-Origin Resource Sharing) is the mechanism that lets a web page read responses from an API on another origin. By default the browser applies the same-origin policy: JavaScript on `evil.com` can't read responses from the API on `app.com`. Note that simple requests, such as a form POST, still reach the server. That's why CORS isn't a protection against CSRF.

CORS relaxes the same-origin policy. Configure it wrongly, and any site can read data from your API.

### Bad Configuration

```python
# BAD: Open to everyone
@app.after_request
def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'  # DANGEROUS!
    # EVEN MORE DANGEROUS!
    response.headers['Access-Control-Allow-Credentials'] = 'true'
    return response
```

Browsers reject the combination of `Access-Control-Allow-Origin: *` and `Access-Control-Allow-Credentials: true`, because the specification forbids it. Some developers get around this by reflecting the `Origin` header:

```python
# BAD: Reflecting the Origin header
origin = request.headers.get('Origin')
# ACCEPTS EVERY ORIGIN!
response.headers['Access-Control-Allow-Origin'] = origin
```

Together with the credentials header, this lets any site send requests with the user's credentials and read the answers. A disaster.

### Good Configuration

```python
ALLOWED_ORIGINS = {
    'https://app.example.com',
    'https://admin.example.com',
}

@app.after_request
def add_cors_headers(response):
    origin = request.headers.get('Origin')
    
    # Allow ONLY trusted origins
    if origin in ALLOWED_ORIGINS:
        response.headers['Access-Control-Allow-Origin'] = origin
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        response.headers['Access-Control-Allow-Methods'] = (
            'GET, POST, PUT, DELETE')
        response.headers['Access-Control-Allow-Headers'] = (
            'Content-Type, Authorization')
    
    # Always set it: a cache must not serve one origin's response to another
    response.vary.add('Origin')
    return response
```

{{< alert level="info" >}}
CORS is a browser mechanism. Clients that aren't browsers (curl, Postman, mobile apps) aren't affected by it. Don't mistake CORS for "API security". It only answers the question "can JavaScript on another site read my API's responses?" Real API security needs authentication, authorization and rate limiting.
{{< /alert >}}

## 60.5 API Rate Limiting and Security

Rate limiting caps how many requests a user (or an IP address) can make in a given period. It's a first line of defense against brute force, credential stuffing (trying passwords leaked from other sites) and floods of requests to your application.

```python
import time
from collections import defaultdict
from functools import wraps

# Simple in-memory rate limiter (use Redis in production)
request_counts = defaultdict(list)

def rate_limit(max_requests: int, window_seconds: int):
    """Decorator: limits the number of requests in a given period"""
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            user = get_current_user()
            # One counter per endpoint, so ordinary calls
            # don't use up the login limit
            key = (func.__name__, user.id if user else request.remote_addr)
            
            now = time.time()
            # Count the requests in the last window_seconds seconds
            recent = [
                t for t in request_counts[key]
                if now - t < window_seconds
            ]
            request_counts[key] = recent
            
            if len(recent) >= max_requests:
                return {"error": "Too many requests"}, 429  # Too Many Requests
            
            request_counts[key].append(now)
            return func(*args, **kwargs)
        return wrapper
    return decorator

# Usage: 60 requests per minute per user
@app.route('/api/data')
@rate_limit(max_requests=60, window_seconds=60)
def get_data():
    return {"data": "..."}
```

**Three layers of rate limiting** (the numbers are starting points, adjust them to your own traffic):

| Layer | Limit | Purpose |
|--------|-------|------|
| Global | 10,000 requests/min/IP | Slowing down floods |
| User | 60 requests/min/user | Preventing abuse |
| Sensitive endpoint | 5 requests/min on login | Brute force protection |

A large DDoS attack fills your connection before a request ever reaches this code. For that you need protection in front of your servers, from your hosting provider or a CDN.

{{< dodont >}}
+ Check authorization for every access to every resource
+ Use UUIDs instead of sequential IDs
+ Use resolve() + is_relative_to() against path traversal
+ Allow only trusted origins in CORS
+ Apply strict rate limiting to sensitive endpoints
- Don't skip authorization because "authentication is done"
- Don't combine Access-Control-Allow-Origin: * with credentials: true
- Don't put user input directly into a file path
{{< /dodont >}}

{{< accordion question="Can I use RBAC and ABAC together?" id="rbac-abac-mix" >}}
Yes, and it is a good idea. Use RBAC as the main framework (admin, editor, viewer) and ABAC for fine-tuning. A rule such as "has the Editor role AND works in finance AND it is between 9:00 and 18:00 AND is connecting from an office IP address" combines the two. Many enterprise systems work this way.
{{< /accordion >}}

{{< accordion question="What is an API gateway, and do I need one for rate limiting?" id="api-gateway" >}}
An API gateway (Kong, AWS API Gateway, NGINX) is a reverse proxy that all API requests pass through. It takes jobs such as rate limiting, authentication, logging and request transformation off your API's hands. You don't have to have one, but with microservices it is a lifesaver. In a single monolithic API you can do rate limiting inside the application. With ten microservices, you manage it in one place at the gateway instead of writing it ten times. Checks such as "does this order belong to this user?" still belong in the service itself, because the gateway doesn't know your data.
{{< /accordion >}}

{{< scenario label="Scenario: A Data Leak Through IDOR" >}}
Users of a fintech app can see their own transactions at `/api/transactions/12345`. The developer built authentication and forgot authorization. One user starts changing the ID in the URL and sees other people's transactions, then scans every transaction ID from 1 to 100,000. The financial data of 50,000 users leaks. Now the clock is ticking. Under the GDPR, the company has to notify the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of the breach, unless it is unlikely to put people at risk. Under Turkey's KVKK, the Personal Data Protection Board also expects notification within 72 hours of the company learning of the breach. A company with users in both places may have to do both. Other countries have their own rules and deadlines. The fix would have been a single check: `if transaction.user_id != current_user.id: return {"error": "Not found"}, 404`. Authentication isn't enough, authorization is a must.
{{< /scenario >}}

{{< checklist title="Access Control and API Security Checklist" >}}
- Every endpoint has an authorization check
- IDOR check: users can access only their own resources
- UUIDs are used instead of sequential numeric IDs
- File paths are protected against path traversal
- CORS is open only to trusted origins
- Rate limiting: global + user + sensitive endpoint
- The login endpoint has brute force protection (temporary lock or delay after 5 attempts)
- API keys are stored hashed, not in plain text
{{< /checklist >}}

**Real incident:** Up to 2019, attackers abused Facebook's feature for finding friends by uploading your contacts. They uploaded huge numbers of generated phone numbers and learned which number belonged to which profile. Facebook fixed the feature in August 2019, but the collected data was published in April 2021: phone numbers and profile details of 533 million users. In November 2022 the Irish Data Protection Commission fined Meta 265 million euros under the GDPR, for failing to build in data protection by design and by default. The lesson: even a feature that looks "normal" leaks data if it allows bulk queries. Alongside authorization, you need rate limiting and detection of bulk use.

**Analogy:** Access control works like the key cards in a hotel. Anyone with a reservation gets past the front desk (authentication). But not every guest has a card for every room (authorization). Your card opens only your room. IDOR is a hotel where the lock never checks whose card it is: you simply write another room number on yours, and the door opens.

## Related Chapters

- [Authentication and Session Management](/en/authentication-and-sessions/)
- [Secure Coding Fundamentals](/en/secure-coding-fundamentals/)
- [Cryptography and Secrets Management](/en/cryptography-and-secrets/)
- [Injection Attacks and Defense](/en/injection-attacks/)
- [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/)
- [File Uploads and External Data](/en/file-uploads-and-external-data/)
