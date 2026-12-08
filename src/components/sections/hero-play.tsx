"use client";

import { useEffect, useRef, useState } from "react";
import { showreel } from "@/content/home";
import { Close, Play } from "@/components/ui/icons";

/**
 * Ring-framed play button: a slowly turning gradient ring and a soft pulse.
 * Opens the showreel in a lightbox (set the video path in src/content/home.ts).
 */
export const HeroPlay = ({ label }: { label: string }) => {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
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

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="m-auto w-[min(92vw,1100px)] bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
          {open && showreel.videoSrc ? (
            <video src={showreel.videoSrc} poster={showreel.poster || undefined} controls autoPlay playsInline className="size-full" />
          ) : (
            <div className="flex size-full items-center justify-center p-8 text-center text-white/70">
              Your showreel will play here. Add the video file path in <code className="mx-1 text-orange-400">src/content/home.ts</code>.
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
            aria-label="Close video"
          >
            <Close className="size-5" />
          </button>
        </div>
      </dialog>
    </>
  );
};
