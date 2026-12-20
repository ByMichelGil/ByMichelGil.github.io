# Architecture

## Current architecture: static frontend

The site is a static frontend hosted on GitHub Pages:

- `index.html` for structure and content.
- `assets/css/main.css` for design tokens, layout and responsive rules.
- `assets/js/main.js` for small client-side behavior only.

There is no server, database, login, checkout or user-data storage in this repository.

## External services

Specialized services handle anything that needs a backend:

- Beehiiv: newsletter subscribers and email sending. The site will embed the official Beehiiv form; subscriber data stays in Beehiiv.
- Stripe: payments or coffee donations. Card data never touches this site.
- YouTube: video hosting. Latest video will come from YouTube RSS/API or a reviewed manual update.
- Social platforms: YouTube, Instagram, TikTok and Discord host their own content and accounts.
- Affiliate programs: ESR/Impact, UGREEN, UPERFECT, Pitaka and Amazon handle tracking, sales and commissions.

## Why not TypeScript now

TypeScript is useful in larger applications, but GitHub Pages serves JavaScript, not TypeScript. It would add a compile step before there is enough JavaScript to justify it. Reconsider if the site grows into interactive tools with shared logic and tests.

## Why not Rust now

Rust is strong for backend services, systems work and WebAssembly performance-critical modules. This site is a static creator homepage; Rust would add complexity without a visible benefit and cannot run as a server on GitHub Pages. Reconsider only for a future tool with heavy client computation or a separate backend service.

## Future backend / database triggers

Do not add a database until one of these is real:

1. Paid digital products need buyer records, downloads, updates or licenses.
2. A paid community or membership needs member status and access control.
3. A creator tool needs saved user setups, favorites, progress or history.
4. Brand operations need a searchable product/code/campaign database.

If that happens, keep the public site static and add a separate backend/database service, for example Supabase or Cloudflare D1, with authentication and backups designed before launch.

## Naming conventions

- Pages: lowercase kebab-case, for example `about.html`, `connect.html`.
- Assets: `assets/css/`, `assets/js/`, `assets/images/`.
- CSS classes: descriptive component names, for example `site-header`, `main-nav`, `code-note`.
- Branches: `feature/<short-name>`, `fix/<short-name>`, `docs/<short-name>`.
- Commits: imperative and specific, for example `Add homepage skeleton v0.0000001`.
