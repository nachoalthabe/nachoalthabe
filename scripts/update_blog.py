#!/usr/bin/env python3
"""Sync latest posts from the TechSed RSS feed into README.md."""

from __future__ import annotations

import email.utils
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

FEED_URL = "https://blog.tech-sed.com/en/rss.xml"
README_PATH = Path(__file__).resolve().parent.parent / "README.md"
START_MARKER = "<!-- BLOG-POSTS:START -->"
END_MARKER = "<!-- BLOG-POSTS:END -->"
MAX_POSTS = 5


def fetch_posts(url: str, limit: int = MAX_POSTS) -> list[str]:
    req = urllib.request.Request(url, headers={"User-Agent": "nachoalthabe-profile-sync/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        raw = resp.read()

    root = ET.fromstring(raw)
    items = root.findall("./channel/item")[:limit]
    lines: list[str] = []

    for item in items:
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        pub_date = (item.findtext("pubDate") or "").strip()
        if not title or not link:
            continue

        date_str = ""
        if pub_date:
            try:
                dt = email.utils.parsedate_to_datetime(pub_date)
                date_str = f" — `{dt.strftime('%Y-%m-%d')}`"
            except (TypeError, ValueError):
                date_str = ""

        lines.append(f"- [{title}]({link}){date_str}")

    return lines


def update_readme(posts: list[str]) -> bool:
    if not posts:
        return False

    content = README_PATH.read_text(encoding="utf-8")
    pattern = re.compile(
        rf"({re.escape(START_MARKER)}\n)(.*?)(\n{re.escape(END_MARKER)})",
        flags=re.DOTALL,
    )
    joined = "\n".join(posts)
    updated, count = pattern.subn(lambda m: f"{m.group(1)}{joined}{m.group(3)}", content, count=1)

    if count == 0 or updated == content:
        return False

    README_PATH.write_text(updated, encoding="utf-8")
    return True


def main() -> None:
    posts = fetch_posts(FEED_URL)
    changed = update_readme(posts)
    print(f"Synced {len(posts)} post(s); changed={changed}")


if __name__ == "__main__":
    main()
