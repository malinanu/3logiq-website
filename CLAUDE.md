# 3logiq.com

Company site for 3logiq, a software studio in Colombo. Next.js 15 (App Router), **static export** (`output: "export"`), built with the **design-taste-frontend** (taste-skill) kit. Product truth lives in `PRODUCT.md`; read it before changing copy.

## How it is put together
- **No Tailwind, no client React.** Pages are server components that emit the kit's markup and classes. `scripts/strip-next-js.mjs` (postbuild) removes Next's client runtime from `out/`, so there is no hydration. Never add `"use client"` components: they would not run.
- **Kit:** `public/assets/` is copied from `~/.claude/skills/design-taste-frontend/assets` (system.css/js, motion, layout, ui fragments, diagrams, moments). Don't edit kit files; page-specific CSS goes in `public/assets/page.css` (dealt palette and type at the top, then rules inside visuals only). `app/layout.tsx` links the CSS and loads the kit JS in order after `load`.
- **Deal (v3.1, keep):** page type `software`; hero `split` (the Trunc window on the `grain-gradient` effect); palette from the client's logo via `start.mjs brand` (slate `#31383f` ground, orange `#ff5a1e` accent, a deeper slate band); type `funnel` (Funnel Display / Funnel Sans + DM Mono); nav-mega (v2's, the client's choice), close-type, footer-columns, rhythm dark-band (#games), tonal buttons; moments `liquid-type` (#run) and `pinned-chapters` (#process). The logo is the client's own mark (`components/Logo.tsx`). The research behind v3 is in `reports/3logiq website redesign brief.md`.
- **Home page** (`app/page.tsx`): one section per screen (1 or 2 at 1440x900): hero, #products (Trunc big + four product cards, two screens), #games (dark band), #clients, #run (liquid-type statement with two live screenshots), #process (pinned chapters, two screens), #pricing (typical ranges and the ownership terms: change them in the `prices`/`terms` arrays), #studio (stack diagram), #start (form, WhatsApp, contact), then `footer.closing` (`components/Footer.tsx`). UI mocks are kit fragments rewritten to our products in `components/fragments.ts`.
- **Content:** `content/work/*.md`, one per project (`section: product | game | client`); copy `_TEMPLATE.md`. `lib/work.ts` loads them; `/work/[slug]/` renders each. Screenshots go in `public/work/` (real screenshots only).
- **Policy pages** (PayHere asks for their URLs): `/refund-policy/`, `/privacy/`, `/terms/` from `content/legal/*.md`, rendered by `app/[legal]/page.tsx`. Business details, WhatsApp link and the reply promise (`business.replyTime`, worded the same everywhere) live in `lib/business.ts`; `/contact/` shows them. Policy tokens (`{{legalName}}`, `{{address}}`, `{{email}}`, `{{phone}}`, `{{updated}}`) come from `lib/business.ts` and env vars; a line whose value is empty is dropped. Bump `policiesUpdated` when a policy's wording changes.
- `public/new-year/`: standalone WebAR page, served as is; MediaPipe CDN versions are pinned. `legacy/coming-soon/`: the old site, reference only.

## Rules
- Facts only (taste-skill copy rules + PRODUCT.md): no invented clients, quotes, numbers or prices. Client builds are shown **without client names**. Never mention Quantix Global.
- Copy changes: run `node ~/.claude/skills/design-taste-frontend/scripts/copy-lint.mjs out/index.html --kind software`.
- The enquiry form is the kit's form: `system.js` POSTs `multipart/form-data` (FormData) to `NEXT_PUBLIC_CONTACT_WEBHOOK` (n8n). Fields: `name`, `email`, `company`, `country`, `brief`, honeypot `company_website`, and `cf-turnstile-response` when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set. n8n must verify the Turnstile token server-side, drop submissions with a filled honeypot, and allow CORS from the site origin. Without a webhook the form falls back to `mailto:`.
- `NEXT_PUBLIC_*` values are inlined at build time: never secrets.
- Pin exact dependency versions.

## Commands
- `npm run build` → `out/` (then strip-next-js runs); `npm start` serves `out/`; `npm run typecheck`
- Layout check: `node ~/.claude/skills/design-taste-frontend/assets/layout/check.mjs --url out/index.html --root out --profile .taste-skill/chrome-check --sizes 1440x900,1024x768,820x1180,768x1024,390x844`
- Finish gate: `node ~/.claude/skills/design-taste-frontend/scripts/gate.mjs out/index.html`
- Node tools that fetch over the network in a cloud session need `NODE_USE_ENV_PROXY=1`.
- Docker: `docker build --build-arg NEXT_PUBLIC_CONTACT_WEBHOOK=... -t 3logiq-web .` → nginx on :80
- New screenshot in `public/work/`: also save `<name>-480.webp` and `<name>-960.webp` and add its size to `lib/img.ts` (`shot()` gives width, height and srcset).
