import type { Metadata } from "next";
import { contactPage } from "@/content/contact-page";
import { offices, phoneHref, site, whatsappHref } from "@/content/site";
import { PageHero } from "@/components/page/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icon-map";
import { ArrowUpRight, Mail, Phone, Pin, Whatsapp } from "@/components/ui/icons";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Contact us",
  description: contactPage.intro,
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={contactPage.eyebrow} title={contactPage.title} intro={contactPage.intro} crumbs={[{ label: "Contact" }]} flush />
      <Contact />

      <Section tone="light">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactPage.features.map((f) => (
              <li key={f.title} data-reveal="scale" className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                <NamedIcon name={f.icon} className="size-8 text-orange-500" />
                <h2 className="mt-6 text-lg font-semibold">{f.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="light" className="pt-0 sm:pt-0" id="offices">
        <Container>
          <SectionHeading eyebrow="Our offices" title="Visit or call us" />
          <ul className="grid gap-4">
            {offices.map((o) => (
              <li key={o.city} data-reveal="scale" className="grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-white md:grid-cols-[1fr_1.3fr]">
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="text-3xl" aria-hidden>
                      {o.flag}
                    </span>
                    <Pin className="size-5 text-orange-500" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{o.city}</h3>
                  <p className="text-sm text-muted">{o.country}</p>
                  <address className="mt-4 flex-1 text-sm leading-relaxed not-italic">{o.address}</address>
                  <div className="mt-6 grid gap-2 border-t border-line pt-5 text-sm">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.address}, ${o.country}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between font-medium hover:text-orange-600"
                    >
                      Open in Google Maps <ArrowUpRight className="size-4" />
                    </a>
                    <a href={phoneHref} className="flex items-center gap-2 text-muted hover:text-ink">
                      <Phone className="size-4" /> {site.phone}
                    </a>
                    <a href={whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-muted hover:text-ink">
                      <Whatsapp className="size-4" /> WhatsApp {site.phone}
                    </a>
                    <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all text-muted hover:text-ink">
                      <Mail className="size-4 shrink-0" /> {site.email}
                    </a>
                  </div>
                </div>
                <iframe
                  title={`Map of our ${o.city} office`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(`${o.address}, ${o.country}`)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 md:h-full md:min-h-80"
                />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Faq eyebrow="FAQs" title="Before you get in touch" items={contactPage.faqs} />
    </>
  );
}
