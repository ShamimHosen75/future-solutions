"use client";

import { Play } from "@/components/ui/icons";
import { SHOWREEL_OPEN_EVENT } from "./showreel";

/** Ring-framed play button: a slowly turning gradient ring and a soft pulse. Opens the showreel player. */
export const HeroPlay = ({ label }: { label: string }) => (
  <button
    type="button"
    onClick={() => window.dispatchEvent(new Event(SHOWREEL_OPEN_EVENT))}
    aria-label={label}
    className="group relative flex size-28 shrink-0 items-center justify-center rounded-full sm:size-32"
  >
    <span aria-hidden className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#fd4d00,#ffb547,#00d4ff,#006bc8,#fd4d00)] p-[3px] motion-safe:animate-[spin_8s_linear_infinite]">
      <span className="block size-full rounded-full bg-ink" />
    </span>
    <span aria-hidden className="absolute inset-3 rounded-full bg-orange-500/25 motion-safe:animate-ping [animation-duration:2.6s]" />
    <span className="relative flex size-20 items-center justify-center rounded-full bg-ink text-white ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-110 sm:size-22">
      <Play className="ml-1 size-6" />
    </span>
  </button>
);
