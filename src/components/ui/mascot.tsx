"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const ROBOTS = {
  wave: { src: "/mascot/robot-wave.webp", width: 466, height: 600 },
  love: { src: "/mascot/robot-love.webp", width: 419, height: 530 },
  idea: { src: "/mascot/robot-idea.webp", width: 344, height: 433 },
} as const;

type MascotProps = {
  robot: keyof typeof ROBOTS;
  /** The side it slides in from. */
  side: "left" | "right";
  /** Position and size (the wrapper is absolutely positioned by the caller, or left in flow). */
  className?: string;
};

/**
 * Decorative robot mascot. It slides in from its side when it scrolls into view (and back out when it leaves),
 * then floats with a gentle left-right sway while a soft shadow follows it on the "floor".
 * Purely decorative: hidden from assistive tech and never catches clicks.
 * Under prefers-reduced-motion it simply sits still (see .mascot rules in globals.css).
 */
export const Mascot = ({ robot, side, className }: MascotProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const { src, width, height } = ROBOTS[robot];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.25,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden data-side={side} data-in={inView} className={cn("mascot pointer-events-none select-none", className)}>
      <div className="mascot-enter">
        <div className="mascot-sway">
          <Image src={src} alt="" width={width} height={height} sizes="220px" className="h-auto w-full" draggable={false} />
        </div>
        <span className="mascot-shadow" />
      </div>
    </div>
  );
};
