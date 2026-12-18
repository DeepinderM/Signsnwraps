import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import "./spatial.css";
import "./theme-light.css";
import "./theme-wraps.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SignHerePromo } from "@/components/sign-here/sign-here-promo";
import { SignHerePromoGate } from "@/components/sign-here/sign-here-promo-gate";
import { SignHereModal } from "@/components/sign-here/sign-here-modal";
import { Suspense } from "react";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { GoogleAnalytics } from "@/components/google-analytics";
import { MobileReadMore } from "@/components/layout/mobile-read-more";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { SectionSwitch } from "@/components/layout/section-switch";
import { FloatingActions } from "@/components/layout/floating-actions";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE, SITE_URL, siteGraph } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Signsnwraps | Signage, Vehicle Wraps & PPF in Melbourne", template: `%s | ${SITE.name}` },
  description: "Signage, printing, vehicle wraps, fleet branding and paint protection film from one Laverton North studio in Melbourne. Book a consultation or shop PPF kits.",
  applicationName: SITE.name,
  openGraph: { type: "website", locale: "en_AU", siteName: SITE.name },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Google Search Console ownership check (HTML tag method): set GOOGLE_SITE_VERIFICATION in Vercel to the tag's content value.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AU" data-scroll-behavior="smooth"><body><JsonLd data={siteGraph()} /><AnalyticsTracker /><Suspense fallback={null}><GoogleAnalytics /></Suspense><Header /><main><SectionSwitch /><Breadcrumbs /><SignHerePromoGate><SignHerePromo /></SignHerePromoGate>{children}</main><SignHereModal /><MobileReadMore /><Footer /><FloatingActions /></body></html>;
}
