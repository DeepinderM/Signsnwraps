import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, SITE, absoluteUrl } from "@/lib/seo";
import { SIGN_HERE_PATH } from "@/lib/data/sign-here";
import { ShareButtons } from "./share-buttons";

export const metadata: Metadata = pageMetadata({ title: "You're in! Sign Here entry received", description: "Your Sign Here entry is in. Picks are posted every Friday on @signsnwraps.", path: `${SIGN_HERE_PATH}/thank-you`, noindex: true });

const instagram = SITE.social.find((item) => item.name === "Instagram")!;
const facebook = SITE.social.find((item) => item.name === "Facebook")!;

export default function SignHereThanks() {
  return <section className="sh-thanks"><div className="container">
    <span className="eyebrow">SIGN HERE</span>
    <h1 className="heading-xl">You&apos;re in! <span aria-hidden>🎉</span></h1>
    <p className="body-lg">Picks are posted every Friday. Follow @signsnwraps so you don&apos;t miss yours.</p>
    <div className="sh-follow-buttons">
      <a className="button sh-follow-ig" href={instagram.url} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
      <a className="button sh-follow-fb" href={facebook.url} target="_blank" rel="noopener noreferrer">Follow on Facebook</a>
    </div>
    <h2 className="sh-share-title">Share with a business mate</h2>
    <ShareButtons url={absoluteUrl(SIGN_HERE_PATH)} text="Signs N' Wraps design a free sign for 5 local businesses every Friday. Enter yours:" />
    <p className="sh-thanks-book">Can&apos;t wait? <Link className="text-link" href="/book">Book a free consultation →</Link></p>
  </div></section>;
}
