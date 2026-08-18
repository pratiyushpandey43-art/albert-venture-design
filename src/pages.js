// ============================================================================
// pages.js - All page bodies and the build manifest
// ============================================================================
const D = require("./data.js");
const L = require("./lib.js");

const pages = []; // { path, html }

function add(path, spec) {
  const { title, description, body, breadcrumbs, schema, active, bodyClass, ogType } = spec;
  const sch = [];
  if (breadcrumbs) sch.push(L.breadcrumbSchema(breadcrumbs));
  if (schema) schema.forEach((s) => sch.push(s));
  const canonical = path === "/" ? "/" : (path.endsWith("/") ? path : path + "/");
  pages.push({
    path: path,
    html: L.layout({ title, description, body, breadcrumbs, schema: sch, active, bodyClass, ogType, canonical }),
  });
}

const serviceBySlug = (slug) => D.SERVICES.find((s) => s.slug === slug);
const industryBySlug = (slug) => D.INDUSTRIES.find((i) => i.slug === slug);

// ===========================================================================
// 01 — HOMEPAGE
// ===========================================================================
add("/", {
  title: "Albert Venture Design — AI Growth Infrastructure for Businesses Ready to Scale",
  description: D.SITE.description,
  active: "/",
  body: `
  <section class="hero">
    <div class="hero-media" aria-hidden="true">
      <video class="hero-video" autoplay muted loop playsinline poster="/assets/video/hero-human.svg">
        <source src="/assets/video/hero.mp4" type="video/mp4" />
      </video>
      <div class="hero-overlay"></div>
      <div class="hero-card">
        <img src="/assets/img/avatar.svg" alt="" width="46" height="46" />
        <div>
          <div class="hc-title">AI Voice Agent</div>
          <div class="hc-sub"><span class="hc-dot"></span> Responds in 0 rings · 24/7</div>
          <div class="hc-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
    </div>
    <div class="container hero-inner">
      <span class="eyebrow animate-up">AI Growth Infrastructure</span>
      <h1 class="animate-up d1">Stop Losing Revenue to <span class="hl">Missed Calls, Slow Follow-Up &amp; Dead Leads.</span></h1>
      <p class="lead animate-up d2">We design and deploy the AI systems businesses use to capture more leads, respond faster, book more appointments, reactivate existing customers, and scale without adding unnecessary operational overhead.</p>
      <div class="animate-up d3">${L.cta({ label: "Book a Free Growth Audit", secondary: "See How It Works", secondaryHref: "/process" })}</div>
      <div class="hero-meta animate-up d4">
        <span><b>AI Voice Agents</b> answer every call</span>
        <span><b>Follow-Up</b> in seconds, not days</span>
        <span><b>Reactivation</b> of dead databases</span>
        <span>Serving <b>US · CA · UK · AU</b></span>
      </div>
      ${L.pipelineViz()}
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("The Revenue Leak", "You're not short on demand. You're short on infrastructure.", "Three leaks drain revenue from almost every growing business. AVD closes all three.")}
      <div class="grid grid-3">
        ${D.REVENUE_LEAKS.map(L.leakCard).join("")}
      </div>
      ${L.scenarioCards()}
      <div style="text-align:center;margin-top:34px">${L.cta({ label: "Find your leaks", secondary: "See the system", secondaryHref: "/ai-growth-infrastructure" })}</div>
    </div>
  </section>

  ${L.leakCalculator()}

  ${L.statBand(D.TRUST)}

  <section>
    <div class="container">
      ${L.sectionHeading("The Five Revenue Levers", "One connected system, built on five engines.", "Each lever is a service — together they form your growth infrastructure.")}
      <div class="grid grid-3">
        ${D.REVENUE_LEVERS.map((l) => `<a class="card service-card" href="${l.href}"><h3>${L.esc(l.title)}</h3><p>${L.esc(l.blurb)}</p><span class="card-link">Explore →</span></a>`).join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("How AVD Works", "Audit. Install. Optimize. Scale.", "A 30-day deployment framework that turns disconnected tools into one operating system for revenue.")}
      <div class="process-grid">
        ${D.PROCESS.map((p) => `<div class="process-step"><span class="pnum">${p.num}</span><h3>${L.esc(p.title)}</h3><p>${L.esc(p.summary)}</p></div>`).join("")}
      </div>
      <div style="text-align:center;margin-top:30px">${L.cta({ secondary: null, label: "See the full process" })}</div>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("Who We Serve", "Built for operators with demand — and leaks.", "We deploy AI growth infrastructure across these industries.")}
      <div class="grid grid-3">
        ${D.INDUSTRIES.map(L.industryCard).join("")}
      </div>
      <div style="text-align:center;margin-top:30px"><a class="btn btn-ghost" href="/industries">View all industries →</a></div>
    </div>
  </section>

  ${L.marketStrip()}

  <section>
    <div class="container">
      ${L.sectionHeading("Case Studies", "Real systems. Real revenue recovered.", "Verified engagements across home services, consulting, roofing and agencies.")}
      <div class="grid grid-3">
        ${D.CASE_STUDIES.slice(0, 3).map(L.caseCard).join("")}
      </div>
      <div style="text-align:center;margin-top:30px"><a class="btn btn-ghost" href="/case-studies">See all case studies →</a></div>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("Portfolio", "Websites &amp; systems we've built.", "A sample of conversion-built projects across categories.")}
      <div class="pf-grid">
        ${D.PORTFOLIO.slice(0, 6).map(L.portfolioCard).join("")}
      </div>
      <div style="text-align:center;margin-top:30px"><a class="btn btn-ghost" href="/portfolio">View full portfolio →</a></div>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("Client Results", "Proof, not promises.", "Headline outcomes from deployed systems. Figures are brand-stated and verified before public reporting.")}
      <div class="verify-note" style="max-width:860px;margin:0 auto 20px">
        <b>Note:</b> Specific metrics below are drawn from client-reported results and should be internally verified before external publication.
      </div>
      <div class="grid grid-2">
        <div class="card"><span class="card-cat">HVAC · Texas</span><h3>+187 jobs recovered</h3><p>After-hours AI Voice Agents turned missed summer calls into booked jobs. <a class="card-link" href="/case-studies#hvac-texas">Read more →</a></p></div>
        <div class="card"><span class="card-cat">Consulting · New York</span><h3>2.1x revenue</h3><p>Instant follow-up and self-booking lifted discovery-call conversion. <a class="card-link" href="/case-studies#consulting-new-york">Read more →</a></p></div>
        <div class="card"><span class="card-cat">Roofing · Ontario</span><h3>+340 reviews</h3><p>Local SEO and a review workflow compounded trust and visibility. <a class="card-link" href="/case-studies#roofing-ontario">Read more →</a></p></div>
        <div class="card"><span class="card-cat">Agency · Manchester</span><h3>89% retained</h3><p>Reactivation brought a dormant pipeline back to life. <a class="card-link" href="/case-studies#marketing-agency-manchester">Read more →</a></p></div>
      </div>
      <div style="text-align:center;margin-top:30px"><a class="btn btn-ghost" href="/results">See all results →</a></div>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("Why AVD", "Not an agency. A growth operations team.", "We connect marketing, AI, websites, calls, CRM, follow-up, reviews and revenue into one operating system.")}
      <div class="split">
        <div>
          <p>Most businesses assemble growth from disconnected vendors — a web guy, an ads guy, a CRM nobody uses. AVD replaces that fragmentation with a single, accountable system.</p>
          <ul class="feature-list">
            <li>AI-first: voice, follow-up and booking run automatically</li>
            <li>Systems thinking: every step feeds the next</li>
            <li>Performance accountability: measured against booked revenue</li>
            <li>Unified execution: one team, one pipeline</li>
            <li>Business-first technology: tools serve revenue, not the other way around</li>
          </ul>
          <div style="margin-top:20px">${L.cta({ secondary: "About AVD", secondaryHref: "/about" })}</div>
        </div>
        ${L.decoImg("dash", "Growth operating system dashboard preview", "pf-hero")}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("Engagement Models", "Start where you are. Scale when it works.", "Three tiers — from foundational presence to market dominance.")}
      <div class="pricing-grid">
        ${D.PRICING.map((t) => `<div class="price-card ${t.featured ? "featured" : ""}">
          <div class="price-name">${L.esc(t.name)}</div>
          <div class="price-tag">${L.esc(t.tagline)}</div>
          <ul class="price-features">${t.features.map((f) => `<li>${L.esc(f)}</li>`).join("")}</ul>
          <a class="btn ${t.featured ? "btn-primary" : "btn-ghost"}" href="/contact">${L.esc(t.cta)}</a>
        </div>`).join("")}
      </div>
      <p class="form-note" style="text-align:center;margin-top:18px">Exact pricing is scoped during your Growth Audit. <a href="/pricing">See engagement models →</a></p>
    </div>
  </section>

  <section>
    <div class="container">
      ${L.sectionHeading("FAQ", "The questions serious operators ask.", null)}
      ${L.faqSection(D.FAQS, "faq-home")}
    </div>
  </section>

  ${L.ctaBand({ title: "Book Your Free Growth Audit", text: "We'll show you exactly where your pipeline is leaking — and what it would take to fix it." })}
  `,
});

// ===========================================================================
// 02 — ABOUT
// ===========================================================================
add("/about", {
  title: "About Albert Venture Design — A Growth Operations Team",
  description: "AVD is an AI-first growth operations team that designs and operates connected revenue infrastructure for serious businesses.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Why AVD", href: "/about" }],
  active: "/about",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Why AVD</span>
      <h1>A growth operations team, not simply an agency.</h1>
      <p class="lead">${L.esc(D.SITE.supportingStatement)}</p>
    </div>
  </section>
  <section style="padding-top:20px">
    <div class="container">
      <div class="split">
        <div>
          <h2>Our philosophy</h2>
          <p>Revenue doesn't leak in one place — it leaks across the whole path from first lead to repeat customer. So we don't sell isolated tactics. We design the infrastructure that holds the path together.</p>
          <ul class="feature-list">
            <li><b>AI-first approach</b> — voice, follow-up and booking run without manual bottlenecks</li>
            <li><b>Systems thinking</b> — every component feeds the next, no dead ends</li>
            <li><b>Performance accountability</b> — we measure booked revenue, not vanity metrics</li>
            <li><b>Unified execution</b> — one team owns the system end to end</li>
            <li><b>Business-first technology</b> — tools serve outcomes, not novelty</li>
          </ul>
        </div>
        ${L.decoImg("dash", "Operations dashboard preview", "pf-hero")}
      </div>
      ${L.statBand(D.TRUST)}
      <div style="text-align:center;margin-top:30px">${L.cta({ label: "Book a Free Growth Audit" })}</div>
    </div>
  </section>
  `,
});

// ===========================================================================
// 03 — AI GROWTH INFRASTRUCTURE (semantic parent)
// ===========================================================================
add("/ai-growth-infrastructure", {
  title: "AI Growth Infrastructure — The System Behind Booked Revenue",
  description: "Albert Venture Design's AI Growth Infrastructure connects traffic, website, AI response, qualification, booking, CRM, follow-up, reviews and reactivation into one system.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "AI Growth Infrastructure", href: "/ai-growth-infrastructure" }],
  active: "/ai-growth-infrastructure",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">The Entity</span>
      <h1>AI Growth Infrastructure</h1>
      <p class="lead">The complete operating system between your first lead and your next customer.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="pipe-viz" style="flex-direction:row;flex-wrap:wrap;justify-content:center;gap:10px">
        ${["Traffic","Website","Lead","AI Response","Qualification","Booking","CRM","Follow-Up","Review","Reactivation","Growth"].map((s,i,a)=>`<div class="pipe-node" style="width:auto"><span class="pipe-label">${L.esc(s)}</span></div>${i<a.length-1?'<span class="pipe-arrow" style="transform:rotate(-90deg)">↓</span>':''}`).join("")}
      </div>
      <p style="text-align:center;margin-top:24px;max-width:720px;margin-left:auto;margin-right:auto">Every stage is a connected component. A missed call becomes a booked job. A cold lead becomes a nurtured conversation. A past customer becomes a repeat booking.</p>

      <h2 style="text-align:center;margin-top:50px">The services that form the infrastructure</h2>
      <div class="grid grid-3" style="margin-top:24px">
        ${D.SERVICES.map(L.serviceCard).join("")}
      </div>

      <h2 style="text-align:center;margin-top:56px">Built for these industries</h2>
      <div class="grid grid-3" style="margin-top:24px">
        ${D.INDUSTRIES.map(L.industryCard).join("")}
      </div>
      ${L.ctaBand({ title: "See the infrastructure mapped to your business", text: "Book a free Growth Audit and we'll show you exactly where your pipeline leaks." })}
    </div>
  </section>
  `,
});

// ===========================================================================
// 04 — PROCESS
// ===========================================================================
add("/process", {
  title: "How It Works — Audit, Install, Optimize, Scale",
  description: "AVD deploys connected AI revenue infrastructure in a four-stage framework: Audit, Install, Optimize, Scale.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "How It Works", href: "/process" }],
  active: "/process",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">The Method</span>
      <h1>How AVD Works</h1>
      <p class="lead">A four-stage deployment framework that turns disconnected tools into one revenue operating system — typically reaching launch within a 30-day window. [VERIFY exact timing]</p>
    </div>
  </section>
  <section style="padding-top:20px">
    <div class="container">
      <div class="process-grid">
        ${D.PROCESS.map((p) => `<div class="process-step"><span class="pnum">${p.num}</span><h3>${L.esc(p.title)}</h3><p>${L.esc(p.detail)}</p></div>`).join("")}
      </div>
      <div class="verify-note" style="max-width:860px;margin:30px auto 0"><b>Deployment timing</b> varies by scope; the 30-day window reflects AVD's standard launch target and should be confirmed during your audit.</div>
      <h2 style="text-align:center;margin-top:54px">What we analyze in the Audit</h2>
      <div class="grid grid-3" style="margin-top:20px">
        ${["Missed calls","Lead response","Website","CRM","Search visibility","Advertising","Customer database","Follow-up","Booking process","Reviews"].map((x)=>`<div class="card"><p style="margin:0">${L.esc(x)}</p></div>`).join("")}
      </div>
      ${L.ctaBand({ title: "Start with the Audit", text: "See exactly where your pipeline is leaking — and what it would take to fix it." })}
    </div>
  </section>
  `,
});

// ===========================================================================
// 05 — GROWTH AUDIT
// ===========================================================================
add("/growth-audit", {
  title: "Free Growth Audit — Find Where Your Revenue Leaks",
  description: "AVD's free Growth Audit analyzes missed calls, lead response, website, CRM, search visibility, advertising, database, follow-up, booking and reviews.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Growth Audit", href: "/growth-audit" }],
  active: "/growth-audit",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">The First Step</span>
      <h1>Your Free Growth Audit</h1>
      <p class="lead">We analyze your entire revenue path and show you exactly where money is escaping — then map what it would take to fix it.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="split">
        <div>
          <h2>What we analyze</h2>
          ${L.capabilityList(["Missed calls","Lead response time","Website conversion","CRM health","Search visibility","Advertising efficiency","Customer database","Follow-up sequences","Booking process","Reviews & reputation"])}
          <p>After the audit you get a prioritized leak map and a deployment plan — no obligation.</p>
          ${L.cta({ label: "Book My Free Growth Audit", secondary: "See the process", secondaryHref: "/process" })}
        </div>
        ${L.decoImg("dash", "Revenue leak map dashboard preview", "pf-hero")}
      </div>
    </div>
  </section>
  `,
});

// ===========================================================================
// 06–18 — SERVICE PAGES
// ===========================================================================
D.SERVICES.forEach((s) => {
  const relatedIndustries = (s.industries || [])
    .map(industryBySlug)
    .filter(Boolean)
    .slice(0, 4);
  add("/services/" + s.slug, {
    title: s.name + " — Albert Venture Design",
    description: s.summary,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: s.name, href: s.url },
    ],
    active: s.url,
    body: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Service · ${L.esc(s.category)}</span>
        <h1>${L.esc(s.name)}</h1>
        <p class="lead">${L.esc(s.lede)}</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="container">
        <div class="split">
          <div>
            <h2>What's included</h2>
            ${L.capabilityList(s.capabilities)}
          </div>
          <div>
            <h2>How it works</h2>
            ${L.howItWorks(s.howItWorks)}
          </div>
        </div>

        <h2 style="text-align:center;margin-top:54px">Best-fit industries</h2>
        <div class="grid grid-3" style="margin-top:20px">
          ${relatedIndustries.map(L.industryCard).join("")}
        </div>

        <h2 style="text-align:center;margin-top:54px">Common questions</h2>
        <div style="margin-top:18px">${L.faqSection(s.faqs, "faq-" + s.slug)}</div>

        ${L.ctaBand({ title: "Deploy " + s.name, text: "Book a free Growth Audit and we'll map this into your revenue infrastructure." })}
      </div>
    </section>
    `,
    schema: [L.serviceSchema(s), L.faqSchema(s.faqs)],
  });
});

// ===========================================================================
// SERVICES INDEX
// ===========================================================================
add("/services", {
  title: "Services — AI Growth Infrastructure by Albert Venture Design",
  description: "Explore Albert Venture Design's connected services: AI voice agents, AI websites, local search, Google and Meta ads, CRM automation and reputation management.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }],
  active: "/services",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">The System</span>
      <h1>Services</h1>
      <p class="lead">Each service is a component of your AI Growth Infrastructure. Together they capture, respond, qualify, book, reactivate and scale.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="grid grid-3">
        ${D.SERVICES.map(L.serviceCard).join("")}
      </div>
      ${L.ctaBand({ title: "Which services fit your business?", text: "Book a free Growth Audit and we'll map the right system to your leaks." })}
    </div>
  </section>
  `,
});

// ===========================================================================
// 19–24 — INDUSTRY PAGES
// ===========================================================================
D.INDUSTRIES.forEach((ind) => {
  const indServices = (ind.services || []).map(serviceBySlug).filter(Boolean);
  const relatedCases = D.CASE_STUDIES.filter((c) => c.industrySlug === ind.slug);
  add("/industries/" + ind.slug, {
    title: "AI Growth Systems for " + ind.name + " — Albert Venture Design",
    description: ind.summary,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
      { label: ind.name, href: ind.url },
    ],
    active: ind.url,
    body: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Industry System</span>
        <h1>AI Growth Systems for ${L.esc(ind.name)}</h1>
        <p class="lead">${L.esc(ind.summary)}</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="container">
        <div class="split">
          <div>
            <h2>The problem</h2>
            <p>${L.esc(ind.problem)}</p>
            <h2 style="margin-top:24px">Core segments</h2>
            <div class="grid grid-2" style="gap:10px">
              ${ind.segments.map((seg)=>`<div class="card" style="padding:16px"><p style="margin:0">${L.esc(seg)}</p></div>`).join("")}
            </div>
          </div>
          <div>
            <h2>Systems we deploy</h2>
            ${L.capabilityList(ind.systems)}
          </div>
        </div>

        <h2 style="text-align:center;margin-top:54px">Services for ${L.esc(ind.name)}</h2>
        <div class="grid grid-3" style="margin-top:20px">
          ${indServices.map(L.serviceCard).join("")}
        </div>

        ${relatedCases.length ? `<h2 style="text-align:center;margin-top:54px">Related case studies</h2>
        <div class="grid grid-2" style="margin-top:20px">${relatedCases.map(L.caseCard).join("")}</div>` : ""}

        ${L.ctaBand({ title: "Build your " + ind.name + " growth system", text: "Book a free Growth Audit tailored to your segment and market." })}
      </div>
    </section>
    `,
  });
});

// ===========================================================================
// 25 — CASE STUDIES (index)
// ===========================================================================
add("/case-studies", {
  title: "Case Studies — Verified AVD Growth Systems",
  description: "A structured collection of verified Albert Venture Design case studies across home services, consulting, roofing and agencies.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Case Studies", href: "/case-studies" }],
  active: "/case-studies",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Proof</span>
      <h1>Case Studies</h1>
      <p class="lead">Each engagement follows the same shape: problem → system installed → implementation → results → lessons.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="verify-note" style="max-width:900px;margin:0 auto 30px"><b>Verification note:</b> Client names and specific metrics are drawn from reported results and must be internally verified before public publication. Figures shown are illustrative of system outcomes.</div>
      ${D.CASE_STUDIES.map((c) => `
        <article class="card" id="${c.slug}" style="margin-bottom:22px">
          <span class="card-cat">${L.esc(c.industry)} · ${L.esc(c.location)}</span>
          <h3>${L.esc(c.title)}</h3>
          <div class="grid grid-2" style="gap:18px;align-items:start">
            <div>
              <p><b>Problem:</b> ${L.esc(c.problem)}</p>
              <p><b>System installed:</b> ${c.system.map(L.esc).join(", ")}</p>
              <p><b>Implementation:</b> ${L.esc(c.implementation)}</p>
            </div>
            <div>
              <p><b>Results:</b></p>
              <ul class="cap-list">
                ${c.results.map((r)=>`<li>${L.esc(r.value)}${r.verify?' <sup class="vf" title="Verify before publishing">‡</sup>':''} — ${L.esc(r.label)}</li>`).join("")}
              </ul>
              <p><b>Timeline:</b> ${L.esc(c.timeline)}</p>
              <p><b>Lessons:</b> ${L.esc(c.lessons)}</p>
              <p><b>Services:</b> ${c.serviceSlugs.map((sl)=>{const s=serviceBySlug(sl);return s?`<a class="card-link" href="${s.url}">${L.esc(s.name)}</a>`:"";}).join(" · ")}</p>
            </div>
          </div>
          <div style="margin-top:14px">${L.cta({ label: "Book a Free Growth Audit", secondary: null })}</div>
        </article>
      `).join("")}
    </div>
  </section>
  `,
});

// ===========================================================================
// 26 — PORTFOLIO (index)
// ===========================================================================
add("/portfolio", {
  title: "Portfolio — Websites & Digital Systems by AVD",
  description: "A categorized portfolio of websites and digital growth systems built by Albert Venture Design.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Portfolio", href: "/portfolio" }],
  active: "/portfolio",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Our Work</span>
      <h1>Portfolio</h1>
      <p class="lead">Conversion-built websites and connected systems across home services, professional services, agencies and more. [Client names pending verification]</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="pf-grid">
        ${D.PORTFOLIO.map(L.portfolioCard).join("")}
      </div>
      <div style="text-align:center;margin-top:30px">${L.cta({ label: "Build your system" })}</div>
    </div>
  </section>
  `,
});

// ===========================================================================
// 26b — PORTFOLIO PROJECT PAGES
// ===========================================================================
D.PORTFOLIO.forEach((p) => {
  const ind = industryBySlug(p.industry);
  add("/portfolio/" + p.slug, {
    title: p.category + " Project — " + p.client + " | AVD Portfolio",
    description: p.blurb,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Portfolio", href: "/portfolio" },
      { label: p.category, href: "/portfolio/" + p.slug },
    ],
    active: "/portfolio",
    body: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Portfolio · ${L.esc(p.category)}</span>
        <h1>${L.esc(p.client)}</h1>
        <p class="lead">${L.esc(p.blurb)}</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="container">
        <div class="grid grid-2" style="align-items:start">
          ${L.pfImage(p, "pf-hero")}
          <div>
            <ul class="feature-list">
              <li><b>Client:</b> ${L.esc(p.client)} ${p.verify?'<sup class="vf" title="Verify before publishing">‡</sup>':''}</li>
              <li><b>Industry:</b> ${ind ? `<a class="card-link" href="${ind.url}">${L.esc(ind.name)}</a>` : L.esc(p.industry)}</li>
              <li><b>Location:</b> ${L.esc(p.location)}</li>
              <li><b>Business problem:</b> Needed a conversion-built presence and connected growth infrastructure.</li>
              <li><b>Design strategy:</b> Premium, fast, mobile-first with clear conversion paths.</li>
              <li><b>SEO strategy:</b> Local search infrastructure and entity consistency.</li>
              <li><b>Conversion strategy:</b> lead capture, SMS chat and tracked CTAs.</li>
              <li><b>AI / automation:</b> voice, follow-up and CRM components where deployed.</li>
            </ul>
            <p class="form-note">Specific results are verified per engagement and shared under NDA where applicable.</p>
            ${L.cta({ label: "Build something like this" })}
          </div>
        </div>
      </div>
    </section>
    `,
  });
});

// ===========================================================================
// 27 — INDUSTRIES (directory)
// ===========================================================================
add("/industries", {
  title: "Industries We Serve — Albert Venture Design",
  description: "Albert Venture Design deploys AI growth infrastructure across home services, contractors, consultants, agencies, professional services and scaling enterprises.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }],
  active: "/industries",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Who We Serve</span>
      <h1>Industries</h1>
      <p class="lead">We build AI growth infrastructure for operators with real demand — and leaks in their pipeline.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="grid grid-3">
        ${D.INDUSTRIES.map(L.industryCard).join("")}
      </div>
      <div class="verify-note" style="max-width:860px;margin:30px auto 0"><b>Fit:</b> Best for established businesses doing roughly $300K+ per year with customer demand but infrastructure leaks.</div>
      ${L.ctaBand({ title: "Not sure which system fits?", text: "Book a free Growth Audit and we'll map it to your exact business." })}
    </div>
  </section>
  `,
});

// ===========================================================================
// 28 — PRICING
// ===========================================================================
add("/pricing", {
  title: "Pricing & Engagement Models — AVD",
  description: "Albert Venture Design engagement models: Presence, Growth and Dominate. Scoped during your free Growth Audit.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Pricing", href: "/pricing" }],
  active: "/pricing",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Engagement Models</span>
      <h1>Pricing</h1>
      <p class="lead">Three tiers — start where you are, scale when it works. Exact investment is scoped during your Growth Audit.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="pricing-grid">
        ${D.PRICING.map((t) => `<div class="price-card ${t.featured ? "featured" : ""}">
          <div class="price-name">${L.esc(t.name)}</div>
          <div class="price-tag">${L.esc(t.tagline)}</div>
          <ul class="price-features">${t.features.map((f) => `<li>${L.esc(f)}</li>`).join("")}</ul>
          <a class="btn ${t.featured ? "btn-primary" : "btn-ghost"}" href="/contact">${L.esc(t.cta)}</a>
        </div>`).join("")}
      </div>
      <p class="form-note" style="text-align:center;margin-top:18px">No public price list — pricing depends on scope, markets and systems. <a href="/contact">Book an audit →</a></p>
      ${L.ctaBand({ title: "Get a scoped plan", text: "Book a free Growth Audit and we'll recommend the right tier for your business." })}
    </div>
  </section>
  `,
});

// ===========================================================================
// 29 — RESULTS
// ===========================================================================
add("/results", {
  title: "Client Results — Proof Library | AVD",
  description: "A central proof library of Albert Venture Design client results, case studies and reported outcomes.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Results", href: "/results" }],
  active: "/results",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Proof Library</span>
      <h1>Client Results</h1>
      <p class="lead">Genuine, verifiable outcomes from deployed systems. We never publish fabricated reviews or statistics.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      ${L.statBand(D.TRUST)}
      <div class="verify-note" style="max-width:900px;margin:30px auto"><b>Verification:</b> Brand-stated figures (‡) should be confirmed internally before external publication.</div>
      <h2 style="text-align:center;margin-top:20px">Case study outcomes</h2>
      <div class="grid grid-2" style="margin-top:18px">
        ${D.CASE_STUDIES.map((c)=>`<div class="card"><span class="card-cat">${L.esc(c.industry)} · ${L.esc(c.location)}</span><h3>${L.esc(c.title)}</h3><ul class="cap-list">${c.results.map((r)=>`<li>${L.esc(r.value)}${r.verify?' <sup class="vf">‡</sup>':''} — ${L.esc(r.label)}</li>`).join("")}</ul><a class="card-link" href="/case-studies#${c.slug}">Read case study →</a></div>`).join("")}
      </div>
      <div style="text-align:center;margin-top:30px"><a class="btn btn-ghost" href="/case-studies">Full case studies →</a></div>
      ${L.ctaBand({ title: "Become the next result", text: "Book a free Growth Audit and we'll map your path to recovered revenue." })}
    </div>
  </section>
  `,
});

// ===========================================================================
// 30 — CONTACT
// ===========================================================================
add("/contact", {
  title: "Book a Free Growth Audit — Albert Venture Design",
  description: "Book your free Growth Audit with Albert Venture Design. Tell us about your business and we'll map exactly where your pipeline leaks.",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Book a Growth Audit", href: "/contact" }],
  active: "/contact",
  body: `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">The Conversion Step</span>
      <h1>Book Your Free Growth Audit</h1>
      <p class="lead">We'll show you exactly where your pipeline is leaking — and what it would take to fix it.</p>
    </div>
  </section>
  <section style="padding-top:10px">
    <div class="container">
      <div class="card" style="max-width:820px;margin:0 auto">
        <form data-demo>
          <div class="form-grid">
            <div class="field"><label for="f-name">Name *</label><input id="f-name" name="name" required /></div>
            <div class="field"><label for="f-biz">Business *</label><input id="f-biz" name="business" required /></div>
            <div class="field"><label for="f-web">Website</label><input id="f-web" name="website" placeholder="https://" /></div>
            <div class="field"><label for="f-ind">Industry</label><select id="f-ind" name="industry"><option value="">Select…</option>${D.INDUSTRIES.map((i)=>`<option value="${i.slug}">${L.esc(i.name)}</option>`).join("")}</select></div>
            <div class="field"><label for="f-rev">Annual revenue range</label><select id="f-rev" name="revenue"><option>Under $300K</option><option>$300K–$1M</option><option>$1M–$5M</option><option>$5M+</option></select></div>
            <div class="field"><label for="f-vol">Current lead volume</label><select id="f-vol" name="lead_volume"><option>Low</option><option>Medium</option><option>High</option></select></div>
            <div class="field"><label for="f-phone">Phone *</label><input id="f-phone" name="phone" type="tel" required /></div>
            <div class="field"><label for="f-email">Email *</label><input id="f-email" name="email" type="email" required /></div>
            <div class="field full"><label for="f-prob">Primary problem</label><textarea id="f-prob" name="problem" placeholder="Where do you think revenue is leaking?"></textarea></div>
            <div class="field"><label for="f-crm">Current CRM</label><input id="f-crm" name="crm" placeholder="e.g. HubSpot, none" /></div>
            <div class="field"><label for="f-svc">Service needed</label><select id="f-svc" name="service"><option value="">Select…</option>${D.SERVICES.map((s)=>`<option value="${s.slug}">${L.esc(s.name)}</option>`).join("")}</select></div>
            <div class="field full"><label for="f-time">Preferred meeting time</label><input id="f-time" name="meeting_time" placeholder="e.g. Weekday mornings" /></div>
          </div>
          <div class="cta-row" style="margin-top:22px">
            <button class="btn btn-primary" type="submit">Book My Free Growth Audit</button>
          </div>
          <p class="form-status form-note" aria-live="polite"></p>
          <p class="form-note">This is a demonstration form. Connect it to your CRM or email automation to go live.</p>
        </form>
      </div>
      <div style="text-align:center;margin-top:24px">
        <p><a href="mailto:${L.esc(D.SITE.email)}">${L.esc(D.SITE.email)}</a> · <a href="tel:${L.esc(D.SITE.phone)}">${L.esc(D.SITE.phoneDisplay)}</a></p>
        <p class="form-note">Serving businesses in ${D.SITE.markets.map(L.esc).join(", ")}.</p>
      </div>
    </div>
  </section>
  `,
});

// ===========================================================================
// MARKETS (honest, no fake local rankings)
// ===========================================================================
D.MARKETS.forEach((m) => {
  add("/markets/" + m.slug, {
    title: "AVD in " + m.name + " — AI Growth Infrastructure",
    description: m.note + " Albert Venture Design deploys AI voice, websites, ads, CRM and reputation systems for operators in " + m.name + ".",
    breadcrumbs: [{ label: "Home", href: "/" }, { label: m.name, href: m.url }],
    active: null,
    body: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Market</span>
        <h1>Albert Venture Design in ${L.esc(m.name)}</h1>
        <p class="lead">${L.esc(m.note)}</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="container">
        <p>AVD serves operators across ${L.esc(m.name)} with the same connected system: AI Voice Agents, AI Websites, local search, Google and Meta ads, CRM automation and reputation management.</p>
        <h2 style="text-align:center;margin-top:30px">Industries served in ${L.esc(m.name)}</h2>
        <div class="grid grid-3" style="margin-top:18px">${D.INDUSTRIES.map(L.industryCard).join("")}</div>
        <h2 style="text-align:center;margin-top:54px">Core services</h2>
        <div class="grid grid-3" style="margin-top:18px">${D.SERVICES.slice(0,6).map(L.serviceCard).join("")}</div>
        ${L.ctaBand({ title: "Grow in " + m.name, text: "Book a free Growth Audit and we'll map your local growth infrastructure." })}
      </div>
    </section>
    `,
  });
});

// ===========================================================================
// 404
// ===========================================================================
pages.push({
  path: "/404",
  html: L.layout({
    title: "Page not found — Albert Venture Design",
    description: "The page you're looking for could not be found.",
    active: null,
    body: `<section class="page-hero" style="text-align:center"><div class="container">
      <span class="eyebrow">404</span>
      <h1>This page took a wrong turn.</h1>
      <p class="lead">Let's get you back to revenue infrastructure.</p>
      <div class="cta-row" style="justify-content:center">${L.cta({ label: "Book a Free Growth Audit", secondary: "Back home", secondaryHref: "/" })}</div>
    </div></section>`,
  }),
});

module.exports = pages;
