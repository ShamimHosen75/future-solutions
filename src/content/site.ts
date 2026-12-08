import { getService, serviceGroups, serviceHref, servicesByGroup, type ServiceGroup } from "./services";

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

const serviceLinks = (group: ServiceGroup): NavLink[] =>
  servicesByGroup(group).map((s) => ({ label: s.title, href: serviceHref(s.slug) }));
const service = (slug: string): NavLink => {
  const s = getService(slug);
  return { label: s?.title ?? slug, href: serviceHref(slug) };
};

export const navigation = {
  main: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Pricing", href: "/pricing" },
  ] satisfies NavLink[],
  servicesHref: "/services",
  /** Header dropdown columns, generated from src/content/services.ts. */
  services: serviceGroups.map(({ group }) => ({ group, items: serviceLinks(group) })),
  footer: [
    {
      title: "Services",
      links: ["website-ui-ux", "web-development", "mobile-apps", "e-commerce", "custom-software", "ai-automation", "branding", "seo"].map(service),
    },
    {
      title: "Company",
      links: [
        { label: "Work", href: "/work" },
        { label: "Pricing", href: "/pricing" },
        { label: "About", href: "/about" },
        { label: "Careers", href: "/about#careers" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "MVP development", href: serviceHref("saas-products") },
        service("product-redesign"),
        { label: "Team extension", href: "/pricing" },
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

export const phoneHref = `tel:${site.phoneE164}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
