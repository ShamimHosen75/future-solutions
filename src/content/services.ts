import type { IconName } from "@/components/ui/icon-map";
import type { MockDevice, MockTheme } from "@/components/ui/mock-visual";
import { productServices } from "./services-products";

/**
 * Service pages. ALL copy below is PLACEHOLDER written for layout.
 * Each entry produces a full page at /services/[slug] and a link in the header dropdown and footer.
 * To add a service: add an entry here. To remove one: delete it.
 */

export type ServiceGroup = "Websites" | "Software" | "Design" | "Build" | "Grow" | "Market";

export type Service = {
  slug: string;
  title: string;
  group: ServiceGroup;
  icon: IconName;
  theme: MockTheme;
  device: MockDevice;
  /** One line, used on cards and in meta descriptions. */
  summary: string;
  /** Hero paragraph on the service page. */
  intro: string;
  highlights: string[];
  tags: string[];
  offers: { title: string; text: string }[];
  /** Websites + Software pages only (see services-products.ts). */
  headline?: string;
  /** Shorter label for the header menu. */
  menuLabel?: string;
  /** Who the product is for, shown as chips. */
  audience?: string[];
  /** Numbers shown on the hero mock screen (sample data, not claims). */
  kpis?: { label: string; value: string }[];
  /** Sidebar items (software) or page sections (websites) drawn on the hero mock. */
  screens?: string[];
  /** Chip pre-selected on the contact brief form by "Request a Quote". */
  need?: string;
};

export const serviceGroups: { group: ServiceGroup; title: string; text: string }[] = [
  { group: "Websites", title: "Websites", text: "Landing pages, multi-page sites, WordPress, online stores and ready templates, built fast and built to convert." },
  { group: "Software", title: "Software", text: "Ready-to-launch and custom business software: ERP, HR, accounts, POS and industry systems for hotels, hospitals, schools and more." },
  { group: "Design", title: "Design services", text: "Research, interfaces and brands that make products easy to use and easy to trust." },
  { group: "Build", title: "Development services", text: "Websites, apps and software engineered for speed, security and growth." },
  { group: "Grow", title: "Growth services", text: "Automation, search and support that keep a launched product improving." },
  { group: "Market", title: "Marketing services", text: "Ads, social media and content that bring the right customers to your business." },
];

export const services: Service[] = [
  ...productServices,
  {
    slug: "website-ui-ux",
    title: "Website UI/UX",
    group: "Design",
    icon: "layers",
    theme: "blue",
    device: "browser",
    summary: "Websites designed to explain your offer clearly and turn visitors into leads.",
    intro:
      "We research your audience, map the journey and design every page in Figma, so your website looks premium and guides visitors to take action.",
    highlights: ["Conversion-focused page structure", "Responsive design for every screen", "Clickable Figma prototype", "Developer-ready design system"],
    tags: ["UI/UX", "Landing pages", "Responsive"],
    offers: [
      { title: "UX research", text: "Competitor review, user interviews and analytics to find what your visitors need." },
      { title: "Information architecture", text: "Sitemaps and user flows that make content easy to find." },
      { title: "Wireframes", text: "Low-fidelity layouts to agree on structure before visual design." },
      { title: "Visual design", text: "High-fidelity pages in your brand, for desktop, tablet and mobile." },
      { title: "Prototyping", text: "Interactive prototypes to test ideas with real users before build." },
      { title: "Design system", text: "Reusable components and tokens so the site stays consistent as it grows." },
    ],
  },
  {
    slug: "mobile-app-design",
    title: "Mobile app design",
    group: "Design",
    icon: "spark",
    theme: "orange",
    device: "phones",
    summary: "iOS and Android app interfaces that feel native, simple and fast.",
    intro:
      "From onboarding to checkout, we design app flows that users understand instantly, following iOS and Android guidelines while keeping your brand distinct.",
    highlights: ["Native iOS and Android patterns", "Onboarding and retention flows", "Tested interactive prototypes", "Handoff with specs and assets"],
    tags: ["iOS", "Android", "Prototype"],
    offers: [
      { title: "App strategy", text: "Define core features, user goals and the shortest path to value." },
      { title: "User flows", text: "Every screen and state mapped, including errors and empty states." },
      { title: "UI design", text: "Polished screens that follow platform conventions and your brand." },
      { title: "Micro-interactions", text: "Motion that gives feedback and makes the app feel alive." },
      { title: "Usability testing", text: "Prototype sessions with real users to catch issues early." },
      { title: "Developer handoff", text: "Specs, assets and a component library ready for engineering." },
    ],
  },
  {
    slug: "product-redesign",
    title: "Product redesign",
    group: "Design",
    icon: "compass",
    theme: "night",
    device: "laptop",
    summary: "Audit and rebuild an existing website or app that is not performing.",
    intro:
      "We find what holds your current product back, agree priorities with you and redesign in stages, so your business keeps running while the product improves.",
    highlights: ["UX and performance audit", "Prioritised improvement roadmap", "Staged rollout, no downtime", "Before and after metrics"],
    tags: ["Audit", "Redesign", "Migration"],
    offers: [
      { title: "UX audit", text: "Heuristic review, analytics and session recordings to find friction." },
      { title: "Technical audit", text: "Speed, accessibility, SEO and code health checked and scored." },
      { title: "Roadmap", text: "Quick wins and bigger changes ranked by impact and effort." },
      { title: "Redesign", text: "New interface and flows built on what already works." },
      { title: "Migration", text: "Content, data and URLs moved safely with redirects in place." },
      { title: "Measurement", text: "Track conversions and speed before and after launch." },
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    group: "Design",
    icon: "bulb",
    theme: "ember",
    device: "browser",
    summary: "Logos, identity systems and guidelines that make your business memorable.",
    intro:
      "We shape how your business looks and sounds, from logo and colour to tone of voice, and package it in guidelines your team can use everywhere.",
    highlights: ["Brand strategy workshop", "Logo and visual identity", "Full brand guidelines", "Marketing and social templates"],
    tags: ["Logo", "Identity", "Guidelines"],
    offers: [
      { title: "Brand strategy", text: "Positioning, audience and personality defined in a workshop." },
      { title: "Logo design", text: "A distinctive mark with variations for every use." },
      { title: "Visual identity", text: "Colour, type, imagery and graphic elements that work together." },
      { title: "Tone of voice", text: "How your brand writes, with examples and do's and don'ts." },
      { title: "Guidelines", text: "A clear brand book so anyone can apply the identity correctly." },
      { title: "Templates", text: "Social posts, presentations and stationery ready to use." },
    ],
  },
  {
    slug: "dashboard-design",
    title: "Dashboard design",
    group: "Design",
    icon: "layers",
    theme: "sand",
    device: "dashboard",
    summary: "Admin panels and data dashboards that turn complex data into clear decisions.",
    intro:
      "We design dashboards around the decisions your users make every day, with clear hierarchy, readable charts and workflows that save time.",
    highlights: ["Role-based views", "Readable data visualisation", "Fast, keyboard-friendly workflows", "Scalable component library"],
    tags: ["SaaS", "Data", "Admin panels"],
    offers: [
      { title: "Workflow mapping", text: "Understand each role and the tasks they repeat daily." },
      { title: "Data visualisation", text: "Charts and tables chosen for the question they answer." },
      { title: "Navigation", text: "Information architecture that scales as features grow." },
      { title: "Component library", text: "Tables, filters, forms and states built as reusable parts." },
      { title: "Accessibility", text: "Colour contrast, focus states and keyboard support built in." },
      { title: "Prototype and test", text: "Validate with real users before development starts." },
    ],
  },
  {
    slug: "web-development",
    title: "Web development",
    group: "Build",
    icon: "rocket",
    theme: "night",
    device: "laptop",
    summary: "Fast, secure websites and web apps built with modern frameworks.",
    intro:
      "We turn designs into fast, accessible websites and web apps using Next.js and modern tooling, with a CMS your team can edit without a developer.",
    highlights: ["Next.js and React", "Headless CMS integration", "90+ Lighthouse scores", "SEO and analytics set up"],
    tags: ["Next.js", "CMS", "Performance"],
    offers: [
      { title: "Front-end development", text: "Pixel-accurate, responsive interfaces with smooth interactions." },
      { title: "Back-end and APIs", text: "Secure APIs, authentication and integrations with your tools." },
      { title: "CMS setup", text: "Edit pages, posts and media yourself without touching code." },
      { title: "Performance", text: "Optimised images, caching and code for fast load times." },
      { title: "Testing and QA", text: "Cross-browser and device testing before every release." },
      { title: "Deployment", text: "CI/CD, hosting and monitoring set up and documented." },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    group: "Build",
    icon: "spark",
    theme: "orange",
    device: "phones",
    summary: "Cross-platform iOS and Android apps, from MVP to app store launch.",
    intro:
      "We build reliable mobile apps with Flutter and React Native, sharing one codebase across iOS and Android without compromising on feel or performance.",
    highlights: ["Flutter and React Native", "One codebase, two platforms", "Push notifications and offline mode", "App Store and Play Store launch"],
    tags: ["iOS", "Android", "Flutter"],
    offers: [
      { title: "MVP builds", text: "Launch the core feature set quickly and learn from real users." },
      { title: "Cross-platform apps", text: "Native-feeling apps from one shared codebase." },
      { title: "Back-end", text: "APIs, databases and admin panels to run the app." },
      { title: "Integrations", text: "Payments, maps, chat and analytics connected." },
      { title: "Store launch", text: "Listings, screenshots and review submission handled." },
      { title: "Ongoing releases", text: "Updates, monitoring and new features after launch." },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom software",
    group: "Build",
    icon: "shield",
    theme: "ember",
    device: "dashboard",
    summary: "ERP, CRM and internal tools built around how your business actually works.",
    intro:
      "Off-the-shelf tools rarely fit. We build software around your real workflows, connecting teams and data so work gets done with fewer steps.",
    highlights: ["Built around your workflows", "Role-based access and audit logs", "Integrates with existing tools", "Scales with your team"],
    tags: ["ERP", "CRM", "Internal tools"],
    offers: [
      { title: "Discovery", text: "Map processes, pain points and requirements with your team." },
      { title: "ERP and CRM", text: "Sales, inventory, HR and finance in one system." },
      { title: "Internal tools", text: "Dashboards and admin panels that remove manual work." },
      { title: "Integrations", text: "Connect accounting, email, messaging and third-party APIs." },
      { title: "Security", text: "Permissions, backups and audit trails from day one." },
      { title: "Training and support", text: "Documentation and onboarding for every user." },
    ],
  },
  {
    slug: "saas-products",
    title: "SaaS products",
    group: "Build",
    icon: "globe",
    theme: "blue",
    device: "dashboard",
    summary: "Multi-tenant SaaS platforms with subscriptions, billing and analytics.",
    intro:
      "We help founders take SaaS ideas to market, from MVP to scale, with multi-tenant architecture, subscriptions and the analytics to grow.",
    highlights: ["MVP in weeks, not months", "Subscriptions and billing", "Multi-tenant architecture", "Product analytics built in"],
    tags: ["SaaS", "MVP", "Subscriptions"],
    offers: [
      { title: "Product discovery", text: "Validate the problem and define the smallest valuable product." },
      { title: "MVP development", text: "A launch-ready product focused on your core value." },
      { title: "Billing", text: "Plans, trials, invoices and payment providers connected." },
      { title: "Onboarding", text: "First-run flows that get users to value quickly." },
      { title: "Analytics", text: "Usage, retention and revenue metrics in one view." },
      { title: "Scale", text: "Architecture and infrastructure that grow with demand." },
    ],
  },
  {
    slug: "cms-wordpress-shopify",
    title: "CMS (WordPress / Shopify)",
    group: "Build",
    icon: "layers",
    theme: "cyan",
    device: "browser",
    summary: "WordPress websites and Shopify stores you can update yourself, built fast and secure.",
    intro:
      "We build custom WordPress websites and Shopify stores on themes made for your brand, so your team can edit pages, products and posts without a developer.",
    highlights: ["Custom WordPress themes", "Shopify store setup and themes", "Easy editing for your team", "Speed, security and SEO built in"],
    tags: ["WordPress", "Shopify", "WooCommerce"],
    offers: [
      { title: "WordPress websites", text: "Custom themes and blocks that match your design exactly." },
      { title: "Shopify stores", text: "Store setup, custom themes, collections and checkout configured." },
      { title: "WooCommerce", text: "Online selling added to an existing WordPress website." },
      { title: "Plugins and apps", text: "The right plugins and apps chosen, set up and kept lean." },
      { title: "Migration", text: "Move from another platform with content, products and SEO kept." },
      { title: "Training", text: "Short videos and a guide so your team can manage content." },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI automation",
    group: "Grow",
    icon: "bulb",
    theme: "blue",
    device: "phones",
    summary: "Chatbots, workflow automation and AI features that save hours every week.",
    intro:
      "We find repetitive work in your business and automate it, using AI assistants, document processing and integrations that connect your tools.",
    highlights: ["AI chatbots and assistants", "Workflow automation", "Document and data processing", "Secure, private by design"],
    tags: ["Chatbots", "Workflows", "Integrations"],
    offers: [
      { title: "Automation audit", text: "Find the tasks that cost your team the most time." },
      { title: "AI assistants", text: "Chatbots that answer customers and support your team." },
      { title: "Workflow automation", text: "Connect apps so data moves without copy and paste." },
      { title: "Document processing", text: "Extract data from invoices, forms and emails automatically." },
      { title: "AI features", text: "Search, recommendations and summaries inside your product." },
      { title: "Monitoring", text: "Track accuracy, cost and time saved after launch." },
    ],
  },
  {
    slug: "ai-agent-development",
    title: "AI agent development",
    group: "Grow",
    icon: "spark",
    theme: "blue",
    device: "dashboard",
    summary: "Custom AI agents that answer customers, handle routine work and plug into your own tools and data.",
    intro:
      "We design and build AI agents around your business: they understand your products and policies, talk to customers on web, WhatsApp and Messenger, and take real actions in your CRM, ERP or helpdesk, with people in the loop where it matters.",
    highlights: ["Trained on your own data", "Web, WhatsApp and Messenger", "Connected to your tools and APIs", "Human hand-off and monitoring"],
    tags: ["AI agents", "Chatbots", "Automation"],
    offers: [
      { title: "Use-case discovery", text: "Find the conversations and tasks where an agent saves the most time." },
      { title: "Knowledge base", text: "Your documents, products and FAQs turned into answers the agent can trust." },
      { title: "Customer agents", text: "Sales and support agents for your website, WhatsApp and Facebook Messenger." },
      { title: "Internal agents", text: "Assistants that draft replies, summarise reports and update records for your team." },
      { title: "Tool integrations", text: "Agents that look up orders, book appointments and create tickets in your systems." },
      { title: "Safety and monitoring", text: "Guardrails, human hand-off, conversation logs and regular quality reviews." },
    ],
  },
  {
    slug: "graphics-design",
    title: "Graphics design",
    group: "Design",
    icon: "pen",
    theme: "orange",
    device: "browser",
    summary: "Social posts, ads, brochures, packaging and print designs that look sharp and stay on-brand.",
    intro:
      "From a single Facebook banner to a full campaign kit, our designers create eye-catching graphics in your brand style, delivered in every size and format you need, for screen and print.",
    highlights: ["Social media and ad creatives", "Print-ready brochures and flyers", "Packaging and labels", "Fast turnaround with revisions"],
    tags: ["Social posts", "Print", "Packaging"],
    offers: [
      { title: "Social media graphics", text: "Posts, carousels, covers and story designs sized for every platform." },
      { title: "Ad creatives", text: "Banners and visuals for Meta, Google and YouTube campaigns." },
      { title: "Print design", text: "Brochures, flyers, posters, banners and business cards, ready for the press." },
      { title: "Packaging and labels", text: "Boxes, labels and stickers that stand out on the shelf." },
      { title: "Presentations", text: "Company profiles and pitch decks that look polished and professional." },
      { title: "Brand templates", text: "Editable templates so your team can create on-brand graphics fast." },
    ],
  },
  {
    slug: "ai-video-editing",
    title: "AI video editing",
    group: "Market",
    icon: "video",
    theme: "night",
    device: "phones",
    summary: "Reels, ads, explainers and YouTube videos edited fast with AI tools and a human editor's eye.",
    intro:
      "We combine AI tools for cutting, captions, voice-over and visuals with experienced editors, so you get scroll-stopping videos in days, in every format your channels need.",
    highlights: ["Reels, Shorts and TikTok edits", "Auto captions in Bangla and English", "AI voice-over and dubbing", "Every aspect ratio delivered"],
    tags: ["Reels", "YouTube", "Ads"],
    offers: [
      { title: "Short-form videos", text: "Reels, Shorts and TikToks cut for hooks, pace and retention." },
      { title: "Video ads", text: "Product and promo ads edited and versioned for testing." },
      { title: "Captions and subtitles", text: "Accurate, styled captions in Bangla, English and more." },
      { title: "AI voice-over", text: "Natural voice-overs and dubbing without booking a studio." },
      { title: "Long-form to clips", text: "Podcasts, webinars and YouTube videos turned into many short clips." },
      { title: "Motion and effects", text: "Titles, motion graphics, B-roll and colour grading that lift every frame." },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    group: "Grow",
    icon: "compass",
    theme: "sand",
    device: "browser",
    summary: "Technical and content SEO that brings qualified visitors from search.",
    intro:
      "We fix the technical foundations, research what your customers search for and create content that ranks, with monthly reporting you can understand.",
    highlights: ["Technical SEO audit", "Keyword and competitor research", "On-page and content optimisation", "Monthly reporting"],
    tags: ["Technical SEO", "Content", "Local SEO"],
    offers: [
      { title: "Technical audit", text: "Crawlability, speed, structured data and indexing fixed." },
      { title: "Keyword research", text: "Find terms your customers use and how hard they are to win." },
      { title: "On-page SEO", text: "Titles, headings, internal links and content improved." },
      { title: "Content strategy", text: "A plan of pages and posts that build authority." },
      { title: "Local SEO", text: "Google Business Profile and local listings optimised." },
      { title: "Reporting", text: "Rankings, traffic and leads tracked every month." },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital marketing",
    group: "Market",
    icon: "rocket",
    theme: "orange",
    device: "browser",
    summary: "Paid ads, social media and campaigns that turn attention into customers.",
    intro:
      "We plan and run campaigns across search and social, with landing pages and tracking set up properly, so every taka or dollar spent can be measured.",
    highlights: ["Google and Meta ads", "Social media content", "Landing pages that convert", "Clear ROI tracking"],
    tags: ["Ads", "Social", "Campaigns"],
    offers: [
      { title: "Strategy", text: "Channels, audiences and budget planned around your goals." },
      { title: "Paid search", text: "Google Ads campaigns built and optimised weekly." },
      { title: "Social ads", text: "Facebook, Instagram and LinkedIn campaigns that target well." },
      { title: "Content", text: "Posts, short videos and creatives for your channels." },
      { title: "Landing pages", text: "Focused pages built and tested for each campaign." },
      { title: "Tracking", text: "Pixels, conversions and dashboards configured correctly." },
    ],
  },
  {
    slug: "facebook-instagram-ads",
    title: "Facebook & Instagram ads",
    group: "Market",
    icon: "users",
    theme: "blue",
    device: "phones",
    summary: "Meta ad campaigns that reach the right people and turn clicks into customers.",
    intro:
      "We plan, design and run Facebook and Instagram ad campaigns, test creatives every week and track every sale or lead back to the ad that brought it.",
    highlights: ["Audience and campaign strategy", "Scroll-stopping ad creatives", "Pixel and Conversions API setup", "Weekly optimisation and reports"],
    tags: ["Meta ads", "Retargeting", "Lead ads"],
    offers: [
      { title: "Campaign strategy", text: "Objectives, audiences and budget planned around your goals." },
      { title: "Ad creatives", text: "Images, carousels and short videos made for each placement." },
      { title: "Audience targeting", text: "Interest, lookalike and custom audiences built and tested." },
      { title: "Retargeting", text: "Bring back visitors who viewed products or started checkout." },
      { title: "Tracking setup", text: "Meta Pixel and Conversions API configured correctly." },
      { title: "Reporting", text: "Clear weekly results: spend, leads, sales and cost per result." },
    ],
  },
  {
    slug: "google-youtube-ads",
    title: "Google & YouTube ads",
    group: "Market",
    icon: "compass",
    theme: "sand",
    device: "browser",
    summary: "Search, Shopping and YouTube campaigns that show up when customers are ready to buy.",
    intro:
      "We build Google Search, Shopping, Performance Max and YouTube campaigns around the keywords and audiences that convert, and improve them every week.",
    highlights: ["Search and Shopping campaigns", "YouTube video ads", "Conversion tracking with GA4", "Ongoing bid and keyword optimisation"],
    tags: ["Google Ads", "YouTube", "Shopping"],
    offers: [
      { title: "Keyword research", text: "Find high-intent searches and cut wasted spend." },
      { title: "Search ads", text: "Ad copy and extensions written and tested for clicks." },
      { title: "Shopping and PMax", text: "Product feeds and Performance Max campaigns set up." },
      { title: "YouTube ads", text: "Video campaigns that build awareness and drive action." },
      { title: "Landing pages", text: "Pages matched to each campaign so clicks convert." },
      { title: "Tracking", text: "Google Ads and GA4 conversions configured and checked." },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social media marketing",
    group: "Market",
    icon: "chat",
    theme: "orange",
    device: "phones",
    summary: "Consistent, on-brand social media that grows your audience and engagement.",
    intro:
      "We plan your content calendar, design posts and short videos, and manage your pages so your brand shows up every week with a clear voice.",
    highlights: ["Monthly content calendar", "Post and reel design", "Community management", "Growth and engagement reports"],
    tags: ["Facebook", "Instagram", "LinkedIn"],
    offers: [
      { title: "Social strategy", text: "Goals, pillars and posting rhythm for each platform." },
      { title: "Content calendar", text: "A month of posts planned and approved in advance." },
      { title: "Design and video", text: "Branded posts, carousels, stories and reels." },
      { title: "Page management", text: "Posting, replies and messages handled for you." },
      { title: "Influencers", text: "Creators found and managed for campaigns." },
      { title: "Reporting", text: "Reach, engagement and follower growth every month." },
    ],
  },
  {
    slug: "content-marketing",
    title: "Content marketing",
    group: "Market",
    icon: "bulb",
    theme: "night",
    device: "browser",
    summary: "Blogs, guides and videos that build trust and bring customers to you.",
    intro:
      "We research what your customers want to learn, then create helpful articles, guides and videos that rank in search and turn readers into leads.",
    highlights: ["Content strategy and topics", "SEO-friendly articles", "Lead magnets and guides", "Email newsletters"],
    tags: ["Blog", "SEO content", "Email"],
    offers: [
      { title: "Content strategy", text: "Topics and formats based on real customer questions." },
      { title: "Blog articles", text: "Well-researched posts written for readers and search." },
      { title: "Guides and e-books", text: "Lead magnets that grow your email list." },
      { title: "Video content", text: "Short explainers and tutorials for your channels." },
      { title: "Email newsletters", text: "Regular emails that keep customers engaged." },
      { title: "Measurement", text: "Traffic, rankings and leads tracked for every piece." },
    ],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & support",
    group: "Grow",
    icon: "shield",
    theme: "night",
    device: "dashboard",
    summary: "Updates, monitoring, backups and fixes so your product keeps running smoothly.",
    intro:
      "We keep your website or app secure, fast and up to date, with monitoring, backups and a team on hand when you need changes or fixes.",
    highlights: ["Uptime and error monitoring", "Security updates and backups", "Monthly improvement hours", "Fast response times"],
    tags: ["Monitoring", "Security", "Support"],
    offers: [
      { title: "Monitoring", text: "Uptime, errors and performance watched around the clock." },
      { title: "Security updates", text: "Frameworks, plugins and dependencies kept current." },
      { title: "Backups", text: "Automatic backups with tested restore." },
      { title: "Bug fixes", text: "Issues reported, prioritised and fixed quickly." },
      { title: "Small improvements", text: "Monthly hours for content changes and new features." },
      { title: "Reports", text: "A monthly summary of health, fixes and next steps." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesByGroup = (group: ServiceGroup) => services.filter((s) => s.group === group);
export const serviceHref = (slug: string) => `/services/${slug}`;

/** Sections shared by every service page. Placeholder copy; adjust per service later if needed. */
export const serviceShared = {
  problem: {
    eyebrow: "Why it matters",
    stat: "3s",
    statText: "is roughly how long people give a digital product before they decide to stay or leave.",
    points: [
      { title: "First impressions decide", text: "Visitors judge credibility in seconds, mostly by design and speed." },
      { title: "Friction costs revenue", text: "Every confusing step loses customers who were ready to buy." },
      { title: "Quality compounds", text: "A product that works well gets recommended, reviewed and reused." },
    ],
  },
  process: [
    { week: "Week 1", title: "Discover", text: "Free call, goals, audience and a written scope with a fixed timeline." },
    { week: "Week 1-2", title: "Plan", text: "User flows, sitemap and technical plan agreed before any design." },
    { week: "Week 2-4", title: "Design", text: "Wireframes, then high-fidelity screens reviewed with you every week." },
    { week: "Week 3-8", title: "Build", text: "Development in sprints, with a staging link you can test anytime." },
    { week: "Launch", title: "Launch and support", text: "Testing, launch, training and support after go-live." },
  ],
  fit: [
    "You want one senior team for strategy, design and development",
    "You value clear scope, timelines and weekly progress",
    "You are launching something new or fixing something that underperforms",
    "You want to own your designs, code and accounts",
    "You prefer direct access to the people doing the work",
    "You plan to keep improving the product after launch",
  ],
  faqs: (title: string) => [
    {
      q: `How long does a ${title.toLowerCase()} project take?`,
      a: "Most projects take 3 to 8 weeks depending on scope. You get a written timeline before we start. Placeholder answer.",
    },
    {
      q: `How much does ${title.toLowerCase()} cost?`,
      a: "It depends on scope. After a free call we send a custom quote based on your business requirements, with clear milestones. Monthly plans are quoted the same way.",
    },
    { q: "Will I own the final work?", a: "Yes. All designs, code and accounts are yours once the project is paid. Nothing is locked to us." },
    { q: "Do you offer support after launch?", a: "Yes. Every project includes a support period, and you can continue with a monthly maintenance plan. Placeholder answer." },
  ],
};
