"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID, isTrackedPath } from "@/lib/analytics";

/** Google Analytics' own off switch: while window["ga-disable-<id>"] is true it sends nothing. */
const DISABLE_KEY = `ga-disable-${GA_MEASUREMENT_ID}`;
const setDisabled = (disabled: boolean) => { (window as unknown as Record<string, boolean>)[DISABLE_KEY] = disabled; };

/**
 * Google Analytics 4. Google sends the first page view itself when it loads; after that this component sends one per
 * route change (Google doesn't see the Next.js router's history changes). Staff and private pages (admin,
 * vendor, customer billing and account) are switched off with Google's disable flag, set on load, before a click
 * navigates to one, and on every route change. Events come from trackEvent() in lib/analytics.
 * Only runs in production, so local testing doesn't pollute the reports.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const enabled = !!GA_MEASUREMENT_ID && process.env.NODE_ENV === "production";

  const search = useSearchParams().toString();
  const first = useRef(true);

  useEffect(() => {
    if (!enabled) return;
    const tracked = isTrackedPath(pathname);
    setDisabled(!tracked);
    // The first view is sent by gtag's own config; later route changes are sent here.
    if (first.current) { first.current = false; return; }
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (tracked && gtag) gtag("event", "page_view", { page_location: window.location.href, page_path: pathname + (search ? `?${search}` : ""), page_title: document.title });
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

  if (!enabled) return null;
  return <>
    <Script id="ga-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(){ dataLayer.push(arguments); };
      window[${JSON.stringify(DISABLE_KEY)}] = ${JSON.stringify(["/admin", "/vendor", "/billing", "/account", "/api"])}.some(function (p) { return location.pathname === p || location.pathname.indexOf(p + "/") === 0; });
      gtag("js", new Date());
      gtag("config", ${JSON.stringify(GA_MEASUREMENT_ID)});
    `}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
  </>;
}
