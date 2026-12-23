---
title: 'Errors, Logging and Business Logic'
description: 'Code that stays closed when something fails, safe logging, password resets, race conditions and business logic flaws.'
lastmod: 2026-12-23
slug: 'errors-logging-and-business-logic'
hero: '/img/hero/haftalik-kontrol.webp'
---

A shop has a discount coupon that works once. Someone opens twenty tabs and clicks "apply" in all of them at the same moment. The coupon works twenty times. There's no SQL injection, no XSS, and every scanner is green. The code did exactly what it said. The problem is that nobody asked "what if they arrive together?"

**Rule of thumb:** Some security holes aren't in wrong code, they're in the case nobody thought about. Ask: "What if it fails? What if it comes twice? What if they skip a step?"

The OWASP Top 10:2025 gives two of these topics their own entries: logging and alerting failures (A09) and mishandling of exceptional conditions (A10).

## 61.1 When Something Fails, Keep the Door Shut

When the power goes out, does your door lock open or stay shut? Your code faces the same question. What happens if the permission service doesn't answer?

```python
# BAD: Lets everyone in when there is an error (fail-open)
def can_delete(user, document):
    try:
        return permission_service.check(user.id, 'delete', document.id)
    except Exception:
        return True  # "We do not want to annoy the user"

# GOOD: Refuses when there is an error (fail-closed)
def can_delete(user, document):
    try:
        return permission_service.check(user.id, 'delete', document.id)
    except Exception:
        logger.exception('permission check failed')
        return False
```

The same thinking applies everywhere. Couldn't verify the signature? Treat it as invalid. The virus scan didn't run? Hold the file back. Couldn't read the configuration? Don't start the app.

## 61.2 Tell the User Little, Tell the Log a Lot

A file path, an SQL query or a library version on an error page is a map for an attacker.

```python
import logging
import uuid
from werkzeug.exceptions import HTTPException

logger = logging.getLogger(__name__)

@app.errorhandler(Exception)
def handle_error(error):
    if isinstance(error, HTTPException):
        return error  # Expected errors such as 404 and 403
    error_id = uuid.uuid4().hex
    # The details go only to the log
    logger.exception('unexpected error id=%s', error_id)
    # A number is enough for the user
    return {'error': 'Something went wrong', 'id': error_id}, 500
```

The user gives the number to support, and you look it up in the log. Everyone is happy except the attacker.

## 61.3 What to Log and What Not To

```python
# BAD: The password is in the log. Everyone who reads the log
# sees it, and backups keep it for years
logger.info(f"login: {username} {password}")

# GOOD: Who, from where, what happened. %r escapes line
# breaks, so nobody can add fake log lines
logger.info("login failed user=%r ip=%s", username, request.remote_addr)
```

| Log this | Never log this |
|-------|--------------|
| Successful and failed logins | Passwords, not even mistyped ones |
| Refused access (403) | Session cookies, tokens, API keys |
| Changes to passwords, emails and permissions | Card numbers, CVV |
| What administrators do | National ID numbers, health data |
| Failed validation and signature checks | The whole request body |

{{< alert level="warning" >}}
**Don't log mistyped passwords either.** People are usually one letter off, or they type the password of another site. Some also type their password into the username box, so be careful with "unknown username" entries too.
{{< /alert >}}

A log nobody looks at isn't a log. Set up alerts at least for these: many failed logins on one account, many 403s from one IP address, a new administrator, logs that suddenly stop. Send your logs somewhere the app can't delete them. The first thing an intruder does is wipe their tracks.

## 61.4 Race Conditions

```python
# BAD: There is a gap between checking and marking
coupon = db.execute(
    "SELECT used FROM coupons WHERE code = ?", (code,)
).fetchone()
if coupon and not coupon[0]:
    apply_discount(order)
    db.execute("UPDATE coupons SET used = 1 WHERE code = ?", (code,))

# GOOD: Checking and marking in one step. Only one request can change the row
def redeem_coupon(db, code):
    result = db.execute(
        "UPDATE coupons SET used = 1 WHERE code = ? AND used = 0",
        (code,)
    )
    db.commit()
    return result.rowcount == 1
```

If two requests both hear "not used yet" at the same moment, both get through. The fix is to let the database check and change it **in a single operation**. The same flaw shows up in withdrawals, stock counts, voting, invitation codes and "first 100 customers" offers.

## 61.5 Password Resets

"Forgot your password?" is where people build a solid front door and then put a paper one at the back.

```python
import hashlib
import secrets
import time

def request_reset(db, email):
    user = db.execute(
        "SELECT id FROM users WHERE email = ?", (email,)
    ).fetchone()
    if user:
        token = secrets.token_urlsafe(32)
        db.execute("DELETE FROM resets WHERE user_id = ?", (user[0],))
        db.execute(
            "INSERT INTO resets (token_hash, user_id, expires) "
            "VALUES (?, ?, ?)",
            (hashlib.sha256(token.encode()).hexdigest(),
             user[0], time.time() + 1800)
        )
        db.commit()
        send_mail(email, f"https://example.com/reset#{token}")
    return "If this address is registered, we have sent a link."

def use_reset(db, token):
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    row = db.execute(
        "DELETE FROM resets WHERE token_hash = ? AND expires > ? "
        "RETURNING user_id",
        (token_hash, time.time())
    ).fetchone()
    db.commit()
    return row[0] if row else None  # Works once: it is deleted when used
```

What matters in this code:

- **The same answer every time.** "No such user" tells people who is a member. Timing can give it away too, so send the email in the background through a queue.
- **You store a hash, not the token itself.** If the database leaks, the links are useless.
- **30 minutes and one use.** A new request cancels the old one.
- **The domain in the link is fixed.** Don't build it from the request's `Host` header. An attacker could put in their own domain and have the token delivered to them.
- **After the reset,** close all sessions and tell the user by email. Don't let it bypass two-step verification.
- Put a [rate limit](/en/access-control-and-api-security/) on this endpoint.

Don't use security questions. "Your mother's maiden name" isn't a secret.

## 61.6 Business Logic Flaws

No scanner will find these, because only you know the rules.

- **The price comes from the request:** `{"product": 5, "price": 1}`. Always calculate the price on the server.
- **Negative quantity:** Putting -3 items in the basket lowers the total. Check the lower limit.
- **Skipping steps:** Going straight past payment to the "order complete" address. At every step, check on the server that the previous one is finished.
- **Refund loop:** Buy with a coupon, get a refund at full price.
- **Free trials:** Endless free months with `sam+1@`, `sam+2@`.

{{< scenario label="The Cheating Game" >}}
You've finished a new feature. Give someone on the team ten minutes with one job: cheat. Get it for free, get it twice, get someone else's, skip the queue. Turn every trick they find into a test. This game finds what most scanning tools can't, and it's cheap: it costs you a coffee.
{{< /scenario >}}

{{< dodont >}}
+ Refuse when something goes wrong
+ Give the user an error number, put the details in the log
+ Check and change in a single database operation
+ Work out the price, the permission and the step on the server
+ Turn cheating scenarios into automated tests
- Don't swallow errors with an empty `except: pass`
- Don't log passwords, tokens or card numbers
- Don't say "this email isn't registered"
- Don't trust hidden form fields
{{< /dodont >}}

{{< checklist title="Errors, Logging and Business Logic Checklist" >}}
- Access is refused when the permission service is down
- Detailed error pages are switched off in production
- The logs have been checked for secrets
- Critical events trigger an alert and someone reads it
- One-time actions have been tested with simultaneous requests
- Reset links are short-lived and work once
- Price and quantity are checked on the server
{{< /checklist >}}

**Analogy:** The theme park checks every ticket, but you can walk back in through the exit. The person at the gate does a perfect job. The hole is that nobody who drew the plan thought about people entering through the way out.

## Related Chapters

- [Access Control and API Security](/en/access-control-and-api-security/)
- [Authentication and Session Management](/en/authentication-and-sessions/)
- [Incident Response](/en/incident-response/)
- [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/)
- [File Uploads and External Data](/en/file-uploads-and-external-data/)
