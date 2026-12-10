import Link from "next/link";
import { hero } from "@/content/home";
import { Avatar, Container } from "@/components/ui/primitives";
import { ArrowRight } from "@/components/ui/icons";
import { HeroPlay } from "./hero-play";

/** Words wrapped in masks, so the motion provider slides them up line by line. */
const MaskedWords = ({ text, className }: { text: string; className: string }) =>
  text.split(" ").map((word, i) => (
    <span key={`${word}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-top">
      <span className={`word-inner inline-block will-change-transform ${className}`}>{word}&nbsp;</span>
    </span>
  ));

/**
 * Homepage hero: a rounded glass card floating over the site-wide particle wave, with a very large headline,
 * a short pitch and call to action on the right, and a ring-framed showreel button (opens a lightbox) on the left.
 */
export const Hero = () => {
  const [first = "", middle = "", last = ""] = hero.titleLines;
  return (
    <section data-tone="dark" className="relative px-2 pt-22 pb-2 text-white sm:px-4 sm:pt-24 sm:pb-4">
      <div className="hero-card relative flex min-h-[calc(100svh-6.5rem)] flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink/35 py-16 sm:rounded-[2.25rem] sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div data-parallax="0.3" className="absolute -right-40 -top-40 h-[520px] w-[720px] rounded-full bg-orange-600/15 blur-[120px]" />
          <div data-parallax="-0.2" className="absolute -bottom-40 -left-20 h-[420px] w-[620px] rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_40%,color-mix(in_oklab,var(--color-ink)_65%,transparent))]" />
        </div>

        <Container className="relative">
          <h1
            data-split
            aria-label={hero.titleLines.join(" ")}
            className="text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[5.6rem]"
          >
            <span className="block">
              <MaskedWords text={first} className="text-silver" />
            </span>
            <span className="block">
              <MaskedWords text={middle} className="text-gradient-brand" />
            </span>
            <span className="block">
              <MaskedWords text={last} className="text-silver" />
            </span>
          </h1>

          <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-2 md:items-end lg:gap-16">
            <div data-reveal className="order-last flex items-center gap-5 md:order-none">
              <HeroPlay label={hero.video.label} />
              <p className="max-w-60 text-sm leading-relaxed text-white/80">{hero.video.caption}</p>
            </div>

            <div>
              <p data-reveal className="capitalize max-w-xl text-base leading-relaxed text-pretty text-muted-dark sm:text-lg">
                {hero.subtitle}
              </p>
              <div data-reveal className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href={hero.cta.href}
                  data-magnetic="0.2"
                  className="group inline-flex h-16 items-center gap-5 rounded-full border border-white/15 bg-white/5 py-2 pr-2 pl-7 text-base font-medium shadow-[0_10px_40px_-12px_rgb(253_77_0/0.6)] transition-colors hover:bg-white/10"
                >
                  {hero.cta.label}
                  <span className="flex size-12 items-center justify-center rounded-full bg-gradient-orange text-snow transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <ArrowRight className="size-5" />
                  </span>
                </Link>
                <div className="flex items-center gap-3">
                  <span className="flex -space-x-3">
                    {hero.proof.names.map((name, i) => (
                      <Avatar key={name} name={name} hue={i % 2 ? "blue" : "orange"} className="size-12 ring-[3px] ring-orange-500/70" />
                    ))}
                  </span>
                  <span className="text-sm leading-tight font-semibold">
                    {hero.proof.value}
                    <br />
                    {hero.proof.text}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};
