#!/usr/bin/env python3
"""Rank candidate long-form videos by current public view count.

Candidates live in assets/data/popular-candidates.json. The latest-video
updater appends each new long-form upload, so new videos can enter the
ranking as their views grow. Output: top 8 in popular-videos.json.
"""
import html
import json
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CANDIDATES = ROOT / "assets/data/popular-candidates.json"
OUT = ROOT / "assets/data/popular-videos.json"
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; ByMichelGil website updater)", "Accept-Language": "es"}

videos = []
for video_id in json.loads(CANDIDATES.read_text()):
    try:
        req = urllib.request.Request(f"https://www.youtube.com/watch?v={video_id}", headers=HEADERS)
        page = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
        views = int(re.findall(r'"viewCount":"(\d+)"', page)[0])
        title = html.unescape(re.findall(r'<meta property="og:title" content="([^"]+)"', page)[0])
    except Exception:
        continue
    videos.append({
        "videoId": video_id,
        "title": title,
        "viewCount": views,
        "url": f"https://www.youtube.com/watch?v={video_id}",
        "thumbnail": f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg",
    })

if videos:
    videos.sort(key=lambda v: v["viewCount"], reverse=True)
    OUT.write_text(json.dumps(videos[:8], ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(videos[:8], ensure_ascii=False))
else:
    print("No view counts fetched; keeping existing popular-videos.json")
