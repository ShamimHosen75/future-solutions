import Link from "next/link";
import type { ReactNode } from "react";
import { footer, navigation, offices, phoneHref, site, whatsappHref } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/primitives";
import { DhakaLine, GlobeLine, TalkLine } from "@/components/ui/line-art";
import { ArrowUpRight, Facebook, Instagram, LinkedIn, XLogo, YouTube } from "@/components/ui/icons";

const socials = [
  { label: "Facebook", href: site.socials.facebook, Icon: Facebook },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedIn },
  { label: "YouTube", href: site.socials.youtube, Icon: YouTube },
  { label: "X", href: site.socials.x, Icon: XLogo },
  { label: "Instagram", href: site.socials.instagram, Icon: Instagram },
];

const office = offices[0];

/**
 * Site footer: one big rounded card (brand blurb + link columns from `navigation.footer`, a "where we are" row with
 * line-art illustrations, and a bottom bar), with the company name set huge in a faint gradient underneath.
 */
export const Footer = () => (
  <footer data-tone="dark" className="relative overflow-hidden bg-ink/80 pt-6 pb-0 text-white sm:pt-10">
    <Container>
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-line-dark bg-ink-2/70 px-6 pt-10 pb-6 backdrop-blur-md sm:px-10 sm:pt-14 lg:px-14">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 -z-10 size-96 rounded-full bg-orange-500/15 blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 top-1/3 -z-10 size-96 rounded-full bg-blue-600/15 blur-[120px]" />

        {/* Brand + link columns */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div data-reveal="left">
            <Logo id="footer-logo" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/75">{footer.blurb}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-dark bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70 motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              {footer.status}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {navigation.footer.map((col) => (
              <nav key={col.title} aria-label={col.title} data-reveal>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase">{col.title}</p>
                <span aria-hidden className="mt-3 block h-0.5 w-6 rounded-full bg-gradient-orange" />
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white">
                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                          {l.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Where we are */}
        <div className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-3">
          <Place art={<DhakaLine />} kicker="Head office" title={`${office.city}, ${office.country}`}>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${office.address}, ${office.country}`)}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              {office.address}
            </a>
          </Place>
          <Place art={<GlobeLine />} kicker="Clients" title={footer.reach.title}>
            {footer.reach.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Place>
          <Place art={<TalkLine />} kicker="Direct line" title={footer.direct.title}>
            <a href={phoneHref} className="block hover:text-white">
              {site.phone}
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="block hover:text-[#25d366]">
              WhatsApp chat
            </a>
            <a href={`mailto:${site.email}`} className="block break-all hover:text-white">
              {site.email}
            </a>
          </Place>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-5 border-t border-line-dark pt-6 text-xs text-white/55 lg:flex-row lg:justify-between">
          <p className="order-3 lg:order-1">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="order-2 flex gap-5">
            {navigation.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="order-1 flex items-center gap-2 lg:order-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-line-dark bg-white/[0.05] text-white/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-orange hover:text-snow"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
            <li className="ml-2 border-l border-line-dark pl-4">
              <a
                href="#top"
                aria-label="Back to top"
                className="group flex size-10 items-center justify-center rounded-full bg-gradient-blue text-snow shadow-lg shadow-blue-600/25 transition-transform hover:-translate-y-0.5"
              >
                <ArrowUpRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Container>

    {/* Oversized faint wordmark, cropped by the page edge */}
    <p
      aria-hidden
      className="footer-wordmark mt-6 -mb-[0.22em] select-none text-center text-[clamp(2.5rem,11.8vw,11.5rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap"
    >
      Future Solutions IT
    </p>
  </footer>
);

const Place = ({ art, kicker, title, children }: { art: ReactNode; kicker: string; title: string; children: ReactNode }) => (
  <div data-reveal className="group rounded-3xl border border-line-dark bg-white/[0.025] p-5 transition-colors duration-500 hover:border-white/20 sm:p-6">
    <div className="flex items-start justify-between">
      {art}
      <ArrowUpRight className="size-4 text-white/30 transition-all duration-500 group-hover:rotate-45 group-hover:text-orange-400" />
    </div>
    <p className="mt-5 text-[11px] font-medium tracking-[0.16em] text-muted-dark uppercase">{kicker}</p>
    <p className="capitalize mt-1 text-lg font-semibold">{title}</p>
    <div className="mt-2 space-y-1 text-sm leading-relaxed text-white/60">{children}</div>
  </div>
);
