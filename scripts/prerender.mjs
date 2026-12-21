// Runs after `vite build`. Writes ready-made HTML for every page, so search engines, link previews
// and visitors without JavaScript can read the site. Also writes robots.txt and sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderPages, siteUrl } from "../.ssr/entry-server.js";

const dist = join(import.meta.dirname, "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const HEAD = /<!--head-->[\s\S]*<!--\/head-->/;
if (!HEAD.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the head markers or the empty root element");
}

const pages = renderPages();
for (const p of pages) {
  const url = siteUrl + p.path;
  const head = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    p.index ? `<link rel="canonical" href="${url}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}${p.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="627" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    p.jsonLd && `<script type="application/ld+json">${JSON.stringify(p.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");

  const out = join(dist, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(
    out,
    template.replace(HEAD, () => head).replace('<div id="root"></div>', () => `<div id="root">${p.html}</div>`)
  );
}

const listed = pages.filter((p) => p.index);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /inbox\nSitemap: ${siteUrl}/sitemap.xml\n`);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
    .map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log(`Pre-rendered ${pages.length} pages`);
