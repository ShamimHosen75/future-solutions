import type { IconName } from "@/components/ui/icon-map";

/**
 * Shared shape for the simple content pages linked from the header's "More" menu
 * (history, team, culture, careers, clients, expertise, ...).
 * Each page is a hero plus a list of blocks, rendered in order by <InfoPage />.
 */

type BlockBase = { eyebrow?: string; title: string; intro?: string; id?: string };

export type InfoBlock =
  | (BlockBase & { type: "cards"; columns?: 2 | 3 | 4; items: { icon?: IconName; title: string; text: string; meta?: string }[] })
  | (BlockBase & { type: "steps"; items: { title: string; text: string; meta?: string }[] })
  | (BlockBase & { type: "timeline"; items: { year: string; title: string; text: string }[] })
  | (BlockBase & { type: "people"; items: { name: string; role: string }[] })
  | (BlockBase & { type: "roles"; items: { title: string; team: string; type: string; location: string }[]; empty?: string })
  | (BlockBase & { type: "quotes"; items: { quote: string; name: string; role: string }[] })
  | (BlockBase & { type: "logos"; items: { name: string; note: string }[] })
  | (BlockBase & { type: "chips"; groups: { label: string; items: string[] }[] })
  | (BlockBase & { type: "faq"; items: { q: string; a: string }[] });

export type InfoPageContent = {
  /** Shown in the breadcrumb and the browser tab. */
  label: string;
  /** Optional parent crumb, e.g. Company > History. */
  parent?: { label: string; href?: string };
  eyebrow: string;
  title: string;
  intro: string;
  stats?: { value: string; label: string }[];
  blocks: InfoBlock[];
  cta?: { title: string; text: string; cta: { label: string; href: string } };
};
