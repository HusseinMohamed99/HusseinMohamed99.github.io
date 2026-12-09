#!/usr/bin/env python3
"""Update Refqa landing Play stats (downloads/rating/reviews) from Google Play.
Best-effort: only overwrites a value when it is found; never blanks existing data."""
import re, sys, urllib.request
URL = "https://play.google.com/store/apps/details?id=com.hsmsoftware.refqa&hl=en"
PAGE = "apps/refqa/index.html"
req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0"})
html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
found = {}
m = re.search(r'<div class="ClM7O">([0-9,]+\+?)</div><div class="g1rdde">Downloads</div>', html)
if m: found["downloads"] = m.group(1)
m = re.search(r'"([0-9]\.[0-9])"\s*,\s*([0-9,]+)\s*,\s*\[', html) or re.search(r'>([0-9]\.[0-9])<', html)
if m: found["rating"] = m.group(1)
m = re.search(r'([0-9,]+) reviews', html)
if m: found["reviews"] = m.group(1)
if not found:
    print("No stats found; leaving page unchanged."); sys.exit(0)
page = open(PAGE, encoding="utf-8").read()
for key, val in found.items():
    page = re.sub(r'(<span data-play="%s">)[^<]*(</span>)' % key, r"\g<1>%s\g<2>" % val, page)
open(PAGE, "w", encoding="utf-8").write(page)
print("Updated:", found)
