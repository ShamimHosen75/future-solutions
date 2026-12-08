import type { Metadata } from "next";
import { media } from "@/content/expertise";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: media.label,
  description: media.intro,
};

export default function MediaPage() {
  return <InfoPage content={media} />;
}
