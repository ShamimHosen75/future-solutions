"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, phoneHref, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/primitives";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ArrowUpRight, ChevronDown, Mail, Phone } from "@/components/ui/icons";

/**
 * Site header: logo, a compact pill nav (Services, Work, Expertise, More) and actions.
 * "Services" opens a mega menu with Websites, Software and other services (navigation.services in site.ts).
 * "More" opens a glassy mega menu with six groups in a 3 x 2 grid (navigation.more in site.ts).
 * Below lg the pill is replaced by a full-screen menu with the same groups as accordions.
 */
export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const moreOpen = menu !== null;
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const moreRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const moreActive = navigation.more.some((g) => g.links.some((l) => isActive(l.href))) && !navigation.primary.some((l) => isActive(l.href));

  // Close menus after navigating to another page.
  useEffect(() => {
    setMobileOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 480 && y > lastY.current + 2);
      lastY.current = y;
      // Reading progress for the hairline under the bar, without re-rendering.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      shellRef.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, y / max) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMobileOpen(false), setMenu(null));
    const onHash = () => (setMobileOpen(false), setMenu(null));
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
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [moreOpen]);

  const hoverOpenedAt = useRef(0);
  const openMenu = (id: MenuId) => {
    clearTimeout(closeTimer.current);
    if (menu !== id) hoverOpenedAt.current = Date.now();
    setMenu(id);
  };
  // A click right after hover-open should not immediately close the menu again.
  const toggleMenu = (id: MenuId) => setMenu((v) => (v === id ? (Date.now() - hoverOpenedAt.current < 500 ? id : null) : id));
  const closeMoreSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 220);
  };
  const servicesActive = isActive("/services");
  const onHover = (e: React.PointerEvent, fn: () => void) => e.pointerType === "mouse" && fn();

  // Sliding highlight in the pill: follows the hovered item, else the open menu, else the current page.
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const activeKey = navigation.primary.find((l) => isActive(l.href))?.href ?? (moreActive ? "more" : null);
  const targetKey = hoverKey ?? (menu === "services" ? navigation.servicesHref : menu) ?? activeKey;
  useLayoutEffect(() => {
    const measure = () => {
      const el = targetKey ? itemRefs.current[targetKey] : null;
      setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    // Fonts can change item widths after first paint.
    document.fonts?.ready.then(measure);
  }, [targetKey]);
  const setItemRef = (key: string) => (el: HTMLElement | null) => {
    itemRefs.current[key] = el;
  };
  const condensed = scrolled && !mobileOpen;

  return (
    <header
      data-tone="dark"
      data-condensed={condensed ? "" : undefined}
      className={cn(
        "site-header group/header fixed inset-x-0 top-0 z-50 transition-[transform,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        hidden && !mobileOpen && !moreOpen ? "-translate-y-[120%]" : "translate-y-0",
        condensed ? "px-3 pt-3 sm:px-5" : "px-0 pt-0",
      )}
    >
      {/* Dim the page behind the open mega menu */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-0 -z-10 h-dvh bg-[#04070d]/40 backdrop-blur-[2px] [[data-theme=light]_&]:bg-[#0a1b35]/15 transition-opacity duration-500 max-lg:hidden",
          moreOpen ? "opacity-100" : "opacity-0",
        )}
      />

      {/* The bar: full width at the top of the page, a floating glass capsule once you scroll */}
      <div
        ref={shellRef}
        className={cn(
          "header-shell relative mx-auto motion-safe:animate-[header-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both] transition-[max-width,height,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          condensed
            ? "h-16 max-w-[calc(var(--container-site)-24px)] rounded-[22px] border border-white/10 bg-ink-2/80 shadow-[0_18px_50px_-20px_rgb(0_0_0/0.65)] backdrop-blur-2xl backdrop-saturate-150"
            : mobileOpen
              ? "h-18 max-w-none border-b border-white/10 bg-ink"
              : "h-18 max-w-none border border-transparent sm:h-20",
        )}
      >
        {/* Glass sheen + brand glow, only on the capsule */}
        <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] transition-opacity duration-500", condensed ? "opacity-100" : "opacity-0")}>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.07),transparent_60%)] [[data-theme=light]_&]:bg-[linear-gradient(180deg,rgb(255_255_255/0.9),rgb(255_255_255/0.4))]" />
          <div className="absolute -left-10 top-1/2 h-24 w-56 -translate-y-1/2 rounded-full bg-orange-500/15 blur-3xl" />
          <div className="absolute -right-10 top-1/2 h-24 w-56 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />
          {/* Reading progress */}
          <div className="absolute inset-x-6 bottom-0 h-px bg-white/5">
            <div className="h-full origin-left scale-x-[var(--progress,0)] bg-[linear-gradient(90deg,#ffb547,#fe6b01_45%,#00d4ff)]" />
          </div>
        </div>

        <div className={cn("relative mx-auto flex h-full max-w-site items-center justify-between gap-4 transition-[padding] duration-500", condensed ? "px-3 sm:px-4 lg:px-5" : "px-5 sm:px-8 lg:px-10")}>
          <Logo id="header-logo" compact={condensed} />

          {/* Desktop pill nav + mega menu */}
          <div
            ref={moreRef}
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
            onPointerLeave={(e) => onHover(e, closeMoreSoon)}
            onPointerEnter={(e) => onHover(e, () => clearTimeout(closeTimer.current))}
          >
            {/* Gradient hairline around the pill; it melts into the capsule once condensed */}
            <div
              className={cn(
                "rounded-full p-px transition-[background-color,box-shadow,opacity] duration-500",
                condensed
                  ? "bg-transparent"
                  : "bg-[linear-gradient(110deg,rgb(254_107_1/0.55),rgb(255_255_255/0.1)_30%,rgb(255_255_255/0.1)_70%,rgb(0_150_230/0.6))] shadow-[0_14px_44px_-16px_rgb(0_0_0/0.7)] [[data-theme=light]_&]:shadow-[0_14px_40px_-18px_rgb(10_27_53/0.35)]",
              )}
            >
              <nav
                aria-label="Main"
                onPointerLeave={() => setHoverKey(null)}
                className={cn(
                  "relative flex items-center gap-0 rounded-full p-1 transition-colors xl:gap-0.5 xl:p-1.5 duration-500",
                  condensed ? "bg-transparent" : "bg-ink-2/90 backdrop-blur-xl",
                )}
              >
                {/* Sliding highlight */}
                <span
                  aria-hidden
                  className={cn(
                    "nav-indicator pointer-events-none absolute inset-y-1.5 rounded-full transition-[left,width,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    indicator ? "opacity-100" : "opacity-0",
                  )}
                  style={indicator ? { left: indicator.left, width: indicator.width } : undefined}
                >
                  <span className="absolute bottom-[5px] left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-gradient-orange" />
                </span>

                {navigation.primary.map((item) =>
                  item.href === navigation.servicesHref ? (
                    <MenuButton
                      key={item.href}
                      ref={setItemRef(item.href)}
                      id="services"
                      label={item.label}
                      open={menu === "services"}
                      active={servicesActive}
                      onToggle={toggleMenu}
                      onHover={(e) => {
                        setHoverKey(item.href);
                        onHover(e, () => openMenu("services"));
                      }}
                    />
                  ) : (
                    <PillLink
                      key={item.href}
                      ref={setItemRef(item.href)}
                      href={item.href}
                      active={isActive(item.href)}
                      onPointerEnter={(e) => {
                        setHoverKey(item.href);
                        onHover(e, () => setMenu(null));
                      }}
                    >
                      {item.label}
                    </PillLink>
                  ),
                )}
                <MenuButton
                  ref={setItemRef("more")}
                  id="more"
                  label="More"
                  open={menu === "more"}
                  active={moreActive}
                  onToggle={toggleMenu}
                  onHover={(e) => {
                    setHoverKey("more");
                    onHover(e, () => openMenu("more"));
                  }}
                />
              </nav>
            </div>

            <ServicesMenu open={menu === "services"} isActive={isActive} />
            <MegaMenu open={menu === "more"} isActive={isActive} />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <a
              href={phoneHref}
              className="hidden size-10 items-center justify-center rounded-full border border-white/12 text-white/80 transition-colors hover:border-orange-500/50 hover:text-orange-400 xl:inline-flex"
              aria-label={`Call ${site.phone}`}
              title={`Call ${site.phone}`}
            >
              <Phone className="size-4" />
            </a>
            <ThemeToggle />
            <Link
              href="/contact"
              data-magnetic="0.2"
              className="cta-shine group relative hidden h-11 items-center gap-2 overflow-hidden rounded-full bg-gradient-orange pl-5 pr-1.5 text-sm font-semibold text-snow shadow-[0_10px_30px_-10px_rgb(253_77_0/0.85)] transition-shadow duration-300 hover:shadow-[0_14px_40px_-8px_rgb(253_77_0/0.95)] sm:inline-flex"
            >
              <span className="relative">Let&apos;s talk</span>
              <span className="relative inline-flex size-8 items-center justify-center rounded-full bg-snow/20 ring-1 ring-snow/30 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
            <button
              type="button"
              className="relative inline-flex size-10 items-center justify-center rounded-full border border-white/12 sm:size-11 bg-white/[0.04] text-white transition-colors hover:border-orange-500/50 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span aria-hidden className="relative block h-3.5 w-5">
                <span className={cn("absolute left-0 h-0.5 rounded-full bg-current transition-all duration-400", mobileOpen ? "top-1.5 w-5 rotate-45" : "top-0 w-5")} />
                <span className={cn("absolute left-0 top-1.5 h-0.5 rounded-full bg-current transition-all duration-300", mobileOpen ? "w-0 opacity-0" : "w-3.5 opacity-100")} />
                <span className={cn("absolute left-0 h-0.5 rounded-full bg-current transition-all duration-400", mobileOpen ? "top-1.5 w-5 -rotate-45" : "top-3 w-5")} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} isActive={isActive} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
};

type MenuId = "services" | "more";

const MenuButton = ({
  ref,
  id,
  label,
  open,
  active,
  onToggle,
  onHover,
}: {
  ref?: React.Ref<HTMLButtonElement>;
  id: MenuId;
  label: string;
  open: boolean;
  active: boolean;
  onToggle: (id: MenuId) => void;
  onHover: (e: React.PointerEvent) => void;
}) => (
  <button
    ref={ref}
    type="button"
    aria-expanded={open}
    aria-controls={`${id}-menu`}
    aria-haspopup="true"
    onClick={() => onToggle(id)}
    onPointerEnter={onHover}
    className={cn(
      "relative z-10 flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[15px] font-medium xl:px-[18px] xl:text-base transition-colors duration-300 hover:text-white",
      open || active ? "text-white" : "text-white/75",
    )}
  >
    {label}
    <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180 text-orange-400")} />
  </button>
);

const PillLink = ({
  ref,
  href,
  active,
  children,
  onPointerEnter,
}: {
  ref?: React.Ref<HTMLAnchorElement>;
  href: string;
  active: boolean;
  children: React.ReactNode;
  onPointerEnter?: (e: React.PointerEvent) => void;
}) => (
  <Link
    ref={ref}
    href={href}
    onPointerEnter={onPointerEnter}
    aria-current={active ? "page" : undefined}
    className={cn(
      "relative z-10 rounded-full px-3 py-2.5 text-[15px] font-medium xl:px-[18px] xl:text-base transition-colors duration-300 hover:text-white",
      active ? "text-white" : "text-white/75",
    )}
  >
    {children}
  </Link>
);

/** Glassy panel shell shared by the Services and More menus. */
const MenuPanel = ({ id, open, width, children }: { id: string; open: boolean; width: string; children: React.ReactNode }) => (
  <div
    id={id}
    className={cn(
      "absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-[opacity,transform,visibility] duration-400 ease-out",
      width,
      open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
    )}
  >
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/80 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.75)] backdrop-blur-2xl">
      {/* Brand glows + soft sheen, like light on glass */}
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-orange-600/15 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-blue-600/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_255_255/0.06),transparent_45%)]" />
      {children}
    </div>
  </div>
);

const GroupTitle = ({ title, href }: { title: string; href?: string }) => {
  const inner = (
    <>
      <span aria-hidden className="h-4 w-1 rounded-full bg-gradient-orange" />
      {title}
    </>
  );
  const cls = "flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-white";
  return href ? (
    <Link href={href} className={cn(cls, "w-fit transition-colors hover:text-orange-400")}>
      {inner}
    </Link>
  ) : (
    <p className={cls}>{inner}</p>
  );
};

const MenuLink = ({ link, active, small }: { link: { label: string; href: string }; active: boolean; small?: boolean }) => (
  <Link
    href={link.href}
    aria-current={active ? "page" : undefined}
    className={cn(
      "group/link inline-flex items-center gap-1.5 capitalize transition-colors",
      small ? "text-[15px]" : "text-base",
      active ? "text-orange-400" : "text-white/70 hover:text-white",
    )}
  >
    {link.label}
    <ArrowUpRight className="size-3.5 -translate-x-1 text-orange-400 opacity-0 transition-[opacity,transform] duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100" />
  </Link>
);

const stagger = (open: boolean, i: number) => ({
  className: cn("transition-[opacity,transform] duration-500 ease-out", open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"),
  style: { transitionDelay: open ? `${60 + i * 40}ms` : "0ms" },
});

/** Services mega menu: Websites | Software (three columns) | Other services. */
const ServicesMenu = ({ open, isActive }: { open: boolean; isActive: (href: string) => boolean }) => (
  <MenuPanel id="services-menu" open={open} width="w-[min(1180px,calc(100vw-48px))]">
    <div className="relative grid grid-cols-[0.75fr_3fr_1fr] gap-x-8 px-10 pt-10 pb-8 xl:px-12">
      {navigation.services.map((group, gi) => {
        const { className, style } = stagger(open, gi);
        const wide = "wide" in group && group.wide;
        return (
          <div key={group.title} className={cn(className, gi > 0 && "border-l border-white/10 pl-8")} style={style}>
            <GroupTitle title={group.title} href={group.href} />
            <ul className={cn("mt-6", wide ? "grid grid-cols-3 gap-x-5 gap-y-3.5" : "space-y-3.5")}>
              {group.links.map((link) => (
                <li key={link.href}>
                  <MenuLink link={link} active={isActive(link.href)} small />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
    <div className="relative flex items-center justify-between gap-6 border-t border-white/10 px-10 py-5 xl:px-12">
      <p className="text-sm text-white/60">Every plan is quoted for your business. No hidden extras.</p>
      <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 hover:text-orange-300">
        Explore all services <ArrowUpRight className="size-4" />
      </Link>
    </div>
  </MenuPanel>
);

/** "More" mega menu: four link groups and a promo card spanning two cells, in a 3 x 2 grid. */
const MegaMenu = ({ open, isActive }: { open: boolean; isActive: (href: string) => boolean }) => (
  <MenuPanel id="more-menu" open={open} width="w-[min(980px,calc(100vw-48px))]">
    <div className="relative grid grid-cols-3 gap-x-10 gap-y-12 px-10 py-10 xl:px-12">
      {navigation.more.map((group, gi) => {
        const { className, style } = stagger(open, gi);
        return (
          <div key={group.title} className={className} style={style}>
            <GroupTitle title={group.title} />
            <ul className="mt-6 space-y-4">
              {group.links.map((link) => (
                <li key={link.href}>
                  <MenuLink link={link} active={isActive(link.href)} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      <Link
        href="/services#software"
        data-tone="keep"
        style={stagger(open, navigation.more.length).style}
        className={cn(
          stagger(open, navigation.more.length).className,
          "group/promo relative col-span-2 flex flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#003a80_0%,#0b1220_55%,#7a1f00_100%)] p-6 text-white ring-1 ring-white/10",
        )}
      >
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-orange-500/40 blur-[50px]" />
        <span className="relative text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">Business software</span>
        <span className="relative mt-3 max-w-md text-xl leading-snug font-semibold">ERP, HR, POS, hotel, hospital, school and more.</span>
        <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 group-hover/promo:text-white">
          Explore software <ArrowUpRight className="size-4 transition-transform group-hover/promo:rotate-45" />
        </span>
      </Link>
    </div>
  </MenuPanel>
);

/** Full-screen menu below lg: the three main links, then each mega menu group as an accordion. */
const MobileMenu = ({ open, isActive, onNavigate }: { open: boolean; isActive: (href: string) => boolean; onNavigate: () => void }) => (
  <div
    id="mobile-menu"
    data-lenis-prevent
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
        {[...navigation.services, ...navigation.more].map((group) => (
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
                    className={cn("text-base capitalize", isActive(link.href) ? "text-orange-400" : "text-white/70")}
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
