import type { InfoPageContent } from "./info-page";
import { partners as homePartners } from "./home";

/** Clients & partners pages. ALL names, quotes and logos are PLACEHOLDERS. */

const crumb = { label: "Clients & partners" };

const industries = ["Fintech", "Education", "Retail", "Health", "Logistics", "SaaS", "Hospitality", "Real estate"];

export const clients: InfoPageContent = {
  label: "Clients",
  parent: crumb,
  eyebrow: "Our clients",
  title: "Businesses that grow with Future Solutions IT",
  intro: "From first-time founders to established brands, in more than 20 countries. Placeholder names, replace with clients you have permission to show.",
  stats: [
    { value: "150+", label: "Happy clients" },
    { value: "98%", label: "Client retention" },
    { value: "20+", label: "Countries" },
  ],
  blocks: [
    {
      type: "logos",
      eyebrow: "Who we work with",
      title: "A few of our clients",
      items: homePartners.rows.flat().slice(0, 16).map((name, i) => ({ name, note: industries[i % industries.length] })),
    },
    {
      type: "cards",
      eyebrow: "Who we help",
      title: "Built for every stage of growth",
      columns: 3,
      items: [
        { icon: "rocket", title: "Startups", text: "MVPs and first launches, built to raise and to scale." },
        { icon: "users", title: "Growing businesses", text: "Websites, stores and tools that keep up with demand." },
        { icon: "globe", title: "Enterprises", text: "Product teams extended with senior designers and engineers." },
      ],
    },
  ],
};

export const testimonials: InfoPageContent = {
  label: "Testimonials",
  parent: crumb,
  eyebrow: "Testimonials",
  title: "What our clients say about working with us",
  intro: "Honest words from the people we build with. Placeholder quotes, replace with real, approved testimonials.",
  stats: [
    { value: "4.9", label: "Average rating" },
    { value: "150+", label: "Projects delivered" },
    { value: "98%", label: "Would recommend" },
  ],
  blocks: [
    {
      type: "quotes",
      eyebrow: "Client stories",
      title: "In their own words",
      items: [
        { quote: "Placeholder quote. They understood our goals from the first call and delivered a website our customers love.", name: "Client Name", role: "Marketing Director, Company A" },
        { quote: "Placeholder quote. Weekly demos meant we always knew where the project stood. No surprises at launch.", name: "Client Name", role: "Founder, Company B" },
        { quote: "Placeholder quote. Our online sales doubled in the first three months after the new store went live.", name: "Client Name", role: "Owner, Company C" },
        { quote: "Placeholder quote. A senior, reliable team that feels like part of our own company.", name: "Client Name", role: "CTO, Company D" },
        { quote: "Placeholder quote. The app shipped on time and on budget, and support after launch has been excellent.", name: "Client Name", role: "Product Lead, Company E" },
        { quote: "Placeholder quote. Clear pricing, fast communication and beautiful design work.", name: "Client Name", role: "CEO, Company F" },
      ],
    },
  ],
};

export const partners: InfoPageContent = {
  label: "Partners",
  parent: crumb,
  eyebrow: "Partners",
  title: "Partners who help us deliver more",
  intro: "Technology platforms and agencies we work with to give clients the best tools. Placeholder list, replace with real partnerships.",
  blocks: [
    {
      type: "cards",
      eyebrow: "Technology partners",
      title: "Platforms we build on",
      columns: 4,
      items: [
        { icon: "globe", title: "Cloud hosting", text: "Fast, secure hosting and global delivery for every launch." },
        { icon: "wallet", title: "Payments", text: "Local and international payment gateways." },
        { icon: "layers", title: "Commerce", text: "E-commerce platforms for stores of every size." },
        { icon: "spark", title: "AI platforms", text: "Language and vision models for smart features." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Partner with us",
      title: "Become a partner",
      intro: "Agencies, consultants and product companies can work with us in three ways.",
      columns: 3,
      items: [
        { icon: "users", title: "White-label delivery", text: "We design and build under your brand, for your clients." },
        { icon: "chat", title: "Referral partners", text: "Introduce clients to us and share in the success." },
        { icon: "rocket", title: "Technology alliances", text: "Integrate your product into the solutions we build." },
      ],
    },
  ],
  cta: {
    title: "Interested in partnering?",
    text: "Tell us about your company and how you would like to work together.",
    cta: { label: "Talk to us", href: "/contact" },
  },
};
