import type { ReactNode } from "react";
import { contact } from "@/content/home";
import { phoneHref, site, whatsappHref } from "@/content/site";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ArrowUpRight, CornerDownRight, Mail, Phone, Whatsapp } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/logo-mark";
import { cn } from "@/lib/cn";
import { BriefForm } from "./brief-form";

/**
 * Contact block shared by the homepage, /contact and /about.
 * Left: a large card with the pitch and two action tiles (call / email). Right: a separate quick-brief form card.
 */
export const Contact = () => (
  <section id="contact" data-tone="dark" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink-veil py-20 text-white sm:py-28">
    <div aria-hidden data-parallax="0.3" className="pointer-events-none absolute -left-40 top-20 size-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
    <div aria-hidden data-parallax="-0.3" className="pointer-events-none absolute -right-40 bottom-0 size-[500px] rounded-full bg-orange-600/15 blur-[120px]" />

    <Container className="relative grid gap-4 lg:grid-cols-[1.55fr_1fr] lg:gap-5">
      <div data-reveal="left" className="relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-line-dark bg-ink-2/80 p-6 backdrop-blur-md sm:p-10 lg:p-12">
        {/* Corner glow, faint grid and the logo mark as a watermark */}
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-orange-500/20 blur-[90px]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--color-line-dark)_1px,transparent_1px),linear-gradient(90deg,var(--color-line-dark)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_80%_at_100%_0%,#000,transparent)]" />
        <LogoMark id="contact-watermark" className="pointer-events-none absolute -bottom-16 -right-10 -z-10 h-56 w-52 opacity-[0.045] sm:h-72 sm:w-64" />

        <Eyebrow>{contact.eyebrow}</Eyebrow>
        <h2 id="contact-title" className="mt-5 max-w-2xl text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
          {contact.title.split(". ").map((part, i, all) =>
            i === all.length - 1 ? (
              <span key={i} className="text-gradient-brand">
                {part}
              </span>
            ) : (
              <span key={i}>{part}. </span>
            ),
          )}
        </h2>
        <p className="capitalize mt-5 max-w-xl text-base text-pretty text-muted-dark sm:text-lg">{contact.text}</p>

        <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
          <ActionTile
            href={phoneHref}
            title={contact.call.title}
            hint={contact.call.hint}
            value={site.phone}
            hue="blue"
            icon={<Phone className="size-6" />}
            extra={
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-dark transition-colors hover:text-[#25d366]"
              >
                <Whatsapp className="size-3.5 text-[#25d366]" />
                {contact.call.whatsapp}
              </a>
            }
          />
          <ActionTile
            href={`mailto:${site.email}`}
            title={contact.email.title}
            hint={contact.email.hint}
            value={site.email}
            hue="orange"
            icon={<Mail className="size-6" />}
            extra={<span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-dark">{contact.email.note}</span>}
          />
        </div>

        <ol className="mt-8 grid gap-2.5 sm:grid-cols-3 sm:gap-4">
          {contact.steps.map((step) => (
            <li key={step} className="flex items-start gap-2 text-xs leading-relaxed text-muted-dark sm:text-[13px]">
              <CornerDownRight className="mt-0.5 size-3.5 shrink-0 text-orange-400" />
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div data-reveal="right" id="brief" className="scroll-mt-28">
        <BriefForm />
      </div>
    </Container>
  </section>
);

type ActionTileProps = { href: string; title: string; hint: string; value: string; hue: "orange" | "blue"; icon: ReactNode; extra?: ReactNode };

/** A big tappable tile. The whole tile is the link (stretched ::after); `extra` can hold a second link above it. */
const ActionTile = ({ href, title, hint, value, hue, icon, extra }: ActionTileProps) => (
  <div className="action-tile group relative isolate flex min-h-[200px] flex-col overflow-hidden rounded-3xl border border-line-dark bg-white/[0.035] p-5 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-transparent has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-blue-400 sm:min-h-[230px] sm:p-6">
    {/* Gradient wash that rises from the bottom on hover */}
    <span
      aria-hidden
      className={cn(
        "absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100",
        hue === "orange" ? "bg-gradient-orange" : "bg-gradient-blue",
      )}
    />
    <div className="flex items-start justify-between">
      <span
        className={cn(
          "flex size-12 items-center justify-center rounded-2xl text-snow shadow-lg ring-0 ring-snow/50 transition-[box-shadow] duration-500 group-hover:ring-2",
          hue === "orange" ? "bg-gradient-orange shadow-orange-600/30" : "bg-gradient-blue shadow-blue-600/30",
        )}
      >
        {icon}
      </span>
      <span className="flex size-10 items-center justify-center rounded-full border border-line-dark transition-all duration-500 group-hover:rotate-45 group-hover:border-snow/40 group-hover:text-snow">
        <ArrowUpRight className="size-4" />
      </span>
    </div>
    <div className="mt-auto pt-8">
      <p className="text-[11px] font-medium tracking-[0.14em] text-muted-dark uppercase transition-colors duration-500 group-hover:text-snow/75">{hint}</p>
      <a
        href={href}
        className="mt-1 block text-2xl font-semibold tracking-tight transition-colors duration-500 after:absolute after:inset-0 group-hover:text-snow sm:text-[1.75rem] focus-visible:outline-none"
      >
        {title}
      </a>
      <p className="mt-1 truncate text-sm text-muted-dark transition-colors duration-500 group-hover:text-snow/80">{value}</p>
      {extra ? <div className="transition-colors duration-500 group-hover:[&_a]:text-snow/85 group-hover:[&_span]:text-snow/85 group-hover:[&_svg]:text-snow">{extra}</div> : null}
    </div>
  </div>
);
