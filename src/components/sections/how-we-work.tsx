import { howWeWork } from "@/content/home";
import { Button, Container, Eyebrow, Section, SplitText } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icon-map";
import { Mascot } from "@/components/ui/mascot";

/**
 * Process as a vertical timeline. The heading sticks on the left (desktop) while the line on the right fills
 * with scroll ([data-progress-y]) and each step lights up as it reaches the middle of the screen ([data-step]).
 */
export const HowWeWork = () => (
  <Section id="how-we-work" tone="light" className="pt-4 sm:pt-8">
    <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Eyebrow className="mb-5">{howWeWork.eyebrow}</Eyebrow>
        <SplitText text={howWeWork.title} className="text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]" />
        <p data-reveal className="mt-6 max-w-md text-base text-pretty text-muted sm:text-lg">
          {howWeWork.intro}
        </p>
        <div data-reveal className="relative mt-8 rounded-[var(--radius-card)] border border-line bg-white p-6">
          <p className="text-lg font-semibold tracking-tight">{howWeWork.banner.title}</p>
          <Button href={howWeWork.banner.cta.href} className="mt-4">
            {howWeWork.banner.cta.label}
          </Button>
        </div>
        {/* Sized to the viewport height so the sticky column never runs off the bottom of the screen. */}
        <Mascot
          robot="idea"
          side="right"
          className="relative z-10 -mt-14 mr-2 ml-auto hidden w-[clamp(160px,calc((100svh-600px)*0.85),270px)] lg:block"
        />
      </div>

      <ol className="relative">
        <span aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line" />
        <span aria-hidden data-progress-y className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-[linear-gradient(180deg,#ffb547,#fd4d00_50%,#00d4ff)]" />
        {howWeWork.steps.map((step, i) => (
          <li key={step.title} data-step className="process-step group relative grid grid-cols-[2.8rem_1fr] gap-5 pb-10 last:pb-0">
            <span className="process-dot relative z-10 flex size-11 items-center justify-center rounded-full border border-line bg-white text-muted transition-[background-color,border-color,color,box-shadow] duration-500">
              <NamedIcon name={step.icon} className="size-5" />
            </span>
            <div className="process-body rounded-[var(--radius-card)] border border-line bg-white p-5 transition-[box-shadow,border-color,transform] duration-500 sm:p-6">
              <p className="flex items-center justify-between text-xs font-medium text-muted">
                <span className="tabular-nums">Step {String(i + 1).padStart(2, "0")}</span>
                <span className="rounded-full bg-paper px-2.5 py-1">{step.time}</span>
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  </Section>
);
