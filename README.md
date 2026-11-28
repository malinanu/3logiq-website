# 3logiq.com

Static Next.js 15 site for [3logiq](https://3logiq.com), built with the taste-skill design kit. See `CLAUDE.md` for how it is put together and `PRODUCT.md` for the product facts.

```bash
npm ci
cp .env.example .env.local   # fill in values
npm run build && npm start   # the site has no client React, so preview the built export
```

Add a project: copy `content/work/_TEMPLATE.md` to `content/work/<slug>.md` and put a real screenshot in `public/work/`.

Deploy: build the Docker image (nginx serving `out/`) and run it behind Cloudflare, or upload `out/` to Cloudflare Pages.
