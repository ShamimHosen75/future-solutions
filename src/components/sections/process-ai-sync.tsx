"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Wires the How we work section (.hww) together:
 * - the AI principle row (`[data-principle]`) that belongs to the step on screen gets `data-on`
 * - the blue comet (`[data-hww-comet]`) rides down the AI rail with the scroll
 * Renders nothing visible. The comet is skipped under prefers-reduced-motion; the row sync is not motion, so it stays.
 */
export const ProcessAiSync = () => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>(".hww");
    if (!root) return;

    const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-principle]"));
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step][data-principle-ref]"));
    const light = (principle: string | undefined) =>
      rows.forEach((row) => row.toggleAttribute("data-on", row.dataset.principle === principle));

    const ctx = gsap.context(() => {
      steps.forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => {
            if (self.isActive) light(step.dataset.principleRef);
          },
        });
      });

      const comet = root.querySelector<HTMLElement>("[data-hww-comet]");
      const rail = root.querySelector<HTMLElement>("[data-hww-rail]");
      if (!comet || !rail || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.set(comet, { xPercent: -50, yPercent: -50 });
      gsap.fromTo(
        comet,
        { y: 0 },
        {
          y: () => rail.offsetHeight,
          ease: "none",
          scrollTrigger: { trigger: rail.parentElement ?? rail, start: "top 60%", end: "bottom 60%", scrub: 0.4, invalidateOnRefresh: true },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return <span ref={ref} hidden />;
};
