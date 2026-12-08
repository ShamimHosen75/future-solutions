import type { Metadata } from "next";
import { team } from "@/content/company";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: team.label,
  description: team.intro,
};

export default function TeamPage() {
  return <InfoPage content={team} />;
}
