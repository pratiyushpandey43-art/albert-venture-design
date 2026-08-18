// ============================================================================
// Albert Venture Design - Site Data (Source of Truth)
// ----------------------------------------------------------------------------
// Content rules:
//  - No invented client names, reviews, revenue numbers, awards, partnerships.
//  - Where a figure comes from the existing brand but needs internal
//    verification before public use, it is tagged `verify: true`.
//  - Do not fabricate local rankings or guaranteed outcomes.
// ============================================================================

const SITE = {
  name: "Albert Venture Design",
  shortName: "AVD",
  domain: "albertventuredesign.com", // [VERIFY BEFORE PUBLISHING] - use real domain
  url: "https://albertventuredesign.com", // [VERIFY BEFORE PUBLISHING]
  tagline: "AI Growth Infrastructure for Serious Businesses",
  brandStatement: "AI systems that turn missed opportunities into booked revenue.",
  supportingStatement:
    "We build and operate the infrastructure between your first lead and your next customer.",
  description:
    "Albert Venture Design designs and deploys connected AI revenue infrastructure — AI voice agents, AI websites, local search, Google and Meta ads, CRM automation, and reputation systems — that help established businesses capture, respond, qualify, book, reactivate and scale.",
  email: "hello@albertventuredesign.com", // [VERIFY BEFORE PUBLISHING]
  phone: "+1-000-000-0000", // [VERIFY BEFORE PUBLISHING]
  phoneDisplay: "(000) 000-0000",
  address: null, // No physical address published (remote-first operator) [VERIFY]
  markets: ["United States", "Canada", "United Kingdom", "Australia"],
  social: {
    linkedin: "https://www.linkedin.com/company/albertventuredesign", // [VERIFY]
    twitter: "https://twitter.com/albertventure", // [VERIFY]
    instagram: "https://www.instagram.com/albertventuredesign", // [VERIFY]
  },
  foundingNote: "AI-first growth operations team (established date [VERIFY BEFORE PUBLISHING]).",
};

// ---------------------------------------------------------------------------
// Navigation (kept intentionally clean per spec)
// ---------------------------------------------------------------------------
const NAV = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "AI Voice Agents", href: "/services/ai-voice-agents" },
      { label: "AI Voice Booking", href: "/services/ai-voice-booking" },
      { label: "AI Websites", href: "/services/ai-websites" },
      { label: "Local SEO & Google Search", href: "/services/local-seo-google-search" },
      { label: "Google Local Service Ads", href: "/services/google-local-service-ads" },
      { label: "Google Search Ads", href: "/services/google-search-ads" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Reputation Management", href: "/services/reputation-management" },
      { label: "CRM Automation", href: "/services/crm-automation" },
      { label: "Lead Reactivation", href: "/services/lead-reactivation" },
      { label: "AI Follow-Up Systems", href: "/services/ai-follow-up" },
      { label: "AI Appointment Booking", href: "/services/ai-appointment-booking" },
      { label: "Local Search Authority", href: "/services/local-search-authority" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Home Services", href: "/industries/home-services" },
      { label: "Contractors & Trades", href: "/industries/contractors-trades" },
      { label: "Consultants & Coaches", href: "/industries/consultants-coaches" },
      { label: "Agencies & Studios", href: "/industries/agencies-studios" },
      { label: "Professional Services", href: "/industries/professional-services" },
      { label: "Scaling Enterprises", href: "/industries/enterprise" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Why AVD", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Book a Call", href: "/contact", cta: true },
];

// ---------------------------------------------------------------------------
// Revenue Leaks (primary conceptual framework)
// ---------------------------------------------------------------------------
const REVENUE_LEAKS = [
  {
    num: "01",
    title: "Missed Calls",
    problem:
      "Every unanswered call is a booked job you never knew about — especially after hours, on weekends, and during busy jobs.",
    solution: "AI Voice Agents",
    solutionHref: "/services/ai-voice-agents",
    capabilities: [
      "Answer missed calls 24/7",
      "Hold natural, on-brand conversations",
      "Answer approved FAQs",
      "Capture lead details and intent",
      "Book appointments and jobs",
      "Route calls to the right person",
      "Sync directly with your CRM",
    ],
  },
  {
    num: "02",
    title: "Slow Follow-Up",
    problem:
      "The lead that waits an hour is already comparing you to three competitors. Speed of response is speed of revenue.",
    solution: "AI Follow-Up & Automation",
    solutionHref: "/services/ai-follow-up",
    capabilities: [
      "Instant SMS callback automation",
      "Lead-response workflows",
      "Appointment follow-up sequences",
      "CRM-triggered automation",
      "Quote and estimate follow-up",
      "Discovery-call nurture sequences",
    ],
  },
  {
    num: "03",
    title: "Dead Customer Database",
    problem:
      "Past customers and dormant leads are your cheapest growth channel — and most businesses never activate them.",
    solution: "Customer Reactivation + Reputation",
    solutionHref: "/services/lead-reactivation",
    capabilities: [
      "Automated customer reactivation",
      "Review acquisition workflows",
      "Repeat-service campaigns",
      "Referral campaigns",
      "Database segmentation",
      "SMS retention workflows",
    ],
  },
];

// ---------------------------------------------------------------------------
// The Five Core Revenue Levers (service ecosystem)
// ---------------------------------------------------------------------------
const REVENUE_LEVERS = [
  {
    title: "AI Voice Agents",
    href: "/services/ai-voice-agents",
    blurb: "Capture every inbound call and turn it into a booked opportunity.",
  },
  {
    title: "AI Websites",
    href: "/services/ai-websites",
    blurb: "Conversion-built websites engineered as local search infrastructure.",
  },
  {
    title: "Local Service & Google Ads",
    href: "/services/google-local-service-ads",
    blurb: "High-intent local acquisition through LSAs and Search Ads.",
  },
  {
    title: "Meta Ads",
    href: "/services/meta-ads",
    blurb: "Facebook and Instagram funnels that fill the top of the pipeline.",
  },
  {
    title: "Reputation Management",
    href: "/services/reputation-management",
    blurb: "Reviews, reactivation and trust systems that compound revenue.",
  },
];

// ---------------------------------------------------------------------------
// Services (detailed entity data)
// ---------------------------------------------------------------------------
const SERVICES = [
  {
    slug: "ai-voice-agents",
    name: "AI Voice Agents",
    url: "/services/ai-voice-agents",
    category: "Capture",
    summary:
      "AI-powered inbound call handling and booking infrastructure that answers every call, qualifies the lead, and routes it into your CRM.",
    lede:
      "Most businesses miss 30–60% of inbound calls during busy periods, after hours, and on weekends. AI Voice Agents answer on the first ring with a natural, on-brand conversation — capturing the job instead of the voicemail.",
    capabilities: [
      "Answer missed and after-hours calls 24/7",
      "Hold natural, context-aware conversations",
      "Answer approved FAQs about services, pricing and availability",
      "Capture lead name, contact, location and intent",
      "Book appointments and jobs directly into your calendar",
      "Route urgent calls to a human instantly",
      "Push every interaction into your CRM in real time",
    ],
    howItWorks: [
      { step: "Connect", text: "We integrate the voice agent with your phone line, calendar and CRM." },
      { step: "Train", text: "We load your services, FAQs, service areas and booking rules." },
      { step: "Answer", text: "The agent answers missed calls, qualifies intent and books where appropriate." },
      { step: "Sync", text: "Every call, note and booking lands in your pipeline automatically." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services", "enterprise"],
    faqs: [
      { q: "What happens with a call the AI can't handle?", a: "The agent is trained to recognize its limits and instantly route complex or urgent calls to a human, with a full summary delivered to your team." },
      { q: "Does it sound like a robot?", a: "No. The voice agent uses natural, conversational AI with your brand tone. Most callers do not realize they are speaking with an AI on a standard call." },
      { q: "Can it book directly into our calendar?", a: "Yes — where your scheduling system supports API or integration access, the agent books in real time and avoids double-bookings." },
    ],
  },
  {
    slug: "ai-voice-booking",
    name: "AI Voice Booking Agents",
    url: "/services/ai-voice-booking",
    category: "Book",
    summary:
      "A specialized voice layer focused on one outcome: turning inbound calls into confirmed appointments and jobs.",
    lede:
      "A call answered is not a call booked. AI Voice Booking Agents are tuned specifically for conversion — confirming availability, overcoming hesitation, capturing details, and locking the appointment before the competitor gets a second chance.",
    capabilities: [
      "Convert inbound calls into confirmed bookings",
      "Handle reschedules and cancellations intelligently",
      "Send confirmation and reminder SMS automatically",
      "Reduce no-shows through automated follow-up",
      "Qualify job type, size and urgency",
      "Hand off complex quotes to your sales team with context",
    ],
    howItWorks: [
      { step: "Intake", text: "The agent captures the caller's need and availability." },
      { step: "Match", text: "It matches the request to your real-time availability." },
      { step: "Confirm", text: "It confirms the booking and sends instant confirmation." },
      { step: "Protect", text: "Reminders and re-confirmation reduce no-shows." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services", "consultants-coaches"],
    faqs: [
      { q: "Will it book jobs we can't actually do?", a: "No. The agent is constrained to your approved services, service areas and capacity rules." },
      { q: "How does it reduce no-shows?", a: "Through automated confirmation and reminder workflows sent by SMS and (where configured) email after every booking." },
    ],
  },
  {
    slug: "ai-websites",
    name: "AI Websites",
    url: "/services/ai-websites",
    category: "Capture",
    summary:
      "High-performance websites engineered as conversion and local-search infrastructure — not digital brochures.",
    lede:
      "Your website is the hub of your growth infrastructure. We build fast, cinematic, conversion-architected sites with local SEO authority, SMS chat, estimate experiences and analytics wired for revenue.",
    capabilities: [
      "High-performance, fast-loading builds (Core Web Vitals focused)",
      "Conversion architecture mapped to your buying journey",
      "Local search infrastructure and entity consistency",
      "Lead capture forms and SMS chat",
      "Estimate and quote experiences where appropriate",
      "Analytics and conversion tracking wired from day one",
    ],
    howItWorks: [
      { step: "Map", text: "We map the customer journey and the conversion paths that matter." },
      { step: "Build", text: "We engineer a fast, premium site with local authority signals." },
      { step: "Connect", text: "Forms, chat and CTAs feed directly into your CRM and automations." },
      { step: "Measure", text: "We track the metrics that correlate with booked revenue." },
    ],
    industries: ["home-services", "contractors-trades", "consultors-coaches", "agencies-studios", "professional-services", "enterprise"],
    faqs: [
      { q: "Do you build with our existing brand?", a: "Yes. We extend your brand into a premium, cohesive system — or define one if you need it." },
      { q: "Will it load fast on mobile?", a: "Mobile-first performance is a baseline requirement, not an upgrade. We optimize Core Web Vitals as part of the build." },
    ],
  },
  {
    slug: "local-seo-google-search",
    name: "Local SEO & Google Search",
    url: "/services/local-seo-google-search",
    category: "Capture",
    summary:
      "Local visibility, Google search presence, entity consistency, local landing pages, technical SEO, reviews and conversion.",
    lede:
      "When a customer searches for your service in your area, you should be impossible to miss. We build durable local search infrastructure — without promising Map Pack #1 or manipulating rankings.",
    capabilities: [
      "Google Business Profile optimization",
      "Entity consistency across the web",
      "Local landing pages for service areas",
      "Technical SEO and site health",
      "Review and conversion optimization",
      "Local content that builds authority",
    ],
    howItWorks: [
      { step: "Audit", text: "We audit your current search presence and technical health." },
      { step: "Fix", text: "We correct entity inconsistencies and technical issues." },
      { step: "Build", text: "We create local content and landing pages that earn relevance." },
      { step: "Measure", text: "We track visibility and inbound actions, not vanity metrics." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services", "enterprise"],
    faqs: [
      { q: "Can you guarantee a #1 Map Pack ranking?", a: "No — and any agency that does is not being straight with you. We build durable local infrastructure and report on real visibility and inbound actions." },
      { q: "Do you use spam or manipulative tactics?", a: "Never. We use legitimate, durable SEO aligned with Google's guidelines." },
    ],
  },
  {
    slug: "google-local-service-ads",
    name: "Google Local Service Ads",
    url: "/services/google-local-service-ads",
    category: "Capture",
    summary:
      "LSA strategy and management where available to the client and market — pay-per-lead, trust-badge local acquisition.",
    lede:
      "Local Service Ads put your business at the very top of Google with a Google Screened/Guaranteed badge and a pay-per-lead model. We set up, optimize and monitor LSAs where the program is available for your category and market.",
    capabilities: [
      "LSA account setup and verification support",
      "Bid and budget management",
      "Lead dispute and quality handling",
      "Integration with your follow-up automation",
      "Performance reporting tied to booked jobs",
    ],
    howItWorks: [
      { step: "Qualify", text: "We confirm LSA availability for your industry and market." },
      { step: "Launch", text: "We build and verify your LSA profile and badges." },
      { step: "Connect", text: "Leads flow into your CRM and follow-up system." },
      { step: "Optimize", text: "We manage bids, disputes and conversion tracking." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services"],
    faqs: [
      { q: "Is LSA available for my industry?", a: "LSA availability depends on category and market. We confirm eligibility before recommending it as part of your plan." },
    ],
  },
  {
    slug: "google-search-ads",
    name: "Google Search Ads",
    url: "/services/google-search-ads",
    category: "Capture",
    summary: "High-intent search acquisition — reaching buyers the moment they are searching to buy.",
    lede:
      "Search Ads capture demand that already exists. We build tightly themed campaigns, landing pages and conversion tracking focused on booked revenue — not clicks.",
    capabilities: [
      "High-intent keyword and theme strategy",
      "Landing page alignment",
      "Conversion tracking and call tracking",
      "Budget and bid management",
      "Negative keyword hygiene",
      "Closed-loop reporting to booked revenue",
    ],
    howItWorks: [
      { step: "Target", text: "We map the exact searches that signal buying intent." },
      { step: "Build", text: "We align ads and landing pages to those intents." },
      { step: "Track", text: "We connect ad spend to actual bookings." },
      { step: "Scale", text: "We reinvest in what converts." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services", "enterprise", "agencies-studios"],
    faqs: [
      { q: "How do you measure ROI?", a: "We close the loop between ad clicks, calls, form fills and booked revenue through tracking and CRM integration." },
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    url: "/services/meta-ads",
    category: "Capture",
    summary: "Facebook and Instagram acquisition funnels that fill the top of your pipeline.",
    lede:
      "Meta Ads create demand where customers are scrolling. We build targeted acquisition funnels with creative, audiences and follow-up automation designed to produce qualified leads — not empty likes.",
    capabilities: [
      "Facebook and Instagram campaign strategy",
      "Creative and funnel development",
      "Audience and retargeting setup",
      "Lead form and landing page alignment",
      "Automated follow-up on ad leads",
      "Attribution and pipeline reporting",
    ],
    howItWorks: [
      { step: "Audience", text: "We define the audiences and offers that fit your business." },
      { step: "Funnel", text: "We build the creative and capture path." },
      { step: "Follow", text: "Every lead is entered into instant follow-up." },
      { step: "Report", text: "We tie spend to pipeline, not vanity reach." },
    ],
    industries: ["home-services", "consultants-coaches", "agencies-studios", "professional-services", "enterprise"],
    faqs: [
      { q: "Do Meta leads actually convert?", a: "They convert when followed up instantly. That's why every Meta lead enters our automated follow-up the moment it arrives." },
    ],
  },
  {
    slug: "reputation-management",
    name: "Reputation Management",
    url: "/services/reputation-management",
    category: "Retain",
    summary:
      "Review acquisition, customer reactivation, reputation systems and trust workflows that compound revenue.",
    lede:
      "Your reputation is infrastructure. We build automated review acquisition, reactivation campaigns and trust systems — without fabricating a single review.",
    capabilities: [
      "Automated review acquisition workflows",
      "Customer reactivation campaigns",
      "Reputation monitoring and response systems",
      "Review request timing based on delivered service",
      "Repeat-service and referral campaigns",
    ],
    howItWorks: [
      { step: "Trigger", text: "We trigger review requests at the right moment post-service." },
      { step: "Capture", text: "Happy customers are guided to leave public reviews." },
      { step: "Reactivate", text: "Past customers re-enter nurture and offer campaigns." },
      { step: "Monitor", text: "We track sentiment and surface issues early." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services", "enterprise", "consultants-coaches"],
    faqs: [
      { q: "Do you write fake reviews?", a: "Absolutely not. We build systems that earn genuine reviews from real customers. Fabricating reviews violates platform policy and erodes trust." },
    ],
  },
  {
    slug: "crm-automation",
    name: "CRM Automation",
    url: "/services/crm-automation",
    category: "Convert",
    summary:
      "Lead routing, automated follow-up, appointment workflows, pipeline automation and customer lifecycle automation.",
    lede:
      "A CRM is only as good as the automation behind it. We connect your leads, calls, forms and ads into one pipeline with routing, follow-up and lifecycle workflows that run while you work.",
    capabilities: [
      "Lead routing by source, intent and area",
      "Automated follow-up sequences",
      "Appointment and reminder workflows",
      "Pipeline and stage automation",
      "Customer lifecycle automation",
      "Integration with your existing CRM",
    ],
    howItWorks: [
      { step: "Map", text: "We map your pipeline and the handoffs that leak revenue." },
      { step: "Connect", text: "We wire calls, forms and ads into the CRM." },
      { step: "Automate", text: "We build the routing and follow-up that never sleeps." },
      { step: "Report", text: "We surface pipeline health in one view." },
    ],
    industries: ["home-services", "contractors-trades", "consultants-coaches", "agencies-studios", "professional-services", "enterprise"],
    faqs: [
      { q: "Can you work with our existing CRM?", a: "In most cases, yes. We integrate with mainstream CRMs and, where needed, recommend a more automation-friendly stack." },
      { q: "Who owns the data and accounts?", a: "You do. All accounts, data and assets remain yours." },
    ],
  },
  {
    slug: "lead-reactivation",
    name: "Lead Reactivation",
    url: "/services/lead-reactivation",
    category: "Reactivate",
    summary: "Turning dormant leads and existing customer lists into booked revenue.",
    lede:
      "The cheapest lead you'll ever close is one you already paid to acquire. We segment your database and run reactivation campaigns that bring old leads and past customers back into the pipeline.",
    capabilities: [
      "Database segmentation by intent and recency",
      "Dormant lead reactivation campaigns",
      "Past-customer repeat-service offers",
      "SMS and email reactivation workflows",
      "Offer and timing strategy",
      "Re-entry into your active pipeline",
    ],
    howItWorks: [
      { step: "Segment", text: "We split your list by value, intent and dormancy." },
      { step: "Craft", text: "We build relevant, non-spammy reactivation offers." },
      { step: "Launch", text: "We run multi-touch SMS and email workflows." },
      { step: "Convert", text: "Responders re-enter your active follow-up." },
    ],
    industries: ["home-services", "contractors-trades", "consultants-coaches", "agencies-studios", "professional-services", "enterprise"],
    faqs: [
      { q: "Isn't that spam?", a: "Not when done right. We use consent-aware, segmented, relevant messaging — and suppress anyone who opts out immediately." },
    ],
  },
  {
    slug: "ai-follow-up",
    name: "AI Follow-Up Systems",
    url: "/services/ai-follow-up",
    category: "Respond",
    summary: "Immediate response, SMS, lead nurturing, reminders and booking workflows.",
    lede:
      "Speed wins. AI Follow-Up Systems respond to every lead the moment it arrives — by SMS and email — nurturing it through to a booked conversation before it goes cold.",
    capabilities: [
      "Instant SMS and email response",
      "Lead nurturing sequences",
      "Appointment reminders and confirmations",
      "Quote and estimate follow-up",
      "No-show and re-engagement workflows",
      "CRM-triggered automation",
    ],
    howItWorks: [
      { step: "Trigger", text: "A new lead fires an instant response." },
      { step: "Nurture", text: "Sequences keep you top of mind." },
      { step: "Book", text: "The system drives the lead to a confirmed booking." },
      { step: "Recover", text: "Stalled leads re-enter re-engagement flows." },
    ],
    industries: ["home-services", "contractors-trades", "consultants-coaches", "professional-services", "enterprise", "agencies-studios"],
    faqs: [
      { q: "How fast is the first response?", a: "Near-instant — typically within seconds of a lead arriving, via SMS and/or email depending on your setup." },
    ],
  },
  {
    slug: "ai-appointment-booking",
    name: "AI Appointment Booking",
    url: "/services/ai-appointment-booking",
    category: "Book",
    summary: "Automated appointment scheduling for suitable businesses.",
    lede:
      "AI Appointment Booking removes the back-and-forth. It handles scheduling across channels — web, voice, SMS — and keeps your calendar full without a coordinator bottleneck.",
    capabilities: [
      "Cross-channel scheduling (web, voice, SMS)",
      "Real-time calendar availability",
      "Automated confirmations and reminders",
      "Reschedule and cancellation handling",
      "No-show reduction workflows",
      "Integration with your booking stack",
    ],
    howItWorks: [
      { step: "Connect", text: "We connect your calendar and booking rules." },
      { step: "Offer", text: "The system presents real-time availability." },
      { step: "Book", text: "The customer self-books across any channel." },
      { step: "Confirm", text: "Reminders protect the appointment." },
    ],
    industries: ["professional-services", "consultants-coaches", "home-services", "enterprise"],
    faqs: [
      { q: "Does this replace my scheduler?", a: "It augments them — handling the repetitive booking volume so your team focuses on high-value conversations." },
    ],
  },
  {
    slug: "local-search-authority",
    name: "Local Search Authority",
    url: "/services/local-search-authority",
    category: "Capture",
    summary:
      "Local entity optimization, service pages, business-information consistency, local content, reviews, citations and authority signals.",
    lede:
      "Local Search Authority is the compounding layer: a connected set of local entity signals — consistent business info, service pages, citations, reviews and content — that make you the obvious choice in your market.",
    capabilities: [
      "Local entity and NAP consistency",
      "Service and location page architecture",
      "Citation building and cleanup",
      "Local content and authority signals",
      "Review velocity systems",
      "Legitimate local link and mention strategy",
    ],
    howItWorks: [
      { step: "Establish", text: "We lock down consistent entity information everywhere." },
      { step: "Architect", text: "We build the service/location content structure." },
      { step: "Amplify", text: "We earn reviews and legitimate local signals." },
      { step: "Compound", text: "Authority builds month over month." },
    ],
    industries: ["home-services", "contractors-trades", "professional-services", "enterprise"],
    faqs: [
      { q: "Is this the same as buying links?", a: "No. We use legitimate citation, content and review strategies aligned with guidelines — never manipulative link schemes." },
    ],
  },
];

// ---------------------------------------------------------------------------
// Industries
// ---------------------------------------------------------------------------
const INDUSTRIES = [
  {
    slug: "home-services",
    name: "Home Services",
    url: "/industries/home-services",
    summary: "AI growth systems for HVAC, plumbing, roofing, electrical and landscaping.",
    segments: ["HVAC", "Plumbing", "Roofing", "Electrical", "Landscaping"],
    systems: ["AI voice booking", "Missed-call recovery", "Google search", "Review acquisition", "Lead follow-up"],
    problem:
      "Home service businesses live and die by the phone. A missed call during a heatwave or storm is a competitor's booked job. Slow quotes and thin review profiles compound the leak.",
    services: ["ai-voice-agents", "ai-voice-booking", "ai-websites", "local-seo-google-search", "google-local-service-ads", "reputation-management", "ai-follow-up"],
  },
  {
    slug: "contractors-trades",
    name: "Contractors & Trades",
    url: "/industries/contractors-trades",
    summary: "High-ticket lead capture, quote follow-up and CRM automation for contractors.",
    segments: ["General contractors", "Remodelers", "Builders", "Specialist trades"],
    systems: ["Quote follow-up", "High-ticket lead capture", "Call handling", "Local search", "Reviews", "CRM automation"],
    problem:
      "High-ticket jobs require multiple touchpoints. Contractors lose deals to slow quoting, scattered follow-up and no pipeline visibility — not to a lack of demand.",
    services: ["ai-voice-agents", "ai-websites", "google-search-ads", "crm-automation", "ai-follow-up", "lead-reactivation", "reputation-management"],
  },
  {
    slug: "consultants-coaches",
    name: "Consultants & Coaches",
    url: "/industries/consultants-coaches",
    summary: "Discovery-call funnels, nurture and reactivation for consultants and coaches.",
    segments: ["Business consultants", "Life coaches", "Executive coaches", "Specialist advisors"],
    systems: ["Discovery calls", "Lead nurturing", "Follow-up", "Booking funnels", "Reactivation"],
    problem:
      "Consultants and coaches depend on booked discovery calls. Leads who aren't nurtured disappear, and past clients are rarely re-engaged for new programs.",
    services: ["ai-appointment-booking", "ai-follow-up", "ai-websites", "meta-ads", "crm-automation", "lead-reactivation"],
  },
  {
    slug: "agencies-studios",
    name: "Agencies & Studios",
    url: "/industries/agencies-studios",
    summary: "Pipeline reactivation, follow-up, retention and CRM automation for agencies.",
    segments: ["Creative studios", "Marketing agencies", "Design studios", "Media agencies"],
    systems: ["Pipeline reactivation", "Lead follow-up", "Retention", "Upsell", "CRM automation"],
    problem:
      "Agencies sit on huge dormant pipelines. Without systematic reactivation and lifecycle automation, past prospects and lapsed clients stay silent.",
    services: ["crm-automation", "lead-reactivation", "ai-follow-up", "ai-websites", "meta-ads", "reputation-management"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    url: "/industries/professional-services",
    summary: "Booking, local presence and reputation for dental, legal, financial and clinics.",
    segments: ["Dental", "Legal", "Financial advisory", "Clinics"],
    systems: ["Appointment booking", "Local search", "Reputation", "Follow-up", "CRM"],
    problem:
      "Professional practices need trust, responsiveness and compliance-aware automation. Missed calls and slow booking directly cost appointments.",
    services: ["ai-appointment-booking", "ai-voice-agents", "local-seo-google-search", "reputation-management", "ai-follow-up", "crm-automation"],
  },
  {
    slug: "enterprise",
    name: "Scaling Enterprises",
    url: "/industries/enterprise",
    summary: "Multi-location systems, call routing, omnichannel ads and centralized reporting.",
    segments: ["Multi-location brands", "Franchises", "Regional operators"],
    systems: ["Multi-location systems", "Call routing", "CRM infrastructure", "Omnichannel campaigns", "Centralized reporting", "Dedicated growth support"],
    problem:
      "Enterprises struggle with fragmented local execution, inconsistent call handling and no single view of pipeline across locations.",
    services: ["ai-voice-agents", "crm-automation", "google-search-ads", "meta-ads", "local-search-authority", "ai-follow-up"],
  },
];

// ---------------------------------------------------------------------------
// Case Studies (figures reported by client — VERIFY before public use)
// ---------------------------------------------------------------------------
const CASE_STUDIES = [
  {
    slug: "hvac-texas",
    client: "[Client name VERIFY]",
    industry: "Home Services",
    industrySlug: "home-services",
    location: "Texas, United States",
    title: "HVAC operator recovers after-hours demand with AI Voice Agents",
    problem:
      "An established HVAC company was missing a high share of inbound calls during peak summer evenings, with no after-hours coverage and manual dispatch.",
    system: ["AI Voice Agents", "AI Voice Booking", "CRM Automation"],
    implementation:
      "We deployed an after-hours voice agent trained on services and pricing, connected it to the dispatch calendar and CRM, and routed urgent calls to on-call techs.",
    results: [
      { label: "Jobs recovered", value: "+187 jobs", verify: true },
      { label: "Qualified leads", value: "3.4x", verify: true },
    ],
    timeline: "Deployed within the standard 30-day launch window. [VERIFY]",
    lessons: "After-hours coverage alone recovered a meaningful share of otherwise-lost revenue.",
    serviceSlugs: ["ai-voice-agents", "ai-voice-booking", "crm-automation"],
  },
  {
    slug: "consulting-new-york",
    client: "[Client name VERIFY]",
    industry: "Consultants & Coaches",
    industrySlug: "consultants-coaches",
    location: "New York, United States",
    title: "Consultancy turns discovery calls into a booked pipeline",
    problem:
      "A consulting firm had strong inbound interest but inconsistent follow-up, causing qualified prospects to go cold before a discovery call.",
    system: ["AI Follow-Up Systems", "AI Appointment Booking", "CRM Automation"],
    implementation:
      "We connected inbound leads to instant SMS follow-up and self-booking, with nurture sequences for stalled prospects.",
    results: [
      { label: "Revenue", value: "2.1x", verify: true },
      { label: "Discovery calls booked", value: "Significant lift [VERIFY]", verify: true },
    ],
    timeline: "Live in the standard launch window. [VERIFY]",
    lessons: "Instant response plus self-booking closed the leak between interest and conversation.",
    serviceSlugs: ["ai-follow-up", "ai-appointment-booking", "crm-automation"],
  },
  {
    slug: "roofing-ontario",
    client: "[Client name VERIFY]",
    industry: "Home Services",
    industrySlug: "home-services",
    location: "Ontario, Canada",
    title: "Roofing company captures storm-demand with voice + Local SEO",
    problem:
      "A roofing contractor faced seasonal storm surges with limited capacity to answer every call and convert it.",
    system: ["AI Voice Agents", "Local SEO & Google Search", "Reputation Management"],
    implementation:
      "We added call capture during surge windows, local landing pages for storm services, and a review-acquisition workflow.",
    results: [
      { label: "Reviews acquired", value: "+340 reviews", verify: true },
      { label: "Local visibility", value: "Improved [VERIFY]", verify: true },
    ],
    timeline: "Phased over the launch window. [VERIFY]",
    lessons: "Call capture plus local relevance captured demand competitors let slip.",
    serviceSlugs: ["ai-voice-agents", "local-seo-google-search", "reputation-management"],
  },
  {
    slug: "marketing-agency-manchester",
    client: "[Client name VERIFY]",
    industry: "Agencies & Studios",
    industrySlug: "agencies-studios",
    location: "Manchester, United Kingdom",
    title: "Agency reactivates a dormant pipeline with automation",
    problem:
      "A marketing agency held a large lapsed-prospect database with no systematic re-engagement.",
    system: ["Lead Reactivation", "CRM Automation", "AI Follow-Up Systems"],
    implementation:
      "We segmented the database, ran consent-aware reactivation campaigns, and routed responders into active pipelines.",
    results: [
      { label: "Retention / re-engagement", value: "89% retention cited [VERIFY]", verify: true },
      { label: "Reactivated pipeline", value: "Material [VERIFY]", verify: true },
    ],
    timeline: "Executed within the launch window. [VERIFY]",
    lessons: "A dormant list is an asset — when re-engaged compliantly and relevantly.",
    serviceSlugs: ["lead-reactivation", "crm-automation", "ai-follow-up"],
  },
  {
    slug: "electrical-manchester",
    client: "[Client name VERIFY]",
    industry: "Home Services",
    industrySlug: "home-services",
    location: "Manchester, United Kingdom",
    title: "Electrical contractor books more jobs with voice + follow-up",
    problem:
      "An electrical contractor missed calls on job sites and followed up on leads inconsistently.",
    system: ["AI Voice Agents", "AI Follow-Up Systems", "CRM Automation"],
    implementation:
      "We deployed call capture, instant SMS follow-up and pipeline routing into the contractor's CRM.",
    results: [
      { label: "Booked jobs", value: "Increased [VERIFY]", verify: true },
      { label: "Response time", value: "Near-instant", verify: false },
    ],
    timeline: "Live in the standard launch window. [VERIFY]",
    lessons: "Combining capture and follow-up closes the leak on both ends.",
    serviceSlugs: ["ai-voice-agents", "ai-follow-up", "crm-automation"],
  },
];

// ---------------------------------------------------------------------------
// Portfolio (real categories from existing site; client names VERIFY)
// ---------------------------------------------------------------------------
const PORTFOLIO = [
  { slug: "comfort-pro-hvac", client: "[Client VERIFY]", category: "HVAC", industry: "home-services", location: "United States", blurb: "Conversion-built HVAC site with local SEO and SMS capture.", verify: true },
  { slug: "summit-roofing", client: "[Client VERIFY]", category: "Roofing", industry: "home-services", location: "Canada", blurb: "Storm-service landing architecture and review workflow.", verify: true },
  { slug: "atelier-interiors", client: "[Client VERIFY]", category: "Interior Design", industry: "agencies-studios", location: "United Kingdom", blurb: "Premium portfolio site with lead qualification.", verify: true },
  { slug: "northstar-consulting", client: "[Client VERIFY]", category: "Consulting", industry: "consultants-coaches", location: "United States", blurb: "Discovery-call funnel with self-booking.", verify: true },
  { slug: "horizon-real-estate", client: "[Client VERIFY]", category: "Real Estate", industry: "professional-services", location: "Australia", blurb: "Local search infrastructure and listing capture.", verify: true },
  { slug: "bright-smile-dental", client: "[Client VERIFY]", category: "Dental", industry: "professional-services", location: "United Kingdom", blurb: "Appointment booking and reputation system.", verify: true },
  { slug: "learnscape-education", client: "[Client VERIFY]", category: "Education", industry: "professional-services", location: "Canada", blurb: "Enrollment funnel with automated follow-up.", verify: true },
  { slug: "volt-electrical", client: "[Client VERIFY]", category: "Electrical", industry: "home-services", location: "United Kingdom", blurb: "Voice capture and CRM routing build.", verify: true },
];

// ---------------------------------------------------------------------------
// Process (four-stage framework)
// ---------------------------------------------------------------------------
const PROCESS = [
  {
    num: "01",
    title: "Audit",
    summary: "We map your entire revenue path and find where it leaks.",
    detail:
      "We analyze missed calls, lead response, website, CRM, search visibility, advertising, customer database, follow-up, booking and reviews. You get a prioritized map of exactly where revenue escapes.",
  },
  {
    num: "02",
    title: "Install",
    summary: "We deploy the connected infrastructure in about 30 days.",
    detail:
      "We stand up AI voice agents, the website, ads, CRM automation and reputation workflows as one system — not disconnected vendors. Most deployments reach launch inside a 30-day window. [VERIFY timing]",
  },
  {
    num: "03",
    title: "Optimize",
    summary: "We tune every step against booked revenue.",
    detail:
      "We review conversion data, call outcomes, follow-up performance and ad efficiency, then refine scripts, flows and targeting to lift the metrics that matter.",
  },
  {
    num: "04",
    title: "Scale",
    summary: "We expand what works across channels and markets.",
    detail:
      "Once the system is compounding, we scale spend, add locations and layer in reactivation and omnichannel campaigns — all measured against pipeline, not vanity.",
  },
];

// ---------------------------------------------------------------------------
// Pricing / Engagement Models
// ---------------------------------------------------------------------------
const PRICING = [
  {
    name: "Presence",
    tagline: "Establish the foundation",
    features: [
      "AI website",
      "Google review acquisition",
      "SMS callback automation",
      "Basic SEO / local citation audits",
    ],
    cta: "Book a Free Growth Audit",
  },
  {
    name: "Growth",
    tagline: "Turn on the revenue engine",
    featured: true,
    features: [
      "Everything in Presence",
      "AI Voice Booking Agent",
      "LSA / Google Search campaigns",
      "CRM integration",
    ],
    cta: "Book a Free Growth Audit",
  },
  {
    name: "Dominate",
    tagline: "Own your market",
    features: [
      "Everything in Growth",
      "Multi-market voice agents",
      "Phone routing",
      "Omnichannel ads",
      "Dedicated growth support",
    ],
    cta: "Book a Free Growth Audit",
  },
];

// ---------------------------------------------------------------------------
// Trust stats (brand-stated; VERIFY before public claims)
// ---------------------------------------------------------------------------
const TRUST = [
  { label: "Businesses deployed", value: "30+", verify: true },
  { label: "Revenue recovered", value: "$2M+", verify: true },
  { label: "Average time to launch", value: "30 days", verify: true },
  { label: "Markets served", value: "4", verify: false },
];

// ---------------------------------------------------------------------------
// FAQ (global buying objections)
// ---------------------------------------------------------------------------
const FAQS = [
  { q: "How does AI Voice Booking work?", a: "The voice agent answers inbound calls, qualifies the request, matches it to your real-time availability and confirms the booking — then sends confirmation and reminders automatically." },
  { q: "What CRM platforms can you integrate?", a: "We work with mainstream CRMs and many vertical tools. Where a stack limits automation, we'll recommend a more automation-friendly option during the audit." },
  { q: "How long does implementation take?", a: "Most systems reach launch within a 30-day window, beginning with the Growth Audit and a prioritized deployment plan. [VERIFY exact timing for your scope]" },
  { q: "What businesses are a good fit?", a: "Established businesses doing roughly $300K+ per year with real customer demand — but leaking revenue through missed calls, slow follow-up or dormant databases." },
  { q: "What happens during the Growth Audit?", a: "We analyze your calls, website, CRM, search visibility, advertising, follow-up, booking and reviews, then show you exactly where your pipeline leaks and what it would take to fix it." },
  { q: "Can AVD handle websites and automation together?", a: "Yes. That's the point. We build the website, voice, ads, CRM and reputation systems as one connected infrastructure rather than separate vendors." },
  { q: "Can you work with our existing CRM?", a: "In most cases, yes. We integrate with your current stack where possible and advise on changes only when they remove a real bottleneck." },
  { q: "Do you work with multi-location businesses?", a: "Yes. We build multi-location call routing, localized search architecture and centralized reporting for regional operators and franchises." },
  { q: "How do you measure results?", a: "We tie activity to booked revenue through call tracking, CRM integration and closed-loop reporting — not impressions or likes." },
  { q: "Who owns the website/data/accounts?", a: "You do. All websites, data, ad accounts and CRM access remain under your ownership." },
  { q: "What happens after launch?", a: "We move into Optimize and Scale — continuously refining scripts, flows and campaigns against the metrics that drive booked revenue." },
  { q: "Do you guarantee rankings or revenue?", a: "No. We build durable infrastructure and report on real outcomes, but we don't promise guaranteed rankings or guaranteed revenue — and you should be wary of anyone who does." },
];

// ---------------------------------------------------------------------------
// Markets (only the four real markets; honest, no fake local rankings)
// ---------------------------------------------------------------------------
const MARKETS = [
  { slug: "united-states", name: "United States", url: "/markets/united-states", note: "AVD serves operators across the United States." },
  { slug: "canada", name: "Canada", url: "/markets/canada", note: "AVD serves operators across Canada." },
  { slug: "united-kingdom", name: "United Kingdom", url: "/markets/united-kingdom", note: "AVD serves operators across the United Kingdom." },
  { slug: "australia", name: "Australia", url: "/markets/australia", note: "AVD serves operators across Australia." },
];

module.exports = {
  SITE,
  NAV,
  REVENUE_LEAKS,
  REVENUE_LEVERS,
  SERVICES,
  INDUSTRIES,
  CASE_STUDIES,
  PORTFOLIO,
  PROCESS,
  PRICING,
  TRUST,
  FAQS,
  MARKETS,
};
