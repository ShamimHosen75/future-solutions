import { Fragment } from "react";
import { capabilities } from "@/content/home";
import { Marquee } from "@/components/motion/marquee";
import { Spark } from "@/components/ui/icons";

/**
 * Two crossing ribbons of oversized type, one in brand orange and one in ink with outlined words.
 * Pure CSS marquees: cheap to run, paused on hover and stopped under reduced motion.
 */
export const CapabilityRibbons = () => {
  const [first = [], second = []] = capabilities.rows;
  return (
    <section data-tone="light" aria-label="What we build" className="relative overflow-hidden bg-paper py-16 sm:py-24">
      <div className="relative -ml-[5%] w-[110%] rotate-[-3deg] bg-gradient-orange py-4 shadow-[0_20px_50px_-20px_rgb(253_77_0/0.6)] sm:py-5">
        <Marquee duration={38} gapClass="gap-8" fade={false}>
          {first.map((word) => (
            <Fragment key={word}>
              <span className="whitespace-nowrap text-3xl font-semibold tracking-tight text-snow sm:text-5xl">{word}</span>
              <Spark aria-hidden className="size-6 shrink-0 self-center text-snow/80 sm:size-8" />
            </Fragment>
          ))}
        </Marquee>
      </div>
      <div data-tone="keep" className="relative -mt-2 -ml-[5%] w-[110%] rotate-[2deg] bg-ink py-4 shadow-[0_20px_50px_-24px_var(--shadow-ink)] ring-1 ring-white/10 sm:py-5">
        <Marquee reverse duration={44} gapClass="gap-8" fade={false}>
          {second.map((word, i) => (
            <Fragment key={word}>
              <span className={i % 2 ? "text-stroke whitespace-nowrap text-3xl font-semibold tracking-tight sm:text-5xl" : "whitespace-nowrap text-3xl font-semibold tracking-tight text-blue-400 sm:text-5xl"}>
                {word}
              </span>
              <Spark aria-hidden className="size-6 shrink-0 self-center text-orange-500 sm:size-8" />
            </Fragment>
          ))}
        </Marquee>
      </div>
    </section>
  );
};
