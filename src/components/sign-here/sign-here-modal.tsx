"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { SignHereForm } from "@/components/forms/sign-here-form";

/**
 * The Sign Here entry form in a pop-up. Any element with data-sign-here-open opens it, and so does a link to
 * /sign-here#enter (e.g. from a QR code). Native <dialog>: focus stays inside, Esc closes it, the page can't scroll.
 */
export function SignHereModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      // A link to somewhere on this page (e.g. the terms) closes the pop-up so the page can scroll there.
      const inPageLink = target?.closest("dialog a[href^='#']");
      if (inPageLink && inPageLink.getAttribute("href") !== "#enter") { setOpen(false); return; }
      const trigger = target?.closest("[data-sign-here-open]");
      if (!trigger) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    const fromHash = () => { if (window.location.hash === "#enter") setOpen(true); };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("hashchange", fromHash); };
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) { element.showModal(); document.documentElement.classList.add("has-modal"); }
    if (!open && element.open) element.close();
    if (!open) {
      document.documentElement.classList.remove("has-modal");
      // Closing clears #enter so the button (or the link again) can reopen it.
      if (window.location.hash === "#enter") history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [open]);

  return <dialog ref={dialog} className="book-modal sh-modal" aria-label="Enter Sign Here" onClose={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
    <div className="book-modal-inner">
      <button type="button" className="book-modal-close" onClick={() => setOpen(false)} aria-label="Close"><X aria-hidden /></button>
      {open && <>
        <div className="quote-modal-head"><span className="eyebrow">SIGN HERE</span><h2>Get a free sign design ✍️</h2><p>Every Friday we pick 5 local businesses and design their new sign for free. It takes a minute.</p></div>
        <SignHereForm />
      </>}
    </div>
  </dialog>;
}
