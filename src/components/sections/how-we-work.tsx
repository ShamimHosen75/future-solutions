import { howWeWork } from "@/content/home";
import { Button, Container, Eyebrow, Section, SplitText } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icon-map";
import { Spark } from "@/components/ui/icons";

const stepNumber = (i: number) => String(i + 1).padStart(2, "0");

/**
 * How we work: heading row, a numbered grid of six step cards, and one AI note underneath.
 * Cards only fade in ([data-reveal]) and lift a little on hover, so reduced motion loses nothing.
 */
export const HowWeWork = () => (
  <Section id="how-we-work" tone="light" className="hww pt-4 sm:pt-8">
    <Container>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
        <div>
          <Eyebrow className="mb-5">{howWeWork.eyebrow}</Eyebrow>
          <SplitText text={howWeWork.title} className="text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]" />
        </div>
        <p data-reveal className="max-w-lg text-base text-pretty text-muted sm:text-lg lg:pb-2">
          {howWeWork.intro}
        </p>
      </div>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3">
        {howWeWork.steps.map((step, i) => (
          <li key={step.title} data-reveal className="flex">
            <div className="hww-card relative flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="hww-num text-[2rem] sm:text-[2.5rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">{stepNumber(i)}</span>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">{step.time}</span>
              </div>
              <h3 className="mt-5 sm:mt-8 flex items-center gap-2.5 text-xl font-semibold tracking-tight">
                <NamedIcon name={step.icon} className="size-5 text-orange-500" />
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div
        data-reveal
        className="hww-ai mt-5 flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-7 lg:flex-row lg:items-center lg:gap-8"
      >
        <span aria-hidden className="hww-ai-icon flex size-12 shrink-0 items-center justify-center rounded-2xl text-snow">
          <Spark className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ai-eyebrow)]">{howWeWork.ai.eyebrow}</p>
          <p className="mt-1.5 text-lg leading-snug font-semibold tracking-tight sm:text-xl">
            {howWeWork.ai.title} <span className="text-gradient-brand">{howWeWork.ai.highlight}</span>
          </p>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{howWeWork.ai.text}</p>
        </div>
        <Button href={howWeWork.banner.cta.href} className="self-start lg:self-center">
          {howWeWork.banner.cta.label}
        </Button>
      </div>
    </Container>
  </Section>
);
