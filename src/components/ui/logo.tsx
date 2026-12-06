import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./logo-mark";

export const Logo = ({ className, id = "logo" }: { className?: string; id?: string }) => (
  <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label={`${site.name} home`}>
    <LogoMark id={id} className="h-11 w-10 transition-transform duration-500 sm:h-12 sm:w-11 group-hover:rotate-[-8deg] group-hover:scale-110" />
    <span className="leading-none">
      <span className="whitespace-nowrap text-[20px] font-semibold tracking-tight text-white sm:text-[23px]">
        Future<span className="text-gradient-brand"> Solutions</span>
        <span className="ml-1 rounded-md border border-white/20 px-1.5 py-0.5 align-middle text-[12px] sm:text-[13px] font-bold tracking-wider text-white/90">IT</span>
      </span>
    </span>
  </Link>
);
