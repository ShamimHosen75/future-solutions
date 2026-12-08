import { bigCta } from "@/content/home";
import { site, whatsappHref } from "@/content/site";
import { Button, Container, Eyebrow } from "@/components/ui/primitives";
import { Whatsapp } from "@/components/ui/icons";
import { Mascot } from "@/components/ui/mascot";

/**
 * Closing call to action: the email address set huge in the brand gradient, with an underline that draws in on hover,
 * and an oversized outlined line that drifts sideways with the scroll ([data-drift]).
 */
export const BigCta = () => (
  <section data-tone="dark" aria-labelledby="big-cta-title" className="relative overflow-hidden bg-ink-veil pt-24 pb-10 text-white sm:pt-32">
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute left-1/2 top-10 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-orange-600/15 blur-[120px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
    </div>
    <Mascot robot="wave" side="left" className="absolute left-[max(1rem,calc(50%-660px))] top-[17rem] z-10 hidden w-[clamp(210px,calc(50vw-300px),340px)] lg:block" />
    <Container className="relative text-center">
      <Eyebrow className="mb-5">{bigCta.eyebrow}</Eyebrow>
      <h2 id="big-cta-title" className="sr-only">
        Email us at {site.email}
      </h2>
      <a
        href={`mailto:${site.email}`}
        data-reveal="blur"
        className="group relative inline-block max-w-full text-[clamp(1.35rem,5.6vw,4.75rem)] leading-none font-semibold tracking-[-0.04em] break-words"
      >
        <span className="text-gradient-brand">{site.email}</span>
        <span aria-hidden className="absolute -bottom-3 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-gradient-orange transition-transform duration-700 ease-out group-hover:scale-x-100" />
      </a>
      <p data-reveal className="capitalize mx-auto mt-8 max-w-lg text-base text-pretty text-muted-dark sm:text-lg">
        {bigCta.text}
      </p>
      <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href={bigCta.primary.href} size="lg">
          {bigCta.primary.label}
        </Button>
        <a
          href={whatsappHref}
          className="inline-flex h-13 items-center gap-2 rounded-full border border-line-dark px-6 text-base font-medium transition-colors hover:bg-white/10"
          target="_blank"
          rel="noreferrer"
        >
          <Whatsapp className="size-5 text-[#25d366]" />
          {bigCta.secondary.label}
        </a>
      </div>
    </Container>
    <p aria-hidden data-drift="-12" className="text-stroke-soft relative mt-20 whitespace-nowrap text-[clamp(3.5rem,11vw,10rem)] leading-none font-semibold tracking-[-0.04em] sm:mt-28">
      {bigCta.outro} {bigCta.outro}
    </p>
  </section>
);
