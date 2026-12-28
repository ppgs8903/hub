#!/usr/bin/env python3
"""Update latest YouTube videos + GitHub activity in index.html. Failures keep existing content."""
import pathlib, re, urllib.request, xml.etree.ElementTree as ET, json, html
ROOT = pathlib.Path(__file__).resolve().parent.parent
page = ROOT / "index.html"
text = page.read_text()
def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()
try:
    data = fetch("https://www.youtube.com/feeds/videos.xml?channel_id=UC63RGO88HCi10LZ5FZZJHmw")
    ns = {"a": "http://www.w3.org/2005/Atom"}
    entries = ET.fromstring(data).findall("a:entry", ns)[:5]
    items = []
    for e in entries:
        title = html.escape(e.findtext("a:title", "", ns))
        link = e.find("a:link", ns).get("href")
        items.append(f'<li><a href="{link}">{title}</a></li>')
    if items:
        text = re.sub(r"<!-- YOUTUBE:START -->.*?<!-- YOUTUBE:END -->",
                      "<!-- YOUTUBE:START -->\n<ul>" + "".join(items) + "</ul>\n<!-- YOUTUBE:END -->", text, flags=re.S)
except Exception as e:
    print("YouTube update skipped:", e)
try:
    events = json.loads(fetch("https://api.github.com/users/ppgs8903/events/public?per_page=10"))
    seen, items = set(), []
    for ev in events:
        repo = ev.get("repo", {}).get("name", "")
        label = {"PushEvent": "Pushed to", "WatchEvent": "Starred", "CreateEvent": "Created"}.get(ev.get("type"))
        if label and repo and (label, repo) not in seen:
            seen.add((label, repo)); items.append(f"<li>{label} {repo}</li>")
        if len(items) >= 5: break
    if items:
        text = re.sub(r"<!-- ACTIVITY:START -->.*?<!-- ACTIVITY:END -->",
                      "<!-- ACTIVITY:START -->\n<ul>" + "".join(items) + "</ul>\n<!-- ACTIVITY:END -->", text, flags=re.S)
except Exception as e:
    print("Activity update skipped:", e)
page.write_text(text)
print("done")
