"use client";

import { cn } from "@/lib/cn";
import { setTheme, useTheme } from "@/lib/theme";
import { Moon, Sun } from "./icons";

/**
 * Sun/moon switch in the header: a small track with a knob that slides to the active theme.
 * The knob carries the active theme's icon; the other icon sits faintly in the track.
 */
export const ThemeToggle = ({ className }: { className?: string }) => {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const light = theme === "light";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "group relative inline-flex h-9 w-[66px] sm:h-10 sm:w-[74px] shrink-0 items-center rounded-full border border-white/12 bg-white/[0.04] p-1 transition-colors hover:border-orange-500/50",
        className,
      )}
    >
      {/* Track icons */}
      <Moon aria-hidden className="absolute left-[10px] size-4 sm:left-[11px] text-white/45 transition-opacity duration-300 group-hover:text-white/70" />
      <Sun aria-hidden className="absolute right-[10px] size-4 sm:right-[11px] text-white/45 transition-opacity duration-300 group-hover:text-white/70" />
      {/* Knob */}
      <span
        aria-hidden
        className={cn(
          "relative z-10 inline-flex size-7 items-center sm:size-8 justify-center rounded-full text-snow shadow-[0_6px_16px_-6px_rgb(253_77_0/0.8)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          light ? "translate-x-[30px] bg-gradient-orange sm:translate-x-[34px]" : "translate-x-0 bg-gradient-blue shadow-[0_6px_16px_-6px_rgb(0_107_200/0.9)]",
        )}
      >
        <Sun className={cn("absolute size-4 transition-[transform,opacity] duration-500", light ? "rotate-0 opacity-100" : "-rotate-90 scale-50 opacity-0")} />
        <Moon className={cn("absolute size-4 transition-[transform,opacity] duration-500", light ? "rotate-90 scale-50 opacity-0" : "rotate-0 opacity-100")} />
      </span>
    </button>
  );
};
