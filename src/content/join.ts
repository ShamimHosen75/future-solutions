import type { InfoPageContent } from "./info-page";
import { culture } from "./company";
import { site } from "./site";

/** Join us pages: Careers, Internships, Freelance network. ALL roles and copy are PLACEHOLDERS. */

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
    { ...culture.blocks[1], title: "Why you will like it here" },
  ],
  cta: {
    title: "Ready to apply?",
    text: "Send your CV and portfolio. We reply to every application.",
    cta: { label: "Send your CV", href: `mailto:${site.email}?subject=Career%20application` },
  },
};

export const internships: InfoPageContent = {
  label: "Internships",
  parent: crumb,
  eyebrow: "Internships",
  title: "Start your career on real client projects",
  intro: "A paid, mentored internship for students and fresh graduates in design and development. Placeholder programme details.",
  stats: [
    { value: "3 months", label: "Programme length" },
    { value: "1:1", label: "Senior mentor" },
    { value: "Paid", label: "Monthly stipend" },
  ],
  blocks: [
    {
      type: "steps",
      eyebrow: "How it works",
      title: "Your three months with us",
      items: [
        { meta: "Month 1", title: "Learn the craft", text: "Our tools, process and standards, with a mentor beside you." },
        { meta: "Month 2", title: "Ship real work", text: "Join a live client project and own small features end to end." },
        { meta: "Month 3", title: "Show what you built", text: "Present your work to the team. Top interns get a full-time offer." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Tracks",
      title: "Choose your track",
      columns: 3,
      items: [
        { icon: "layers", title: "UI/UX design", text: "Figma, design systems and user research." },
        { icon: "spark", title: "Web development", text: "React, Next.js and modern back-end tools." },
        { icon: "rocket", title: "Mobile development", text: "React Native apps for iOS and Android." },
      ],
    },
  ],
  cta: {
    title: "Applications open every quarter",
    text: "Send your CV, portfolio or GitHub link, and tell us which track you want.",
    cta: { label: "Apply now", href: `mailto:${site.email}?subject=Internship%20application` },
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
