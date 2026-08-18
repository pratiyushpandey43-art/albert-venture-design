// ============================================================================
// lib.js - Rendering helpers, layout, components and structured data
// ============================================================================
const D = require("./data.js");

function esc(s) {
  if (s == null) return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Asset paths are made relative to each page's depth so the site also works
// when opened directly (file://), not only via a server.
let _assetPrefix = "";
function setAssetPrefix(p) { _assetPrefix = p; }
function asset(p) { return _assetPrefix + p; }
function assetPrefixForPath(path) {
  if (path === "/") return "";
  const segs = path.split("/").filter(Boolean).length;
  return "../".repeat(segs);
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
function nav(active) {
  const items = D.NAV.map((item) => {
    const isActive = active && (active === item.href || (item.children && item.children.some((c) => c.href === active)));
    if (item.cta) {
      return `<a class="nav-cta" href="${item.href}">${esc(item.label)}</a>`;
    }
    if (item.children) {
      const kids = item.children
        .map((c) => `<a href="${c.href}" class="${active === c.href ? "is-active" : ""}">${esc(c.label)}</a>`)
        .join("");
      return `<div class="nav-item has-mega ${isActive ? "is-active" : ""}">
        <a href="${item.href}" class="nav-link">${esc(item.label)}<span class="caret">▾</span></a>
        <div class="mega">${kids}</div>
      </div>`;
    }
    return `<a class="nav-link ${isActive ? "is-active" : ""}" href="${item.href}">${esc(item.label)}</a>`;
  }).join("");

  return `<header class="site-header" id="siteHeader">
    <div class="container nav-wrap">
      <a class="brand" href="/" aria-label="${esc(D.SITE.name)} home">
        <span class="brand-mark">AVD</span>
        <span class="brand-text">Albert Venture Design</span>
      </a>
      <nav class="site-nav" aria-label="Primary">${items}</nav>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">☰</button>
    </div>
  </header>`;
}

function footer() {
  const year = new Date().getFullYear();
  const serviceLinks = D.SERVICES.slice(0, 8).map((s) => `<a href="${s.url}">${esc(s.name)}</a>`).join("");
  const industryLinks = D.INDUSTRIES.map((i) => `<a href="${i.url}">${esc(i.name)}</a>`).join("");
  return `<footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <div class="brand footer-brand"><span class="brand-mark">AVD</span><span class="brand-text">Albert Venture Design</span></div>
        <p class="footer-tag">${esc(D.SITE.tagline)}</p>
        <p class="footer-statement">${esc(D.SITE.brandStatement)}</p>
        <p class="footer-markets">Serving businesses in ${D.SITE.markets.map(esc).join(", ")}.</p>
      </div>
      <div>
        <h4>Services</h4>
        <div class="footer-links">${serviceLinks}</div>
      </div>
      <div>
        <h4>Industries</h4>
        <div class="footer-links">${industryLinks}</div>
      </div>
      <div>
        <h4>Company</h4>
        <div class="footer-links">
          <a href="/about">Why AVD</a>
          <a href="/case-studies">Case Studies</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/pricing">Pricing</a>
          <a href="/contact">Book a Growth Audit</a>
        </div>
        <p class="footer-contact">
          <a href="mailto:${esc(D.SITE.email)}">${esc(D.SITE.email)}</a><br/>
          <a href="tel:${esc(D.SITE.phone)}">${esc(D.SITE.phoneDisplay)}</a>
        </p>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© ${year} ${esc(D.SITE.name)}. All rights reserved.</span>
      <span class="footer-fine">AI Growth Infrastructure for Serious Businesses.</span>
    </div>
  </footer>`;
}

// ---------------------------------------------------------------------------
// Breadcrumbs
// ---------------------------------------------------------------------------
function breadcrumb(items) {
  const list = items
    .map((it, i) => {
      const last = i === items.length - 1;
      if (last) return `<span class="crumb current" aria-current="page">${esc(it.label)}</span>`;
      return `<a class="crumb" href="${it.href}">${esc(it.label)}</a><span class="crumb-sep">/</span>`;
    })
    .join("");
  return `<nav class="breadcrumbs container" aria-label="Breadcrumb"><div class="bc-inner">${list}</div></nav>`;
}

// ---------------------------------------------------------------------------
// Schema builders
// ---------------------------------------------------------------------------
function orgSchema() {
  const o = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: D.SITE.name,
    url: D.SITE.url,
    description: D.SITE.description,
    slogan: D.SITE.tagline,
    email: D.SITE.email,
    areaServed: D.SITE.markets,
    sameAs: [D.SITE.social.linkedin, D.SITE.social.twitter, D.SITE.social.instagram].filter(Boolean),
  };
  if (D.SITE.phone) o.telephone = D.SITE.phone;
  return o;
}

function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: D.SITE.name,
    url: D.SITE.url,
    description: D.SITE.description,
  };
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: D.SITE.url + (it.href === "/" ? "" : it.href),
    })),
  };
}

function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function serviceSchema(s) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.summary,
    url: D.SITE.url + s.url,
    provider: { "@type": "Organization", name: D.SITE.name, url: D.SITE.url },
    areaServed: D.SITE.markets,
  };
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------
function layout(opts) {
  const {
    title,
    description,
    canonical = opts.canonical || "/",
    body = "",
    breadcrumbs = null,
    schema = [],
    ogType = "website",
    active = null,
    bodyClass = "",
  } = opts;

  const schemas = [orgSchema(), webSiteSchema(), ...schema];
  const jsonLd = schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n");

  const bc = breadcrumbs ? breadcrumb(breadcrumbs) : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${D.SITE.url}${canonical}" />
<meta property="og:type" content="${ogType}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${D.SITE.url}${canonical}" />
<meta property="og:site_name" content="${esc(D.SITE.name)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<link rel="stylesheet" href="${asset("/assets/css/styles.css")}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
${jsonLd}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Skip to content</a>
${nav(active)}
${bc}
<main id="main">
${body}
</main>
${footer()}
<script src="${asset("/assets/js/main.js")}" defer></script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Reusable components
// ---------------------------------------------------------------------------
function cta(opts = {}) {
  const { label = "Book a Free Growth Audit", href = "/contact", secondary = null, secondaryHref = "/process", note = null } = opts;
  const sec = secondary
    ? `<a class="btn btn-ghost" href="${secondaryHref}">${esc(secondary)}</a>`
    : "";
  const nt = note ? `<p class="cta-note">${esc(note)}</p>` : "";
  return `<div class="cta-row">
    <a class="btn btn-primary" href="${href}">${esc(label)}</a>
    ${sec}
  </div>${nt}`;
}

function ctaBand(opts = {}) {
  const { title = "Stop the leaks. Start the system.", text = "Book a free Growth Audit and we'll show you exactly where your pipeline is leaking — and what it would take to fix it.", label = "Book Your Free Growth Audit" } = opts;
  return `<section class="cta-band">
    <div class="container">
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
      ${cta({ label, secondary: "See How It Works", secondaryHref: "/process" })}
    </div>
  </section>`;
}

function sectionHeading(eyebrow, title, sub) {
  return `<div class="sec-head">
    ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
    <h2>${esc(title)}</h2>
    ${sub ? `<p>${esc(sub)}</p>` : ""}
  </div>`;
}

function serviceCard(s) {
  return `<a class="card service-card" href="${s.url}">
    <span class="card-cat">${esc(s.category)}</span>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.summary)}</p>
    <span class="card-link">Explore →</span>
  </a>`;
}

function industryCard(i) {
  return `<a class="card industry-card" href="${i.url}">
    <h3>${esc(i.name)}</h3>
    <p>${esc(i.summary)}</p>
    <span class="card-link">View systems →</span>
  </a>`;
}

function caseCard(c) {
  return `<a class="card case-card" href="/case-studies#${c.slug}">
    <span class="card-cat">${esc(c.industry)} · ${esc(c.location)}</span>
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.problem)}</p>
    <span class="card-link">Read case study →</span>
  </a>`;
}

const IMG_MAP = {
  "HVAC": "voice", "Roofing": "web", "Interior Design": "web", "Consulting": "dash",
  "Real Estate": "web", "Dental": "web", "Education": "web", "Electrical": "voice",
};

function pfImage(p, cls) {
  const key = IMG_MAP[p.category] || "web";
  const src = asset("/assets/img/" + key + ".svg");
  const alt = p.client + " — " + p.category + " project preview";
  return `<img class="${cls || "pf-img"}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" width="800" height="520" />`;
}

function portfolioCard(p) {
  return `<a class="card portfolio-card" href="/portfolio/${p.slug}">
    ${pfImage(p)}
    <h3>${esc(p.client)}</h3>
    <p>${esc(p.blurb)}</p>
    <span class="card-link">View project →</span>
  </a>`;
}

function decoImg(key, alt, cls) {
  return `<img class="${cls || "pf-img"}" src="${asset("/assets/img/" + key + ".svg")}" alt="${esc(alt)}" loading="lazy" width="800" height="520" />`;
}

function statBand(stats) {
  const items = stats
    .map((s) => `<div class="stat"><span class="stat-value">${esc(s.value)}${s.verify ? '<sup class="vf" title="Brand-stated figure — verify before public use">‡</sup>' : ""}</span><span class="stat-label">${esc(s.label)}</span></div>`)
    .join("");
  return `<div class="stat-band"><div class="container stat-grid">${items}</div></div>`;
}

function faqSection(faqs, id = "faq") {
  const items = faqs
    .map(
      (f, i) => `<div class="faq-item">
        <button class="faq-q" aria-expanded="false" aria-controls="${id}-a-${i}">${esc(f.q)}<span class="faq-ic">+</span></button>
        <div class="faq-a" id="${id}-a-${i}" hidden><p>${esc(f.a)}</p></div>
      </div>`
    )
    .join("");
  return `<div class="faq-list" id="${id}">${items}</div>`;
}

function capabilityList(items) {
  return `<ul class="cap-list">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
}

function howItWorks(steps) {
  const s = steps
    .map(
      (st) => `<div class="hiw-step">
        <span class="hiw-step-label">${esc(st.step)}</span>
        <p>${esc(st.text)}</p>
      </div>`
    )
    .join("");
  return `<div class="hiw">${s}</div>`;
}

function leakCard(leak) {
  return `<div class="card leak-card">
    <span class="leak-num">${esc(leak.num)}</span>
    <h3>${esc(leak.title)}</h3>
    <p class="leak-problem">${esc(leak.problem)}</p>
    <span class="leak-solution-label">AVD Solution</span>
    <a class="leak-solution" href="${leak.solutionHref}">${esc(leak.solution)} →</a>
  </div>`;
}

// Revenue Leak Calculator (honest, client-side estimate)
function leakCalculator() {
  return `<section class="calc">
    <div class="container">
      ${sectionHeading("Quantified Opportunity", "Calculate your revenue leak.", "Plug in your numbers to see what missed calls and slow follow-up are likely costing you. This is an estimate, not a guarantee.")}
      <div class="calc-grid">
        <form class="calc-form" id="leakCalc" data-demo>
          <div class="field"><label for="lc-calls">Monthly inbound calls</label><input id="lc-calls" type="number" min="0" value="500" /></div>
          <div class="field"><label for="lc-miss">% calls missed (industry avg ~30%)</label><input id="lc-miss" type="number" min="0" max="100" value="30" /></div>
          <div class="field"><label for="lc-conv">Lead conversion rate %</label><input id="lc-conv" type="number" min="0" max="100" value="20" /></div>
          <div class="field"><label for="lc-value">Average customer value ($)</label><input id="lc-value" type="number" min="0" value="1500" /></div>
        </form>
        <div class="calc-result" aria-live="polite">
          <div class="calc-stat"><span class="calc-num" id="lc-missed">150</span><span class="calc-lbl">Calls missed / month</span></div>
          <div class="calc-stat"><span class="calc-num" id="lc-lost">30</span><span class="calc-lbl">Leads lost / month</span></div>
          <div class="calc-stat calc-big"><span class="calc-num" id="lc-revenue">$45,000</span><span class="calc-lbl">Est. revenue lost / month</span></div>
          <p class="form-note">Estimate based on your inputs. Slow follow-up and a dead database add more on top.</p>
          <a class="btn btn-primary" href="/contact">Book a Free Growth Audit</a>
        </div>
      </div>
    </div>
  </section>`;
}

// Scenario cards: You miss vs AVD answers
function scenarioCards() {
  return `<div class="scenario">
    <div class="scenario-card bad">
      <span class="scenario-tag">Today</span>
      <h3>You miss the call</h3>
      <p>You're on another job, it's after hours, or the phone rings while you're driving. The lead goes to voicemail — and to your competitor.</p>
    </div>
    <div class="scenario-card good">
      <span class="scenario-tag">With AVD</span>
      <h3>AVD answers instantly</h3>
      <p>Our AI Voice Agent picks up on the first ring, 24/7, qualifies the lead and books the appointment into your calendar — before they call anyone else.</p>
    </div>
  </div>`;
}

// Multi-market strip (loophole: competitors are often single-market)
function marketStrip() {
  const m = D.SITE.markets.map((x) => `<span class="market-pill">${esc(x)}</span>`).join("");
  return `<section class="market-strip">
    <div class="container">
      <div class="ms-inner">
        <div>
          <span class="eyebrow">Operated across four markets</span>
          <h2>Built for US, Canada, UK &amp; Australia — not just one.</h2>
          <p>Most AI agencies are locked to a single region. AVD deploys connected growth infrastructure across four English-speaking markets, with local search, calling and compliance awareness per region.</p>
        </div>
        <div class="ms-markets">${m}</div>
      </div>
    </div>
  </section>`;
}

// Pipeline visualization (cinematic dashboard style)
function pipelineViz() {
  const steps = ["Missed Call", "AI Responds", "Lead Qualified", "Appointment Booked", "CRM Updated", "Revenue Captured"];
  const nodes = steps
    .map((s, i) => `<div class="pipe-node"><span class="pipe-dot"></span><span class="pipe-label">${esc(s)}</span></div>${i < steps.length - 1 ? '<span class="pipe-arrow" aria-hidden="true">↓</span>' : ""}`)
    .join("");
  return `<div class="pipe-viz" aria-label="Revenue capture pipeline: ${steps.join(", ")}">${nodes}</div>`;
}

module.exports = {
  esc,
  nav,
  footer,
  breadcrumb,
  layout,
  cta,
  ctaBand,
  sectionHeading,
  serviceCard,
  industryCard,
  caseCard,
  portfolioCard,
  statBand,
  faqSection,
  capabilityList,
  howItWorks,
  leakCard,
  pipelineViz,
  leakCalculator,
  scenarioCards,
  marketStrip,
  pfImage,
  decoImg,
  orgSchema,
  webSiteSchema,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
};
