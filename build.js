// build.js — renders all pages into /public and writes sitemap + robots
const fs = require("fs");
const path = require("path");
const D = require("./src/data.js");
const pages = require("./src/pages.js");

const OUT = path.join(__dirname, "public");

function outFile(p) {
  if (p === "/") return path.join(OUT, "index.html");
  // directory-style clean URLs: /about -> /about/index.html
  return path.join(OUT, p.replace(/^\//, ""), "index.html");
}

// Make asset references relative to each page's depth so the site also works
// when opened directly (file://), not only via a server.
function relPrefix(p) {
  if (p === "/") return "";
  const segs = p.split("/").filter(Boolean).length;
  return "../".repeat(segs);
}

let count = 0;
pages.forEach((page) => {
  const file = outFile(page.path);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const prefix = relPrefix(page.path);
  const html = page.html.split("/assets/").join(prefix + "assets/");
  fs.writeFileSync(file, html, "utf8");
  count++;
});

// Sitemap
const urls = pages
  .filter((p) => p.path !== "/404")
  .map((p) => {
    const loc = D.SITE.url + (p.path === "/" ? "/" : p.path + "/");
    return `  <url><loc>${loc}</loc></url>`;
  })
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap, "utf8");

// Robots
const robots = `User-agent: *
Allow: /

Sitemap: ${D.SITE.url}/sitemap.xml
`;
fs.writeFileSync(path.join(OUT, "robots.txt"), robots, "utf8");

console.log(`Built ${count} pages + sitemap.xml + robots.txt into /public`);
