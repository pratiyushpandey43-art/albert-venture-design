// check-links.js — verify internal links resolve to built files
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "public");

function walk(dir, acc) {
  fs.readdirSync(dir).forEach((f) => {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else if (p.endsWith(".html")) acc.push(p);
  });
  return acc;
}

const files = walk(ROOT, []);
const hrefRe = /href="(\/[^"#?]*)/g;
const missing = new Set();
const checked = new Set();

files.forEach((file) => {
  const html = fs.readFileSync(file, "utf8");
  let m;
  while ((m = hrefRe.exec(html))) {
    let link = m[1];
    if (/\.(css|js|svg|png|jpg|jpeg|webp|avif|mp4|xml|txt|ico)$/.test(link)) continue;
    if (link === "/") link = "/index.html";
    else link = link.replace(/^\//, "") + "/index.html";
    const target = path.join(ROOT, link);
    const key = target;
    if (checked.has(key)) continue;
    checked.add(key);
    if (!fs.existsSync(target)) missing.add(link);
  }
});

if (missing.size) {
  console.log("MISSING LINKS:");
  [...missing].sort().forEach((x) => console.log("  " + x));
  process.exit(1);
} else {
  console.log("All internal links resolve (" + files.length + " HTML files checked).");
}
