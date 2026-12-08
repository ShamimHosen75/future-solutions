import type { Metadata } from "next";
import { careers } from "@/content/join";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: careers.label,
  description: careers.intro,
};

export default function CareersPage() {
  return <InfoPage content={careers} />;
}
