"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/ui/logo-mark";

/**
 * The logo mark, floating and tilting toward the pointer.
 * The mark itself is a crisp vector; the soft glow sits on a separate layer behind it.
 * Sits at the bottom of the hero and is cropped by the section edge, like the reference.
 */
type FloatingCard = { label: string; value: string; note: string };

/** Glass stat card that floats beside the logo. Hidden on small screens to keep the hero calm. */
const GlassCard = ({ card, side }: { card: FloatingCard; side: "left" | "right" }) => (
  <div
    aria-hidden
    className={
      side === "left"
        ? "absolute -left-24 top-[28%] hidden w-44 rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-left shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md md:block lg:-left-36 motion-safe:animate-[float_6s_ease-in-out_infinite]"
        : "absolute -right-24 top-[52%] hidden w-44 rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-left shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md md:block lg:-right-36 motion-safe:animate-[float_7s_ease-in-out_1.2s_infinite]"
    }
  >
    <p className="text-[11px] uppercase tracking-wider text-white/60">{card.label}</p>
    <p className={side === "left" ? "mt-1 text-2xl font-semibold text-orange-400" : "mt-1 text-2xl font-semibold text-blue-400"}>{card.value}</p>
    {side === "left" ? (
      <svg viewBox="0 0 120 32" className="mt-2 h-8 w-full" aria-hidden>
        <path d="M2 28 C 30 26, 40 20, 58 18 S 90 8, 118 4" fill="none" stroke="#fe6b01" strokeWidth="2.5" strokeLinecap="round" className="[stroke-dasharray:1600] motion-safe:animate-[dash_3s_ease-out_1s_both]" />
      </svg>
    ) : (
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <span className="block h-full w-full origin-left rounded-full bg-gradient-blue motion-safe:animate-[progress_2.4s_ease-out_1s_both]" />
      </div>
    )}
    <p className="mt-2 text-xs text-white/55">{card.note}</p>
  </div>
);

export const HeroVisual = ({ cards = [] }: { cards?: readonly FloatingCard[] }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) translate3d(${x * 16}px, ${y * 10}px, 0)`;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div data-hero-logo className="relative mx-auto -mb-16 w-[min(70vw,400px)] pt-6 sm:-mb-24">
      <div aria-hidden className="absolute inset-[8%] rounded-full bg-[conic-gradient(from_200deg,#fd4d00,#ffb547,#00d4ff,#006bc8,#fd4d00)] opacity-45 blur-[90px] motion-safe:animate-[spin_18s_linear_infinite]" />
      {cards[0] ? <GlassCard card={cards[0]} side="left" /> : null}
      {cards[1] ? <GlassCard card={cards[1]} side="right" /> : null}
      <div ref={ref} className="relative transition-transform duration-700 ease-out will-change-transform">
        <div className="motion-safe:animate-[float_7s_ease-in-out_infinite]">
          <LogoMark
            id="hero-logo"
            title="Future Solutions IT logo"
            className="h-auto w-full drop-shadow-[0_24px_48px_rgb(253_77_0/0.35)]"
          />
        </div>
      </div>
    </div>
  );
};
