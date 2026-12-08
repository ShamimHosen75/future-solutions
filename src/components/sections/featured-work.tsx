import Link from "next/link";
import type { CSSProperties } from "react";
import { work } from "@/content/home";
import { caseStudies } from "@/content/work";
import { Button, Container, Section, SectionHeading, Tag } from "@/components/ui/primitives";
import { MockVisual } from "@/components/ui/mock-visual";
import { ArrowUpRight } from "@/components/ui/icons";

/**
 * Selected work as a deck of large cards. On desktop each card sticks under the header and the next one
 * slides over it, while the one underneath shrinks back slightly (driven by [data-stack-card] in the motion provider).
 * On phones the cards simply follow each other.
 */
export const FeaturedWork = () => (
  <Section id="work" tone="light">
    <Container>
      <SectionHeading
        eyebrow={work.eyebrow}
        title={work.title}
        intro="A few projects we are proud of. Every one started with a simple conversation."
        action={
          <Button href={work.cta.href} variant="primary">
            {work.cta.label}
          </Button>
        }
      />
      <ol className="space-y-6 md:space-y-10">
        {work.projects.map((project, i) => {
          const study = caseStudies.find((c) => c.slug === project.slug);
          return (
            <li
              key={project.slug}
              data-stack-card
              className="md:sticky md:top-[calc(6rem+var(--i)*1.25rem)]"
              style={{ "--i": i } as CSSProperties}
            >
              <Link
                href={project.href}
                data-stack-inner
                data-spotlight
                data-tone="dark"
                className="group relative grid origin-top overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink text-white shadow-[0_30px_80px_-40px_var(--shadow-ink)] md:min-h-[460px] md:grid-cols-[1fr_1.25fr]"
              >
                <div className="relative z-10 flex flex-col p-6 sm:p-10">
                  <p className="flex items-center gap-3 text-xs font-medium text-muted-dark">
                    <span className="tabular-nums text-orange-400">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-8 bg-white/20" />
                    {study?.category ?? project.tags[0]}
                    {study ? <span className="text-white/40">· {study.year}</span> : null}
                  </p>
                  <h3 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-dark sm:text-base">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Tag key={tag} tone="dark">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                  {study?.metrics.length ? (
                    <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 md:mt-auto">
                      {study.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <dt className="sr-only">{m.label}</dt>
                          <dd className="text-2xl font-semibold text-gradient-brand sm:text-3xl">{m.value}</dd>
                          <dd className="mt-1 text-xs text-muted-dark">{m.label}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                    View case study
                    <span className="flex size-9 items-center justify-center rounded-full bg-gradient-orange text-snow transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                </div>
                <span aria-hidden data-stack-shade className="pointer-events-none absolute inset-0 z-20 bg-ink opacity-0" />
                <div className="relative min-h-[220px] overflow-hidden md:m-3 md:ml-0 md:rounded-[1.25rem]">
                  <MockVisual theme={project.theme} device={project.device} className="absolute inset-0 h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </Container>
  </Section>
);
