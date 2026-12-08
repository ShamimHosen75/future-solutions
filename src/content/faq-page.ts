import type { InfoPageContent } from "./info-page";
import { faq } from "./home";

/** FAQ page. ALL answers are PLACEHOLDERS. */

export const faqPage: InfoPageContent = {
  label: "FAQ",
  eyebrow: "FAQ",
  title: "Answers to the questions we hear most",
  intro: "Projects, pricing, process and support. Can't find your answer? Ask us directly.",
  blocks: [
    { type: "faq", eyebrow: "General", title: "About Future Solutions IT", items: faq.items.slice(0, 3) },
    {
      type: "faq",
      eyebrow: "Projects & pricing",
      title: "Working together",
      items: [
        ...faq.items.slice(3),
        { q: "Who owns the code and designs?", a: "You do. Once the project is paid, all source code, designs and accounts are handed over to you. Placeholder answer." },
      ],
    },
    {
      type: "faq",
      eyebrow: "After launch",
      title: "Support and growth",
      items: [
        { q: "Do you offer support after launch?", a: "Yes. Every project includes a free support period, then optional monthly maintenance plans. Placeholder answer." },
        { q: "Can you host and maintain our website?", a: "Yes. We handle hosting, backups, security updates and uptime monitoring. Placeholder answer." },
        { q: "Can you help us grow traffic and sales?", a: "Our SEO, digital marketing and automation services help launched products keep improving. Placeholder answer." },
      ],
    },
  ],
  cta: {
    title: "Still have a question?",
    text: "Message us and a senior team member will reply within 12 hours.",
    cta: { label: "Contact us", href: "/contact" },
  },
};
