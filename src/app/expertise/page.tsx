import type { Metadata } from "next";
import { expertise } from "@/content/expertise";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: expertise.label,
  description: expertise.intro,
};

export default function ExpertisePage() {
  return <InfoPage content={expertise} />;
}
