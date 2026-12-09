export type TrackingEvent = "consultation_start" | "consultation_submit" | "quote_submit" | "installer_apply" | "sign_here_submit" | "phone_click" | "email_click";

/** Google Analytics 4 measurement ID (public; the GA4 property linked to the signsnwraps-web Firebase project). NEXT_PUBLIC_GA_MEASUREMENT_ID overrides it. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-EBF7PZ0PY7";

/** Staff and private customer pages are never sent to analytics. */
const PRIVATE_PATHS = ["/admin", "/vendor", "/billing", "/account", "/api"];
export const isTrackedPath = (path: string) => !PRIVATE_PATHS.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

/** Lead and contact actions: sent to Google Analytics (mark the submits as key events there) and to any listeners. */
export function trackEvent(event: TrackingEvent, detail?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("signsnwraps:track", { detail: { event, ...detail } }));
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (gtag && isTrackedPath(window.location.pathname)) gtag("event", event, { ...detail, page_path: window.location.pathname, page_location: window.location.href });
}
