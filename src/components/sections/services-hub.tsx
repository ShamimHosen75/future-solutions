"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { servicesHub } from "@/content/home";
import { getService, serviceHref, type Service } from "@/content/services";
import { Container } from "@/components/ui/primitives";
import { LogoMark } from "@/components/ui/logo-mark";
import { NamedIcon } from "@/components/ui/icon-map";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type Side = "left" | "right";
type Connector = { d: string; side: Side };

/** Card slots on desktop: two on the left, two on the right of the logo. */
const SLOTS: { side: Side; className: string }[] = [
  { side: "left", className: "lg:left-0 lg:top-[18%]" },
  { side: "left", className: "lg:left-0 lg:top-[82%]" },
  { side: "right", className: "lg:right-0 lg:top-[18%]" },
  { side: "right", className: "lg:right-0 lg:top-[82%]" },
];

const CORNER = 18;

/**
 * Rounded elbow from the logo tile to a card: out horizontally to the midpoint,
 * along vertically to the card's row, then in to the card's edge.
 */
const elbowPath = (sx: number, sy: number, ex: number, ey: number) => {
  const dir = Math.sign(ex - sx);
  const mx = (sx + ex) / 2;
  const vy = Math.sign(ey - sy);
  if (vy === 0) return `M${sx} ${sy}H${ex}`;
  const r = Math.min(CORNER, Math.abs(ey - sy) / 2, Math.abs(mx - sx));
  return [
    `M${sx} ${sy}`,
    `H${mx - dir * r}`,
    `Q${mx} ${sy} ${mx} ${sy + vy * r}`,
    `V${ey - vy * r}`,
    `Q${mx} ${ey} ${mx + dir * r} ${ey}`,
    `H${ex}`,
  ].join("");
};

/**
 * "One partner" hub: the logo in a glowing tile, with connector lines branching out to four services.
 * Lines draw in when the section scrolls into view, then light pulses travel from the logo to each card.
 * Under prefers-reduced-motion everything is shown at once, without pulses.
 */
export const ServicesHub = () => {
  const items = servicesHub.slugs.map(getService).filter((s): s is Service => Boolean(s));
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [connectors, setConnectors] = useState<Connector[]>([]);
  const [active, setActive] = useState(false);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const tile = tileRef.current;
    if (!stage || !tile) return;
    const box = stage.getBoundingClientRect();
    const t = tile.getBoundingClientRect();
    const cy = t.top + t.height / 2 - box.top;
    const next: Connector[] = [];
    cardRefs.current.forEach((card, i) => {
      const side = SLOTS[i]?.side;
      if (!card || !side) return;
      const c = card.getBoundingClientRect();
      const ey = c.top + c.height / 2 - box.top;
      const sx = side === "left" ? t.left - box.left : t.right - box.left;
      const ex = side === "left" ? c.right - box.left : c.left - box.left;
      next.push({ d: elbowPath(sx, cy, ex, ey), side });
    });
    setSize({ w: box.width, h: box.height });
    setConnectors(next);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const reveal = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        reveal.disconnect();
      },
      { threshold: 0.35 },
    );
    reveal.observe(stage);
    return () => {
      resize.disconnect();
      reveal.disconnect();
    };
  }, [measure]);

  return (
    <section id="services-hub" data-tone="dark" className="relative overflow-hidden bg-ink-veil py-20 text-white sm:py-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 data-reveal className="text-balance text-[1.4rem] leading-[1.3] font-medium tracking-[-0.02em] sm:text-4xl sm:leading-[1.2]">
            <span className="text-gradient-brand">{servicesHub.lead}</span> <span className="text-white/90">{servicesHub.text}</span>
          </h2>
          <p data-reveal className="mt-6 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur sm:text-sm">
            {servicesHub.tagline}
          </p>
        </div>

        <div ref={stageRef} data-active={active} className="services-hub relative mx-auto mt-14 max-w-6xl lg:mt-20 lg:h-[26rem]">
          {/* Desktop connectors, measured from the real tile and card positions */}
          {size.w > 0 ? (
            <svg aria-hidden width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} className="pointer-events-none absolute inset-0 hidden overflow-visible lg:block">
              {connectors.map((c, i) => (
                <g key={i} data-side={c.side} style={{ ["--i" as string]: i }}>
                  <path d={c.d} pathLength={1} className="hub-line" />
                  <path d={c.d} pathLength={1} className="hub-pulse" />
                </g>
              ))}
            </svg>
          ) : null}

          {/* Mobile spine behind the stacked cards */}
          <span aria-hidden className="hub-spine absolute left-1/2 top-16 bottom-6 w-px -translate-x-1/2 lg:hidden" />

          <div className="relative flex justify-center lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <span aria-hidden className="hub-glow pointer-events-none absolute left-1/2 top-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <div ref={tileRef} className="hub-tile relative flex size-28 items-center justify-center rounded-[1.6rem] border border-white/15 bg-[linear-gradient(160deg,#1a2338,#070b14)] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.08)] sm:size-32">
              <span className="flex size-[4.5rem] items-center justify-center rounded-full bg-white/[0.04] ring-1 ring-white/10 sm:size-20">
                <LogoMark id="hub-logo" title="Future Solutions IT" className="h-11 w-auto sm:h-12" />
              </span>
            </div>
          </div>

          <ul className="relative mt-12 grid gap-4 sm:mx-auto sm:max-w-xl sm:grid-cols-2 lg:static lg:mt-0 lg:max-w-none lg:block">
            {items.map((service, i) => {
              const slot = SLOTS[i];
              if (!slot) return null;
              return (
                <li key={service.slug} data-side={slot.side} style={{ ["--i" as string]: i }} className={cn("hub-card lg:absolute lg:w-60 lg:-translate-y-1/2 xl:w-64", slot.className)}>
                  <Link
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    href={serviceHref(service.slug)}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-2xl border border-white/10 bg-[linear-gradient(160deg,rgb(17_26_46/0.95),rgb(7_11_20/0.95))] px-4 py-3.5 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.9)] transition-colors duration-300",
                      slot.side === "left" ? "hover:border-orange-400/50" : "hover:border-blue-400/50",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl ring-1",
                        slot.side === "left" ? "bg-orange-500/10 text-orange-400 ring-orange-400/25" : "bg-blue-500/10 text-blue-400 ring-blue-400/25",
                      )}
                    >
                      <NamedIcon name={service.icon} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{service.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-white/55">{service.tags.slice(0, 2).join(" · ")}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    {/* Short lead-out line towards the page edge, as in the reference */}
                    <span aria-hidden className={cn("hub-stub absolute top-1/2 hidden h-px w-16 lg:block xl:w-24", slot.side === "left" ? "right-full" : "left-full")} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 text-center lg:mt-16">
          <Link href={servicesHub.cta.href} className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white">
            {servicesHub.cta.label}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
};
