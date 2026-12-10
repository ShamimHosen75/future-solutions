import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./logo-mark";

/** `compact` shrinks the mark a little, for the condensed header. */
export const Logo = ({ className, id = "logo", compact = false }: { className?: string; id?: string; compact?: boolean }) => (
  <Link href="/" className={cn("group flex items-center gap-2 min-[400px]:gap-3", className)} aria-label={`${site.name} home`}>
    <LogoMark id={id} className={cn("transition-[transform,width,height] duration-500 group-hover:rotate-[-8deg] group-hover:scale-110", compact ? "h-9 w-8 sm:h-10 sm:w-9" : "h-10 w-9 min-[400px]:h-11 min-[400px]:w-10 sm:h-12 sm:w-11")} />
    <span className="leading-none">
      <span className={cn("whitespace-nowrap text-[18px] min-[400px]:text-[20px] font-semibold tracking-tight text-white transition-[font-size] duration-500", compact ? "sm:text-[21px]" : "sm:text-[23px]")}>
        Future<span className="text-gradient-brand"> Solutions</span>
        <span className="ml-1 rounded-md border border-white/20 px-1.5 py-0.5 align-middle text-[12px] sm:text-[13px] font-bold tracking-wider text-white/90">IT</span>
      </span>
    </span>
  </Link>
);
