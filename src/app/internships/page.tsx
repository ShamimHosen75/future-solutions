import type { Metadata } from "next";
import { internships } from "@/content/join";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: internships.label,
  description: internships.intro,
};

export default function InternshipsPage() {
  return <InfoPage content={internships} />;
}
