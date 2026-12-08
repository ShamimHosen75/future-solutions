import type { InfoPageContent } from "./info-page";
import { howWeWork } from "./home";

/** Work pages: Expertise, Methodologies, Media. ALL copy is PLACEHOLDER. */

const workCrumb = { label: "Work", href: "/work" };

export const expertise: InfoPageContent = {
  label: "Expertise",
  parent: workCrumb,
  eyebrow: "Our expertise",
  title: "Deep skills across design, engineering and growth",
  intro: "The industries we know and the technology we use to build fast, secure and scalable products. Placeholder copy.",
  stats: [
    { value: "14", label: "Core services" },
    { value: "10+", label: "Industries" },
    { value: "30+", label: "Technologies" },
  ],
  blocks: [
    {
      type: "cards",
      eyebrow: "Industries",
      title: "Where we have the most experience",
      columns: 3,
      items: [
        { icon: "wallet", title: "Fintech", text: "Secure onboarding, wallets, dashboards and payment flows." },
        { icon: "bulb", title: "Education", text: "Course platforms, student portals and live classes." },
        { icon: "globe", title: "E-commerce & retail", text: "Online stores, marketplaces and loyalty apps." },
        { icon: "users", title: "Health & fitness", text: "Booking, coaching and progress-tracking apps." },
        { icon: "compass", title: "Logistics", text: "Fleet tracking, dispatch tools and customer portals." },
        { icon: "spark", title: "SaaS & startups", text: "MVPs, product redesigns and growth experiments." },
      ],
    },
    {
      type: "chips",
      eyebrow: "Technology",
      title: "Our stack",
      intro: "We choose proven tools that your future team can maintain.",
      groups: [
        { label: "Front-end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP"] },
        { label: "Mobile", items: ["React Native", "Expo", "Flutter", "Swift", "Kotlin"] },
        { label: "Back-end", items: ["Node.js", "Laravel", "Python", "PostgreSQL", "MongoDB"] },
        { label: "Cloud & DevOps", items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Cloudflare"] },
        { label: "Commerce & CMS", items: ["Shopify", "WooCommerce", "WordPress", "Sanity", "Strapi"] },
        { label: "AI & data", items: ["OpenAI & Claude APIs", "LangChain", "Google Analytics", "Looker Studio"] },
      ],
    },
  ],
};

export const methodologies: InfoPageContent = {
  label: "Methodologies",
  parent: workCrumb,
  eyebrow: "Methodologies",
  title: "A clear, proven way to build digital products",
  intro: "How we plan, design, build and launch, so you always know what is happening and what comes next.",
  blocks: [
    {
      type: "steps",
      eyebrow: "Our process",
      title: "From idea to launch, step by step",
      items: howWeWork.steps.map((s) => ({ title: s.title, text: s.text, meta: s.time })),
    },
    {
      type: "cards",
      eyebrow: "Principles",
      title: "How we keep projects on track",
      columns: 3,
      items: [
        { icon: "calendar", title: "Agile sprints", text: "Two-week sprints with a demo at the end of each one." },
        { icon: "layers", title: "Design systems", text: "Reusable components so design and code stay in sync." },
        { icon: "shield", title: "Quality gates", text: "Code review, automated tests and QA before every release." },
        { icon: "chat", title: "Shared tools", text: "One board, one chat channel and a live staging link." },
        { icon: "wallet", title: "Fixed milestones", text: "Clear scope and payments tied to delivered work." },
        { icon: "rocket", title: "Measure after launch", text: "Analytics and feedback loops that guide the next iteration." },
      ],
    },
  ],
};

export const media: InfoPageContent = {
  label: "Media",
  parent: workCrumb,
  eyebrow: "Media",
  title: "News, talks and press about our work",
  intro: "Announcements, events and press resources. Placeholder entries, replace with real coverage.",
  blocks: [
    {
      type: "cards",
      eyebrow: "Latest news",
      title: "In the news",
      columns: 3,
      items: [
        { icon: "spark", meta: "Press release", title: "Future Solutions IT opens a new office in Uttara", text: "Placeholder announcement about growth and new space for the team." },
        { icon: "video", meta: "Talk", title: "Designing products people trust", text: "Placeholder talk from a local tech meetup." },
        { icon: "globe", meta: "Feature", title: "Building for clients in 20+ countries", text: "Placeholder interview about working with international clients." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Press kit",
      title: "Resources for journalists",
      columns: 3,
      items: [
        { icon: "layers", title: "Logos & brand", text: "Logo files and brand colours. Ask us for the press kit." },
        { icon: "users", title: "Leadership bios", text: "Short bios and photos of the leadership team." },
        { icon: "chat", title: "Media contact", text: "Email us and we will reply within one working day." },
      ],
    },
  ],
  cta: {
    title: "Writing about us?",
    text: "Get in touch for interviews, quotes or the press kit.",
    cta: { label: "Contact us", href: "/contact" },
  },
};
