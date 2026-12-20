# ByMichelGil Website

Official website for Michel Gil / @ByMichelGil.

Current version: **v0.0000001** — homepage skeleton, not public-ready.
Target public version: **v0.1** — first version considered ready for people to enter.

## Stack

- HTML
- CSS
- Vanilla JavaScript (minimal)
- GitHub Pages (static hosting)

No build step. No framework. No TypeScript and no Rust at this stage; see `docs/architecture.md`.

## Project structure

```text
.
├── index.html              # Homepage skeleton (v0.0000001)
├── about.html              # About subpage skeleton
├── connect.html            # Connect subpage skeleton
├── privacy.html            # Privacy subpage (living document)
├── terms.html              # Terms subpage (living document)
├── assets/
│   ├── css/
│   │   └── main.css        # Global styles and design tokens
│   ├── js/
│   │   └── main.js         # Minimal client behavior
│   └── images/
│       └── .gitkeep        # Real images added later, reviewed before publish
├── docs/
│   └── architecture.md     # Architecture decisions and future triggers
├── CHANGELOG.md
├── .editorconfig
└── .gitignore
```

About, Connect, Privacy and Terms are separate subpages, never homepage scroll sections. Privacy and Terms are living documents updated as the project grows.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Workflow

GitHub is the source of truth. Changes are not made directly on `main`.

1. Create a branch, for example `feature/homepage-skeleton-v0.0000001`.
2. Commit small, clear changes.
3. Open a Pull Request.
4. Michel reviews **Files changed**.
5. Merge only after approval.
6. GitHub Pages publishes from `main`.

This protects the live site from accidental changes.

## Versioning

- `v0.0000001`: first professional skeleton. Structure only, no real external links.
- `v0.1`: first public-ready version. Real links, real images, Beehiiv form connected, latest video connected, privacy/terms reviewed.

## Design and content rules

- Light background. No dark section backgrounds.
- Basic, sober, elegant, very minimal tech.
- Header: social icons left, `ByMichelGil` center, block links right.
- Differentiated blocks, no infinite scroll, no hidden primary sections.
- ESR separated from other brands; ESR code shown once.
- Newsletter block title is `Newsletter`, not `Vida en orden`.
- Plain factual copy. No AI filler phrases such as “sin ruido”, “sin vueltas”, “sin spam” or “en un solo lugar”.
- No gradients, glassmorphism, heavy shadows, chips/badges or generic AI landing-page patterns.

## Latest video automation

`scripts/update_latest_video.py` reads the channel long-form RSS feed and updates `assets/data/latest-video.json`. GitHub Actions runs it daily and commits only that JSON file when the latest video changes. Popular videos carousel ranks candidate long-form videos by current public view count daily (`scripts/update_popular_videos.py`), top 8, rendered from `assets/data/popular-videos.json`. New long-form uploads are appended to the candidate pool automatically.

<!-- Cloudflare preview test -->
