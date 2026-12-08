import type { Metadata } from "next";
import { testimonials } from "@/content/clients";
import { InfoPage } from "@/components/page/info-page";

export const metadata: Metadata = {
  title: testimonials.label,
  description: testimonials.intro,
};

export default function TestimonialsPage() {
  return <InfoPage content={testimonials} />;
}
