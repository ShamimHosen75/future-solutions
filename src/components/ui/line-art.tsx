import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Thin line-art illustrations for the footer's "where we are" row, stroked in the brand gradient.
 * Every path uses pathLength=1 so `.line-draw` can draw them in as they scroll into view (see globals.css).
 */
const Frame = ({ id, className, label, children }: { id: string; className?: string; label?: string; children: ReactNode }) => (
  <svg
    viewBox="0 0 120 48"
    fill="none"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("line-draw h-12 w-[120px]", className)}
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
  >
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="var(--color-orange-300)" />
        <stop offset=".5" stopColor="var(--color-orange-600)" />
        <stop offset="1" stopColor="var(--color-blue-400)" />
      </linearGradient>
    </defs>
    <g stroke={`url(#${id})`}>{children}</g>
  </svg>
);

/** Dhaka: a stylised National Parliament House (block forms, round and triangular cut-outs) on its lake. */
export const DhakaLine = ({ className }: { className?: string }) => (
  <Frame id="line-dhaka" className={className} label="Dhaka skyline">
    <path pathLength={1} d="M4 42h112" />
    <path pathLength={1} d="M44 42V9h32v33" />
    <circle pathLength={1} cx="60" cy="22" r="7" />
    <path pathLength={1} d="M53 42l7-9 7 9" />
    <path pathLength={1} d="M26 42V17h18M76 17h18v25" />
    <path pathLength={1} d="M30 42V31a5 5 0 0 1 10 0v11" />
    <path pathLength={1} d="M80 30h10l-5-7z" />
    <path pathLength={1} d="M10 42V26h16M94 26h16v16" />
    <path pathLength={1} d="M14 31h8M14 36h8M98 31h8M98 36h8" />
    <path pathLength={1} d="M20 46h10M40 46h16M64 46h16M90 46h10" />
  </Frame>
);

/** Worldwide: a globe with an orbit and a small satellite. */
export const GlobeLine = ({ className }: { className?: string }) => (
  <Frame id="line-globe" className={className} label="Globe">
    <circle pathLength={1} cx="60" cy="24" r="18" />
    <ellipse pathLength={1} cx="60" cy="24" rx="8" ry="18" />
    <path pathLength={1} d="M42 24h36M45 15h30M45 33h30" />
    <ellipse pathLength={1} cx="60" cy="24" rx="40" ry="9" transform="rotate(-14 60 24)" />
    <circle pathLength={1} cx="97" cy="14" r="2.4" />
    <path pathLength={1} d="M12 40h8M100 40h8M16 36v8M104 36v8" />
  </Frame>
);

/** Talk to us: a chat bubble and a handset with signal arcs. */
export const TalkLine = ({ className }: { className?: string }) => (
  <Frame id="line-talk" className={className} label="Chat and phone">
    <path pathLength={1} d="M30 6h40a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H46l-9 8v-8h-7a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" />
    <path pathLength={1} d="M38 20h.01M50 20h.01M62 20h.01" strokeWidth={3} />
    <path pathLength={1} d="M88 18c-2 0-4 2-3 5 2 7 7 12 14 14 3 1 5-1 5-3l-1-3-5-2-2 2c-3-1-6-4-7-7l2-2-2-5z" />
    <path pathLength={1} d="M98 10a12 12 0 0 1 10 10M97 4a18 18 0 0 1 17 17" />
    <path pathLength={1} d="M4 42h20M84 44h32" />
  </Frame>
);
