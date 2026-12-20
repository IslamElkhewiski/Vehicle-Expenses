#!/usr/bin/env python3
"""Keeps the security settings of index.html in sync after you edit the page.

  python3 update_security.py          recompute the Content-Security-Policy hash
                                      of the inline script (run after ANY edit
                                      of the <script> block, or the page will
                                      stop working in the browser)
  python3 update_security.py --sri    also download the 3 CDN libraries and pin
                                      them with integrity (SRI) hashes
                                      (needs internet; run once, and again if
                                      you change a library version)
"""
import base64, hashlib, os, re, sys, urllib.request

PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html")


def b64(raw, algo):
    return base64.b64encode(hashlib.new(algo, raw).digest()).decode()


def fetch(url):
    with urllib.request.urlopen(url, timeout=30) as r:
        return r.read()


def main(sri=False):
    html = open(PATH, encoding="utf-8").read()
    inline = re.findall(r"<script>(.*?)</script>", html, re.S)
    if len(inline) != 1:
        sys.exit("Expected exactly one inline <script> block, found %d" % len(inline))
    h = "sha256-" + b64(inline[0].encode("utf-8"), "sha256")
    html, n = re.subn(r"'sha256-[A-Za-z0-9+/=]+'", "'%s'" % h, html, count=1)
    if n != 1:
        sys.exit("CSP meta tag with a sha256 hash was not found")
    print("CSP hash updated:", h)
    if sri:
        def add(m):
            url = m.group(1)
            digest = "sha384-" + b64(fetch(url), "sha384")
            print("SRI", digest[:22] + "...", url)
            return '<script src="%s" integrity="%s" crossorigin="anonymous"></script>' % (url, digest)
        html = re.sub(r'<script src="(https://cdnjs[^"]+)"[^>]*></script>', add, html)
    open(PATH, "w", encoding="utf-8").write(html)


if __name__ == "__main__":
    main("--sri" in sys.argv)
