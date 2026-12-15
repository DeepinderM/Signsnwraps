import Image from "next/image";
import Link from "next/link";
import { PenLine } from "lucide-react";
import { caseStudyMockups } from "@/lib/data/case-studies";
import { PICKS_PER_WEEK, SIGN_HERE_PATH } from "@/lib/data/sign-here";

/** Site-wide promo for Sign Here (shown above the footer on public pages; see SignHerePromoGate). */
export function SignHerePromo() {
  // One real mock-up per client, three of them.
  const mockups = caseStudyMockups().filter((mockup, i, all) => all.findIndex((other) => other.slug === mockup.slug) === i).slice(0, 3);
  return <section className="sh-promo" aria-labelledby="sh-promo-title"><div className="container sh-promo-grid">
    <div className="sh-promo-text">
      <span className="eyebrow">FREE EVERY FRIDAY</span>
      <h2 id="sh-promo-title">Sign Here. Get a free sign design. <span aria-hidden>✍️</span></h2>
      <p>Every Friday we pick {PICKS_PER_WEEK} local businesses and design their new sign for free. No catch, no obligation.</p>
      <div className="sh-promo-actions">
        <Link className="button button-orange" href={`${SIGN_HERE_PATH}#enter`}>Enter now <PenLine aria-hidden /></Link>
        <Link className="sh-promo-more" href={SIGN_HERE_PATH}>How it works →</Link>
      </div>
    </div>
    <div className="sh-promo-mockups" aria-hidden>
      {mockups.map((mockup) => <Image key={mockup.src} src={mockup.src} alt="" width={mockup.width} height={mockup.height} sizes="(max-width: 900px) 30vw, 220px" />)}
    </div>
  </div></section>;
}
