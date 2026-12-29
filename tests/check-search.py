"""Verify canonical publication and strictly isolated opt-in counting without network traffic."""
import argparse
import json
import os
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
        self.ids = set()
        self.fragments = set()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag in {"a", "use"} and (a.get("href") or "").startswith("#"):
            self.fragments.add(a["href"][1:])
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

def git(*parts):
    return subprocess.check_output(["git", "-C", str(ROOT), *parts])

def route_ids(text):
    # Each entry in this site's ironRoutes table is an array with a stable public #art-… URL.
    table = re.search(r"\bconst\s+ironRoutes\s*=\s*\{(.*?)\}\s*;", text, re.S)
    if not table:
        raise ValueError("Cannot read the ironRoutes table")
    names = re.findall(r"""(?:^|,)\s*['"]?([\w-]+)['"]?\s*:\s*\[""", table.group(1))
    if not names or len(names) != len(set(names)):
        raise ValueError("Empty or duplicate gallery route")
    return set(names)

p = argparse.ArgumentParser()
p.add_argument("--baseline", help="optional exact pre-migration commit; compare all published bytes")
p.add_argument("--base", help="exact base SHA for every PR, including typo-only changes")
p.add_argument("--level", choices=("1", "2", "3", "4"), default="4")
p.add_argument("--decode", action="store_true", help="fully decode changed raster images")
args = p.parse_args()
html = (DOCS / "index.html").read_text(encoding="utf-8")
head = Head()
head.feed(html)
assert head.canonical == [URL], head.canonical
assert head.og == [URL], head.og
assert not any("noindex" in v or "none" in v for v in head.robots), head.robots
assert head.fragments <= head.ids, ("broken fragment", head.fragments - head.ids)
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
mode=json.loads((ROOT/".mina/publication.json").read_text())["analytics_mode"]
assert mode in {"search-only","consent","excluded"}, mode
for path in DOCS.rglob("*"):
    if path.is_file() and path.suffix.lower() in {".html", ".htm", ".js", ".mjs", ".cjs", ".css", ".svg", ".json"}:
        src = path.read_text(encoding="utf-8")
        if mode == "consent" and path == DOCS / "mina-measure.js":
            assert src.count("tag('event','page_view'") == 1, "only one generic page view declaration"
            assert "frame.sandbox = 'allow-scripts'" in src and "allow-same-origin" not in src
            assert "page_title:'MINA',page_referrer:''" in src
            assert "frame.srcdoc" in src and "frame.referrerPolicy = 'no-referrer'" in src
            assert "window.dataLayer" in src and "document.head.append(s)" in src
            assert src.count("https://www.googletagmanager.com/gtm.js?id=") == 1
        else:
            assert not ANALYTICS.search(src), path
if mode == "consent":
    assert html.count('src="mina-measure.js"') == 1
    assert re.search(r'<script\s+defer\s+src="mina-measure.js"', html).start() == html.index('<script'), "Consent exclusions must latch before any application script can normalize a preview URL"
    assert html.count('data-mina-consent') == 1
    assert '成人・保護者として許可する' in html and '許可しない・取り消す' in html
    assert '作品ごとの閲覧・操作、年齢や区分、食事・健康情報、入力、回答、結果、履歴は送信しません。' in html
    assert 'content="no-referrer"' in html
if args.base:
    if not re.fullmatch(r"[a-f0-9]{40}", args.base):
        raise ValueError("An exact base SHA is required")
    before = route_ids(git("show", f"{args.base}:docs/routes.js").decode())
    now = route_ids((DOCS / "routes.js").read_text(encoding="utf-8"))
    assert before <= now, ("lost gallery routes", sorted(before - now))
    assert {"home", "collection", "story", "food", "amount", "quiz"} <= head.ids, "lost section"
    changed = git("diff", "--name-only", "--no-renames", "-z", args.base, "HEAD", "--", "docs/").decode().split("\0")
    raster = []
    for name in filter(None, changed):
        path = ROOT / name
        if path.is_symlink() or not path.is_file() or not path.stat().st_size:
            raise ValueError(f"Removed, empty or linked publication file: {name}")
        ext = path.suffix.lower()
        if args.level in {"1", "2"} and ext in {".js", ".cjs", ".mjs", ".css"}:
            raise ValueError(f"Browser tests required for {name}")
        if ext == ".json":
            json.loads(path.read_text(encoding="utf-8"))
        if ext == ".svg":
            root = ET.parse(path).getroot()
            assert root.tag == "{http://www.w3.org/2000/svg}svg", name
        if ext in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".ico"}:
            raster.append(path)
    if args.decode:
        from PIL import Image
        for path in raster:
            with Image.open(path) as image:
                image.verify()
            with Image.open(path) as image:
                image.load()
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            print("raster=" + ("true" if raster else "false"), file=f)
            print("analytics_mode=" + mode, file=f)
    print(f"Level {args.level}: {len(now)} gallery routes, {len(raster)} changed raster images.")
if args.baseline:
    old = git("show", f"{args.baseline}:docs/index.html")
    stripped = (DOCS / "index.html").read_bytes().replace(("\n" + CANON + "\n" + OG).encode(), b"", 1)
    assert stripped == old, "only the canonical and og:url additions may change index.html"
    paths = git("ls-tree", "-r", "--name-only", "-z", args.baseline, "--", "docs/").decode().split("\0")
    for path in filter(None, paths):
        if path != "docs/index.html":
            assert (ROOT / path).read_bytes() == git("show", f"{args.baseline}:{path}"), path
    assert set(p.relative_to(ROOT).as_posix() for p in DOCS.rglob("*") if p.is_file()) == set(filter(None, paths)) | {"docs/sitemap.xml"}
print("Publication QA: one canonical URL, XML, existing assets, no analytics outside the consent-isolated module; baseline comparison if requested.")
