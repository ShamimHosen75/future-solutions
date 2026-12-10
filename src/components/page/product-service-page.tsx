import Link from "next/link";
import { serviceGroups, serviceHref, servicesByGroup, type Service } from "@/content/services";
import { monthlySupport, softwareEditions, softwarePlatforms, websiteTypes } from "@/content/services-products";
import { site } from "@/content/site";
import { HeroGlow } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { Button, Container, Eyebrow, Section, SectionHeading, SplitText } from "@/components/ui/primitives";
import { ProductMock } from "@/components/ui/product-mock";
import { NamedIcon, type IconName } from "@/components/ui/icon-map";
import { ArrowUpRight, Check } from "@/components/ui/icons";
import { Faq } from "@/components/sections/faq";
import { cn } from "@/lib/cn";

/** Contact form link with this service as the quote subject and its chip pre-selected. */
export const serviceQuoteHref = (service: Service) => {
  const params = new URLSearchParams({ plan: service.title });
  if (service.need) params.set("need", service.need);
  return `/contact?${params.toString()}#brief`;
};

const faqs = (service: Service) => {
  const name = service.title.toLowerCase();
  return service.group === "Software"
    ? [
        { q: `Is this ready ${name} or built from scratch?`, a: "Both are possible. We can configure our ready product for you, customise it to your process, or build a fully custom system. We recommend the right path after a free call." },
        { q: `How much does ${name} cost?`, a: "Every business is different, so we send a custom quote based on your modules, users and branches after a short discovery call. No hidden extras." },
        { q: "Can we move our existing data into it?", a: "Yes. We import data from Excel sheets or your old software and check it with you before going live." },
        { q: "Can it run on our own server?", a: "Yes. It can run in the cloud or on-premise on your own server, with daily backups either way." },
        { q: "Do you train our staff and support us after launch?", a: "Yes. Training for every role is included, and monthly support plans keep the software updated and running smoothly." },
      ]
    : [
        { q: `How long does a ${name} take?`, a: "Templates can go live in days. Most custom websites take 2 to 6 weeks depending on pages and features. You get a written timeline before we start." },
        { q: `How much does a ${name} cost?`, a: "It depends on pages, features and content. After a free call we send a custom quote based on your requirements, with clear milestones." },
        { q: "Can I edit the website myself?", a: "Yes. Every site comes with an easy admin panel and a short training video, so your team can update content without a developer." },
        { q: "Do you provide domain, hosting and email?", a: "We can set up domain, fast hosting, SSL and business email for you, or connect the site to accounts you already have." },
        { q: "Will my website show up on Google?", a: "Yes. Every site ships with clean code, speed optimisation, meta tags, sitemaps and Search Console set up." },
      ];
};

export const ProductServicePage = ({ service }: { service: Service }) => {
  const group = serviceGroups.find((g) => g.group === service.group)!;
  const siblings = servicesByGroup(service.group);
  const isSoftware = service.group === "Software";
  const quote = serviceQuoteHref(service);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    category: group.title,
    provider: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      {/* 1. Hero */}
      <section data-tone="dark" className="relative overflow-hidden bg-ink-veil pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
        <HeroGlow />
        <Container className="relative grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" data-reveal className="mb-6 text-xs text-white/55">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/services#${service.group.toLowerCase()}`} className="hover:text-white">
                {group.title}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white/85">{service.menuLabel ?? service.title}</span>
            </nav>
            <p data-reveal className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3 text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
              <span className="flex size-6 items-center justify-center rounded-full bg-gradient-orange">
                <NamedIcon name={service.icon} className="size-3.5 text-snow" strokeWidth={2.2} />
              </span>
              {service.title}
            </p>
            <SplitText as="h1" text={service.headline ?? service.title} className="text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-[3.4rem]" />
            <p data-reveal className="capitalize mt-6 max-w-xl text-base text-pretty text-muted-dark sm:text-lg">
              {service.intro}
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Button href={quote} size="lg">
                Request a Quote
              </Button>
              <Button href="/contact" size="lg" variant="outline-dark">
                Book a free call
              </Button>
            </div>
            <ul data-reveal className="mt-9 grid gap-3 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-white/85">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-orange">
                    <Check className="size-3 text-snow" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="right" className="relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-[conic-gradient(from_120deg,rgb(254_107_1/0.35),rgb(0_212_255/0.35),rgb(254_107_1/0.35))] opacity-60 blur-2xl" />
            <ProductMock service={service} className="relative aspect-[4/3.3] rounded-[calc(var(--radius-card)*1.4)] ring-1 ring-white/10" />
          </div>
        </Container>
      </section>

      {/* 2. Modules / what's included */}
      <Section tone="light">
        <Container>
          <SectionHeading
            eyebrow={isSoftware ? "Key modules" : "What's included"}
            title={isSoftware ? `Everything inside our ${service.menuLabel ?? service.title}` : `What you get with a ${service.title.toLowerCase()}`}
            intro={service.summary}
            action={<Button href={quote}>Request a Quote</Button>}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.offers.map((o, i) => (
              <li
                key={o.title}
                data-reveal="scale"
                className="group relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_24px_50px_-30px_rgb(4_7_13/0.35)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgb(254_107_1/0.12),rgb(0_150_230/0.12))] text-orange-500">
                    <NamedIcon name={service.icon} className="size-5 transition-transform duration-500 group-hover:rotate-[-8deg]" />
                  </span>
                  <span className="text-sm tabular-nums text-muted/70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 3. Software: ready vs custom + platforms. Websites: website types we build. */}
      {isSoftware ? (
        <section data-tone="light" className="bg-white py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="Your way" title="Ready to launch or built around you" intro="Start with our proven product, or shape it to fit your exact process. Either way, you get one team from setup to support." />
            <div className="grid gap-4 lg:grid-cols-2">
              {softwareEditions.map((e, i) => (
                <div
                  key={e.title}
                  data-reveal={i ? "right" : "left"}
                  className={cn(
                    "relative overflow-hidden rounded-[calc(var(--radius-card)*1.2)] p-8 sm:p-10",
                    i ? "border border-line bg-paper" : "bg-[linear-gradient(135deg,#003a80_0%,#04070d_60%)] text-white",
                  )}
                  data-tone={i ? undefined : "keep"}
                >
                  {i ? null : <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-orange-600/30 blur-[80px]" />}
                  <p className={cn("relative text-xs font-semibold uppercase tracking-[0.18em]", i ? "text-orange-500" : "text-orange-400")}>Option {i + 1}</p>
                  <h3 className="relative mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{e.title}</h3>
                  <p className={cn("relative mt-3 max-w-md text-sm leading-relaxed", i ? "text-muted" : "text-white/70")}>{e.text}</p>
                  <ul className="relative mt-6 grid gap-2.5 sm:grid-cols-2">
                    {e.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm font-medium">
                        <Check className={cn("size-4 shrink-0", i ? "text-orange-600" : "text-orange-400")} strokeWidth={2.5} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul data-reveal className="mt-8 flex flex-wrap gap-2">
              {softwarePlatforms.map((p) => (
                <li key={p} className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink">
                  {p}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : (
        <section data-tone="light" className="bg-white py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="What we build" title="Websites for every kind of organisation" intro="From government offices to bakeries, we have designed and built sites for a wide range of businesses and causes." />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {websiteTypes.map((t) => (
                <li key={t} data-reveal="scale" className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-5 py-4 text-[15px] font-semibold text-ink">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-500/12 text-blue-600">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* 4. Who it's for */}
      <Section tone="dark" className="overflow-hidden">
        <div aria-hidden data-parallax="0.3" className="pointer-events-none absolute -left-40 top-10 size-[420px] rounded-full bg-blue-600/20 blur-[120px]" />
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <Eyebrow className="text-orange-400">Who it&apos;s for</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">{isSoftware ? "Made for businesses like yours" : "A great fit for"}</h2>
            <p className="capitalize mt-5 max-w-md text-base text-muted-dark">
              {isSoftware ? "Every setup is adjusted to your industry, team size and number of branches." : "Whatever you do, we shape the pages and features around your customers."}
            </p>
            <Button href={quote} className="mt-8">
              Request a Quote
            </Button>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {(service.audience ?? []).map((a, i) => (
              <li key={a} data-reveal className="flex items-center gap-4 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-5">
                <span className="text-sm font-semibold tabular-nums text-orange-400">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base font-medium">{a}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 5. Monthly support */}
      <Section tone="light">
        <Container>
          <SectionHeading align="center" eyebrow={monthlySupport.eyebrow} title={monthlySupport.title} intro={monthlySupport.intro} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {monthlySupport.cards.map((c) => (
              <li
                key={c.title}
                data-reveal="scale"
                className="group flex min-h-64 flex-col rounded-[calc(var(--radius-card)*1.2)] border border-line bg-white p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(4_7_13/0.35)]"
              >
                <NamedIcon name={c.icon as IconName} className="size-7 text-orange-500 transition-transform duration-500 group-hover:scale-110" />
                <h3 className="mt-auto pt-12 text-xl font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 6. Every item in this group */}
      <section data-tone="light" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>{isSoftware ? "More software" : "More website services"}</Eyebrow>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{isSoftware ? "Other software we build" : "Other websites we build"}</h2>
            </div>
            <Link href={`/services#${service.group.toLowerCase()}`} className="text-sm font-medium text-orange-600 hover:underline">
              See all {group.title.toLowerCase()}
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {siblings.map((s) => {
              const current = s.slug === service.slug;
              return (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s.slug)}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "group inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                      current ? "border-orange-500 bg-orange-500 text-snow" : "border-line bg-paper text-ink hover:border-orange-500/50",
                    )}
                  >
                    <NamedIcon name={s.icon} className={cn("size-4", current ? "text-snow" : "text-orange-500")} />
                    {s.menuLabel ?? s.title}
                    {current ? null : <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:rotate-45" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 7. FAQ */}
      <Faq eyebrow="FAQs" title={`${service.menuLabel ?? service.title} questions`} items={faqs(service)} />

      <CtaBand
        title={isSoftware ? `Get ${service.menuLabel ?? service.title} for your business` : `Let's build your ${service.title.toLowerCase()}`}
        text="Tell us what you need. We reply within 12 hours with honest advice and a custom quote based on your requirements."
        cta={{ label: "Request a Quote", href: quote }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
};
