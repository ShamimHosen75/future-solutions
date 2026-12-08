import type { InfoBlock, InfoPageContent } from "@/content/info-page";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { Avatar, Container, Section, SectionHeading, Stars, type Tone } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icon-map";
import { ArrowRight, ChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/**
 * Renders the simple content pages linked from the header's "More" menu.
 * Sections alternate light / dark under the dark hero, like the other inner pages.
 */
export const InfoPage = ({ content }: { content: InfoPageContent }) => {
  const crumbs = content.parent ? [content.parent, { label: content.label }] : [{ label: content.label }];
  const ctaTone: Tone = content.blocks.length % 2 === 0 ? "light" : "dark";
  return (
    <>
      <PageHero eyebrow={content.eyebrow} title={content.title} intro={content.intro} crumbs={crumbs}>
        {content.stats ? (
          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/10 pt-10">
            {content.stats.map((s) => (
              <div key={s.label} data-reveal className="flex flex-col">
                <dd className="text-2xl font-semibold tracking-tight sm:text-5xl">{s.value}</dd>
                <dt className="mt-1 text-xs text-muted-dark sm:text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
      </PageHero>

      {content.blocks.map((block, i) => {
        const tone: Tone = i % 2 === 0 ? "light" : "dark";
        return (
          <Section key={`${block.type}-${i}`} tone={tone} id={block.id} className="scroll-mt-24">
            <Container>
              <SectionHeading eyebrow={block.eyebrow} title={block.title} intro={block.intro} tone={tone} />
              <Block block={block} tone={tone} />
            </Container>
          </Section>
        );
      })}

      <CtaBand {...(content.cta ?? {})} tone={ctaTone} />
    </>
  );
};

const card = (tone: Tone) =>
  tone === "dark" ? "border border-white/10 bg-white/[0.03] text-white" : "border border-line bg-white text-text";
const muted = (tone: Tone) => (tone === "dark" ? "text-muted-dark" : "text-muted");

const Block = ({ block, tone }: { block: InfoBlock; tone: Tone }) => {
  switch (block.type) {
    case "cards":
      return (
        <ul
          className={cn(
            "grid gap-4 sm:grid-cols-2",
            block.columns === 4 ? "lg:grid-cols-4" : block.columns === 2 ? "" : "lg:grid-cols-3",
          )}
        >
          {block.items.map((item) => (
            <li key={item.title} data-reveal="scale" className={cn("group rounded-[var(--radius-card)] p-6", card(tone))}>
              {item.icon ? (
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-orange text-snow transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                  <NamedIcon name={item.icon} className="size-6" />
                </span>
              ) : null}
              {item.meta ? <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-orange-500">{item.meta}</p> : null}
              <h3 className={cn("text-lg font-semibold tracking-tight", item.meta ? "mt-2" : "mt-6")}>{item.title}</h3>
              <p className={cn("mt-2 text-sm leading-relaxed", muted(tone))}>{item.text}</p>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((s, i) => (
            <li key={s.title} data-reveal className={cn("border-t py-7", tone === "dark" ? "border-white/10" : "border-line")}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium tabular-nums text-orange-500">{String(i + 1).padStart(2, "0")}</span>
                {s.meta ? <span className={cn("text-xs", muted(tone))}>{s.meta}</span> : null}
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className={cn("mt-2 text-sm leading-relaxed", muted(tone))}>{s.text}</p>
            </li>
          ))}
        </ol>
      );

    case "timeline":
      return (
        <ol className={cn("relative ml-2 border-l", tone === "dark" ? "border-white/15" : "border-line")}>
          {block.items.map((s) => (
            <li key={s.year} data-reveal className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span className="absolute -left-[8px] top-2 size-[15px] rounded-full border-[3px] border-paper bg-orange-500 ring-1 ring-orange-500" />
              <p className="text-4xl font-semibold tracking-tight text-gradient-brand sm:text-5xl">{s.year}</p>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className={cn("mt-1 max-w-xl text-sm leading-relaxed", muted(tone))}>{s.text}</p>
            </li>
          ))}
        </ol>
      );

    case "people":
      return (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {block.items.map((m, i) => (
            <li key={`${m.role}-${i}`} data-reveal="scale" className="group">
              <div
                className={cn(
                  "flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[var(--radius-card)] transition-transform duration-500 group-hover:-translate-y-1",
                  i % 2 ? "bg-[image:var(--team-cyan)]" : "bg-[image:var(--team-sand)]",
                )}
              >
                {/* Placeholder: replace with team photos */}
                <Avatar name={m.name} hue={i % 2 ? "blue" : "orange"} className="size-20 text-xl" />
              </div>
              <p className="mt-3 font-semibold">{m.name}</p>
              <p className={cn("text-sm", muted(tone))}>{m.role}</p>
            </li>
          ))}
        </ul>
      );

    case "roles":
      return (
        <>
          <ul className={cn("border-t", tone === "dark" ? "border-white/10" : "border-line")}>
            {block.items.map((r) => (
              <li key={r.title} data-reveal className={cn("border-b", tone === "dark" ? "border-white/10" : "border-line")}>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                  className="group flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-lg font-semibold tracking-tight transition-colors group-hover:text-orange-500 sm:text-xl">{r.title}</span>
                  <span className={cn("flex flex-wrap items-center gap-x-5 gap-y-1 text-sm", muted(tone))}>
                    <span>{r.team}</span>
                    <span>{r.type}</span>
                    <span>{r.location}</span>
                    <ArrowRight className="hidden size-4 text-orange-500 transition-transform group-hover:translate-x-1 sm:block" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {block.empty ? <p className={cn("mt-8 text-sm", muted(tone))}>{block.empty}</p> : null}
        </>
      );

    case "quotes":
      return (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((q, i) => (
            <li key={`${q.role}-${i}`} data-reveal="scale" className={cn("flex flex-col rounded-[var(--radius-card)] p-7", card(tone))}>
              <Stars />
              <blockquote className="mt-5 flex-1 text-base leading-relaxed">&ldquo;{q.quote}&rdquo;</blockquote>
              <div className="mt-6 flex items-center gap-3">
                <Avatar name={q.name} hue={i % 2 ? "blue" : "orange"} />
                <div>
                  <p className="text-sm font-semibold">{q.name}</p>
                  <p className={cn("text-xs", muted(tone))}>{q.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      );

    case "logos":
      return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {block.items.map((c, i) => (
            <li key={c.name} data-reveal="scale" className={cn("flex flex-col items-center justify-center gap-1 rounded-[var(--radius-card)] px-4 py-8 text-center", card(tone))}>
              {/* Placeholder wordmark: replace with the client's logo */}
              <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <span
                  aria-hidden
                  className={cn(
                    "size-4 text-orange-500",
                    i % 3 === 0 ? "rounded-md bg-current" : i % 3 === 1 ? "rounded-full border-[3px] border-current" : "rotate-45 rounded-sm bg-current",
                  )}
                />
                {c.name}
              </span>
              <span className={cn("text-xs", muted(tone))}>{c.note}</span>
            </li>
          ))}
        </ul>
      );

    case "chips":
      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {block.groups.map((g) => (
            <div key={g.label} data-reveal className={cn("rounded-[var(--radius-card)] p-6", card(tone))}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-500">{g.label}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li
                    key={t}
                    className={cn("rounded-full border px-3 py-1.5 text-sm", tone === "dark" ? "border-white/15 bg-white/5" : "border-line bg-paper")}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "faq":
      return (
        <ul className={cn("border-t", tone === "dark" ? "border-white/10" : "border-line")}>
          {block.items.map((item) => (
            <li key={item.q} data-reveal className={cn("border-b", tone === "dark" ? "border-white/10" : "border-line")}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold tracking-tight transition-colors hover:text-orange-500 sm:text-xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 group-open:rotate-180 group-open:border-orange-500 group-open:bg-orange-500 group-open:text-snow",
                      tone === "dark" ? "border-white/15" : "border-line",
                    )}
                  >
                    <ChevronDown className="size-4" />
                  </span>
                </summary>
                <p className={cn("max-w-2xl pb-6 leading-relaxed", muted(tone))}>{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      );
  }
};
