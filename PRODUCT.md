# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed): **clients hiring a build.** These are SMEs in Sri Lanka and businesses in Australia and the UAE who need custom software (SaaS platforms, web and mobile apps, browser games, WebAR). They arrive from a referral, LinkedIn or search. They want to know quickly whether 3logiq can build their thing and can be trusted with it. Their job on the site is to judge the work and start a conversation.

Secondary (confirmed, all kept on the site):
- People who might use 3logiq's own products (Trunc, Yathra, Sapmaya, HappyWedding, Spotto) and games (Frostvale and others).
- Investors and partners judging the studio's track record.

## Product Purpose

3logiq.com is the company site of 3logiq, a software studio in Colombo, Sri Lanka. It shows the products and games 3logiq builds and runs, and the work it builds for clients. It turns that evidence into project enquiries. Success means a qualified client sends an enquiry through the contact form.

## Positioning

**3logiq builds and runs its own products.** Trunc is a live SaaS. Frostvale is a live browser game, and more products are in development. So client work is engineered like a product someone has to operate, not handed over as a one-off build. A typical local agency cannot truthfully claim this.

## Operating Context

- The company has records from 2020; the founder, Malin Jayaweera, has worked on it full time since 14 November 2025. It's a solo-founder studio, so never imply a large team.
- The founder has 8+ years of full-stack experience, including several years in an advertising agency's digital and innovation team building AR/WebAR campaigns (Sunquick Virtual Nade Gura, MILO Cycling Challenge, a Karaoke WebAR filter). Show that work as "before 3logiq" history only, never as 3logiq work.
- Stack: Go (Gin/chi), PostgreSQL (PostGIS, pgvector, pg_trgm), Redis, Next.js, React, Flutter, three.js. Self-hosted on Oracle Cloud with Docker, Portainer and CloudPanel; Cloudflare in front.
- Payments and services: PayHere, Polar.sh, Text.lk SMS.
- Enquiries go to an n8n webhook (contact form).

## Capabilities and Constraints

- Products (own): **Trunc** (live, trunc.site: short links, dynamic QR, vCards and bio pages, real-time click analytics); **Yathra** (in development: semantic video discovery of places in Sri Lanka); **Sapmaya** (in development: location-aware multi-hazard alerts by SMS and push); **HappyWedding** (in development: per-event themed wedding photo sites); **Spotto** (in development: Sri Lanka travel companion with a Flutter app, vendor portal and admin).
- Games (own): **Frostvale** (live, openworldchrismasgame.3logiq.com), **AstroSpin** (shipped), **Christmas Endless Runner** (shipped), **Bloom Stack** (in development).
- Client work, shown **without client names** (confirmed): Christmas mobile games for a New Zealand confectionery brand's campaign; GemStockKeep gem custody tracking; a car marketplace for Sri Lanka with layered search; a film title-reveal invitation microsite.
- Labs: Aluth Avurudda WebAR avatar (`/new-year/`); ClipForge (self-hosted clipping studio, internal tool).
- Static Next.js export; no server code on the site itself.
- Undecided: public contact email (placeholder `hello@3logiq.com`); n8n webhook URL; pricing for products not yet launched.

## Brand Commitments

- Name: **3logiq**, always lower-case "l" and written as one word. It is distinct from look-alikes 3Logix, Logiq and 3mindslogiq.
- Logo: the hexagonal mark in orange on slate (`public/logo.png`; vector redraw in `components/Logo.tsx`). The rest of the visual identity is open to redesign (confirmed: full redesign).
- Never mention Quantix Global.

## Evidence on Hand

- Project facts: `malinanu/linkedin-bot/data/projects.json` (17 projects, with descriptions, status, links and skills).
- Cover images: `linkedin-bot/data/images/NN-*.jpg`. These are LinkedIn cards with baked-in text; only their UI halves are usable.
- Live products to screenshot: trunc.site, openworldchrismasgame.3logiq.com.
- **Absent, never fabricate:** testimonials, client names or logos, user counts, revenue, benchmarks, awards, team size beyond the founder, prices for unlaunched products.

## Product Principles

1. Show the work, not adjectives: every claim points at a real product, game or build.
2. Products prove the services: client work is sold on what 3logiq already runs.
3. Honest status: "Live", "Shipped" and "In development" are shown as they are.
4. One clear next step: start a project.

## Accessibility & Inclusion

WCAG 2.1 AA. The site must work on mid-range Android phones on mobile data in Sri Lanka, so keep it light and fast.
