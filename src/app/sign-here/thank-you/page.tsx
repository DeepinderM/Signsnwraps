import type { Metadata } from "next";
import Link from "next/link";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { pageMetadata, SITE, absoluteUrl } from "@/lib/seo";
import { SIGN_HERE_PATH, SIGN_HERE_PHONE, signHereWhatsApp } from "@/lib/data/sign-here";
import { ShareButtons } from "./share-buttons";
import { SignHereAnimation } from "@/components/sign-here/sign-here-animation";

export const metadata: Metadata = pageMetadata({ title: "You're in! Sign Here entry received", description: "Your Sign Here entry is in. Picks are announced every Friday on @signsnwraps.", path: `${SIGN_HERE_PATH}/thank-you`, noindex: true });

const instagram = SITE.social.find((item) => item.name === "Instagram")!;
const facebook = SITE.social.find((item) => item.name === "Facebook")!;

/** After entering: the free quote is the next step for everyone (no need to be picked), then follow and share. */
export default async function SignHereThanks({ searchParams }: { searchParams: Promise<{ quote?: string }> }) {
  const askedForQuote = (await searchParams).quote === "1";
  return <section className="sh-thanks"><div className="container">
    <SignHereAnimation name="youre-in" className="sh-thanks-anim" />
    <span className="eyebrow">SIGN HERE</span>
    <h1 className="heading-xl">You&apos;re in! <span aria-hidden>🎉</span></h1>
    <p className="body-lg">Picks are announced Friday.</p>

    <div className="sh-thanks-quote">
      {askedForQuote
        ? <><h2>We&apos;ll call you about your quote.</h2><p>You asked for a quote as well, so we&apos;ll be in touch soon. Want to talk now?</p></>
        : <><h2>Can&apos;t wait? Get a free quote within 24 hours.</h2><p>No need to be picked.</p></>}
      <div className="sh-thanks-actions">
        {!askedForQuote && <Link className="button button-orange" href="/quote"><FileText aria-hidden /> Get my quote</Link>}
        <a className="button sh-contact-btn" href={SIGN_HERE_PHONE.tel}><Phone aria-hidden /> Call {SIGN_HERE_PHONE.display}</a>
        <a className="button sh-contact-btn is-whatsapp" href={signHereWhatsApp("Hi Signs N' Wraps, I just entered Sign Here and would like a quote.")} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden /> WhatsApp us</a>
      </div>
      <p className="sh-thanks-book">Or <Link className="text-link" href="/book">book a 15-minute in-store consultation →</Link></p>
    </div>

    <h2 className="sh-share-title">See if you&apos;re picked first</h2>
    <div className="sh-follow-buttons">
      <a className="button sh-follow-ig" href={instagram.url} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
      <a className="button sh-follow-fb" href={facebook.url} target="_blank" rel="noopener noreferrer">Follow on Facebook</a>
    </div>
    <h2 className="sh-share-title">Share with a business mate</h2>
    <ShareButtons url={absoluteUrl(SIGN_HERE_PATH)} text="Signs N' Wraps design a free sign for 5 local businesses every Friday. Enter yours:" />
  </div></section>;
}
