import type { Metadata } from "next";
import { faqPage } from "@/content/faq-page";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: faqPage.label,
  description: faqPage.intro,
};

export default function FaqPage() {
  return <InfoPage content={faqPage} />;
}
