# Tucker Craig Website

Personal portfolio for [btuckerc.dev](https://btuckerc.dev). The site is a React/Vite app with a compact TUI-inspired interface, keyboard navigation, theme/font controls, and project data I can update without rewriting pages by hand.

## Current Focus

The homepage features the interactive Kinfolio family history study and the
Rust and Blood migration benchmarks. Kinfolio uses a fictional family for
the interactive examples. Keep source records, identities and interview
material out of the public build. When updating benchmarks, distinguish
internal measurements from released app sizes and whole-app performance.
The projects page is a reviewed list of authored public work.

## Commands

```bash
npm install
npm run dev
npm run build
npm test
```

The development server is powered by Vite. Production output is written to `dist/`.

## Data

- `data/projects.json` drives the projects page.
- `data/about.json` drives the public about card.
- `data/PROJECT_TEMPLATE.md` documents project fields.

Project entries use a short public description and links that a visitor can
follow:

```json
{
  "source": "GitHub public",
  "activity": "active",
  "visibility": "public",
  "blurb": "A short description of the project.",
  "links": { "github": "https://github.com/btuckerc/example" }
}
```

Keep descriptions grounded in a public repo README or metadata. Do not place
credentials, local paths, device identifiers, or unpublished material in build
inputs.

## Structure

```text
src/
  components/    reusable UI
  hooks/         keyboard, theme, font, and navigation helpers
  pages/         route components
  utils/         GitHub and contact helpers
data/            portfolio and about-card content
public/          static assets, robots.txt, sitemap.xml
scripts/         maintenance scripts
```

## Notes

- `npm run stats:about` validates the reviewed public content structure and
  does not collect or write runtime statistics.
- `npm run build` compiles both the client bundle and an SSR bundle (`src/entry-server.jsx`), then runs `scripts/prerender-routes.js` to render full HTML, per-route CSS links, JSON-LD, sibling `.md` twins, `llms.txt`, `llms-full.txt`, and `sitemap.xml`. Each non-root route is emitted as a single canonical `dist/<route>.html` artifact so Cloudflare Pages redirects trailing-slash variants cleanly to the canonical URL.
- Share previews (`og:image` / `twitter:image`) live in `public/og/`, one
  1200×630 JPG per route except omalo, which keeps `public/media/omalo/share.jpg`.
  They are rendered from `scripts/share-cards/card.html` by
  `node scripts/render-share-cards.js` (headless Chrome; set `CHROME_BIN`, and
  `CHROME_NO_SANDBOX=1` where the Chrome sandbox is unavailable). Re-run it after
  changing card copy or the featured project list, then commit the JPGs.
- Link and button labels carry no arrows (`→`, `↗`, `←`). Affordance comes from
  shape: primary actions use `tui-action tui-home-primary` (accent border, fill),
  secondary links use `tui-link-chip` (framed, with a `>` prompt that appears
  in the left gutter on hover/focus), and links inside sentences are underlined
  accent text. Name the action or destination in the label ("code", "download
  for mac", "home"). Links that open a new tab add
  `aria-describedby="new-tab-note"` (the shared screen-reader note in
  `App.jsx`); links within btuckerc.dev stay in the same tab. Arrows remain
  only as diagram content (e.g. "ichor → ichr").
- Generated output under `dist/` is suitable for a static preview; deployment
  remains a separate action.

## Production deployment

Cloudflare Pages project `site` serves `btuckerc.dev` from Git branch `main`.
Commit the complete website source, public assets, and build scripts before
pushing a release. Run `npm run lint`, `npm test -- --run`, and `npm run build`.
Verify the deployed home, omalo and s3-amoled routes, metadata, and media.

The September 12, 2026 site was initially uploaded directly while its source
remained uncommitted. A subsequent Git push rebuilt older content. That source
has now been reconciled onto `main`. Direct uploads must use a committed build
and must not leave production ahead of its source branch. Private planning and
publication materials in `btuckercdev-profile` are not website build inputs.
