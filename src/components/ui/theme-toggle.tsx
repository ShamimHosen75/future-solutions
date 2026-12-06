"use client";

import { cn } from "@/lib/cn";
import { setTheme, useTheme } from "@/lib/theme";
import { Moon, Sun } from "./icons";

/** Sun/moon switch in the header. Shows the icon of the theme it switches to. */
export const ThemeToggle = ({ className }: { className?: string }) => {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "group relative inline-flex size-11 items-center justify-center overflow-hidden rounded-full border border-white/15 text-white transition-colors hover:border-orange-500/60 hover:text-orange-400",
        className,
      )}
    >
      <Sun className={cn("absolute size-5 transition-[transform,opacity] duration-500", theme === "dark" ? "rotate-0 opacity-100" : "-rotate-90 scale-50 opacity-0")} />
      <Moon className={cn("absolute size-5 transition-[transform,opacity] duration-500", theme === "light" ? "rotate-0 opacity-100" : "rotate-90 scale-50 opacity-0")} />
    </button>
  );
};
