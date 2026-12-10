import type { ComponentType, SVGProps } from "react";
import * as Icons from "./icons";

const map = {
  bulb: Icons.Bulb,
  clock: Icons.Clock,
  users: Icons.Users,
  rocket: Icons.Rocket,
  compass: Icons.Compass,
  layers: Icons.Layers,
  chat: Icons.Chat,
  unlock: Icons.Unlock,
  video: Icons.Video,
  calendar: Icons.Calendar,
  wallet: Icons.Wallet,
  shield: Icons.Shield,
  spark: Icons.Spark,
  globe: Icons.Globe,
  building: Icons.Building,
  hospital: Icons.Hospital,
  cart: Icons.Cart,
  book: Icons.Book,
  gradcap: Icons.GradCap,
  factory: Icons.Factory,
  pill: Icons.Pill,
  receipt: Icons.Receipt,
  calculator: Icons.Calculator,
  home: Icons.Home,
  shirt: Icons.Shirt,
  utensils: Icons.Utensils,
  tv: Icons.Tv,
  briefcase: Icons.Briefcase,
  template: Icons.Template,
  pages: Icons.Pages,
  target: Icons.Target,
  pen: Icons.Pen,
  chart: Icons.Chart,
  tag: Icons.PriceTag,
  card: Icons.Card,
  crown: Icons.Crown,
  help: Icons.Help,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>;

export type IconName = keyof typeof map;

export const NamedIcon = ({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) => {
  const Icon = map[name];
  return <Icon {...props} />;
};
