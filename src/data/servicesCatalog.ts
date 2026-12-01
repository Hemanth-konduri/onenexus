export interface CapabilityItem {
  id: string;
  name: string;
  shortDesc: string;
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  name: string;
  subGroup: string;
  shortDesc: string;
  overview: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  number: string;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  tagline: string;
  description: string;
  aboutContent: string;
  capabilities: CapabilityItem[];
  subGroups: string[];
  heroMetric: string;
  heroMetricLabel: string;
  turnaroundLabel: string;
  coverageLabel: string;
  idealFor: string;
  iconName: "Scale" | "Sparkles" | "PenTool" | "Share2" | "Globe" | "Bot";
  workflowSteps: WorkflowStep[];
  services: ServiceItem[];
}

export const servicesCatalog: ServiceCategory[] = [
  {
    id: "legal",
    slug: "legal-services",
    number: "01",
    name: "Legal Services",
    shortName: "Legal",
    eyebrow: "DIVISION 01 // REGULATORY & CORPORATE COMPLIANCE",
    headline: "Rock-Solid Legal Foundations",
    headlineAccent: "Built For Growth",
    tagline: "Entity setup, trademarks, contracts, and regulatory protection.",
    description:
      "Comprehensive corporate legal architecture, compliance management, IP protection, and contract drafting engineered specifically for Indian startups, MSMEs, and entrepreneurs.",
    aboutContent:
      "Navigating India's regulatory and legal landscape shouldn't slow down your commercial momentum. OneNexus provides end-to-end legal support—from business incorporation and GST registrations to trademark filing and founder agreements—giving your venture the structural credibility it needs to raise capital, sign contracts, and operate with zero risk.",
    capabilities: [
      {
        id: "legal-incorporation",
        name: "Entity Incorporation & Structuring",
        shortDesc:
          "Private Limited (Pvt Ltd), LLP, One Person Company (OPC), Partnership, and MSME/Udyam registrations with PAN, TAN, and bank-ready documents.",
        deliverables: [
          "Certificate of Incorporation",
          "MOA & AOA Documentation",
          "PAN, TAN & Bank Resolution",
          "MSME/Udyam Registration",
        ],
      },
      {
        id: "legal-ip",
        name: "Intellectual Property & Trademarks",
        shortDesc:
          "National trademark filing, brand name clearance searches, copyright registrations, and IP portfolio defense to secure your venture's identity.",
        deliverables: [
          "Trademark Search & Class Report",
          "Form TM-A Filing & Tracking",
          "Copyright Registration",
          "Objection & Hearing Defense",
        ],
      },
      {
        id: "legal-compliance",
        name: "Regulatory & Tax Compliance",
        shortDesc:
          "GST registration, annual ROC filings, statutory audit readiness, director KYC, and commercial license compliance.",
        deliverables: [
          "GST Setup & Filing Setup",
          "Annual ROC Compliance (MGT-7/AOC-4)",
          "DIR-3 KYC & Shareholder Registers",
          "FSSAI / Shop & Establishment",
        ],
      },
      {
        id: "legal-contracts",
        name: "Commercial Contracts & Agreements",
        shortDesc:
          "Custom-drafted founder agreements, non-disclosure agreements (NDAs), master service agreements, and website legal policies.",
        deliverables: [
          "Founder & Co-founder Agreements",
          "Bilateral & Mutual NDAs",
          "Client Master Services Agreements",
          "Website Privacy Policy & Terms",
        ],
      },
    ],
    subGroups: [
      "All",
      "Incorporation",
      "Intellectual Property",
      "Compliance",
      "Contracts",
    ],
    heroMetric: "100%",
    heroMetricLabel: "Compliant Frameworks",
    turnaroundLabel: "3–7 Business Days",
    coverageLabel: "Pan-India Jurisdiction",
    idealFor: "Startups, MSMEs, D2C Brands, Independent Consultants",
    iconName: "Scale",
    workflowSteps: [
      {
        step: "01",
        title: "Intake & Legal Audit",
        description:
          "We analyze your business model, shareholder structure, and compliance obligations to identify the exact filings and agreements needed.",
      },
      {
        step: "02",
        title: "Document Architecture",
        description:
          "Our corporate legal team drafts, reviews, and vets all applications, charter documents, and commercial clauses with zero ambiguity.",
      },
      {
        step: "03",
        title: "Government Lodgement",
        description:
          "We file directly on MCA, IP India, and GST portals, managing follow-ups, queries, and statutory verification steps.",
      },
      {
        step: "04",
        title: "Verified Delivery & Retainer",
        description:
          "You receive organized digital certificates, executed agreements, and scheduled compliance calendars for the fiscal year.",
      },
    ],
    services: [],
  },
  {
    id: "branding",
    slug: "branding-services",
    number: "02",
    name: "Branding Services",
    shortName: "Branding",
    eyebrow: "DIVISION 02 // VISUAL IDENTITY & BRAND STRATEGY",
    headline: "Memorable Brand Systems",
    headlineAccent: "That Command Trust",
    tagline: "Logo systems, brand guidelines, stationery, and strategic voice.",
    description:
      "Crafting distinctive, premium visual identities that resonate with your customers and create lasting market differentiation across every digital and physical touchpoint.",
    aboutContent:
      "A strong brand is more than just a pretty logo—it is the unspoken promise of quality and credibility you make to every customer. We build comprehensive brand design systems with timeless typography, cohesive color theory, and versatile collateral that position your business as a leader in your sector from day one.",
    capabilities: [
      {
        id: "brand-identity",
        name: "Logo & Visual Identity System",
        shortDesc:
          "Primary logo, secondary marks, responsive sub-marks, custom color palettes, and typographic pairings built for digital and print versatility.",
        deliverables: [
          "Vector Master Logos (SVG, AI, EPS, PNG)",
          "Dark / Light / Monochrome Lockups",
          "Curated Typography System",
          "Harmonized Color Spectrum",
        ],
      },
      {
        id: "brand-guidelines",
        name: "Brand Guidelines & Design Language",
        shortDesc:
          "Comprehensive design documentation defining logo clear space, dos and don'ts, editorial tone of voice, visual hierarchy, and media usage rules.",
        deliverables: [
          "Multi-page Brand Book (PDF)",
          "Typography Scale & Usage Matrix",
          "Photography & Imagery Direction",
          "Tone of Voice & Messaging Rules",
        ],
      },
      {
        id: "brand-stationery",
        name: "Stationery & Corporate Collateral",
        shortDesc:
          "Print-ready business cards, corporate letterheads, official invoice templates, envelopes, and signature identity elements.",
        deliverables: [
          "Executive Business Cards",
          "Digital & Print Letterhead Templates",
          "Branded Email Signatures",
          "Corporate Presentation Deck Template",
        ],
      },
      {
        id: "brand-merchandise",
        name: "Packaging & Physical Touchpoints",
        shortDesc:
          "Packaging design, branded badges, company apparel, merchandise concepts, and custom marketing materials.",
        deliverables: [
          "Product Packaging Layouts",
          "Company T-Shirt & Badge Concepts",
          "Branded Merchandise Assets",
          "Physical Event Display Backdrops",
        ],
      },
    ],
    subGroups: [
      "All",
      "Identity Systems",
      "Brand Guidelines",
      "Stationery",
      "Packaging",
    ],
    heroMetric: "360°",
    heroMetricLabel: "Brand Cohesion",
    turnaroundLabel: "5–10 Business Days",
    coverageLabel: "Digital & Print Ready",
    idealFor: "Founders, Emerging Startups, D2C Products, Modern Agencies",
    iconName: "Sparkles",
    workflowSteps: [
      {
        step: "01",
        title: "Discovery & Archetype Alignment",
        description:
          "We dissect your target audience, competitive landscape, and brand personality to establish the visual benchmark.",
      },
      {
        step: "02",
        title: "Concept Exploration",
        description:
          "We present distinct typographic and geometric directions for the brand mark, iterating closely on your feedback.",
      },
      {
        step: "03",
        title: "Design System Engineering",
        description:
          "Once the core mark is approved, we build out the full ecosystem: guidelines, stationery, color tokens, and collateral.",
      },
      {
        step: "04",
        title: "Production Asset Handoff",
        description:
          "Delivery of complete vector master files, organized cloud folders, and high-res print specifications.",
      },
    ],
    services: [],
  },
  {
    id: "designing",
    slug: "designing-services",
    number: "03",
    name: "Designing Services",
    shortName: "Designing",
    eyebrow: "DIVISION 03 // UI/UX ARCHITECTURE & MARKETING CREATIVE",
    headline: "High-Conversion Design",
    headlineAccent: "Engineered For Impact",
    tagline: "UI/UX prototypes, advertising creatives, brochures, and media assets.",
    description:
      "Human-centered UI/UX design, marketing graphics, product packaging, and sales collateral designed to capture attention and convert visitors into active customers.",
    aboutContent:
      "Exceptional design eliminates user confusion and directly drives commercial revenue. Whether you need a slick mobile app interface in Figma, high-converting social ad creatives, or elegant sales brochures for your sales team, our design studio produces clean, pixel-perfect assets tailored to your business goals.",
    capabilities: [
      {
        id: "design-uiux",
        name: "UI/UX & Product Design",
        shortDesc:
          "Intuitive mobile app UI, web dashboard interfaces, responsive wireframes, user flow mapping, and clickable Figma prototypes.",
        deliverables: [
          "Figma Component Design Systems",
          "Mobile & Desktop UI Layouts",
          "Interactive Clickable Prototype",
          "Developer Handoff Redlines",
        ],
      },
      {
        id: "design-marketing",
        name: "Marketing & Performance Creatives",
        shortDesc:
          "Eye-catching digital ad banners, social media creative packs, display graphics, and landing page hero visuals.",
        deliverables: [
          "Meta & Google Display Ad Sets",
          "High-CTR Banner Creatives",
          "Promotional Campaign Visuals",
          "Digital Billboard Graphics",
        ],
      },
      {
        id: "design-collateral",
        name: "Sales Collateral & Presentations",
        shortDesc:
          "Investor pitch decks, corporate capabilities brochures, company profiles, product catalogs, and sales one-pagers.",
        deliverables: [
          "Investor Pitch Deck (Figma/PDF/PPT)",
          "Corporate Brochure & Profiles",
          "Product Catalog Sheets",
          "One-Page Executive Overviews",
        ],
      },
      {
        id: "design-print",
        name: "Print & Environmental Design",
        shortDesc:
          "Trade show banners, standees, flyers, product stickers, labels, and environmental office graphics.",
        deliverables: [
          "Roll-up Standees & Banners",
          "Double-Sided Promotional Flyers",
          "Sticker & Label Production Files",
          "Signage & Event Materials",
        ],
      },
    ],
    subGroups: ["All", "UI/UX", "Marketing Creatives", "Pitch Decks", "Print"],
    heroMetric: "Pixel",
    heroMetricLabel: "Perfect Precision",
    turnaroundLabel: "3–7 Business Days",
    coverageLabel: "Figma & Print Native",
    idealFor: "SaaS Startups, B2B Companies, Retailers, E-commerce Brands",
    iconName: "PenTool",
    workflowSteps: [
      {
        step: "01",
        title: "User Flow & Brief Mapping",
        description:
          "We outline user journeys, content requirements, and key conversion triggers before touching visuals.",
      },
      {
        step: "02",
        title: "Wireframing & Structural Layout",
        description:
          "Low-fidelity layouts ensure optimal information hierarchy, readability, and natural visual flow.",
      },
      {
        step: "03",
        title: "High-Fidelity Visual Design",
        description:
          "Applying polished styling, modern typographic rhythms, and responsive component libraries.",
      },
      {
        step: "04",
        title: "Refinement & Final Export",
        description:
          "Rigorous QA review and production export in Figma, PDF, and high-resolution web formats.",
      },
    ],
    services: [],
  },
  {
    id: "social-media",
    slug: "social-media-services",
    number: "04",
    name: "Social Media Services",
    shortName: "Social Media",
    eyebrow: "DIVISION 04 // CONTENT PRODUCTION & ORGANIC GROWTH",
    headline: "Consistent Organic Visibility",
    headlineAccent: "That Drives Business",
    tagline: "Monthly content planning, reels, carousels, captions, and management.",
    description:
      "End-to-end social media growth, viral short-form video creation, strategic posting calendars, and active community engagement across Instagram, LinkedIn, and YouTube.",
    aboutContent:
      "Consistent social media presence is the modern storefront for any Indian business. We take the stress out of daily posting by handling everything: research-backed content planning, high-retention reel scripts, carousel graphics, compelling copywriting, and optimal scheduling to build an active, trusting community around your brand.",
    capabilities: [
      {
        id: "social-content-strategy",
        name: "Content Strategy & Editorial Calendar",
        shortDesc:
          "Monthly thematic content calendars, audience research, hook ideation, trend alignment, and competitive gap analysis.",
        deliverables: [
          "Monthly Editorial Calendar",
          "30 Content Hooks & Topics",
          "Audience Persona Targeting",
          "Hashtag & Keyword Strategy",
        ],
      },
      {
        id: "social-reels-graphics",
        name: "Reels, Carousels & Video Production",
        shortDesc:
          "Engaging Instagram reels, educational LinkedIn carousels, motion graphics, and viral short-form video editing.",
        deliverables: [
          "Edited Short-Form Reels / Shorts",
          "Multi-slide Educational Carousels",
          "Static Announcement Posts",
          "Story Templates & Highlight Covers",
        ],
      },
      {
        id: "social-copywriting",
        name: "Persuasive Copywriting & Captions",
        shortDesc:
          "Attention-grabbing hooks, compelling story-driven captions, call-to-action integration, and tailored platform voice.",
        deliverables: [
          "Full Caption Copy for All Posts",
          "Call-to-Action Scripts (DM, Click, Save)",
          "Bio Optimization & Link-in-Bio Setup",
          "Community Response Templates",
        ],
      },
      {
        id: "social-management",
        name: "Account Management & Growth Tracking",
        shortDesc:
          "Scheduled publishing at peak engagement windows, active comment monitoring, engagement pods, and monthly performance reviews.",
        deliverables: [
          "Automated Post Scheduling",
          "Engagement Monitoring & DM Routing",
          "Monthly Reach & Follower Reports",
          "Continuous Strategy Refinement",
        ],
      },
    ],
    subGroups: [
      "All",
      "Strategy",
      "Reels & Carousels",
      "Copywriting",
      "Management",
    ],
    heroMetric: "30+",
    heroMetricLabel: "Monthly Assets Produced",
    turnaroundLabel: "Dedicated Monthly Pod",
    coverageLabel: "Multi-Platform Coverage",
    idealFor: "Founders, Doctors, D2C Brands, Local Businesses, Creators",
    iconName: "Share2",
    workflowSteps: [
      {
        step: "01",
        title: "Monthly Strategy Call",
        description:
          "Review upcoming business milestones, promotions, and key topics for the month ahead.",
      },
      {
        step: "02",
        title: "Batch Content Creation",
        description:
          "We design carousels, edit reels, and draft caption copy in organized batches for review.",
      },
      {
        step: "03",
        title: "Client Approval & Polish",
        description:
          "You review the calendar in a single dashboard, approve posts, or request instant revisions.",
      },
      {
        step: "04",
        title: "Scheduled Execution & Analytics",
        description:
          "Content goes live at optimal time slots with tracking of follower growth, reach, and inbound leads.",
      },
    ],
    services: [],
  },
  {
    id: "website-development",
    slug: "website-development-services",
    number: "05",
    name: "Website Development Services",
    shortName: "Web Development",
    eyebrow: "DIVISION 05 // HIGH-PERFORMANCE WEB ARCHITECTURE",
    headline: "Fast, Modern Web Systems",
    headlineAccent: "Built For Conversion",
    tagline: "Custom Next.js sites, e-commerce, portfolios, and responsive web apps.",
    description:
      "Bespoke, lightning-fast web applications built with Next.js, React, and Tailwind CSS. Designed with smooth scrolling, mobile-first responsiveness, and technical SEO excellence.",
    aboutContent:
      "A slow or outdated website costs your business leads every single day. OneNexus builds custom digital experiences that load in milliseconds, look stunning on every screen size, and clearly communicate your value proposition to customers. No bloated WordPress plugins—pure, modern web engineering.",
    capabilities: [
      {
        id: "web-corporate",
        name: "Corporate & Business Websites",
        shortDesc:
          "Modern company websites that clearly articulate your services, showcase your portfolio, and capture qualified inbound inquiries.",
        deliverables: [
          "Custom Next.js Responsive Architecture",
          "Interactive Service Breakdown Pages",
          "Direct WhatsApp & Contact Inquiries",
          "Sub-second Page Load Speed (95+ Lighthouse)",
        ],
      },
      {
        id: "web-landing",
        name: "High-Conversion Landing Pages",
        shortDesc:
          "Single-page lead generation hubs designed with persuasive narrative flow, smooth scroll animations, and tight form integration.",
        deliverables: [
          "Narrative Scrollytelling Flow",
          "Interactive Sticky Telemetry",
          "Form Integration with Email / CRM",
          "Conversion Tracking & Event Pixels",
        ],
      },
      {
        id: "web-ecommerce",
        name: "E-Commerce & Digital Storefronts",
        shortDesc:
          "Fast, user-friendly digital storefronts with product catalog filtering, Razorpay / Cashfree integration, and automated receipts.",
        deliverables: [
          "Product Showcase & Filtering",
          "Cart & Checkout Architecture",
          "Indian Payment Gateway Integration",
          "Order Confirmation Email Pipeline",
        ],
      },
      {
        id: "web-maintenance",
        name: "Performance & Technical SEO",
        shortDesc:
          "Zero-downtime cloud hosting, SSL certificates, schema markup, OpenGraph social cards, and ongoing speed optimization.",
        deliverables: [
          "Vercel / AWS Cloud Deployment",
          "Automated SSL & Domain Configuration",
          "Schema.org Structured Business Data",
          "Cross-Browser & Cross-Device QA",
        ],
      },
    ],
    subGroups: [
      "All",
      "Corporate Sites",
      "Landing Pages",
      "E-Commerce",
      "Performance",
    ],
    heroMetric: "<1s",
    heroMetricLabel: "Load Latency",
    turnaroundLabel: "7–14 Business Days",
    coverageLabel: "Next.js & Mobile Native",
    idealFor: "Enterprises, MSMEs, Service Providers, Startups, Consultants",
    iconName: "Globe",
    workflowSteps: [
      {
        step: "01",
        title: "Architecture & Wireframes",
        description:
          "We structure your site sitemap, information hierarchy, and user paths before coding.",
      },
      {
        step: "02",
        title: "Frontend Engineering",
        description:
          "We build responsive, fluid interfaces using Next.js, React, Tailwind CSS, and smooth GSAP choreography.",
      },
      {
        step: "03",
        title: "Integrations & Rigorous QA",
        description:
          "Connecting contact forms, WhatsApp triggers, payment gateways, and testing across 10+ screen resolutions.",
      },
      {
        step: "04",
        title: "Global Cloud Deployment",
        description:
          "We deploy your site to global edge CDNs, configure custom domains, and hand over complete access.",
      },
    ],
    services: [],
  },
  {
    id: "ai-services",
    slug: "ai-services",
    number: "06",
    name: "AI Services",
    shortName: "AI Solutions",
    eyebrow: "DIVISION 06 // INTELLIGENT AUTOMATION & WORKFLOWS",
    headline: "Practical AI Integration",
    headlineAccent: "That Saves Hours",
    tagline: "Custom AI assistants, workflow automations, research engines, and tools.",
    description:
      "Transforming business productivity with practical artificial intelligence: custom website chatbots, automated lead routing, intelligent content generation, and internal task automation.",
    aboutContent:
      "AI shouldn't be confusing hype—it should be a reliable digital team member that saves you dozens of hours every week. We integrate smart, dependable AI solutions directly into your everyday operations: from 24/7 website support bots that answer customer questions to automated lead capture and document summarization pipelines.",
    capabilities: [
      {
        id: "ai-chatbots",
        name: "24/7 Customer AI Chatbots",
        shortDesc:
          "Custom-trained AI assistants deployed on your website or WhatsApp to answer common questions, qualify leads, and collect contact details.",
        deliverables: [
          "Custom Knowledge Base Training",
          "Interactive Web Chatbot Widget",
          "Lead Capture & Email / SMS Alerts",
          "Fallback Routing to Human Specialists",
        ],
      },
      {
        id: "ai-automation",
        name: "Workflow & Operations Automation",
        shortDesc:
          "Connecting your website forms, Google Sheets, WhatsApp, and CRM to eliminate manual copy-pasting and missed follow-ups.",
        deliverables: [
          "Instant Lead Notification Pipeline",
          "Automated Client Welcome Sequences",
          "Invoice & Document Generation",
          "Internal Task Delegation Automations",
        ],
      },
      {
        id: "ai-content-engines",
        name: "AI Content & Research Engines",
        shortDesc:
          "Custom prompts and workflows to generate industry research, blog post drafts, market summaries, and social media ideas in minutes.",
        deliverables: [
          "Custom Prompt Libraries for Your Niche",
          "Competitor & Market Research Workflows",
          "Automated Document Summarization",
          "SEO Blog Outline Generators",
        ],
      },
      {
        id: "ai-consulting",
        name: "AI Strategy & Team Onboarding",
        shortDesc:
          "Hands-on guidance to help your team adopt modern AI tools (ChatGPT, Claude, Midjourney) safely and effectively for real productivity gains.",
        deliverables: [
          "Business AI Readiness Audit",
          "Tool Recommendation Matrix",
          "Staff Training & Best Practice Guide",
          "Data Privacy & Security Protocols",
        ],
      },
    ],
    subGroups: ["All", "Chatbots", "Workflows", "Content AI", "Consulting"],
    heroMetric: "24/7",
    heroMetricLabel: "Automated Execution",
    turnaroundLabel: "5–10 Business Days",
    coverageLabel: "Custom LLM & Cloud",
    idealFor: "Founders, E-commerce, Customer Service Teams, Fast-Moving MSMEs",
    iconName: "Bot",
    workflowSteps: [
      {
        step: "01",
        title: "Operational Bottleneck Audit",
        description:
          "We examine your repetitive tasks, support inquiries, and lead handling to identify high-ROI AI targets.",
      },
      {
        step: "02",
        title: "Model & Knowledge Training",
        description:
          "We train and calibrate AI models on your company's actual FAQs, services, tone, and business guidelines.",
      },
      {
        step: "03",
        title: "Seamless System Integration",
        description:
          "We connect the AI assistant to your website, CRM, or communication channels with ironclad error-handling.",
      },
      {
        step: "04",
        title: "Testing, Launch & Handoff",
        description:
          "Thorough scenario testing, user prompt validation, and hands-on staff walkthroughs with ongoing refinement.",
      },
    ],
    services: [],
  },
];

// Helper to calculate total capability pillars across all categories
export const TOTAL_SERVICES_COUNT = servicesCatalog.reduce(
  (acc, cat) => acc + cat.capabilities.length,
  0
);

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return servicesCatalog.find((cat) => cat.slug === slug);
}

export function getAdjacentCategories(currentSlug: string): {
  prev: ServiceCategory;
  next: ServiceCategory;
} {
  const index = servicesCatalog.findIndex((cat) => cat.slug === currentSlug);
  const safeIndex = index === -1 ? 0 : index;
  const prevIndex =
    safeIndex === 0 ? servicesCatalog.length - 1 : safeIndex - 1;
  const nextIndex =
    safeIndex === servicesCatalog.length - 1 ? 0 : safeIndex + 1;

  return {
    prev: servicesCatalog[prevIndex],
    next: servicesCatalog[nextIndex],
  };
}
