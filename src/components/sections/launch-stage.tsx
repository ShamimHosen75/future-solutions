"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { launchStage } from "@/content/home";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fixed star field (seeded, so server and client render the same dots). */
const STARS = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 46 }, () => ({
    left: rand() * 100,
    top: rand() * 62,
    size: rand() > 0.85 ? 2 : 1,
    opacity: 0.25 + rand() * 0.55,
  }));
})();

/** Robot geometry, in SVG units (viewBox 0 0 600 620). */
const NECK = { x: 300, y: 412 };
const BUTTON = { x: 300, y: 536 };

/**
 * Second homepage section: a big glowing headline over a planet horizon, with a robot mascot in the middle.
 * A small orb drifts around the stage and the robot's head and eyes follow it; move the pointer over the stage and
 * the orb follows the pointer instead. Pressing the robot's "Push me" chest button toggles its glass helmet and
 * brings in the next headline (each one is a service), which blurs into focus.
 * Under prefers-reduced-motion nothing moves on its own; the button still swaps the helmet and headline.
 */
export const LaunchStage = () => {
  const { slides } = launchStage;
  const [index, setIndex] = useState(0);
  const [helmet, setHelmet] = useState(true);
  const slide = slides[index] ?? slides[0]!;

  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const domeRef = useRef<SVGGElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  const look = useRef({ x: 0, y: 0 });
  const reduced = useRef(false);
  const revealed = useRef(false);
  const wanderTween = useRef<gsap.core.Tween | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Blur-in reveal of the eyebrow, headline letters and subtitle. */
  const reveal = useCallback(() => {
    const text = textRef.current;
    if (!text || reduced.current) return;
    const q = gsap.utils.selector(text);
    gsap.killTweensOf(q("[data-ls-fade], [data-ls-char]"));
    const tl = gsap.timeline();
    tl.fromTo(q("[data-ls-eyebrow]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" })
      .fromTo(
        q("[data-ls-char]"),
        { autoAlpha: 0, filter: "blur(18px)", scale: 1.12 },
        { autoAlpha: 1, filter: "blur(0px)", scale: 1, duration: 0.9, ease: "power3.out", stagger: 0.035 },
        0.15,
      )
      .fromTo(q("[data-ls-subtitle]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.55)
      .fromTo(q("[data-ls-corner]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.7);
  }, []);

  /** Drift the orb to a random spot, then the next, until the pointer takes over. */
  const wander = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const { width, height } = stage.getBoundingClientRect();
    wanderTween.current = gsap.to(look.current, {
      x: gsap.utils.random(0.12, 0.88) * width,
      y: gsap.utils.random(0.22, 0.7) * height,
      duration: gsap.utils.random(1.6, 2.8),
      delay: gsap.utils.random(0.15, 0.9),
      ease: "sine.inOut",
      onComplete: wander,
    });
  }, []);

  const scheduleWander = useCallback(
    (delay: number) => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(wander, delay);
    },
    [wander],
  );

  useEffect(() => {
    const stage = stageRef.current;
    const head = headRef.current;
    const eyes = eyesRef.current;
    const robot = robotRef.current;
    if (!stage || !head || !eyes || !robot) return;
    reduced.current = prefersReducedMotion();

    const ctx = gsap.context(() => {
      gsap.set(head, { svgOrigin: `${NECK.x} ${NECK.y}` });
      if (reduced.current) return;

      const box = stage.getBoundingClientRect();
      look.current = { x: box.width * 0.72, y: box.height * 0.35 };

      // Hidden until the stage scrolls into view.
      gsap.set(textRef.current!.querySelectorAll("[data-ls-fade], [data-ls-char]"), { autoAlpha: 0 });
      gsap.set(robot, { y: 120, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: stage,
        start: "top 70%",
        once: true,
        onEnter: () => {
          revealed.current = true;
          gsap.to(robot, { y: 0, autoAlpha: 1, duration: 1.3, ease: "power3.out" });
          reveal();
          wander();
        },
      });

      // Idle float and blinking.
      gsap.to(floatRef.current, { y: -12, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap
        .timeline({ repeat: -1, repeatDelay: 3.2, delay: 2 })
        .to(eyes.querySelectorAll("[data-ls-eye]"), { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.08 })
        .to(eyes.querySelectorAll("[data-ls-eye]"), { scaleY: 1, duration: 0.14 });

      // Head, eyes and body ease toward wherever the orb is.
      const headRot = gsap.quickTo(head, "rotation", { duration: 0.6, ease: "power3.out" });
      const headX = gsap.quickTo(head, "x", { duration: 0.6, ease: "power3.out" });
      const headY = gsap.quickTo(head, "y", { duration: 0.6, ease: "power3.out" });
      const eyesX = gsap.quickTo(eyes, "x", { duration: 0.35, ease: "power3.out" });
      const eyesY = gsap.quickTo(eyes, "y", { duration: 0.35, ease: "power3.out" });
      const bodyX = gsap.quickTo(robot, "x", { duration: 1, ease: "power3.out" });
      const orbX = gsap.quickSetter(orbRef.current, "x", "px");
      const orbY = gsap.quickSetter(orbRef.current, "y", "px");

      const tick = () => {
        if (!revealed.current) return;
        const s = stage.getBoundingClientRect();
        const h = head.getBoundingClientRect();
        const dx = gsap.utils.clamp(-1, 1, (look.current.x - (h.left - s.left + h.width / 2)) / (s.width * 0.45));
        const dy = gsap.utils.clamp(-1, 1, (look.current.y - (h.top - s.top + h.height * 0.45)) / (s.height * 0.45));
        headRot(dx * 12);
        headX(dx * 8);
        headY(dy * 6);
        eyesX(dx * 30);
        eyesY(dy * 20);
        bodyX(dx * 10);
        orbX(look.current.x);
        orbY(look.current.y);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    }, stage);

    return () => {
      ctx.revert();
      wanderTween.current?.kill();
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [reveal, wander]);

  // Helmet on/off.
  useEffect(() => {
    const dome = domeRef.current;
    if (!dome) return;
    const to = { autoAlpha: helmet ? 1 : 0, scale: helmet ? 1 : 1.18, transformOrigin: "50% 50%" };
    if (prefersReducedMotion()) gsap.set(dome, to);
    else gsap.to(dome, { ...to, duration: helmet ? 0.55 : 0.4, ease: helmet ? "back.out(1.6)" : "power2.in" });
  }, [helmet]);

  // New headline: blur it in (skipped for the first one, which reveals on scroll).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (revealed.current) reveal();
  }, [index, reveal]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced.current || !revealed.current) return;
    const s = e.currentTarget.getBoundingClientRect();
    wanderTween.current?.kill();
    gsap.to(look.current, { x: e.clientX - s.left, y: e.clientY - s.top, duration: 0.5, ease: "power3.out", overwrite: true });
    scheduleWander(2200);
  };

  const onPointerLeave = () => {
    if (reduced.current || !revealed.current) return;
    scheduleWander(500);
  };

  const press = () => {
    setHelmet((on) => !on);
    setIndex((i) => (i + 1) % slides.length);
    if (reduced.current) return;
    // A little "boop": the robot dips and its eyes squint happily.
    gsap.fromTo(floatRef.current, { scale: 0.97 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)", transformOrigin: "50% 100%" });
    gsap.fromTo(
      eyesRef.current!.querySelectorAll("[data-ls-eye]"),
      { scaleY: 0.25 },
      { scaleY: 1, duration: 0.45, delay: 0.15, ease: "power2.out", transformOrigin: "50% 50%" },
    );
  };

  return (
    <section data-tone="dark" aria-label={slide.title} className="relative px-2 pb-2 text-white sm:px-4 sm:pb-4">
      <div
        ref={stageRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative h-[min(88svh,880px)] min-h-[600px] sm:h-[min(100svh,880px)] sm:min-h-[620px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink sm:rounded-[2.25rem]"
      >
        {/* Sky, stars and the planet horizon */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#04070d_0%,#05112b_38%,#0a2a6e_68%,#1f4fb8_80%)]" />
          {STARS.map((star, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, opacity: star.opacity }}
            />
          ))}
          <div className="absolute top-[74%] left-1/2 h-[42%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-orange-500/25 blur-[90px]" />
          <div
            className="absolute top-[76%] left-1/2 aspect-square w-[460%] -translate-x-1/2 rounded-full sm:w-[300%] lg:w-[240%]"
            style={{
              background:
                "radial-gradient(60% 4% at 50% 0%, rgb(255 181 71 / 0.55), transparent 70%), radial-gradient(circle at 50% 0%, #142447 0%, #070d1c 6%, #04070d 14%)",
              boxShadow:
                "0 0 0 1.5px rgb(255 214 150 / 0.95), 0 -6px 24px 4px rgb(255 181 71 / 0.85), 0 -20px 90px 24px rgb(254 107 1 / 0.6), 0 -60px 200px 60px rgb(0 107 200 / 0.45)",
            }}
          />
          <div className="absolute top-[76%] left-1/2 h-[3px] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,transparent,#ffb547_25%,#fff6e6_50%,#ffb547_75%,transparent)] blur-[1.5px]" />
          <div className="absolute top-[76%] left-1/2 h-10 w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-orange-300/40 blur-2xl" />
        </div>

        {/* Headline */}
        <div ref={textRef} aria-live="polite" className="relative z-10 flex flex-col items-center px-5 pt-10 text-center sm:pt-12">
          <p data-ls-fade data-ls-eyebrow className="text-[0.7rem] font-semibold tracking-[0.42em] text-white/80 uppercase sm:text-xs">
            {slide.eyebrow}
          </p>
          <h2
            key={slide.title}
            aria-label={slide.title}
            className="mt-3 text-[2.7rem] leading-[0.95] font-black tracking-[-0.03em] text-white uppercase italic sm:text-7xl lg:text-[6.5rem]"
            style={{ textShadow: "0 0 18px rgb(255 255 255 / 0.55), 0 0 60px rgb(91 227 255 / 0.35)" }}
          >
            {slide.title.split(" ").map((word, w, words) => (
              <span key={w} aria-hidden className="inline-block whitespace-nowrap">
                {word.split("").map((char, i) => (
                  <span key={i} data-ls-char className="inline-block will-change-[filter,transform]">
                    {char}
                  </span>
                ))}
                {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
              </span>
            ))}
          </h2>
          <p data-ls-fade data-ls-subtitle className="mt-3 max-w-md text-sm text-white/85 sm:text-base">
            {slide.subtitle}
          </p>
        </div>

        {/* Orb the robot watches */}
        <div
          ref={orbRef}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-20 -mt-3.5 -ml-3.5 hidden size-7 items-center justify-center rounded-full border border-white/70 shadow-[0_0_14px_rgb(91_227_255/0.5)] motion-safe:flex"
        >
          <span className="size-1 rounded-full bg-white" />
        </div>

        {/* Robot */}
        <div className="absolute bottom-0 left-1/2 z-20 w-[min(88vw,400px)] -translate-x-1/2 sm:w-[min(58vw,500px)] lg:w-[min(38vw,520px)]">
          <div ref={robotRef}>
            <div ref={floatRef} className="relative aspect-[600/620]">
              <Robot headRef={headRef} eyesRef={eyesRef} domeRef={domeRef} />
              <button
                type="button"
                onClick={press}
                aria-pressed={!helmet}
                aria-label={`${launchStage.button}: show the next service`}
                className="group absolute flex aspect-square w-[13%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffb547,#fe6b01_45%,#c23a00)] text-[clamp(0.45rem,1.3vw,0.7rem)] leading-[1.05] font-black tracking-wide text-white uppercase shadow-[0_0_0_4px_rgb(4_7_13/0.6),0_0_24px_rgb(254_107_1/0.8)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 active:scale-90"
                style={{ left: `${(BUTTON.x / 600) * 100}%`, top: `${(BUTTON.y / 620) * 100}%` }}
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-orange-500/30 motion-reduce:hidden" />
                <span className="relative max-w-[70%] text-center">{launchStage.button}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Soft fade at the bottom, so the stage melts into the page instead of ending on a hard edge */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent via-ink/60 to-ink sm:h-40" />

        {/* Corner labels */}
        <p data-ls-fade data-ls-corner className="absolute bottom-6 left-7 z-20 hidden text-xs font-medium text-white/75 sm:block">
          {launchStage.cornerLeft}
        </p>
        <p data-ls-fade data-ls-corner className="absolute right-7 bottom-6 z-20 hidden text-xs font-medium text-white/75 sm:block">
          {launchStage.cornerRight}
        </p>
      </div>
    </section>
  );
};

type RobotRefs = {
  headRef: RefObject<SVGGElement | null>;
  eyesRef: RefObject<SVGGElement | null>;
  domeRef: RefObject<SVGGElement | null>;
};

/** Vector robot in the style of the brand mascot: white shell, black face screen, glowing cyan eyes, blue accents. */
const Robot = ({ headRef, eyesRef, domeRef }: RobotRefs) => (
  <svg
    viewBox="0 0 600 620"
    className="absolute inset-0 h-full w-full overflow-visible"
    style={{ maskImage: "linear-gradient(180deg, #000 72%, transparent 95%)", WebkitMaskImage: "linear-gradient(180deg, #000 72%, transparent 95%)" }}
    aria-hidden
  >
    <defs>
      <radialGradient id="ls-shell" cx="38%" cy="28%" r="80%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="55%" stopColor="#e8edf4" />
        <stop offset="100%" stopColor="#9fb0c6" />
      </radialGradient>
      <linearGradient id="ls-screen" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#13213a" />
        <stop offset="45%" stopColor="#050a14" />
        <stop offset="100%" stopColor="#010309" />
      </linearGradient>
      <linearGradient id="ls-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5be3ff" />
        <stop offset="50%" stopColor="#0096e6" />
        <stop offset="100%" stopColor="#003a80" />
      </linearGradient>
      <radialGradient id="ls-dome" cx="50%" cy="45%" r="55%">
        <stop offset="70%" stopColor="#bfe9ff" stopOpacity="0.02" />
        <stop offset="92%" stopColor="#bfe9ff" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.4" />
      </radialGradient>
      <filter id="ls-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <clipPath id="ls-body-clip">
        <path d="M110 640 C112 505 190 428 300 428 C410 428 488 505 490 640 Z" />
      </clipPath>
    </defs>

    {/* Body */}
    <ellipse cx="150" cy="530" rx="42" ry="46" fill="url(#ls-blue)" />
    <ellipse cx="450" cy="530" rx="42" ry="46" fill="url(#ls-blue)" />
    <path d="M110 640 C112 505 190 428 300 428 C410 428 488 505 490 640 Z" fill="url(#ls-shell)" />
    <g clipPath="url(#ls-body-clip)">
      <rect x="100" y="598" width="400" height="40" fill="url(#ls-blue)" />
      <ellipse cx="240" cy="470" rx="70" ry="24" fill="#fff" opacity="0.6" />
    </g>
    <rect x="232" y="486" width="136" height="100" rx="34" fill="url(#ls-screen)" stroke="url(#ls-blue)" strokeWidth="5" />

    {/* Neck */}
    <ellipse cx="300" cy="432" rx="78" ry="18" fill="#0b1424" />
    <ellipse cx="300" cy="424" rx="70" ry="14" fill="url(#ls-blue)" />

    {/* Head (turns toward the orb) */}
    <g ref={headRef}>
      <path d="M162 262 C150 112 450 112 438 262" fill="none" stroke="#5be3ff" strokeWidth="12" strokeLinecap="round" filter="url(#ls-glow)" />
      <rect x="124" y="226" width="54" height="118" rx="24" fill="url(#ls-shell)" />
      <rect x="138" y="246" width="26" height="78" rx="13" fill="url(#ls-blue)" />
      <rect x="422" y="226" width="54" height="118" rx="24" fill="url(#ls-shell)" />
      <rect x="436" y="246" width="26" height="78" rx="13" fill="url(#ls-blue)" />

      <rect x="158" y="150" width="284" height="256" rx="96" fill="url(#ls-shell)" />
      <rect x="182" y="178" width="236" height="184" rx="70" fill="url(#ls-screen)" />
      <path d="M212 206 C240 190 300 186 340 192" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="10" strokeLinecap="round" />

      <g ref={eyesRef} filter="url(#ls-glow)">
        <rect data-ls-eye x="240" y="236" width="32" height="44" rx="16" fill="#9ff3ff" />
        <rect data-ls-eye x="328" y="236" width="32" height="44" rx="16" fill="#9ff3ff" />
        <path d="M278 306 Q300 326 322 306" fill="none" stroke="#9ff3ff" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Glass helmet, toggled by the chest button */}
      <g ref={domeRef}>
        <circle cx="300" cy="262" r="206" fill="url(#ls-dome)" stroke="#dff4ff" strokeOpacity="0.55" strokeWidth="3" />
        <path d="M150 190 A170 170 0 0 1 260 92" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="9" strokeLinecap="round" />
        <path d="M455 330 A170 170 0 0 1 420 390" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
      </g>
    </g>
  </svg>
);
