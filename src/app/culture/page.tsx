import type { Metadata } from "next";
import { culture } from "@/content/company";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: culture.label,
  description: culture.intro,
};

export default function CulturePage() {
  return <InfoPage content={culture} />;
}
