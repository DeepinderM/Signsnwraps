import Image from "next/image";
import Link from "next/link";
import { PenLine } from "lucide-react";
import { caseStudyMockups } from "@/lib/data/case-studies";
import { PICKS_PER_WEEK, SIGN_HERE_PATH } from "@/lib/data/sign-here";

/** Site-wide Sign Here banner at the top of public pages (see SignHerePromoGate). "Enter now" opens the entry pop-up. */
export function SignHerePromo() {
  // One real mock-up per client, three of them.
  const mockups = caseStudyMockups().filter((mockup, i, all) => all.findIndex((other) => other.slug === mockup.slug) === i).slice(0, 3);
  return <aside className="sh-promo" aria-labelledby="sh-promo-title"><div className="container sh-promo-grid">
    <div className="sh-promo-text">
      <span className="eyebrow">FREE EVERY FRIDAY</span>
      <h2 id="sh-promo-title"><span className="label-full">Sign Here. Get a free sign design. <span aria-hidden>✍️</span></span><span className="label-short">Free sign design, every Friday</span></h2>
      <p>Every Friday we pick {PICKS_PER_WEEK} local businesses and design their new sign for free.</p>
    </div>
    <div className="sh-promo-mockups" aria-hidden>
      {mockups.map((mockup) => <Image key={mockup.src} src={mockup.src} alt="" width={mockup.width} height={mockup.height} sizes="120px" />)}
    </div>
    <div className="sh-promo-actions">
      <button type="button" className="button button-orange" data-sign-here-open aria-haspopup="dialog">Enter now <PenLine aria-hidden /></button>
      <Link className="sh-promo-more" href={SIGN_HERE_PATH}>How it works →</Link>
    </div>
  </div></aside>;
}
