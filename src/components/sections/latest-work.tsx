"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import gsap from "gsap";
import { latestWork } from "@/content/home";
import type { MockTheme } from "@/components/ui/mock-visual";
import { MockVisual } from "@/components/ui/mock-visual";
import { Button, Container, Section } from "@/components/ui/primitives";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Wheel geometry. `radius` is the distance from a card's top edge to the wheel's centre, far below the section. */
type Geometry = { width: number; height: number; radius: number; step: number; peek: number };

const DESKTOP: Geometry = { width: 430, height: 560, radius: 1250, step: 29, peek: 130 };
const MOBILE: Geometry = { width: 268, height: 390, radius: 760, step: 30, peek: 90 };

/** Brand gradients for each card, keyed by the case study's theme. */
const cardSkins: Record<MockTheme, { background: string; dark: boolean }> = {
  orange: { background: "linear-gradient(155deg,#ffb547 0%,#fe6b01 55%,#fd4d00 100%)", dark: false },
  blue: { background: "linear-gradient(155deg,#5be3ff 0%,#00a8f0 45%,#006bc8 100%)", dark: false },
  night: { background: "linear-gradient(160deg,#006bc8 0%,#003a80 50%,#04070d 100%)", dark: false },
  sand: { background: "linear-gradient(160deg,#fff4e3 0%,#ffd7a3 55%,#ffb547 100%)", dark: true },
  cyan: { background: "linear-gradient(160deg,#eefcff 0%,#a8ecff 50%,#00d4ff 100%)", dark: true },
  ember: { background: "linear-gradient(150deg,#ff8a1f 0%,#fd4d00 45%,#003a80 100%)", dark: false },
};

const wrap = (value: number, count: number) => {
  const d = ((value % count) + count) % count;
  return d > count / 2 ? d - count : d;
};

const mod = (value: number, count: number) => ((Math.round(value) % count) + count) % count;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * "Latest work" drag wheel. Project cards sit on a huge circle whose centre is far below the section, so the middle
 * card stands upright and its neighbours tilt away to each side. Drag anywhere on the wheel (or use the arrows) to spin it;
 * it snaps to the nearest card and loops forever. A round "Drag" cursor follows the pointer on desktop.
 * When the wheel scrolls into view the cards fan out from the centre.
 */
export const LatestWork = () => {
  const projects = latestWork.projects;
  const count = projects.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [geo, setGeo] = useState<Geometry>(DESKTOP);
  const [active, setActive] = useState(0);

  const motion = useRef({ offset: 0, spread: 0 });
  const geoRef = useRef(geo);
  const tween = useRef<gsap.core.Tween | null>(null);
  const drag = useRef({ down: false, startX: 0, startOffset: 0, lastX: 0, lastT: 0, velocity: 0, moved: 0 });
  const suppressClick = useRef(false);

  const render = useCallback(() => {
    const { offset, spread } = motion.current;
    const { step } = geoRef.current;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const d = wrap(i - offset, count);
      const visible = Math.abs(d) < 2.6;
      card.style.transform = `rotate(${d * step * spread}deg)`;
      card.style.visibility = visible ? "visible" : "hidden";
      card.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
    });
    if (ringRef.current) ringRef.current.style.transform = `rotate(${-offset * step * spread * 0.5}deg)`;
  }, [count]);

  const settle = useCallback(() => setActive(mod(motion.current.offset, count)), [count]);

  const goTo = useCallback(
    (target: number) => {
      tween.current?.kill();
      if (prefersReducedMotion()) {
        motion.current.offset = target;
        render();
        settle();
        return;
      }
      tween.current = gsap.to(motion.current, {
        offset: target,
        duration: 0.9,
        ease: "power3.out",
        onUpdate: render,
        onComplete: settle,
      });
    },
    [render, settle],
  );

  /** Pick the wheel size for the viewport. */
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => {
      const next = query.matches ? DESKTOP : MOBILE;
      geoRef.current = next;
      setGeo(next);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(render, [geo, render]);

  /** Fan the cards out from the centre the first time the wheel scrolls into view. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (prefersReducedMotion()) {
      motion.current.spread = 1;
      render();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        gsap.to(motion.current, { spread: 1, duration: 1.4, ease: "expo.out", onUpdate: render });
      },
      { threshold: 0.25 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [render]);

  const moveCursor = (e: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const cursor = cursorRef.current;
    if (!stage || !cursor) return;
    const box = stage.getBoundingClientRect();
    cursor.style.transform = `translate3d(${e.clientX - box.left}px, ${e.clientY - box.top}px, 0)`;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    tween.current?.kill();
    drag.current = {
      down: true,
      startX: e.clientX,
      startOffset: motion.current.offset,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
      moved: 0,
    };
    stageRef.current?.setAttribute("data-dragging", "");
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    moveCursor(e);
    const state = drag.current;
    if (!state.down) return;
    const { radius, step } = geoRef.current;
    const pxPerCard = (radius * step * Math.PI) / 180;
    const dx = e.clientX - state.startX;
    state.moved = Math.max(state.moved, Math.abs(dx));
    if (state.moved > 6 && !stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current?.setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    const dt = Math.max(now - state.lastT, 1);
    state.velocity = ((e.clientX - state.lastX) / dt) * 1000 / pxPerCard;
    state.lastX = e.clientX;
    state.lastT = now;
    motion.current.offset = state.startOffset - dx / pxPerCard;
    render();
  };

  const onPointerUp = () => {
    const state = drag.current;
    if (!state.down) return;
    state.down = false;
    stageRef.current?.removeAttribute("data-dragging");
    if (state.moved <= 6) return;
    suppressClick.current = true;
    window.setTimeout(() => (suppressClick.current = false), 0);
    const fling = Math.max(-2, Math.min(2, state.velocity * 0.18));
    goTo(Math.round(motion.current.offset - fling));
  };

  /** A side card turns to the centre on click; the centre card opens its case study. */
  const onCardClick = (e: MouseEvent<HTMLAnchorElement>, index: number) => {
    if (suppressClick.current) {
      e.preventDefault();
      return;
    }
    const d = wrap(index - motion.current.offset, count);
    if (Math.abs(d) > 0.5) {
      e.preventDefault();
      goTo(motion.current.offset + Math.round(d));
    }
  };

  const ringRadius = geo.radius - geo.height * 0.42;
  const stageHeight = geo.height + geo.peek;
  /** Fully visible down to the bottom of the centre card, then fades to transparent. */
  const fadeMask = `linear-gradient(to bottom, black ${geo.height + 6}px, transparent ${stageHeight}px)`;

  return (
    <Section id="latest-work" tone="light" className="overflow-hidden pb-10 sm:pb-14">
      <Container className="text-center">
        <h2 className="mx-auto max-w-3xl text-[1.9rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.4rem]">
          <span data-reveal className="block">{latestWork.titleLines[0]}</span>
          <span data-reveal className="block text-gradient-brand">{latestWork.titleLines[1]}</span>
        </h2>
        <p data-reveal className="capitalize mx-auto mt-6 max-w-xl text-base text-pretty text-muted sm:text-lg">
          {latestWork.intro}
        </p>
      </Container>

      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Recent projects"
        className="work-wheel relative mt-12 overflow-hidden select-none sm:mt-16"
        style={{
          height: stageHeight,
          touchAction: "pan-y",
          // Cards fade out into the section background instead of ending on a hard edge.
          maskImage: fadeMask,
          WebkitMaskImage: fadeMask,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") goTo(Math.round(motion.current.offset) - 1);
          if (e.key === "ArrowRight") goTo(Math.round(motion.current.offset) + 1);
        }}
      >
        {/* Dotted dial that turns with the wheel, behind the cards. */}
        <svg
          ref={ringRef}
          aria-hidden
          className="pointer-events-none absolute left-1/2 text-ink/30"
          width={ringRadius * 2}
          height={ringRadius * 2}
          viewBox={`0 0 ${ringRadius * 2} ${ringRadius * 2}`}
          style={{ top: geo.radius - ringRadius, marginLeft: -ringRadius, transformOrigin: "50% 50%" }}
        >
          <circle
            cx={ringRadius}
            cy={ringRadius}
            r={ringRadius - 8}
            fill="none"
            stroke="currentColor"
            strokeWidth={14}
            strokeDasharray="1.5 15"
          />
        </svg>

        <ul className="absolute inset-x-0 top-0">
          {projects.map((project, i) => {
            const skin = cardSkins[project.theme];
            const isActive = i === active;
            return (
              <li
                key={project.slug}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${project.title}`}
                aria-hidden={!isActive}
                className="absolute left-1/2 top-0 will-change-transform"
                style={{
                  width: geo.width,
                  height: geo.height,
                  marginLeft: -geo.width / 2,
                  transformOrigin: `50% ${geo.radius}px`,
                }}
              >
                <Link
                  href={project.href}
                  data-tone="keep"
                  draggable={false}
                  tabIndex={isActive ? 0 : -1}
                  onClick={(e) => onCardClick(e, i)}
                  className={cn(
                    "group relative flex h-full flex-col items-center overflow-hidden rounded-[1.75rem] px-6 pt-7 text-center sm:rounded-[2rem] sm:px-9 sm:pt-9",
                    skin.dark ? "text-ink" : "text-white",
                  )}
                  style={{ background: skin.background }}
                >
                  <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_55%_at_30%_0%,rgb(255_255_255/0.35),transparent_70%)]" />
                  <span className="relative flex items-center gap-1.5">
                    <span className="flex h-7 w-10 items-center justify-center rounded-full bg-orange-600 text-snow shadow-[0_6px_16px_-6px_rgb(253_77_0/0.9)] sm:h-8 sm:w-11">
                      <LiveIcon className="size-4" />
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink sm:px-3.5 sm:text-sm">{project.category}</span>
                  </span>
                  <h3 className="relative mt-4 text-[1.6rem] leading-tight font-semibold tracking-tight sm:mt-5 sm:text-[2.1rem]">{project.title}</h3>
                  <p className={cn("relative mt-2.5 max-w-[22rem] text-[13px] leading-relaxed sm:text-[15px]", skin.dark ? "text-ink/70" : "text-white/85")}>
                    {project.summary}. Designed, built and launched by our team.
                  </p>
                  <div className="relative mt-auto h-[58%] w-[118%]">
                    <MockVisual bare theme={project.theme} device={project.device} className="absolute inset-0 h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/55 via-white/15 to-transparent backdrop-blur-[1.5px] [mask-image:linear-gradient(to_top,black_40%,transparent)]" />
                  <span className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-ink shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5 sm:bottom-7">
                    {latestWork.cardCta}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Custom "Drag" cursor (fine pointers only, see .work-wheel in globals.css). */}
        <div ref={cursorRef} aria-hidden className="work-wheel-cursor pointer-events-none absolute left-0 top-0 z-[200]">
          <span className="work-wheel-cursor-inner flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-ink" />
            <span className="flex size-16 items-center justify-center rounded-full bg-ink text-[11px] font-semibold tracking-wider text-white uppercase">
              Drag
            </span>
            <span className="size-1.5 rounded-full bg-ink" />
          </span>
        </div>
      </div>

      <Container className="mt-2 flex flex-wrap items-center justify-center gap-4 sm:mt-4">
        <button
          type="button"
          onClick={() => goTo(Math.round(motion.current.offset) - 1)}
          className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-ink hover:text-white"
          aria-label="Previous project"
        >
          <ArrowLeft className="size-4" />
        </button>
        <p className="min-w-16 text-sm font-medium tabular-nums text-muted" aria-live="polite">
          <span className="text-ink">{String(active + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => goTo(Math.round(motion.current.offset) + 1)}
          className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-ink hover:text-white"
          aria-label="Next project"
        >
          <ArrowRight className="size-4" />
        </button>
        <div className="flex w-full justify-center sm:ml-2 sm:w-auto">
          <Button href={latestWork.cta.href} variant="dark" className="whitespace-nowrap">
            {latestWork.cta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
};

const LiveIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    <path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
  </svg>
);
