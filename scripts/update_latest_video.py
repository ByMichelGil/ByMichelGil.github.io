#!/usr/bin/env python3
"""Update assets/data/latest-video.json from the channel long-form RSS feed."""
import json
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

CHANNEL_ID = "UCS5o3iKjNTeNqM0UhGpOJ4Q"
PLAYLIST_ID = "UULF" + CHANNEL_ID[2:]  # long-form uploads only
FEEDS = [
    f"https://www.youtube.com/feeds/videos.xml?playlist_id={PLAYLIST_ID}",
    f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}",
]
OUT = Path(__file__).resolve().parents[1] / "assets/data/latest-video.json"
NS = {"atom": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}

root = None
for feed_url in FEEDS:
    for attempt in range(3):
        try:
            req = urllib.request.Request(feed_url, headers={"User-Agent": "Mozilla/5.0 (compatible; ByMichelGil website updater)"})
            with urllib.request.urlopen(req, timeout=30) as response:
                root = ET.fromstring(response.read())
            break
        except (urllib.error.URLError, ET.ParseError):
            time.sleep(2 * (attempt + 1))
    if root is not None:
        break

if root is None:
    print("YouTube RSS unavailable; keeping existing latest-video.json")
    raise SystemExit(0)

entry = root.find("atom:entry", NS)
video_id = entry.findtext("yt:videoId", namespaces=NS)
data = {
    "videoId": video_id,
    "title": entry.findtext("atom:title", namespaces=NS),
    "publishedAt": entry.findtext("atom:published", namespaces=NS),
    "url": f"https://www.youtube.com/watch?v={video_id}",
    "thumbnail": f"https://i.ytimg.com/vi/{video_id}/maxresdefault.jpg",
}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
candidates_path = OUT.parent / "popular-candidates.json"
try:
    candidates = json.loads(candidates_path.read_text())
except Exception:
    candidates = []
if video_id not in candidates:
    candidates.append(video_id)
    candidates_path.write_text(json.dumps(candidates, indent=2) + "\n")
print(json.dumps(data, ensure_ascii=False))
