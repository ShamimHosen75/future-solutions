"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, phoneHref, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/primitives";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ArrowUpRight, ChevronDown, Close, Mail, Menu, Phone } from "@/components/ui/icons";

/**
 * Site header: logo, a compact pill nav (Services, Work, Expertise, More) and actions.
 * "More" opens a glassy mega menu with six groups in a 3 x 2 grid (navigation.more in site.ts).
 * Below lg the pill is replaced by a full-screen menu with the same groups as accordions.
 */
export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const moreRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const moreActive = navigation.more.some((g) => g.links.some((l) => isActive(l.href))) && !navigation.primary.some((l) => isActive(l.href));

  // Close menus after navigating to another page.
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMobileOpen(false), setMoreOpen(false));
    const onHash = () => (setMobileOpen(false), setMoreOpen(false));
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [mobileOpen]);

  // Click outside the pill + panel closes the mega menu.
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [moreOpen]);

  const hoverOpenedAt = useRef(0);
  const openMore = () => {
    clearTimeout(closeTimer.current);
    if (!moreOpen) hoverOpenedAt.current = Date.now();
    setMoreOpen(true);
  };
  // A click right after hover-open should not immediately close the menu again.
  const toggleMore = () => setMoreOpen((v) => (v && Date.now() - hoverOpenedAt.current < 500 ? true : !v));
  const closeMoreSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMoreOpen(false), 220);
  };
  const onHover = (e: React.PointerEvent, fn: () => void) => e.pointerType === "mouse" && fn();

  return (
    <header
      data-tone="dark"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500",
        hidden && !mobileOpen && !moreOpen ? "-translate-y-full" : "translate-y-0",
        mobileOpen ? "border-b border-white/10 bg-ink" : scrolled ? "border-b border-white/10 bg-ink/70 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      {/* Dim the page behind the open mega menu */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-0 -z-10 h-dvh bg-[#04070d]/40 backdrop-blur-[2px] [[data-theme=light]_&]:bg-[#0b1220]/12 transition-opacity duration-500 max-lg:hidden",
          moreOpen ? "opacity-100" : "opacity-0",
        )}
      />

      <div className="relative mx-auto flex h-18 max-w-site items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Logo id="header-logo" />

        {/* Desktop pill nav + mega menu */}
        <div
          ref={moreRef}
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          onPointerLeave={(e) => onHover(e, closeMoreSoon)}
          onPointerEnter={(e) => onHover(e, () => clearTimeout(closeTimer.current))}
        >
          <nav
            aria-label="Main"
            className="flex items-center gap-0.5 rounded-full border border-white/10 bg-ink-2/85 p-1.5 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl"
          >
            {navigation.primary.map((item) => (
              <PillLink key={item.href} href={item.href} active={isActive(item.href)}>
                {item.label}
              </PillLink>
            ))}
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-controls="more-menu"
              aria-haspopup="true"
              onClick={toggleMore}
              onPointerEnter={(e) => onHover(e, openMore)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-5 py-2.5 text-base font-medium transition-colors hover:text-white",
                moreOpen || moreActive ? "bg-white/10 text-white" : "text-white/80",
              )}
            >
              More
              <ChevronDown className={cn("size-4 transition-transform duration-300", moreOpen && "rotate-180")} />
            </button>
          </nav>

          <MegaMenu open={moreOpen} isActive={isActive} />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href="/contact">Let&apos;s talk</Button>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} isActive={isActive} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
};

const PillLink = ({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) => (
  <Link
    href={href}
    aria-current={active ? "page" : undefined}
    className={cn(
      "rounded-full px-5 py-2.5 text-base font-medium transition-colors hover:text-white",
      active ? "bg-white/10 text-white" : "text-white/80",
    )}
  >
    {children}
  </Link>
);

/** Glassy 3 x 2 panel under the pill. */
const MegaMenu = ({ open, isActive }: { open: boolean; isActive: (href: string) => boolean }) => (
  <div
    id="more-menu"
    className={cn(
      "absolute left-1/2 top-full w-[min(980px,calc(100vw-48px))] -translate-x-1/2 pt-4 transition-[opacity,transform,visibility] duration-400 ease-out",
      open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
    )}
  >
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/80 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.75)] backdrop-blur-2xl">
      {/* Brand glows + soft sheen, like light on glass */}
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-orange-600/15 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-blue-600/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_255_255/0.06),transparent_45%)]" />

      <div className="relative grid grid-cols-3 gap-x-10 gap-y-12 px-10 py-10 xl:px-12">
        {navigation.more.map((group, gi) => (
          <div
            key={group.title}
            className={cn("transition-[opacity,transform] duration-500 ease-out", open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
            style={{ transitionDelay: open ? `${60 + gi * 40}ms` : "0ms" }}
          >
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-white">
              <span aria-hidden className="h-4 w-1 rounded-full bg-gradient-orange" />
              {group.title}
            </p>
            <ul className="mt-6 space-y-4">
              {group.links.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group/link inline-flex items-center gap-1.5 text-base transition-colors",
                        active ? "text-orange-400" : "text-white/70 hover:text-white",
                      )}
                    >
                      {link.label}
                      <ArrowUpRight className="size-3.5 -translate-x-1 text-orange-400 opacity-0 transition-[opacity,transform] duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Full-screen menu below lg: the three main links, then each mega menu group as an accordion. */
const MobileMenu = ({ open, isActive, onNavigate }: { open: boolean; isActive: (href: string) => boolean; onNavigate: () => void }) => (
  <div
    id="mobile-menu"
    className={cn(
      "fixed inset-x-0 top-18 h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink px-5 pb-10 pt-4 transition-[opacity,visibility] duration-300 sm:px-8 lg:hidden",
      open ? "visible opacity-100" : "invisible opacity-0",
    )}
  >
    <div aria-hidden className="pointer-events-none absolute -right-20 top-10 size-72 rounded-full bg-orange-600/15 blur-[90px]" />
    <div aria-hidden className="pointer-events-none absolute -left-20 bottom-10 size-72 rounded-full bg-blue-600/20 blur-[90px]" />

    <nav aria-label="Mobile" className="relative flex flex-col">
      {navigation.primary.map((item, i) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          aria-current={isActive(item.href) ? "page" : undefined}
          className={cn(
            "flex items-center justify-between border-b border-white/10 py-4 text-3xl font-semibold tracking-tight transition-[opacity,transform] duration-500",
            isActive(item.href) ? "text-orange-400" : "text-white",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
        >
          {item.label}
          <ArrowUpRight className="size-5 text-white/40" />
        </Link>
      ))}

      <div
        className={cn("mt-6 rounded-3xl border border-white/10 bg-white/[0.03] px-5 transition-[opacity,transform] duration-500", open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
        style={{ transitionDelay: open ? "240ms" : "0ms" }}
      >
        {navigation.more.map((group) => (
          <details key={group.title} className="group border-b border-white/10 last:border-b-0">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[13px] font-bold uppercase tracking-[0.12em] text-white [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-2">
                <span aria-hidden className="h-3.5 w-1 rounded-full bg-gradient-orange" />
                {group.title}
              </span>
              <ChevronDown className="size-4 text-white/60 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 pb-5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className={cn("text-base", isActive(link.href) ? "text-orange-400" : "text-white/70")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </nav>

    <Button href="/contact" size="lg" className="relative mt-8 w-full">
      Let&apos;s talk
    </Button>
    <div className="relative mt-6 grid gap-2 text-sm text-white/65">
      <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all">
        <Mail className="size-4 shrink-0" /> {site.email}
      </a>
      <a href={phoneHref} className="inline-flex items-center gap-2">
        <Phone className="size-4" /> {site.phone}
      </a>
    </div>
  </div>
);
