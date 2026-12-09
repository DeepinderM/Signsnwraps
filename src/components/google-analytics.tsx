"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID, GTM_CONTAINER_ID, isTrackedPath, pushDataLayer } from "@/lib/analytics";

/** Google Analytics' own off switch: while window["ga-disable-<id>"] is true it sends nothing. */
const DISABLE_KEY = `ga-disable-${GA_MEASUREMENT_ID}`;
const setDisabled = (disabled: boolean) => { (window as unknown as Record<string, boolean>)[DISABLE_KEY] = disabled; };

/**
 * Google Tag Manager, which also loads Google Analytics 4: the container's Google tag (G-…) sends the first page view
 * and handles gtag() commands from the page. Google doesn't see the Next.js router's page changes, so this component
 * sends a GA page view per route change, and pushes a "virtual_page_view" dataLayer event for every public page
 * (including the first) for other tags. Lead events come from trackEvent() in lib/analytics.
 * Staff and private pages (admin, vendor, customer billing and account) send nothing: GTM isn't loaded when a visit
 * starts on one, and Google's disable flag is set before a click leads to one.
 * Only runs in production, so local testing doesn't pollute the reports.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const enabled = !!GTM_CONTAINER_ID && process.env.NODE_ENV === "production";
  const first = useRef(true);
  // Only load Tag Manager if the visit starts on a public page (never for staff opening admin directly).
  const [load] = useState(() => isTrackedPath(pathname));

  useEffect(() => {
    if (!enabled) return;
    const tracked = isTrackedPath(pathname);
    setDisabled(!tracked);
    if (!tracked) return;
    const page = { page_path: pathname + (search ? `?${search}` : ""), page_location: window.location.href, page_title: document.title };
    pushDataLayer({ event: "virtual_page_view", ...page });
    // The first view is sent by the Google tag when GTM loads; later route changes are sent here.
    if (first.current) { first.current = false; return; }
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "page_view", page);
  }, [enabled, pathname, search]);

  useEffect(() => {
    if (!enabled) return;
    // Switch off as soon as a link to a private page is clicked, before anything on that page can be sent.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("/") && !isTrackedPath(new URL(href, window.location.origin).pathname)) setDisabled(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  if (!enabled || !load) return null;
  return <Script id="gtm" strategy="afterInteractive">{`
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag(){ dataLayer.push(arguments); };
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(GTM_CONTAINER_ID)});
  `}</Script>;
}
