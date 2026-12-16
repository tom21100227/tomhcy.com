<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->

# Repository Guidelines

## Project Overview
`tomhcy.com` is Tom Han's personal site: a one-screen landing page plus a Now page, essays ("Thoughts"), projects ("Tinkering"), and a resume. It is a SvelteKit 2 / Svelte 5 app prerendered to static HTML with `@sveltejs/adapter-static` and deployed to GitHub Pages (no runtime server).

Design tokens live in `src/app.css` (concrete grey paper, ink, Pacific blue links, teak accent, self-hosted Newsreader and Spline Sans Mono via Fontsource). Keep new UI on those tokens and avoid external font links.

## Build, Check, and Development Commands
- `npm install` (first run) installs dependencies.
- `npm run dev` serves `http://localhost:5173` with HMR.
- `npm run build` prerenders the static site into `build/`.
- `npm run preview` serves `build/` locally.
- `npm run check` runs `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` — keep it at 0 errors.

## Project Structure & Routing
- `src/routes/` — pages (`+layout.ts` sets `prerender = true` and `trailingSlash = 'never'`).
  - Index pages (`now`, `essays`, `projects`) set `trailingSlash = 'always'` in `+page.ts` so they build to `index.html` folders.
  - Detail pages keep `'never'` so they build to `essays/<slug>.html` and `projects/<slug>.html`, preserving legacy Jekyll URLs. Do not change these without adding redirects.
  - Unlisted essays (`unlisted: true`) are served at `/<slug>` with `noindex`, omitted from the Thoughts list, and redirected (`308`) from `/essays/<slug>`.
- `src/content/` — markdown with YAML front matter (`essays/*.md`, `projects/*.md`, `now.md`). `published: false` or `draft: true` hides content and skips prerendering.
- `src/lib/server/` — build-time only (`content.ts` loads markdown via `import.meta.glob` + `gray-matter`; `markdown.ts` renders via `markdown-it` + Shiki dual-theme highlighting and passes `mermaid` fences through as `<pre class="mermaid">`).
- `src/lib/data/bio.json` — JSON Resume source of truth for the home summary, `/resume`, and footer profile links. Edit bio data here, not in components.
- `src/lib/site.ts` — site constants (name cycler variants, API URLs, Strava and `tomtopia.com` links).
- `src/lib/components/` — `Nav`, `NowBox`, `Footer`, `EssayArticle`.
- `static/` — copied verbatim (`img/`, `CNAME`, `favicon.ico`, `robots.txt`, `.nojekyll`, `metrics.js`).

## Coding Style & Conventions
- TypeScript and Svelte 5 runes (`$state`, `$derived`, `$props`). Use tabs for indentation.
- Name content files with kebab-case slugs (`src/content/essays/for-this-site.md`) and keep front matter keys `snake_case`.
- Keep JS optional: pages must read cleanly before hydration. Only the live box, name cycler, metrics, embeds, and mermaid require JS.
- Style theme-aware UI through CSS custom properties in `src/app.css`, never by adding rules inside the dark-mode media/attribute blocks.
- For script-driven embeds inside markdown (`{@html}` does not execute `<script>` tags on client-side navigation), add a loader to `src/lib/embeds.ts` and invoke it from `mountEmbeds()`. Plain `<iframe>` embeds can go directly in markdown.
- Never commit `build/` or `.svelte-kit/`. Commit `package-lock.json`.

## Deployment
`.github/workflows/main.yml` runs on push to `main` using Node 24 (`npm ci && npm run build`) and publishes `build/` to GitHub Pages.

## Key Behaviours
- **Live box** (`src/lib/components/NowBox.svelte`): fetches `site.musicApi`, falls back to `site.stravaApi` if configured, or renders a quiet state. Preserves fixed `min-height` to avoid layout shift and includes the Charli xcx `brat` easter egg.
- **Theme**: follows system `prefers-color-scheme` via CSS custom properties in `src/app.css`.
- **Last updated**: computed site-wide at build time in `src/routes/+layout.server.ts` via `git log -1 --format=%cI`.
- **Metrics**: `static/metrics.js` beacons on load and exposes `window.__metricsPageview`, called from `afterNavigate` in `src/routes/+layout.svelte`.
- **Profile photo**: `static/img/me.jpeg` is an HDR gain-map JPEG generated from HEIC via `scripts/hdrjpeg.swift`. Update `width`/`height` in `src/routes/+page.svelte` if its aspect ratio changes.
