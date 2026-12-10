import { cn } from "@/lib/cn";
import type { Service } from "@/content/services";
import { NamedIcon } from "./icon-map";

const backgrounds = {
  orange: "bg-[radial-gradient(120%_120%_at_10%_0%,#ffb547_0%,#fe6b01_45%,#7a1f00_100%)]",
  blue: "bg-[radial-gradient(120%_120%_at_90%_0%,#5be3ff_0%,#006bc8_45%,#001a3d_100%)]",
  night: "bg-[radial-gradient(100%_100%_at_50%_0%,#1b2a4a_0%,#04070d_75%)]",
  sand: "bg-[linear-gradient(160deg,#f6e7d4_0%,#e9c9a2_100%)]",
  cyan: "bg-[linear-gradient(160deg,#c9f4ff_0%,#7fd8f5_100%)]",
  ember: "bg-[radial-gradient(120%_120%_at_50%_100%,#fd4d00_0%,#3a0d00_70%)]",
} as const;

const bars = [42, 64, 38, 76, 58, 88, 70, 52, 82, 66, 94, 74];

/**
 * Hero artwork for Websites + Software pages: an app window drawn from the service's own data
 * (its modules, sample numbers and icon), so every product page shows its own screen.
 */
export const ProductMock = ({ service, className }: { service: Service; className?: string }) => {
  const screens = service.screens ?? service.offers.map((o) => o.title);
  const kpis = service.kpis ?? [];
  return (
    <div data-tone="keep" aria-hidden className={cn("relative flex items-center justify-center overflow-hidden", backgrounds[service.theme], className)}>
      <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.18)_1px,transparent_1px)] [background-size:18px_18px] opacity-40" />
      {service.group === "Websites" ? <SiteWindow service={service} screens={screens} /> : <AppWindow service={service} screens={screens} kpis={kpis} />}
    </div>
  );
};

const WindowBar = ({ label }: { label: string }) => (
  <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#0b1220] px-3">
    <span className="size-2 rounded-full bg-[#fe6b01]" />
    <span className="size-2 rounded-full bg-[#ffb547]" />
    <span className="size-2 rounded-full bg-[#00d4ff]" />
    <span className="ml-3 truncate rounded-md bg-white/5 px-2 py-0.5 text-[9px] text-white/50">{label}</span>
  </div>
);

const AppWindow = ({ service, screens, kpis }: { service: Service; screens: string[]; kpis: { label: string; value: string }[] }) => (
  <div className="relative w-[88%] translate-y-[4%] overflow-hidden rounded-xl bg-[#0f1729] text-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10">
    <WindowBar label={`app.futuresolutions.online/${service.slug}`} />
    <div className="grid grid-cols-[30%_1fr]">
      <div className="space-y-1 border-r border-white/10 bg-[#0b1220] p-2.5">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-md bg-[linear-gradient(135deg,#ffb547,#fd4d00)]">
            <NamedIcon name={service.icon} className="size-3 text-white" strokeWidth={2.2} />
          </span>
          <span className="truncate text-[9px] font-semibold">{service.menuLabel ?? service.title}</span>
        </div>
        {screens.slice(0, 7).map((s, i) => (
          <div key={s} className={cn("truncate rounded-md px-2 py-1 text-[9px]", i === 0 ? "bg-white/10 text-white" : "text-white/55")}>
            {s}
          </div>
        ))}
      </div>
      <div className="space-y-2.5 p-3">
        <div className="grid grid-cols-3 gap-2">
          {kpis.map((k, i) => (
            <div key={k.label} className="rounded-lg bg-white/[0.06] p-2 ring-1 ring-white/10">
              <p className="truncate text-[8px] text-white/50">{k.label}</p>
              <p className={cn("mt-0.5 truncate text-[12px] font-semibold tabular-nums", i === 0 ? "text-[#ffb547]" : i === 1 ? "text-[#5be3ff]" : "text-white")}>{k.value}</p>
            </div>
          ))}
        </div>
        <div className="flex h-20 items-end gap-1 rounded-lg bg-white/[0.04] p-2 ring-1 ring-white/10">
          {bars.map((h, i) => (
            <span key={i} className={cn("flex-1 rounded-sm", i % 3 === 1 ? "bg-[#00a3e8]" : "bg-[#fe6b01]")} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="space-y-1.5">
          {service.offers.slice(0, 3).map((o, i) => (
            <div key={o.title} className="flex items-center justify-between rounded-md bg-white/[0.04] px-2 py-1.5">
              <span className="truncate text-[9px] text-white/75">{o.title}</span>
              <span className={cn("rounded-full px-1.5 py-0.5 text-[7px] font-semibold", i === 0 ? "bg-[#fe6b01]/20 text-[#ffb547]" : "bg-[#00a3e8]/20 text-[#5be3ff]")}>
                {i === 0 ? "Live" : "Synced"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const SiteWindow = ({ service, screens }: { service: Service; screens: string[] }) => (
  <div className="relative w-[86%] translate-y-[4%] overflow-hidden rounded-xl bg-white text-[#0a1b35] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-black/10">
    <WindowBar label={`yourbrand.com · ${service.menuLabel ?? service.title}`} />
    <div className="flex items-center justify-between px-4 py-2.5">
      <span className="flex items-center gap-1.5 text-[10px] font-bold">
        <span className="flex size-4 items-center justify-center rounded bg-[linear-gradient(135deg,#ffb547,#fd4d00)]">
          <NamedIcon name={service.icon} className="size-2.5 text-white" strokeWidth={2.4} />
        </span>
        Your brand
      </span>
      <span className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 w-6 rounded-full bg-[#0a1b35]/15" />
        ))}
        <span className="h-3 w-10 rounded-full bg-[#fe6b01]" />
      </span>
    </div>
    <div className="mx-4 rounded-lg bg-[linear-gradient(135deg,#0a1b35,#003a80)] p-4 text-white">
      <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#ffb547]">{screens[0]}</p>
      <p className="mt-1 max-w-[80%] text-[13px] leading-tight font-semibold">{service.headline}</p>
      <span className="mt-2.5 inline-block h-3.5 w-16 rounded-full bg-[#fe6b01]" />
    </div>
    <div className="grid grid-cols-3 gap-2 p-4">
      {screens.slice(1, 7).map((s, i) => (
        <div key={s} className="rounded-md bg-[#f2f5fa] p-2 ring-1 ring-[#0a1b35]/5">
          <span className={cn("block h-6 rounded", i % 2 ? "bg-[#00a3e8]/20" : "bg-[#fe6b01]/15")} />
          <p className="mt-1.5 truncate text-[8px] font-medium text-[#0a1b35]/70">{s}</p>
        </div>
      ))}
    </div>
  </div>
);
