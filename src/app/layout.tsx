import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { offices, site } from "@/content/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { WaveBackground } from "@/components/motion/wave-background";
import "./globals.css";

/* Inter Tight (SIL Open Font License) is the primary site font. */
const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-primary",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Web, app and software development agency`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, images: ["/brand/logo-original.png"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#04070d" };

/**
 * Runs before first paint: applies the saved theme (dark is the default) so the page never flashes
 * the wrong colors. The toggle in the header writes the same localStorage key.
 */
const themeScript = `(function(){var d=document.documentElement,t="dark";try{t=localStorage.getItem("fs-theme-v2")==="light"?"light":"dark"}catch(e){}d.dataset.theme=t;d.classList.add("js");var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="light"?"#f6f7f9":"#04070d"})()`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-mark.png`,
  email: site.email,
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: offices[0].street,
    addressLocality: offices[0].locality,
    postalCode: offices[0].postalCode,
    addressCountry: offices[0].countryCode,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: site.phoneE164,
    email: site.email,
    areaServed: "Worldwide",
    availableLanguage: ["English", "Bengali"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${interTight.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Applies the saved theme and marks JS as available before paint, so neither colors nor reveal animations flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <MotionProvider>
          <div aria-hidden data-scroll-progress className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#ffb547,#fd4d00,#00d4ff)] motion-reduce:hidden" style={{ transform: "scaleX(0)" }} />
          <WaveBackground />
          <div className="relative z-[1]">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
