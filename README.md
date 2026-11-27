# 3logiq.com

Static Next.js 15 site for [3logiq](https://3logiq.com). See `CLAUDE.md` for structure and conventions.

```bash
npm ci
cp .env.example .env.local   # fill in values
npm run dev
```

Add a product: copy `content/products/_TEMPLATE.md` to `content/products/<slug>.md`, fill in the frontmatter, set `draft: false`.

Deploy: build the Docker image (nginx serving `out/`) and run it behind Cloudflare, or deploy `out/` to Cloudflare Pages.
