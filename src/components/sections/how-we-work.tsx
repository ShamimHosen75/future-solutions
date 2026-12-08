import { howWeWork } from "@/content/home";
import { Button, Container, Eyebrow, Section, SplitText } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icon-map";
import { Spark } from "@/components/ui/icons";
import { Mascot } from "@/components/ui/mascot";
import { ProcessAiSync } from "@/components/sections/process-ai-sync";

const stepNumber = (i: number) => String(i + 1).padStart(2, "0");

/** "Steps 01, 03" for each AI principle, from the steps that point at it. */
const stepsFor = (principle: number) =>
  howWeWork.steps.flatMap((step, i) => (step.ai.principle === principle ? [stepNumber(i)] : [])).join(", ");

/**
 * Process timeline with the AI layer folded in.
 * Left (sticky on desktop): heading, then the "AI inside every step" panel with the robot sitting on it. Its four
 * principles light up one at a time, in sync with the step on screen (ProcessAiSync).
 * Right: two rails, the orange human track that fills with scroll ([data-progress-y]) and a blue AI track with data
 * packets and a comet that rides the scroll. Each step card carries an AI strip; when the step reaches the middle of
 * the screen ([data-step] -> is-active) a blue scan sweeps the card and the strip's meter fills.
 */
export const HowWeWork = () => (
  <Section id="how-we-work" tone="light" className="hww pt-4 sm:pt-8">
    <ProcessAiSync />
    <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div className="lg:self-start lg:[@media(min-height:840px)]:sticky lg:[@media(min-height:840px)]:top-24">
        <Eyebrow className="mb-5">{howWeWork.eyebrow}</Eyebrow>
        <SplitText text={howWeWork.title} className="text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]" />
        <p data-reveal className="capitalize mt-5 max-w-md text-base text-pretty text-muted sm:text-lg lg:max-w-[23rem] lg:text-base xl:max-w-sm">
          {howWeWork.intro}
        </p>

        <div data-reveal className="hww-panel relative mt-10 rounded-[var(--radius-card)] border border-line bg-white p-5 sm:p-6 lg:mt-9 lg:pb-5">
          <Mascot robot="idea" side="right" className="absolute -top-[7.6rem] right-3 z-10 hidden w-[6.75rem] lg:block xl:-top-[8.6rem] xl:w-[7.75rem]" />

          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ai-eyebrow)]">
            <span aria-hidden className="hww-orb relative flex size-6 items-center justify-center rounded-full">
              <Spark className="relative z-10 size-3.5 text-snow" />
            </span>
            {howWeWork.ai.eyebrow}
          </p>
          <p className="capitalize mt-2.5 text-xl leading-snug font-semibold tracking-tight sm:text-[1.35rem]">
            {howWeWork.ai.title} <span className="text-gradient-brand whitespace-nowrap">{howWeWork.ai.highlight}</span>
          </p>

          <ul className="mt-3 grid gap-0.5">
            {howWeWork.ai.principles.map((p, i) => (
              <li key={p.title} data-principle={i} data-on={i === 0 ? "" : undefined} className="hww-principle rounded-xl border border-transparent px-2.5 py-1.5">
                <div className="flex items-center gap-3">
                  <span className="hww-principle-icon flex size-8 shrink-0 items-center justify-center rounded-lg bg-paper text-muted">
                    <NamedIcon name={p.icon} className="size-4" />
                  </span>
                  <span className="text-[0.95rem] font-semibold tracking-tight">{p.title}</span>
                  <span className="hww-principle-steps ml-auto shrink-0 text-[11px] font-medium text-muted tabular-nums">Step {stepsFor(i)}</span>
                </div>
                <div className="hww-principle-text grid">
                  <p className="min-h-0 overflow-hidden pl-11 text-sm leading-relaxed text-muted">
                    <span className="block pt-1.5">{p.text}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
            <p className="text-sm font-medium">{howWeWork.banner.title}</p>
            <Button href={howWeWork.banner.cta.href}>{howWeWork.banner.cta.label}</Button>
          </div>
        </div>
      </div>

      <ol className="hww-steps relative">
        {/* Human track (orange, fills with scroll) */}
        <span aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line" />
        <span aria-hidden data-progress-y className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-[linear-gradient(180deg,#ffb547,#fd4d00_50%,#00d4ff)]" />
        {/* AI track (blue): data packets flowing down, plus a comet that follows the scroll */}
        <span aria-hidden data-hww-rail className="hww-rail absolute bottom-6 left-[calc(1.4rem+7px)] top-6 w-0">
          <span className="hww-packet" />
          <span className="hww-packet" />
          <span className="hww-packet" />
        </span>
        <span aria-hidden data-hww-comet className="hww-comet absolute left-[1.4rem] top-6 z-[5]" />

        {howWeWork.steps.map((step, i) => (
          <li
            key={step.title}
            data-step
            data-principle-ref={step.ai.principle}
            className="process-step group relative grid grid-cols-[2.8rem_1fr] gap-5 pb-10 last:pb-0"
          >
            <span className="process-dot relative z-10 flex size-11 items-center justify-center rounded-full border border-line bg-white text-muted transition-[background-color,border-color,color,box-shadow] duration-500">
              <NamedIcon name={step.icon} className="size-5" />
            </span>
            <div className="process-body relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-5 transition-[box-shadow,border-color,transform] duration-500 sm:p-6">
              <p className="flex items-center justify-between text-xs font-medium text-muted">
                <span className="tabular-nums">Step {stepNumber(i)}</span>
                <span className="rounded-full bg-paper px-2.5 py-1">{step.time}</span>
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>

              <div className="hww-strip relative mt-4 flex items-start gap-3 overflow-hidden rounded-xl bg-paper px-3 py-2.5">
                <span className="hww-chip mt-0.5 flex h-6 shrink-0 items-center gap-1 rounded-full px-2 text-[10px] font-bold tracking-[0.08em] text-snow">
                  <Spark className="size-3" />
                  AI
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ai-eyebrow)]">
                    {howWeWork.ai.principles[step.ai.principle].title}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed">{step.ai.text}</span>
                </span>
                <span aria-hidden className="hww-meter absolute inset-x-0 bottom-0 h-0.5 origin-left" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  </Section>
);
