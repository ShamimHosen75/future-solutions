import type { InfoPageContent } from "./info-page";
import { about } from "./about";

/** Company pages: History, Team. ALL names, dates and copy are PLACEHOLDERS. */

const company = { label: "Company", href: "/about" };

export const history: InfoPageContent = {
  label: "History",
  parent: company,
  eyebrow: "Our history",
  title: "From a two-person studio to a full product team",
  intro: "How Future Solutions IT grew, one project and one client at a time. Placeholder timeline, replace it with your real milestones.",
  stats: [
    { value: "2018", label: "Founded in Dhaka" },
    { value: "150+", label: "Projects delivered" },
    { value: "20+", label: "Countries served" },
  ],
  blocks: [
    {
      type: "timeline",
      eyebrow: "Milestones",
      title: "The road so far",
      items: [
        ...about.story,
        { year: "Next", title: "What comes next", text: "New services, a bigger team and more products built with our clients. Placeholder." },
      ],
    },
    {
      type: "cards",
      eyebrow: "What stayed the same",
      title: "Lessons we carried from day one",
      columns: 3,
      items: [
        { icon: "users", title: "People first", text: "Small, senior teams that know every client by name." },
        { icon: "shield", title: "Say it straight", text: "Honest estimates and honest feedback, even when it is not what people want to hear." },
        { icon: "rocket", title: "Ship, then improve", text: "Launch early, measure, and keep making the product better." },
      ],
    },
  ],
};

export const team: InfoPageContent = {
  label: "Team",
  parent: company,
  eyebrow: "Our team",
  title: "The people behind your product",
  intro: "Designers, engineers and strategists who work together on every project. Placeholder names, replace with real photos and bios.",
  stats: [
    { value: "25+", label: "Team members" },
    { value: "8+", label: "Years together" },
    { value: "4.9", label: "Client rating" },
  ],
  blocks: [
    { type: "people", eyebrow: "Leadership & leads", title: "Meet the team", items: about.team },
    {
      type: "cards",
      eyebrow: "How we are organised",
      title: "One team, every skill you need",
      columns: 4,
      items: [
        { icon: "layers", title: "Design", text: "UX research, UI design, branding and prototypes." },
        { icon: "spark", title: "Engineering", text: "Web, mobile, back-end and cloud infrastructure." },
        { icon: "shield", title: "Quality", text: "Manual and automated testing on every release." },
        { icon: "compass", title: "Delivery", text: "Project leads who keep scope, time and budget on track." },
      ],
    },
  ],
};
