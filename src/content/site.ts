import { caseStudyHref, caseStudies } from "./work";
import { getService, serviceHref, servicesByGroup } from "./services";

/**
 * Site-wide settings. Email, phone, WhatsApp and the office address are the real company details;
 * the social links are still placeholders.
 */
export const site = {
  name: "Future Solutions IT",
  shortName: "FSIT",
  tagline: "Digital Web Solutions",
  description:
    "Future Solutions IT designs and builds websites, apps and software products for ambitious businesses worldwide.",
  url: "https://futuresolutions.online",
  email: "hello.futuresolutions@gmail.com",
  /** Shown on the page. */
  phone: "+880 1714-530063",
  /** International format without spaces, for tel: links. */
  phoneE164: "+8801714530063",
  /** Digits only, for https://wa.me/ links. */
  whatsapp: "8801714530063",
  bookingUrl: "/contact#brief",
  socials: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
    x: "#",
    youtube: "#",
  },
} as const;

export type NavLink = { label: string; href: string };

const service = (slug: string): NavLink => {
  const s = getService(slug);
  return { label: s?.menuLabel ?? s?.title ?? slug, href: serviceHref(slug) };
};

export type NavGroup = { title: string; links: NavLink[] };

export const navigation = {
  /** Links shown inside the header pill, before the "More" button. */
  primary: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Expertise", href: "/expertise" },
  ] satisfies NavLink[],
  servicesHref: "/services",
  /** The "More" mega menu: five groups plus a promo card in a 3 x 2 grid. Contact lives on the "Let's talk" button. */
  more: [
    {
      title: "Services",
      links: ["web-development", "mobile-apps", "ai-automation"].map(service),
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "History", href: "/history" },
        { label: "Team", href: "/team" },
      ],
    },
    {
      title: "Clients & partners",
      links: [
        { label: "Clients", href: "/clients" },
        { label: "Testimonials", href: "/testimonials" },
        { label: "Partners", href: "/partners" },
      ],
    },
    {
      title: "Join us",
      links: [
        { label: "Careers", href: "/careers" },
        { label: "Freelance network", href: "/freelance-network" },
      ],
    },
    {
      title: "More",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/faq" },
      ],
    },
  ] satisfies NavGroup[],
  /**
   * The "Services" mega menu: Websites, Software (wide, several columns) and other services.
   * Websites + Software items come from services-products.ts, so a new entry there shows up here.
   */
  services: [
    { title: "Websites", href: "/services#websites", links: servicesByGroup("Websites").map((s) => service(s.slug)) },
    {
      title: "Software",
      href: "/services#software",
      wide: true,
      links: [...servicesByGroup("Software").map((s) => service(s.slug)), { ...service("mobile-apps"), label: "Mobile apps" }],
    },
    {
      title: "Other services",
      href: "/services",
      links: ["ai-automation", "ai-agent-development", "graphics-design", "ai-video-editing", "seo", "digital-marketing", "maintenance-support"].map(service),
    },
  ] satisfies (NavGroup & { href: string; wide?: boolean })[],
  footer: [
    {
      title: "Services",
      links: ["web-development", "mobile-apps", "custom-software", "e-commerce", "ai-automation", "digital-marketing"].map(service),
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Work",
      links: [
        { label: "Case studies", href: "/work" },
        ...caseStudies.slice(0, 3).map((c) => ({ label: c.title, href: caseStudyHref(c.slug) })),
        { label: "Pricing", href: "/pricing" },
      ],
    },
  ] satisfies { title: string; links: NavLink[] }[],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ] satisfies NavLink[],
};

export const offices = [
  {
    city: "Dhaka",
    country: "Bangladesh",
    flag: "🇧🇩",
    address: "Saleh Tower, 5th Floor, House 1, Road 13, Sector 13, Garib E Nawaz Avenue, Uttara, Dhaka 1230",
    /** Split out for the Organization structured data. */
    street: "Saleh Tower, 5th Floor, House 1, Road 13, Sector 13, Garib E Nawaz Avenue",
    locality: "Uttara, Dhaka",
    postalCode: "1230",
    countryCode: "BD",
  },
] as const;

/** Footer: short company blurb and the "where we are" row. Only one real office, so the other cards are reach, not offices. */
export const footer = {
  blurb:
    "Future Solutions IT is a web, app and software studio based in Dhaka, Bangladesh, building digital products for ambitious businesses around the world.",
  status: "Taking on new projects",
  reach: {
    title: "Worldwide",
    lines: ["Remote projects in any time zone", "Calls scheduled around your working hours"],
  },
  direct: { title: "Talk to us" },
};

export const phoneHref = `tel:${site.phoneE164}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
