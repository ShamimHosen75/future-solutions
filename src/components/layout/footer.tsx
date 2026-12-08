import Link from "next/link";
import { navigation, offices, phoneHref, site, whatsappHref } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/primitives";
import { Facebook, Instagram, LinkedIn, Mail, Phone, Pin, Whatsapp, XLogo, YouTube } from "@/components/ui/icons";

const socials = [
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedIn },
  { label: "Facebook", href: site.socials.facebook, Icon: Facebook },
  { label: "Instagram", href: site.socials.instagram, Icon: Instagram },
  { label: "X", href: site.socials.x, Icon: XLogo },
  { label: "YouTube", href: site.socials.youtube, Icon: YouTube },
];

export const Footer = () => (
  <footer data-tone="dark" className="bg-ink/80 pt-16 pb-8 text-white">
    <Container>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div data-reveal="left">
          <Logo id="footer-logo" />
          <p className="mt-4 max-w-xs text-sm text-muted-dark">{site.description}</p>
          <p className="mt-8 text-sm font-medium">Want to talk directly?</p>
          <a href={whatsappHref} className="mt-3 inline-flex items-center gap-3 text-lg font-semibold hover:text-orange-400">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#25d366] text-white">
              <Whatsapp className="size-5" />
            </span>
            {site.phone}
          </a>
          <div className="mt-4 grid gap-2 text-sm text-white/65">
            <a href={phoneHref} className="inline-flex items-center gap-2 hover:text-white">
              <Phone className="size-4" /> Call {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all hover:text-white">
              <Mail className="size-4 shrink-0" /> {site.email}
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {navigation.footer.map((col) => (
            <nav key={col.title} aria-label={col.title} data-reveal>
              <p className="border-b border-white/15 pb-3 text-sm font-semibold">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <ul className="mt-16 grid gap-3">
        {offices.map((o) => (
          <li key={o.city} data-reveal="scale" className="relative overflow-hidden rounded-2xl border border-white/10 bg-[image:var(--office-tint)] p-5 pr-12">
            <span className="text-2xl" aria-hidden>
              {o.flag}
            </span>
            <Pin className="absolute right-5 top-5 size-5 text-white/50" />
            <p className="mt-3 text-lg font-semibold">{o.city}</p>
            <p className="mt-1 text-xs text-muted-dark">
              {o.address}, {o.country}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <ul className="flex gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} className="text-white/60 transition-colors hover:text-orange-400">
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
        <ul className="flex gap-5">
          {navigation.legal.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </footer>
);
