import type { Metadata } from "next";
import { history } from "@/content/company";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: history.label,
  description: history.intro,
};

export default function HistoryPage() {
  return <InfoPage content={history} />;
}
