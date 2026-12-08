import type { Metadata } from "next";
import { clients } from "@/content/clients";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: clients.label,
  description: clients.intro,
};

export default function ClientsPage() {
  return <InfoPage content={clients} />;
}
