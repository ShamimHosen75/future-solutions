import Link from "next/link";
import { services } from "@/content/home";
import { serviceHref } from "@/content/services";
import { Button, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { MockVisual } from "@/components/ui/mock-visual";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Column spans on the 6-column desktop grid: a wide feature card, then rows of three and two. */
const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-3", "md:col-span-3"];

/**
 * Services as a bento grid. Cards light up under the pointer ([data-spotlight]) and the preview inside lifts on hover.
 */
export const ServicesBento = () => (
  <Section id="services" tone="dark" className="overflow-hidden pt-4 sm:pt-8">
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]" />
    <Container className="relative">
      <SectionHeading
        eyebrow={services.eyebrow}
        title={services.title}
        intro={services.intro}
        tone="dark"
        action={
          <Button href={services.cta.href} variant="outline-dark">
            {services.cta.label}
          </Button>
        }
      />
      <ul className="grid gap-4 md:grid-cols-6">
        {services.items.map((item, i) => {
          const wide = i === 0;
          return (
            <li key={item.title} data-reveal="scale" className={cn(spans[i] ?? "md:col-span-2")}>
              <Link
                href={serviceHref(item.slug)}
                data-spotlight
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-ink-2 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-white/25",
                  wide && "md:flex-row",
                )}
              >
                <div className={cn("relative z-10 flex flex-1 flex-col p-6", wide && "md:w-[45%] md:flex-none md:p-8")}>
                  <span className="text-xs font-medium tabular-nums text-orange-400">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={cn("mt-3 font-semibold tracking-tight", wide ? "text-2xl sm:text-3xl" : "text-xl")}>{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-dark">{item.text}</p>
                  <ul className="mt-4 mb-6 flex flex-wrap gap-1.5" aria-label={`${item.title} includes`}>
                    {item.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-white/8 px-2.5 py-1 text-[11px] text-white/75 ring-1 ring-white/10">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto flex size-10 items-center justify-center rounded-full border border-white/15 transition-[background-color,border-color,transform] duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-orange-500 group-hover:text-snow">
                    <ArrowUpRight className="size-4" />
                    <span className="sr-only">Learn more about {item.title}</span>
                  </span>
                </div>
                <div className={cn("relative mx-6 mb-0 mt-auto overflow-hidden rounded-t-xl", wide ? "h-44 md:m-4 md:ml-0 md:h-auto md:flex-1 md:rounded-xl" : "h-36")}>
                  <MockVisual theme={item.theme} device={item.device} className="absolute inset-0 h-full translate-y-3 transition-transform duration-700 ease-out group-hover:translate-y-0 group-hover:scale-[1.03]" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  </Section>
);
