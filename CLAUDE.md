# 3logiq.com

Marketing site for 3logiq, a SaaS product studio. Next.js 15 (App Router) + Tailwind v4, **static export** (`output: "export"`): no server code, no API routes, no `next/image` optimisation.

## Layout
- `app/`: routes (`/`, `/products/[slug]`, `/work-with-us`, `/about`, `/labs`), plus `sitemap.ts`/`robots.ts`
- `components/`: Nav, Footer, ProductCard, ContactForm (client), Section, Logo (SVG redraw of the mark), JsonLd
- `lib/site.ts`: name, URL, email, nav. `lib/products.ts`: Markdown product loader (gray-matter + marked)
- `content/products/*.md`: one file per product; copy `_TEMPLATE.md`. Files starting with `_` are ignored; `draft: true` hides a product unless `SHOW_DRAFTS=1`
- `public/new-year/`: standalone legacy WebAR page (MediaPipe + three.js), served as-is. Keep CDN versions pinned
- `legacy/coming-soon/`: old built site, reference only, not deployed

## Rules
- Brand: orange `#ff5a1e` (`brand`), slate `#31383f`, ink `#0f1317`. Tokens live in `app/globals.css` `@theme`
- Content and config come from env (`.env.example`). `NEXT_PUBLIC_*` values are inlined at build time, so never put secrets in them
- Contact form POSTs JSON to `NEXT_PUBLIC_CONTACT_WEBHOOK` (n8n). n8n must verify `turnstileToken` server-side with the Turnstile secret and allow CORS for the site origin
- Pin exact dependency versions

## Commands
- `npm run dev`; `SHOW_DRAFTS=1 npm run dev` to see draft products
- `npm run build` → `out/`; `npm start` serves `out/`
- `npm run typecheck`
- Docker: `docker build --build-arg NEXT_PUBLIC_CONTACT_WEBHOOK=... -t 3logiq-web .` → nginx on :80
