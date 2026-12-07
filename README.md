# Zain Studio — Portfolio Website

## Project Overview
- **Name**: Zain Studio (digital agency, Karachi)
- **Goal**: Premium, Awwwards-style multi-page portfolio showing AI agents, web, mobile, video editing, marketing and design work.
- **Stack**: Static HTML pages generated at build time + Hono worker (`/api/health`), Three.js (CDN importmap), GSAP + ScrollTrigger + SplitText, Lenis, Tailwind CDN, Lucide. Fonts self-hosted (Syne + Inter).

## Pages (clean URLs)
| Path | Content |
|------|---------|
| `/` | Hero with interactive 3D glass orb, bento services, scroll-driven 3D morph, pinned horizontal projects, process, counters, testimonials, marquee, CTA |
| `/services` | 6 alternating sections + "Recent edits" (10 reels) and "Selected designs" (10 graphics) strips |
| `/work` | 53 items, category filters (`?cat=ai|web|app|video|seo|design`), detail modal (deep link `#id`), hover-play videos |
| `/about` | Story (word light-up scroll), mission/vision, values, skills, team |
| `/contact` | Project brief form (`?service=<id>`, `?intent=call`), WhatsApp, email, book-a-call slots |
| `/api/health` | Worker health endpoint |
| `/sitemap.xml`, `/robots.txt`, `/site.webmanifest` | Generated, host = `https://zain-studio.vercel.app` (override via `SITE_URL`) |

Service ids: `ai, web, app, video, seo, design`.

## Architecture
- `scripts/data.mjs` — all content (services, work, reels, testimonials, team, stats, contact).
- `scripts/layout.mjs`, `scripts/visuals.mjs`, `scripts/pages/*.mjs` — page generators.
- `scripts/build-pages.mjs` — writes `public/*.html`, sitemap, robots, manifest; then `vite build` emits `dist/_worker.js`.
- `public/_routes.json` — only `/api/*` goes to the worker; everything else is served statically.
- `public/static/{css,js,img,video,fonts,brand}` — assets. `gl.js` (Three.js) is lazy-loaded on desktop only; mobile / reduced-motion get a CSS orb fallback.
- Runtime contract: `window.ZS` + data attributes (`data-reveal`, `data-split`, `data-magnetic`, `data-parallax`, `data-count`, `data-lazy-video`…).

## Develop
```bash
npm run build                 # generate pages + vite build
pm2 start ecosystem.config.cjs  # wrangler pages dev on :3000
```
Edit content in `scripts/data.mjs`, then rebuild.

## QA done
Desktop + mobile (390px) screenshots of all pages, no horizontal overflow, work filters / modal / keyboard close, contact validation + `?service=` preselect, mobile menu + page transition, no console errors (except Tailwind CDN dev warning).

## Notes / placeholders
- Stats (120+ / 42 / 96% / 8+), testimonials, skill percentages: carried over / placeholder — replace with real figures.
- Team avatars are initials (no photos). AI demos are labelled "Demo project"; UI/UX pieces are labelled "UI concept".
- Contact form has no backend: it opens a prefilled email or WhatsApp message.
- HealthGru site skipped (SSL error).

## Deployment
- **Platform**: Cloudflare Pages (not yet deployed — waiting for deploy path choice: own Cloudflare account vs Genspark-hosted).
- **Last updated**: 2026-12-06
