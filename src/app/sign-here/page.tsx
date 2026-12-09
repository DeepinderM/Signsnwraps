import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Factory, MessageCircle, PenLine, Share2, Sparkles, UserPlus, Megaphone } from "lucide-react";
import { pageMetadata, SITE } from "@/lib/seo";
import { FaqSection } from "@/components/seo/faq-section";
import { SignHereModal } from "@/components/sign-here/sign-here-modal";
import { PICKS_PER_WEEK, signHereFaqs, signHereInstagramPosts, signHerePicks } from "@/lib/data/sign-here";
import { InstagramReel } from "@/components/case-studies/instagram-reel";
import { caseStudyMockups, getCaseStudy } from "@/lib/data/case-studies";
import { MockupCarousel } from "@/components/sign-here/mockup-carousel";
import { SocialLinks } from "@/components/layout/social-links";

export const metadata: Metadata = pageMetadata({
  title: "Sign Here: Get a Free Sign Design",
  description: `Every Friday Signs N' Wraps picks ${PICKS_PER_WEEK} local businesses and designs their new sign for free. Enter your business in a minute: no catch, no obligation.`,
  path: "/sign-here",
});

const steps = [
  { icon: PenLine, title: "Enter your business", text: "Fill in the form below, or write your business name on our window in Laverton North." },
  { icon: UserPlus, title: "Follow @signsnwraps", text: "Follow us on Instagram and Facebook so you see when picks go up." },
  { icon: Sparkles, title: `Every Friday we pick ${PICKS_PER_WEEK}`, text: "We design their new sign. Free." },
  { icon: Share2, title: "We post and tag you", text: "Your mock-up goes up on our pages with your business tagged, so you can share it." },
];
const instagram = SITE.social.find((item) => item.name === "Instagram")!;
const facebook = SITE.social.find((item) => item.name === "Facebook")!;

export default function SignHerePage() {
  const picks = signHerePicks.slice(0, PICKS_PER_WEEK);
  // Every mock-up we've made for a client (hero slideshow), and one per client for the examples grid.
  const mockups = caseStudyMockups();
  const examples = mockups.filter((mockup, i) => mockups.findIndex((other) => other.slug === mockup.slug) === i);
  return <div className="sh-page">
    <section className="sh-hero"><div className="container sh-hero-grid">
      <div>
        <span className="eyebrow">FREE EVERY FRIDAY</span>
        <h1 className="heading-xl">Sign Here.<br />Get a free sign design. <span aria-hidden>✍️</span></h1>
        <p className="body-lg">Every Friday we pick {PICKS_PER_WEEK} local businesses and design their new sign for free.</p>
        <button type="button" className="button button-orange sh-hero-cta" data-sign-here-open aria-haspopup="dialog">Enter now <PenLine aria-hidden /></button>
      </div>
      <MockupCarousel mockups={mockups} />
    </div></section>

    <section className="section sh-steps-section"><div className="container">
      <span className="eyebrow">HOW IT WORKS</span><h2 className="heading-lg">Four steps. One free design.</h2>
      <ol className="sh-steps">{steps.map((step, index) => <li key={step.title}><span className="sh-step-icon"><step.icon aria-hidden /></span><b><i>{index + 1}</i> {step.title}</b><p>{step.text}</p></li>)}</ol>
    </div></section>

    <section className="section sh-enter"><div className="container sh-enter-grid">
      <div>
        <span className="eyebrow">ENTER NOW</span><h2 className="heading-lg">Put your business in the draw.</h2>
        <p className="body-lg">It takes a minute. Add your logo and a photo of your shopfront or vehicle if you have them: it helps us make your mock-up look real.</p>
      </div>
      <div className="sh-enter-card">
        <h3 className="sh-get-title">What you get</h3>
        <ul className="sh-get">
          <li><BadgeCheck aria-hidden /> A professional sign mock-up of your business</li>
          <li><Megaphone aria-hidden /> Posted and tagged on our Instagram and Facebook (free exposure)</li>
          <li><MessageCircle aria-hidden /> A no-pressure chat if you want to make it real</li>
        </ul>
        <button type="button" className="button button-orange sh-enter-button" data-sign-here-open aria-haspopup="dialog">Enter Sign Here ✍️</button>
        <p className="sign-here-small">Free · one entry per business · no obligation</p>
      </div>
    </div></section>

    <section className="section sh-picks"><div className="container">
      <span className="eyebrow">{picks.length ? "THIS WEEK'S PICKS" : "EXAMPLE MOCK-UPS"}</span>
      <h2 className="heading-lg">{picks.length ? "This week's picks." : "The kind of mock-up you'll get."}</h2>
      {!picks.length && <p className="body-lg">The first picks go up this Friday. Until then, here are mock-ups we&apos;ve made for real clients.</p>}
      <div className="sh-picks-grid">
        {picks.length ? picks.map((pick) => <figure key={pick.business}><Image src={pick.image} alt={pick.alt} width={800} height={600} sizes="(max-width: 700px) 100vw, 33vw" /><figcaption><b>{pick.business}</b><small>{pick.suburb}</small></figcaption></figure>)
          : examples.map((example) => <figure key={example.src}><span className="sh-example-tag">Example</span><Image src={example.src} alt={example.alt} width={example.width} height={example.height} sizes="(max-width: 700px) 100vw, 33vw" /><figcaption><b>{example.client}</b><small>Mock-up we made · <Link href={`/case-studies/${example.slug}`}>see the finished job</Link></small></figcaption></figure>)}
      </div>
    </div></section>

    <section className="section sh-follow"><div className="container">
      <h2 className="heading-lg">Winners are announced on Instagram first <span aria-hidden>👀</span></h2>
      <p className="body-lg">Follow @signsnwraps so you don&apos;t miss your mock-up.</p>
      <div className="sh-follow-buttons">
        <a className="button sh-follow-ig" href={instagram.url} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
        <a className="button sh-follow-fb" href={facebook.url} target="_blank" rel="noopener noreferrer">Follow on Facebook</a>
      </div>
      <SocialLinks className="sh-follow-icons" />
    </div></section>

    {signHereInstagramPosts.length > 0 && <section className="section sh-insta"><div className="container">
      <div className="sh-insta-head"><div><span className="eyebrow">ON INSTAGRAM</span><h2 className="heading-lg">Latest from @signs.n.wraps</h2></div>
        <a className="text-link" href={instagram.url} target="_blank" rel="noopener noreferrer">See all posts on Instagram →</a></div>
      <div className={`sh-insta-grid${signHereInstagramPosts.length === 1 ? " is-single" : ""}`}>{signHereInstagramPosts.map((post) => { const study = post.caseStudy ? getCaseStudy(post.caseStudy) : undefined; return <div key={post.id} className="sh-insta-post">
        <InstagramReel id={post.id} kind="post" title={study ? `${study.client} on Signs N' Wraps' Instagram` : "Signs N' Wraps post on Instagram"} />
        {study && <Link className="sh-insta-case" href={`/case-studies/${study.slug}`} aria-label={`Read the ${study.client.replace(/ Pty Ltd$/i, "")} case study`}>{study.client.replace(/ Pty Ltd$/i, "")} case study →</Link>}
      </div>; })}</div>
    </div></section>}

    <section className="sh-trust"><div className="container sh-trust-row">
      <span><Factory aria-hidden /> Made locally · written warranty on every sign</span>
      <span>Proud partner of Quick Signage, QuickNeons and BannerGuru</span>
      <Link className="text-link" href="/case-studies">See our real jobs →</Link>
    </div></section>

    <FaqSection items={signHereFaqs} title="Sign Here questions." intro="It's free, there's no obligation, and five businesses are picked every Friday." />

    <SignHereModal />

    <section className="section sh-terms" id="terms"><div className="container">
      <h2>Sign Here terms</h2>
      <ul>
        <li>One entry per business.</li>
        <li>Picks are at Signs N&apos; Wraps&apos; discretion and have no cash value.</li>
        <li>Mock-ups are concept designs only.</li>
        <li>Clean entries only: offensive names are removed.</li>
        <li>We store your entry details securely and use them to run Sign Here and contact you about your entry. We only send tips and offers if you tick that box, and you can unsubscribe any time. See our <Link href="/legal/privacy">privacy policy</Link>.</li>
      </ul>
    </div></section>
  </div>;
}
