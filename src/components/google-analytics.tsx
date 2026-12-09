"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID, isTrackedPath } from "@/lib/analytics";

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** The standard gtag command queue: commands wait in dataLayer until Google's script has loaded. */
function gtagQueue() {
  const w = window as GtagWindow;
  if (!w.gtag) {
    w.dataLayer = w.dataLayer || [];
    // gtag.js reads the arguments object itself, so this must stay a plain function.
    w.gtag = function gtag() { w.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
    w.gtag("js", new Date());
    w.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  }
  return w.gtag;
}

/**
 * Google Analytics 4. A page view is sent on every route change (the app navigates without full reloads), except on
 * staff and private pages (admin, vendor, customer billing and account). Events come from trackEvent() in lib/analytics.
 * Only runs in production with a measurement ID, so local testing doesn't pollute the reports.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const enabled = !!GA_MEASUREMENT_ID && process.env.NODE_ENV === "production";

  useEffect(() => {
    if (!enabled || !isTrackedPath(pathname)) return;
    gtagQueue()("event", "page_view", { page_path: pathname + (search ? `?${search}` : ""), page_location: window.location.href, page_title: document.title });
  }, [enabled, pathname, search]);

  if (!enabled) return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />;
}
