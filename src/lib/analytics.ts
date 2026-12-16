export type TrackingEvent = "consultation_start" | "consultation_submit" | "quote_submit" | "installer_apply" | "sign_here_submit" | "sign_here_details" | "sign_here_quote_request" | "phone_click" | "whatsapp_click" | "email_click";

/** Google Analytics 4 measurement ID (public; the GA4 property linked to the signsnwraps-web Firebase project). NEXT_PUBLIC_GA_MEASUREMENT_ID overrides it. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-EBF7PZ0PY7";

/** Google Tag Manager container (public). NEXT_PUBLIC_GTM_ID overrides it. Its Google tag loads GA4 (above), so the site doesn't load GA separately. */
export const GTM_CONTAINER_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5WMMF5W6";

/** Push to the dataLayer for Google Tag Manager triggers (Custom Event = the event name). */
export function pushDataLayer(data: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as Window & { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push(data);
}

/** Staff and private customer pages are never sent to analytics. */
const PRIVATE_PATHS = ["/admin", "/vendor", "/billing", "/account", "/api"];
export const isTrackedPath = (path: string) => !PRIVATE_PATHS.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

/** Lead and contact actions: sent to Google Analytics (mark the submits as key events there), to Tag Manager and to any listeners. */
export function trackEvent(event: TrackingEvent, detail?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("signsnwraps:track", { detail: { event, ...detail } }));
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (!isTrackedPath(window.location.pathname)) return;
  if (gtag) gtag("event", event, { ...detail, page_path: window.location.pathname, page_location: window.location.href });
  pushDataLayer({ event, ...detail, page_path: window.location.pathname, page_location: window.location.href });
}
