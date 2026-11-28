// The site is static and has no interactive React, so the export ships without Next's client runtime.
// This removes hydration (which fought the taste-skill kit's DOM changes) and about 100 KB of JS per page.
// Kept: JSON-LD, the diagram specs (type="application/json"), our own inline boot scripts, third-party scripts.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

let files = 0, removed = 0;
for (const f of walk(OUT)) {
  if (f.endsWith(".txt") && !f.endsWith("robots.txt")) { fs.rmSync(f); continue; } // RSC payloads, unused without the runtime
  if (!f.endsWith(".html")) continue;
  let html = fs.readFileSync(f, "utf8");
  const before = html.length;
  html = html
    .replace(/<script[^>]*src="\/_next\/[^"]*"[^>]*><\/script>/g, "")
    .replace(/<link[^>]*rel="preload"[^>]*as="script"[^>]*\/?>/g, "")
    .replace(/<link[^>]*as="script"[^>]*rel="preload"[^>]*\/?>/g, "")
    .replace(/<script>\(self\.__next_[fs][\s\S]*?<\/script>/g, "")
    .replace(/<script>self\.__next_[fs][\s\S]*?<\/script>/g, "");
  if (/_next\/static\/chunks\//.test(html.replace(/<link[^>]*stylesheet[^>]*>/g, ""))) console.warn("strip-next-js: chunk reference left in", path.relative(OUT, f));
  fs.writeFileSync(f, html);
  files++; removed += before - html.length;
}
console.log(`strip-next-js: ${files} pages, ${(removed / 1024).toFixed(0)} KB of inline runtime removed`);
