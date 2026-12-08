import type { Metadata } from "next";
import { methodologies } from "@/content/expertise";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: methodologies.label,
  description: methodologies.intro,
};

export default function MethodologiesPage() {
  return <InfoPage content={methodologies} />;
}
