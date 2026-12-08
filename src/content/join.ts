import type { InfoPageContent } from "./info-page";
import { site } from "./site";

/** Join us pages: Careers, Freelance network. ALL roles and copy are PLACEHOLDERS. */

const crumb = { label: "Join us", href: "/careers" };

export const careers: InfoPageContent = {
  label: "Careers",
  eyebrow: "Careers",
  title: "Build the future of digital business with us",
  intro: "We are a growing team of designers and engineers in Dhaka. Placeholder roles, update them when you are hiring.",
  stats: [
    { value: "25+", label: "Team members" },
    { value: "Hybrid", label: "Uttara office + remote" },
    { value: "4.8", label: "Team rating" },
  ],
  blocks: [
    {
      type: "roles",
      id: "open-roles",
      eyebrow: "Open roles",
      title: "Current openings",
      items: [
        { title: "Senior UI/UX Designer", team: "Design", type: "Full-time", location: "Dhaka / Hybrid" },
        { title: "Front-end Developer (React / Next.js)", team: "Engineering", type: "Full-time", location: "Dhaka / Hybrid" },
        { title: "Mobile Developer (React Native)", team: "Engineering", type: "Full-time", location: "Dhaka / Hybrid" },
        { title: "QA Engineer", team: "Quality", type: "Full-time", location: "Dhaka" },
      ],
      empty: "Don't see your role? Send your CV anyway and we will reach out when something opens.",
    },
    {
      type: "cards",
      eyebrow: "Life at Future Solutions IT",
      title: "Why you will like it here",
      columns: 3,
      items: [
        { icon: "bulb", title: "Learning budget", text: "Courses, books and conference tickets for everyone on the team." },
        { icon: "clock", title: "Flexible hours", text: "Core hours for collaboration, flexibility for everything else." },
        { icon: "users", title: "Mentorship", text: "Every new joiner gets a senior mentor from day one." },
        { icon: "chat", title: "Open feedback", text: "Weekly demos and honest reviews, in both directions." },
        { icon: "globe", title: "Global projects", text: "Work with clients across Asia, Europe and North America." },
        { icon: "rocket", title: "Team days", text: "Quarterly team outings, hack days and celebrations." },
      ],
    },
  ],
  cta: {
    title: "Ready to apply?",
    text: "Send your CV and portfolio. We reply to every application.",
    cta: { label: "Send your CV", href: `mailto:${site.email}?subject=Career%20application` },
  },
};

export const freelanceNetwork: InfoPageContent = {
  label: "Freelance network",
  parent: crumb,
  eyebrow: "Freelance network",
  title: "Work with us as an independent expert",
  intro: "Join a trusted network of freelance designers, developers and writers who help us deliver more for clients. Placeholder copy.",
  blocks: [
    {
      type: "cards",
      eyebrow: "Why join",
      title: "Good projects, fair terms",
      columns: 3,
      items: [
        { icon: "wallet", title: "Paid on time", text: "Clear rates and payment on every milestone." },
        { icon: "globe", title: "International clients", text: "Interesting work for brands around the world." },
        { icon: "clock", title: "Your schedule", text: "Choose the projects and hours that suit you." },
      ],
    },
    {
      type: "chips",
      eyebrow: "Who we look for",
      title: "Skills we often need",
      groups: [
        { label: "Design", items: ["UI/UX", "Illustration", "Motion design", "3D"] },
        { label: "Development", items: ["React", "Laravel", "Shopify", "WordPress", "DevOps"] },
        { label: "Content & growth", items: ["Copywriting", "SEO", "Video editing", "Ads"] },
      ],
    },
  ],
  cta: {
    title: "Join the network",
    text: "Send your portfolio and day rate, and the skills you want to work on.",
    cta: { label: "Get in touch", href: `mailto:${site.email}?subject=Freelance%20network` },
  },
};
