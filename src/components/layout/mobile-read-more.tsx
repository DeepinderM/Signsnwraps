"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Supporting paragraphs that phones hide behind "Read more" (see the matching rules in globals.css). */
const HIDDEN = [".section-head > .body-lg", ".section-head > p", ".media-gallery-side .body-lg", ".metal-cap-text .body-lg", ".sign-brand-story-copy > p", ".industries-strip .body-lg", ".partners-cards-heading > p", ".partner-card > p", ".signs-fleet-inner .body-lg", ".cs-card-meta > p", ".faq-answer-lead", ".consult-inner p", ".colour-layout .body-lg", ".wraps-preview-note", ".ausppf-inner p", ".signs-service-detail .body-lg", ".about-facts-lead", ".about-belief p", ".value-card > p"];
/** Hero intros: trimmed to two lines on phones, "Read more" shows the rest. */
const CLAMPED = [".signs-hero", ".wraps-hero", ".sign-detail-hero", ".wrap-service-hero", ".about-hero", ".catalog-hero", ".location-hero", ".trade-hero", ".contact-hero"].map((hero) => `${hero} .body-lg`);
const PHONE = "(max-width: 700px)";

/**
 * On phones, adds a "Read more" button after each hidden or trimmed paragraph so the full text is one tap away.
 * Desktop shows everything and never sees the buttons. Paragraphs inside a link (whole-card links) get no button.
 */
export function MobileReadMore() {
  const pathname = usePathname();
  useEffect(() => {
    const added: HTMLButtonElement[] = [];
    const setUp = () => {
      if (!window.matchMedia(PHONE).matches) return;
      const targets = [...document.querySelectorAll<HTMLElement>(`main :is(${HIDDEN.join(",")}), main :is(${CLAMPED.join(",")})`)];
      for (const target of targets) {
        if (target.dataset.readMore || target.closest("a")) continue;
        const clamped = target.matches(CLAMPED.join(","));
        // A trimmed intro that already fits in two lines needs no button.
        if (clamped && target.scrollHeight <= target.clientHeight + 2) continue;
        target.dataset.readMore = "1";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "read-more";
        button.textContent = "Read more";
        button.setAttribute("aria-expanded", "false");
        button.addEventListener("click", () => {
          const open = target.classList.toggle("is-open");
          button.textContent = open ? "Read less" : "Read more";
          button.setAttribute("aria-expanded", String(open));
        });
        target.after(button);
        added.push(button);
      }
    };
    // After the page has painted, so trimmed intros can be measured.
    const frame = requestAnimationFrame(setUp);
    return () => {
      cancelAnimationFrame(frame);
      for (const button of added) { const target = button.previousElementSibling as HTMLElement | null; if (target) { delete target.dataset.readMore; target.classList.remove("is-open"); } button.remove(); }
    };
  }, [pathname]);
  return null;
}
