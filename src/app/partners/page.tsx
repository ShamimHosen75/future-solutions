import type { Metadata } from "next";
import { partners } from "@/content/clients";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: partners.label,
  description: partners.intro,
};

export default function PartnersPage() {
  return <InfoPage content={partners} />;
}
