"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { SignHereForm } from "@/components/forms/sign-here-form";
import { PICKS_PER_WEEK, SIGN_HERE_PATH } from "@/lib/data/sign-here";

/** Pages where the pop-up isn't available (staff, private and checkout pages). */
const HIDDEN = [/^\/admin/, /^\/vendor/, /^\/billing\//, /^\/account/, /^\/wraps\/cart/, /^\/wraps\/checkout/];

/**
 * The Sign Here entry form as a pop-up, on every public page. Anything with data-sign-here-open opens it, and so does
 * a link ending in #enter (e.g. /sign-here#enter from a QR code or ad). Native <dialog>: focus stays inside, Esc closes.
 */
export function SignHereModal() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const hidden = HIDDEN.some((pattern) => pattern.test(pathname));
  // Close when the page changes (e.g. after entering, on the way to the thank-you page): adjusted during render.
  const [shownOn, setShownOn] = useState(pathname);
  if (shownOn !== pathname) { setShownOn(pathname); if (open) setOpen(false); }

  useEffect(() => {
    if (hidden) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      // A link to somewhere on this page (e.g. the terms) closes the pop-up so the page can scroll there.
      const inPageLink = target?.closest("dialog.sh-modal a[href^='#']");
      if (inPageLink && inPageLink.getAttribute("href") !== "#enter") { setOpen(false); return; }
      const trigger = target?.closest("[data-sign-here-open], a[href='#enter'], a[href='/sign-here#enter']");
      if (!trigger) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    const fromHash = () => { if (window.location.hash === "#enter") setOpen(true); };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("hashchange", fromHash); };
  }, [hidden, pathname]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) { element.showModal(); document.documentElement.classList.add("has-modal"); }
    if (!open && element.open) element.close();
    if (!open) {
      document.documentElement.classList.remove("has-modal");
      if (window.location.hash === "#enter") history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [open]);


  if (hidden) return null;
  return <dialog ref={dialog} className="book-modal sh-modal" aria-label="Enter Sign Here" onClose={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
    <div className="book-modal-inner">
      <button type="button" className="book-modal-close" onClick={() => setOpen(false)} aria-label="Close"><X aria-hidden /></button>
      {open && <>
        <div className="quote-modal-head"><span className="eyebrow">FREE EVERY FRIDAY</span><h2>Get a free sign design ✍️</h2><p>Every Friday we pick {PICKS_PER_WEEK} local businesses and design their new sign for free.</p>{pathname !== SIGN_HERE_PATH && <Link className="sh-modal-learn" href={SIGN_HERE_PATH}>How it works →</Link>}</div>
        <SignHereForm />
      </>}
    </div>
  </dialog>;
}
