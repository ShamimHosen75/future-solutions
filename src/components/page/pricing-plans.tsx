"use client";

import { useState } from "react";
import { pricing } from "@/content/pricing";
import { Button } from "@/components/ui/primitives";
import { Check } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type Tab = "subscription" | "project";

/** Contact form link with the plan (and optional service chip) pre-selected. */
const quoteHref = (plan: string, need?: string) => {
  const params = new URLSearchParams({ plan });
  if (need) params.set("need", need);
  return `/contact?${params.toString()}#brief`;
};

/** "Custom Quote" block that replaces a price: gradient title, note, full-width CTA. */
const QuoteBlock = ({ plan, need, dark, compact }: { plan: string; need?: string; dark?: boolean; compact?: boolean }) => (
  <div className="mt-8">
    <p className={cn(compact ? "text-[2rem]" : "text-[2.5rem]", "leading-none font-bold tracking-[-0.03em] bg-clip-text text-transparent", dark ? "bg-[linear-gradient(100deg,var(--color-blue-300),var(--color-blue-400))]" : "bg-[linear-gradient(100deg,var(--color-blue-500),var(--color-blue-600)_55%,var(--color-blue-800))] [[data-theme=dark]_&]:bg-[linear-gradient(100deg,var(--color-blue-300),var(--color-blue-400))]")}>
      {pricing.quote.label}
    </p>
    <p className={cn("mt-3 text-sm", dark ? "text-muted-dark" : "text-muted")}>{pricing.quote.note}</p>
    <Button href={quoteHref(plan, need)} variant="primary" className="mt-6 h-12 w-full rounded-xl text-[15px] font-semibold">
      {pricing.quote.cta}
    </Button>
  </div>
);

const Segmented = <T extends string>({ options, value, onChange, label }: { options: { value: T; label: React.ReactNode }[]; value: T; onChange: (v: T) => void; label: string }) => (
  <div role="tablist" aria-label={label} className="inline-flex rounded-full border border-line bg-white p-1">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        role="tab"
        aria-selected={value === o.value}
        onClick={() => onChange(o.value)}
        className={cn(
          "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color] duration-300 sm:px-5",
          value === o.value ? "bg-ink text-white" : "text-muted hover:text-ink",
        )}
      >
        {o.label}
      </button>
    ))}
  </div>
);

export const PricingPlans = () => {
  const [tab, setTab] = useState<Tab>("subscription");
  return (
    <div>
      <div data-reveal className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <Segmented
          label="Pricing type"
          value={tab}
          onChange={setTab}
          options={[
            { value: "subscription", label: "Monthly plans" },
            { value: "project", label: "Fixed projects" },
          ]}
        />
        <p className="text-sm text-muted">{tab === "subscription" ? "Ongoing design and development, quoted monthly" : "One-off project, paid in milestones"}</p>
      </div>

      {tab === "subscription" ? (
        <ul key="subscription" className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricing.subscription.map((plan, i) => (
            <li
              key={plan.name}
              data-tone={plan.highlighted ? "keep" : undefined}
              className={cn(
                "relative flex flex-col rounded-[calc(var(--radius-card)*1.2)] p-7 motion-safe:animate-[fade-in_0.5s_ease-out_both]",
                plan.highlighted ? "bg-ink text-white shadow-[0_40px_80px_-40px_rgb(253_77_0/0.6)] ring-1 ring-orange-500/50" : "border border-line bg-white",
              )}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {plan.highlighted ? (
                <span className="absolute -top-3 left-7 rounded-full bg-gradient-orange px-3 py-1 text-xs font-semibold text-snow">Most popular</span>
              ) : null}
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className={cn("mt-2 text-sm", plan.highlighted ? "text-muted-dark" : "text-muted")}>{plan.description}</p>
              <QuoteBlock plan={plan.name} dark={plan.highlighted} />
              <p className={cn("mt-6 rounded-xl px-4 py-3 text-sm font-medium", plan.highlighted ? "bg-white/[0.06]" : "bg-paper")}>{plan.team}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={cn("mt-0.5 size-4 shrink-0", plan.highlighted ? "text-orange-400" : "text-orange-500")} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <ul key="project" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.projects.map((p, i) => (
            <li
              key={p.name}
              className="flex flex-col rounded-[calc(var(--radius-card)*1.2)] border border-line bg-white p-6 motion-safe:animate-[fade-in_0.5s_ease-out_both]"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-blue-600">{p.days}</p>
              <QuoteBlock plan={p.name} need={p.need} compact />
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-orange-500" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
