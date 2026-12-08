import type { InfoPageContent } from "./info-page";

/** Work pages: Expertise. ALL copy is PLACEHOLDER. */

const workCrumb = { label: "Work", href: "/work" };

export const expertise: InfoPageContent = {
  label: "Expertise",
  parent: workCrumb,
  eyebrow: "Our expertise",
  title: "Deep skills across design, engineering and growth",
  intro: "The industries we know and the technology we use to build fast, secure and scalable products. Placeholder copy.",
  stats: [
    { value: "19", label: "Core services" },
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
