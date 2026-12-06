import type { ComponentType } from "react";
import { Hero } from "@/components/sections/hero";
import { LaunchStage } from "@/components/sections/launch-stage";
import { ServicesHub } from "@/components/sections/services-hub";
import { LatestWork } from "@/components/sections/latest-work";
import { Partners } from "@/components/sections/partners";
import { FeaturedWork } from "@/components/sections/featured-work";
import { RedesignCallout } from "@/components/sections/redesign-callout";
import { ServicesBento } from "@/components/sections/services-bento";
import { CapabilityRibbons } from "@/components/sections/capability-ribbons";
import { Insights } from "@/components/sections/insights";
import { BigCta } from "@/components/sections/big-cta";
import { AiSection } from "@/components/sections/ai-section";
import { HowWeWork } from "@/components/sections/how-we-work";
import { ByTheNumbers } from "@/components/sections/by-the-numbers";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

/** The homepage FAQ carries the robot mascot beside its heading. */
const HomeFaq = () => <Faq mascot />;

/**
 * Homepage section order.
 * To add a new section: create it in src/components/sections/, then insert it here.
 * To hide one: remove or comment out its line.
 */
const sections: { id: string; Component: ComponentType }[] = [
  { id: "hero", Component: Hero },
  { id: "launch-stage", Component: LaunchStage },
  { id: "services-hub", Component: ServicesHub },
  { id: "latest-work", Component: LatestWork },
  { id: "capabilities", Component: CapabilityRibbons },
  { id: "partners", Component: Partners },
  { id: "services", Component: ServicesBento },
  { id: "featured-work", Component: FeaturedWork },
  { id: "redesign", Component: RedesignCallout },
  { id: "ai", Component: AiSection },
  { id: "how-we-work", Component: HowWeWork },
  { id: "numbers", Component: ByTheNumbers },
  { id: "insights", Component: Insights },
  { id: "faq", Component: HomeFaq },
  { id: "big-cta", Component: BigCta },
  { id: "contact", Component: Contact },
];

export default function HomePage() {
  return (
    <>
      {sections.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </>
  );
}
