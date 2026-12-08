import type { MockDevice, MockTheme } from "@/components/ui/mock-visual";
import { caseStudies, caseStudyHref } from "./work";

/**
 * Homepage content. ALL copy, names, numbers and testimonials below are PLACEHOLDERS
 * written for layout purposes. Replace them with real Future Solutions IT content before launch.
 */

export const hero = {
  /** Shown on three lines. The middle line gets the brand gradient. */
  titleLines: ["Grow your business with", "smart digital web", "solutions"],
  subtitle:
    "Future Solutions IT designs and builds websites, mobile apps and custom software that bring in customers, save your team time and are ready to grow with you.",
  cta: { label: "Get started", href: "#contact" },
  proof: { value: "150+", text: "Happy clients", names: ["Ayesha Rahman", "Daniel Moore", "Sara Khan"] },
  video: {
    label: "Watch our showreel",
    caption: "Watch our showreel and see how businesses grow with Future Solutions IT websites, apps and software.",
  },
};

export const showreel = {
  /** Add a real showreel file to /public/video and set this, e.g. "/video/showreel.mp4". */
  videoSrc: "",
  poster: "",
  label: "Watch our showreel",
};

export const launchStage = {
  /** Corner labels at the bottom of the stage. */
  cornerLeft: "Web · Apps · AI",
  cornerRight: "futuresolutions.online",
  /** Label on the robot's chest button. */
  button: "Push me",
  /**
   * Each press of the chest button toggles the helmet and swaps to the next headline,
   * so visitors can "flip" through what the studio does. The first one shows on load.
   */
  slides: [
    { eyebrow: "Future Solutions IT", title: "Build Beyond", subtitle: "Websites, apps and AI that take your business further" },
    { eyebrow: "Website design", title: "Look Brilliant", subtitle: "Bold, clear websites your customers trust at first glance" },
    { eyebrow: "Web development", title: "Ship Faster", subtitle: "Fast, secure sites and platforms built to grow with you" },
    { eyebrow: "Mobile apps", title: "Go Mobile", subtitle: "iOS and Android apps people love to open every day" },
    { eyebrow: "AI automation", title: "Work Smarter", subtitle: "AI agents and automations that save your team hours" },
    { eyebrow: "E-commerce & dashboards", title: "Sell & Scale", subtitle: "Online stores and dashboards that turn data into sales" },
  ],
};

export const servicesHub = {
  /** Accent-colored lead phrase, followed by the rest of the statement in white. */
  lead: "One partner. From idea to launch.",
  text: "We bring together product strategy, design, engineering and AI automation to help businesses build digital products and grow with confidence.",
  tagline: "Future Solutions IT is a digital product studio building websites, apps and software.",
  /** Four services shown around the logo (two left, two right). Slugs must exist in src/content/services.ts. */
  slugs: ["website-ui-ux", "web-development", "mobile-apps", "ai-automation"],
  cta: { label: "Explore all services", href: "/services" },
};

export const partners = {
  title: "Trusted by teams we have worked with",
  /** Placeholder brand names. Replace with real client logos (SVG) you have permission to show. */
  rows: [
    ["Northwind", "Lumen", "Orbitly", "Kestrel", "Brightpath", "Nimbus", "Vertex", "Copperleaf"],
    ["Harbor & Co", "Pixelforge", "Atlas Labs", "Greenmile", "Quanta", "Solstice", "Bluepeak", "Foundry"],
    ["Meridian", "Arcwave", "Cobalt", "Pinecrest", "Novaline", "Silverline", "Driftwood", "Helix"],
  ],
};

export type Project = {
  title: string;
  summary: string;
  tags: string[];
  theme: MockTheme;
  device: MockDevice;
  href: string;
};

export const work = {
  eyebrow: "Selected work",
  title: "What we have built",
  cta: { label: "See all projects", href: "/work" },
  /** The first six case studies from src/content/work.ts. */
  projects: caseStudies.slice(0, 6).map((c) => ({ ...c, href: caseStudyHref(c.slug) })) satisfies Project[],
};

/**
 * "Latest work" drag wheel: project cards arranged on a large circle that visitors drag (or step with the arrows) to rotate.
 * Cards come from src/content/work.ts. Each card shows its category in the badge.
 */
export const latestWork = {
  /** Shown on two lines. The second line gets the brand gradient. */
  titleLines: ["Recent projects we have", "launched for our clients"],
  intro:
    "Websites, web apps, mobile apps and custom software. See how we turn a simple idea into a fast, easy product that real customers use every day.",
  cta: { label: "See all projects", href: "/work" },
  cardCta: "View project",
  projects: caseStudies.slice(0, 8).map((c) => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    category: c.category,
    theme: c.theme,
    device: c.device,
    href: caseStudyHref(c.slug),
  })),
};

export const capabilities = {
  /** Two crossing ribbons of big type under the services hub. */
  rows: [
    ["Business websites", "Mobile apps", "Online stores", "Web apps", "Dashboards"],
    ["Built for speed", "Easy to update", "Ready to grow", "Mobile first", "SEO ready"],
  ],
};

export const redesign = {
  eyebrow: "Redesign existing products",
  text: "Already have a website or app that is not performing? We audit it, find what holds it back, and rebuild it into a product that looks great and works hard for your business, with support long after launch.",
};

export type ServiceCard = { title: string; slug: string; text: string; tags: string[]; theme: MockTheme; device: MockDevice };

export const services = {
  eyebrow: "All services",
  title: "Everything your product needs, in one team",
  intro: "From the first sketch to production code and growth, every service is handled in-house. No hand-offs, no surprises.",
  cta: { label: "All services", href: "/services" },
  items: [
    { title: "Website design", text: "Clear, fast pages that turn visitors into enquiries, designed for every screen.", slug: "website-ui-ux", tags: ["UI/UX", "Landing pages", "Responsive"], theme: "blue", device: "browser" },
    { title: "Web development", text: "Next.js sites and web apps with a CMS your team can update without a developer.", slug: "web-development", tags: ["Next.js", "CMS", "Performance"], theme: "night", device: "laptop" },
    { title: "Mobile apps", text: "iOS and Android apps your customers enjoy using every day.", slug: "mobile-apps", tags: ["iOS", "Android", "Flutter"], theme: "orange", device: "phones" },
    { title: "Dashboard design", text: "Admin panels and reports that make complex data easy to read.", slug: "dashboard-design", tags: ["Data visualisation", "Admin panels"], theme: "sand", device: "dashboard" },
    { title: "E-commerce", text: "Online stores with smooth checkout, payments and inventory built in.", slug: "e-commerce", tags: ["Storefronts", "Payments", "Inventory"], theme: "cyan", device: "browser" },
    { title: "Custom software", text: "ERP, CRM and internal tools shaped around how your team works.", slug: "custom-software", tags: ["ERP", "CRM", "Internal tools"], theme: "ember", device: "dashboard" },
    { title: "AI automation", text: "Chatbots and workflows that take repetitive work off your plate.", slug: "ai-automation", tags: ["Chatbots", "Workflows", "Integrations"], theme: "blue", device: "phones" },
  ] satisfies ServiceCard[],
};

export const howWeWork = {
  eyebrow: "How we work",
  title: "From idea to launch, step by step",
  intro: "A clear path from first call to launch, sped up by AI and owned by senior people. You always know what is happening, what is next and what it costs.",
  /** AI layer folded into the process (was the standalone "How we use AI" section). */
  ai: {
    eyebrow: "AI inside every step",
    title: "AI-accelerated delivery,",
    highlight: "human-led quality",
    principles: [
      { icon: "bulb", title: "AI-first exploration", text: "Explore more ideas and UX options early, before committing to a direction." },
      { icon: "clock", title: "Save time and budget", text: "Automate repetitive production work and reduce cost without lowering quality." },
      { icon: "users", title: "Human-led final output", text: "Every screen and line of code is reviewed and owned by a senior specialist." },
      { icon: "rocket", title: "Smarter outcomes", text: "Data-informed decisions that improve conversion, retention and speed." },
    ],
  },
  /** `ai.principle` points at ai.principles above; the matching row lights up while the step is on screen. */
  steps: [
    { icon: "compass", title: "Discover", time: "Day 1", text: "A free call to understand your goals, users and budget. No sales pitch.", ai: { principle: 0, text: "AI maps your market, competitors and user questions before we even meet." } },
    { icon: "calendar", title: "Plan", time: "Days 2 to 3", text: "A written scope, fixed timeline and price. Kick-off within 48 hours of sign-off.", ai: { principle: 1, text: "Estimates checked against past projects keep the quote tight and realistic." } },
    { icon: "layers", title: "Design", time: "Week 1 to 2", text: "Wireframes, then polished screens and a clickable prototype you can test.", ai: { principle: 0, text: "Ideas to prototype in hours, so you compare more directions before choosing one." } },
    { icon: "spark", title: "Build", time: "Weeks 2 to 6", text: "Weekly demos on a live staging link, with direct access to your developers.", ai: { principle: 1, text: "AI handles the repetitive code, so your budget goes into the features that matter." } },
    { icon: "shield", title: "Test", time: "Final week", text: "Speed, security, accessibility and every device checked before launch.", ai: { principle: 2, text: "Automated checks run on every change. A senior specialist signs off every screen." } },
    { icon: "rocket", title: "Launch and grow", time: "Ongoing", text: "Deployed, documented and handed over. Then support, analytics and improvements.", ai: { principle: 3, text: "Usage data points to the next change that lifts conversion, retention and speed." } },
  ],
  banner: { title: "Grow faster with better digital products", cta: { label: "See pricing", href: "/pricing" } },
} as const;

export const whyUs = {
  eyebrow: "Why Future Solutions IT",
  title: "The partner growing businesses actually need",
  intro: "Most teams choose between an expensive in-house hire, a slow agency or an unreliable freelancer. We remove that trade-off.",
  points: [
    { icon: "clock", from: "Months of hiring", to: "Start in 48 hours", title: "Faster than hiring", text: "No job posts or interviews. A senior team starts this week." },
    { icon: "wallet", from: "Full in-house cost", to: "One clear price", title: "A fraction of the cost", text: "Design, development and QA for less than one full-time salary." },
    { icon: "shield", from: "Scope creep", to: "Fixed scope", title: "No hidden surprises", text: "Written scope and milestones. You approve every change before it costs anything." },
    { icon: "users", from: "Junior output", to: "Senior-led", title: "Senior work, always", text: "Every project is led by experienced people, not handed off to juniors." },
    { icon: "chat", from: "Vendor hand-off", to: "Embedded team", title: "A partner, not a vendor", text: "We work in your tools and rhythm, like part of your own team." },
    { icon: "unlock", from: "Lock-in contracts", to: "Flexible terms", title: "Flexible, not trapped", text: "Pause or scale your plan as your needs change. No long lock-ins." },
  ],
} as const;

export const numbers = {
  eyebrow: "By the numbers",
  intro: "We partner with startups and established brands to deliver websites, apps and software that perform across industries.",
  tiles: [
    { value: 20, suffix: "+", label: "Countries served", tone: "navy" },
    { value: 150, suffix: "+", label: "Projects delivered", tone: "cyan" },
    { value: 98, suffix: "%", label: "Client retention", tone: "sand" },
    { value: 4.9, suffix: "", label: "Average rating", tone: "orange", decimals: 1 },
  ],
} as const;

export const insights = {
  eyebrow: "Insights",
  title: "Ideas and guides for growing online",
  cta: { label: "Read the blog", href: "/blog" },
};

export const bigCta = {
  eyebrow: "Have a project in mind?",
  text: "Tell us what you are building. A senior team member replies within 12 hours, often sooner.",
  primary: { label: "Send a brief", href: "#brief" },
  secondary: { label: "Chat on WhatsApp" },
  outro: "From idea to digital experience.",
};

export const faq = {
  eyebrow: "FAQs",
  title: "Common questions",
  items: [
    { q: "What does Future Solutions IT do?", a: "We design and develop websites, mobile apps, e-commerce stores and custom software, and help businesses grow them with SEO, automation and digital marketing." },
    { q: "Why work with Future Solutions IT?", a: "You get one senior team for strategy, design and development, a fixed scope and timeline, and support after launch. Placeholder answer, update with your real differentiators." },
    { q: "Can you redesign an existing website or app?", a: "Yes. We start with an audit of your current product, agree priorities with you, then redesign and rebuild in stages so your business keeps running." },
    { q: "Do you take one-off projects or only monthly plans?", a: "Both. Fixed-price projects work well for new builds; monthly plans suit ongoing design, development and growth work. Placeholder answer." },
    { q: "How fast can we start?", a: "Usually within 48 hours of approving the proposal. You will see the first designs within the first week. Placeholder answer." },
    { q: "Do you work with clients outside Bangladesh?", a: "Yes. We work with clients across Asia, the Middle East, Europe and North America, with overlapping working hours for each time zone." },
    { q: "How much does a website or app cost?", a: "It depends on scope. After a free call we send a written estimate with fixed milestones. Placeholder answer, add your price ranges." },
  ],
};

export const contact = {
  /** Left card of the contact block (home, /contact, /about). */
  eyebrow: "Start a project",
  title: "Bring the idea. We'll build what comes next.",
  text: "Websites, apps and software, designed and built by one senior team in Dhaka for businesses everywhere. Tell us where you want to go and we will map the quickest way there.",
  call: { title: "Book a call", hint: "Tap to call", whatsapp: "or chat on WhatsApp" },
  email: { title: "Send email", hint: "Write to us", note: "Briefs, files and questions welcome" },
  steps: ["We reply within 12 hours.", "A specialist prepares a free brief and estimate.", "We sign an NDA if you need one."],
  form: {
    title: "Quick brief",
    needsLabel: "What do you need?",
    needs: ["Website", "Mobile app", "E-commerce", "Custom software", "UI/UX design", "Branding", "AI automation", "Something else"],
    badge: "Replies in under 24h",
    consent: "By submitting this form you agree that we may use your details to reply to you, as described in our",
    submit: "Send message",
    success: { title: "Thanks, your message is in", text: "We will reply within 24 hours, usually the same day.", again: "Send another message" },
    error: "Something went wrong. Please try again or email us directly.",
  },
};
