import type { Metadata } from "next";
import { freelanceNetwork } from "@/content/join";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: freelanceNetwork.label,
  description: freelanceNetwork.intro,
};

export default function FreelanceNetworkPage() {
  return <InfoPage content={freelanceNetwork} />;
}
