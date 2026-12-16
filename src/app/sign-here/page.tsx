import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Factory, FileText, Gift, Lightbulb, Megaphone, MessageCircle, PenLine, Phone, Share2, Sparkles, Trophy, UserPlus } from "lucide-react";
import { pageMetadata, SITE } from "@/lib/seo";
import { FaqSection } from "@/components/seo/faq-section";
import { PICKS_PER_WEEK, SIGN_HERE_PHONE, signHereFaqs, signHereInstagramPosts, signHerePicks, signHereWhatsApp } from "@/lib/data/sign-here";
import { InstagramReel } from "@/components/case-studies/instagram-reel";
import { caseStudyMockups, getCaseStudy } from "@/lib/data/case-studies";
import { SocialLinks } from "@/components/layout/social-links";

export const metadata: Metadata = pageMetadata({
  title: "Sign Here: Get a Free Sign Design",
  description: `Every Friday Signs N' Wraps picks ${PICKS_PER_WEEK} local businesses and designs their new sign for free. Enter your business in a minute: no catch, no obligation.`,
  path: "/sign-here",
});

const steps = [
  { icon: PenLine, title: "Enter your business", text: "Tap Enter free and fill in four quick fields, or write your business name on our window in Laverton North." },
  { icon: Sparkles, title: `Every Friday we pick ${PICKS_PER_WEEK}`, text: "We design their new sign. Free." },
  { icon: Share2, title: "We post and tag you", text: "Your mock-up goes up on our pages with your business tagged, so you can share it." },
];
const instagram = SITE.social.find((item) => item.name === "Instagram")!;
const facebook = SITE.social.find((item) => item.name === "Facebook")!;

export default function SignHerePage() {
  const picks = signHerePicks.slice(0, PICKS_PER_WEEK);
  // One real mock-up per client (8 at most), shown lower down.
  const mockups = caseStudyMockups();
  const examples = mockups.filter((mockup, i) => mockups.findIndex((other) => other.slug === mockup.slug) === i).slice(0, 8);
  return <div className="sh-page">
    <section className="sh-hero"><div className="container sh-hero-grid">
      <div className="sh-hero-head">
        <span className="eyebrow">FREE EVERY FRIDAY</span>
        <h1 className="heading-xl">Sign Here.<br />Get a free sign design. <span aria-hidden>✍️</span></h1>
        <p className="body-lg">Every Friday we pick {PICKS_PER_WEEK} local businesses and design their new sign for free.</p>
      </div>
      <div className="sh-hero-paths">
        <Link className="sh-quote-path" href="/quote">Don&apos;t want to wait for Friday? <b>Get a quote in 24 hours →</b></Link>
        <div className="sh-contact">
          <a className="sh-contact-btn" href={SIGN_HERE_PHONE.tel}><Phone aria-hidden /> Call {SIGN_HERE_PHONE.display}</a>
          <a className="sh-contact-btn is-whatsapp" href={signHereWhatsApp("Hi Signs N' Wraps, I saw Sign Here and have a question about a sign.")} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden /> WhatsApp us</a>
        </div>
      </div>
      <div className="sh-hero-form sh-hero-cta-card">
        <div className="sh-hero-thumbs" aria-hidden>{examples.slice(0, 3).map((mockup) => <Image key={mockup.src} src={mockup.src} alt="" width={mockup.width} height={mockup.height} sizes="160px" />)}</div>
        <p className="sh-hero-cta-lead">Real mock-ups we&apos;ve made for local businesses. Yours could be next.</p>
        <button type="button" className="button button-orange sign-here-submit" data-sign-here-open aria-haspopup="dialog">Enter free ✍️</button>
        <p className="sh-form-meta">30 seconds · 4 fields · Free</p>
      </div>
    </div></section>

    <section className="section sh-steps-section"><div className="container">
      <span className="eyebrow">HOW IT WORKS</span><h2 className="heading-lg">Three steps. One free design.</h2>
      <ol className="sh-steps">{steps.map((step, index) => <li key={step.title}><span className="sh-step-icon"><step.icon aria-hidden /></span><b><i>{index + 1}</i> {step.title}</b><p>{step.text}</p></li>)}</ol>
      <p className="sh-bonus"><UserPlus aria-hidden /> <span><b>Bonus:</b> follow <a href={instagram.url} target="_blank" rel="noopener noreferrer">@signs.n.wraps</a> to see if you&apos;re picked first.</span></p>
    </div></section>

    <section className="section sh-enter"><div className="container sh-get-grid">
      <div className="sh-get-card">
        <h3 className="sh-get-title"><Trophy aria-hidden /> The 5 picked each Friday</h3>
        <ul className="sh-get">
          <li><BadgeCheck aria-hidden /> A free professional mock-up of your new sign</li>
          <li><Megaphone aria-hidden /> Posted and tagged on our Instagram and Facebook</li>
          <li><MessageCircle aria-hidden /> A quote to make it real, if you want it</li>
        </ul>
      </div>
      <div className="sh-get-card">
        <h3 className="sh-get-title"><Gift aria-hidden /> Everyone else who enters</h3>
        <ul className="sh-get">
          <li><Lightbulb aria-hidden /> A free &quot;sign check&quot;: a quick tip on your current sign</li>
          <li><FileText aria-hidden /> An invitation to a free quote, no need to be picked</li>
        </ul>
      </div>
      <div className="sh-get-cta"><button type="button" className="button button-orange" data-sign-here-open aria-haspopup="dialog">Enter free ✍️</button><p className="sign-here-small">30 seconds · 4 fields · Free</p></div>
    </div></section>

    <section className="section sh-picks"><div className="container">
      <span className="eyebrow">{picks.length ? "THIS WEEK'S PICKS" : "EXAMPLE MOCK-UPS"}</span>
      <h2 className="heading-lg">{picks.length ? "This week's picks." : "The kind of mock-up you'll get."}</h2>
      {!picks.length && <p className="body-lg">The first picks go up this Friday. Until then, here are real mock-ups we&apos;ve made for clients.</p>}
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

    <section className="section sh-terms" id="terms"><div className="container">
      <h2>Sign Here terms</h2>
      <ul>
        <li>One entry per business.</li>
        <li>Picks are at Signs N&apos; Wraps&apos; discretion and have no cash value.</li>
        <li>Mock-ups are concept designs only.</li>
        <li>Clean entries only: offensive names are removed.</li>
        <li>By entering, you agree that if you&apos;re picked we can post your mock-up and tag your business.</li>
        <li>We store your entry details securely and use them to run Sign Here and contact you about your entry (including a call or text about your entry and a free quote). We only send tips and offers if you tick that box, and you can unsubscribe any time. See our <Link href="/legal/privacy">privacy policy</Link>.</li>
      </ul>
    </div></section>
  </div>;
}
