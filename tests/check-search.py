"""Verify search-only publication without sending any network traffic."""
import argparse
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
URL = "https://djnaoyaman.github.io/tetsugaku-collection/"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
CANON = f'<link rel="canonical" href="{URL}">'
OG = f'<meta property="og:url" content="{URL}">'
ANALYTICS = re.compile(r"googletagmanager|google-analytics|\bgtag\s*\(|\bdataLayer\b|\bGTM-[A-Z0-9]+\b|\bG-[A-Z0-9]{8,}\b|\bsendBeacon\s*\(", re.I)

class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.canonical = []
        self.og = []
        self.robots = []
        self.assets = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "head":
            self.in_head = True
        if self.in_head and tag == "link" and "canonical" in a.get("rel", "").split():
            self.canonical.append(a.get("href"))
        if self.in_head and tag == "meta" and a.get("property") == "og:url":
            self.og.append(a.get("content"))
        if tag == "meta" and a.get("name", "").lower() in {"robots", "googlebot"}:
            self.robots.append(a.get("content", "").lower())
        if tag in {"script", "img"} and a.get("src"):
            self.assets.append(a["src"])
        if tag == "link" and a.get("rel") in {"stylesheet","icon"}:
            self.assets.append(a["href"])
    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False

p = argparse.ArgumentParser()
p.add_argument("--baseline", help="optional exact pre-migration commit; compare all published bytes")
args = p.parse_args()
html = (DOCS / "index.html").read_text(encoding="utf-8")
head = Head()
head.feed(html)
assert head.canonical == [URL], head.canonical
assert head.og == [URL], head.og
assert not any("noindex" in v or "none" in v for v in head.robots), head.robots
for ref in head.assets:
    u = urlsplit(ref)
    assert not (u.scheme or u.netloc or u.query or u.fragment), ref
    assert (DOCS / u.path).is_file(), ref

root = ET.parse(DOCS / "sitemap.xml").getroot()
assert root.tag == NS + "urlset"
assert len(root) == 1 and root[0].tag == NS + "url"
assert len(root[0]) == 1 and root[0][0].tag == NS + "loc"
assert root[0][0].text == URL
assert sorted(p.relative_to(DOCS).as_posix() for p in DOCS.rglob("*.html")) == ["index.html"]
for path in DOCS.rglob("*"):
    if path.is_file() and path.suffix.lower() in {".html", ".js", ".css", ".svg"}:
        assert not ANALYTICS.search(path.read_text(encoding="utf-8")), path
if args.baseline:
    def git(*parts):
        return subprocess.check_output(["git", "-C", str(ROOT), *parts])
    old = git("show", f"{args.baseline}:docs/index.html")
    stripped = (DOCS / "index.html").read_bytes().replace(("\n" + CANON + "\n" + OG).encode(), b"", 1)
    assert stripped == old, "only the canonical and og:url additions may change index.html"
    paths = git("ls-tree", "-r", "--name-only", "-z", args.baseline, "--", "docs/").decode().split("\0")
    for path in filter(None, paths):
        if path != "docs/index.html":
            assert (ROOT / path).read_bytes() == git("show", f"{args.baseline}:{path}"), path
    assert set(p.relative_to(ROOT).as_posix() for p in DOCS.rglob("*") if p.is_file()) == set(filter(None, paths)) | {"docs/sitemap.xml"}
print("Search-only QA: one canonical URL, XML, existing assets, zero analytics signatures; baseline comparison if requested.")
