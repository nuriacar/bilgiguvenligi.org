---
title: 'File Uploads and External Data'
description: 'Safe file uploads, zip bombs and zip slip, XXE, webhook signature checks, and why you should not trust data from other APIs.'
lastmod: 2026-12-23
slug: 'file-uploads-and-external-data'
hero: '/img/hero/veri-paylasimi.webp'
---

You added a button for uploading a profile photo. One user uploads `holiday.jpg`. Another uploads `cat.php`. Your server saves both in the same folder. Then the second person types `site.com/uploads/cat.php` into their browser and starts running commands on your server. There was no clever attack in between. You said "bring me a file", and they did.

**Rule of thumb:** Whatever its name says, anything from outside is a stranger until you've looked at what's in it. Files, XML, webhooks, another company's API: all of it.

## 63.1 File Uploads

### Bad Code (Vulnerable)

```python
# BAD: Trusts the file name and extension
@app.post('/photo')
def upload_photo():
    file = request.files['photo']
    file.save('static/uploads/' + file.filename)
    return 'ok'
```

There are four problems in these three lines:

- The attacker controls `file.filename`. With `../../app.py` they can overwrite another file.
- The file lands in a folder the server hands out. If they upload `.html` or `.svg`, the script inside runs on your site. On a server that runs PHP, a `.php` file runs commands.
- There's no size limit. A 50 GB file fills the disk.
- Checking the `Content-Type` header doesn't help, because the attacker writes that too.

### Good Code (Secure)

```python
import secrets
from pathlib import Path
from flask import Flask, abort, request
from PIL import Image

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5 MB limit
UPLOAD_DIR = Path('/srv/uploads')  # Outside the web root
ALLOWED = {'JPEG': '.jpg', 'PNG': '.png', 'WEBP': '.webp'}

@app.post('/photo')
def upload_photo():
    file = request.files.get('photo')
    if file is None:
        abort(400)
    try:
        # Looks at the content, not the name
        image = Image.open(file.stream, formats=list(ALLOWED))
        extension = ALLOWED[image.format]
        image = image.convert('RGB')
        # Pillow keeps the JPEG comment when saving;
        # clear it so only pixels remain
        image.info = {}
    except (OSError, ValueError, SyntaxError, Image.DecompressionBombError):
        abort(400)
    name = secrets.token_hex(16) + extension  # We choose the name
    image.save(UPLOAD_DIR / name)
    return {'file': name}, 201
```

Why does this work? Opening the image, clearing its metadata and saving it again leaves hidden scripts and extras such as location data behind. You choose the name, so path tricks are over. The folder is outside the web root, so nobody can run the file directly.

With files that aren't images (PDF, Word), saving them again is hard. In that case:

- Serve files from **a separate domain** (`example-files.com`, not `files.example.com`). Even if a script runs, it can't reach your session cookie.
- Add the headers `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`, so the browser downloads the file instead of opening it.
- Check permission again on download. A random name doesn't replace an access check.
- Scan for malware, but don't let that be your only defense.

{{< alert level="warning" >}}
**An SVG isn't a picture, it's a document.** It can carry JavaScript. Don't accept SVG files from users. If you must, serve them from a separate domain and as a download.
{{< /alert >}}

## 63.2 Zip Files

Unpacking a zip hides two traps. **Zip slip:** a file inside the archive can be called `../../etc/cron.d/x` and end up outside your folder. **Zip bomb:** a file of a few kilobytes unpacks into gigabytes.

```python
import zipfile
from pathlib import Path

MAX_TOTAL = 100 * 1024 * 1024  # 100 MB
MAX_FILES = 1000

def safe_extract(archive_path, target):
    target = Path(target).resolve()
    with zipfile.ZipFile(archive_path) as archive:
        members = archive.infolist()
        if (len(members) > MAX_FILES
                or sum(m.file_size for m in members) > MAX_TOTAL):
            raise ValueError('archive too large')
        for member in members:
            if not (target / member.filename).resolve().is_relative_to(target):
                raise ValueError('path outside the target folder')
        archive.extractall(target)
```

Python's `extractall` strips `..` parts by itself, but the libraries of many other languages don't. Writing the check out also documents your intent, and it rejects a suspicious archive instead of quietly fixing it.

## 63.3 XXE (XML External Entity)

XML has a forgotten feature: a document can say "put the contents of that file here".

```xml
<?xml version="1.0"?>
<!DOCTYPE order [
  <!ENTITY file SYSTEM "file:///etc/passwd">
]>
<order><note>&file;</note></order>
```

If your parser obeys, the note on the order now contains your server's user list. The same trick can make it send requests to addresses inside your network (see [SSRF](/en/other-web-vulnerabilities/)).

```python
# pip install defusedxml
from defusedxml.ElementTree import fromstring

# Raises an error on DTDs and entities
root = fromstring(xml_text, forbid_dtd=True)
```

- **Python:** The built-in `xml.etree` doesn't load external entities, but use `defusedxml` against nested entities that blow up memory.
- **Java:** Many parsers have DTDs switched on by default. Set the `disallow-doctype-decl` feature to `true`.
- **PHP:** From 8.0 on, external entities aren't loaded by default. Don't pass the `LIBXML_NOENT` flag, because it switches them back on.
- **The place people forget:** `.docx`, `.xlsx` and `.svg` files are XML inside too.

## 63.4 Checking Webhooks

Your payment provider calls your address to say "the money has arrived". Anyone who finds that address can call it too. If you don't check the signature, anyone can mark their own order as paid.

```python
import hashlib
import hmac
import os
import time
from flask import Flask, abort, request

app = Flask(__name__)
WEBHOOK_SECRET = os.environ['WEBHOOK_SECRET'].encode()

@app.post('/webhook/payment')
def payment_webhook():
    body = request.get_data()  # Raw body: the signature is calculated over this
    timestamp = request.headers.get('X-Timestamp', '')
    signature = request.headers.get('X-Signature', '')
    if not timestamp.isdecimal() or abs(time.time() - int(timestamp)) > 300:
        abort(400)  # Stops old requests from being sent again
    expected = hmac.new(
        WEBHOOK_SECRET,
        timestamp.encode() + b'.' + body,
        hashlib.sha256
    ).hexdigest()
    # Constant-time comparison
    if not hmac.compare_digest(expected.encode(), signature.encode()):
        abort(401)
    event = request.get_json()
    if already_processed(event['id']):  # The same event can arrive twice
        return '', 200
    process(event)
    return '', 200
```

{{< alert level="info" >}}
Header names and the exact text that gets signed differ between providers. If your provider has an official library, use that instead of calculating the signature yourself. The code above shows the idea.
{{< /alert >}}

Three common mistakes: parsing the JSON and turning it back into text before calculating the signature (one space changes and it no longer matches), comparing with `==`, and carrying on when the signature is wrong because "it's probably the test environment".

## 63.5 Data from Someone Else's API

"They're our partner" isn't validation. If they get hacked, the data you receive belongs to the attacker.

- Check the response against a schema: the fields you expect, in the types you expect.
- Set a timeout: `requests.get(url, timeout=5)`. Without one, their outage becomes your outage.
- Escape it when you display it, use parameters when you query with it. It's the same [injection](/en/injection-attacks/) even when it doesn't come from a user.
- Don't follow redirects blindly.

{{< scenario label="Scenario: Uploading a CV" >}}
A company accepts PDFs on its job application page and only looks at the extension. An attacker uploads `cv.pdf.html`. The file opens from the company's own domain. When someone in HR clicks it, the script in the page uses their session to download every applicant's details. One "download" header and a separate domain would have stopped it.
{{< /scenario >}}

{{< dodont >}}
+ Work out the file type from its content
+ Generate the file name yourself
+ Store files outside the web root, on a separate domain if you can
+ Check webhook signatures over the raw body
+ Set timeouts on outgoing requests
- Don't trust the extension or the Content-Type header
- Don't display users' SVG files inside your site
- Don't unpack an archive without checking its size
- Don't process a webhook whose signature doesn't match
{{< /dodont >}}

{{< checklist title="External Data Checklist" >}}
- Uploads have a size limit
- There's a list of allowed types, checked against the content
- Uploaded files can't be run on the server
- Permission is checked on download
- DTDs are switched off in the XML parser
- Webhooks are checked for signature, time and repeats
- Responses from other APIs are checked against a schema
{{< /checklist >}}

**Analogy:** A good doorman doesn't put a box next to the safe just because the label says "books". They check who sent it, keep it at the door and let the owner know. Your upload form is that door.

## Related Chapters

- [Other Critical Web Vulnerabilities](/en/other-web-vulnerabilities/)
- [Injection Attacks and Defense](/en/injection-attacks/)
- [Access Control and API Security](/en/access-control-and-api-security/)
- [Errors, Logging and Business Logic](/en/errors-logging-and-business-logic/)
