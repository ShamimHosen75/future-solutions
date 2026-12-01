"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 2600;

/**
 * Cycles through words in place: the current word slides up and out while the next one rises in.
 * Screen readers get the full list once. Under reduced motion the first word simply stays.
 */
export const WordRotator = ({ words, className }: { words: readonly string[]; className?: string }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % words.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className={cn("relative inline-grid justify-items-center overflow-hidden pb-[0.12em] align-top", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden
          className={cn(
            "text-gradient-brand col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            i === index ? "translate-y-0 opacity-100" : i === (index - 1 + words.length) % words.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0",
          )}
        >
          {word}
        </span>
      ))}
    </span>
  );
};
