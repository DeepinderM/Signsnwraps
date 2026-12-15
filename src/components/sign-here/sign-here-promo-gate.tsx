"use client";

import { usePathname } from "next/navigation";

/** Pages that don't show the Sign Here promo: the page itself, private/staff pages, and pages mid-enquiry or mid-checkout. */
const HIDDEN = [/^\/sign-here/, /^\/admin/, /^\/vendor/, /^\/billing\//, /^\/account/, /^\/wraps\/cart/, /^\/wraps\/checkout/, /^\/book/, /^\/wraps\/book/, /^\/quote/];

export function SignHerePromoGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return HIDDEN.some((pattern) => pattern.test(pathname)) ? null : children;
}
