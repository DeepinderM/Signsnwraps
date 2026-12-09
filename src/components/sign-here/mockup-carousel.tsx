"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type ShowcaseMockup = { src: string; alt: string; width: number; height: number; client: string; slug: string };

/** Real mock-ups we've made for clients, one at a time: advances by itself (paused on hover, focus or reduced motion). */
export function MockupCarousel({ mockups, interval = 3500 }: { mockups: ShowcaseMockup[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = mockups.length;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [paused, count, interval]);

  if (!count) return null;
  const current = mockups[index];
  return <figure className="sh-carousel" aria-roledescription="carousel" aria-label="Mock-ups we've made for clients"
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
    <div className="sh-carousel-frame">
      {mockups.map((mockup, i) => <Image key={mockup.src} src={mockup.src} alt={mockup.alt} width={mockup.width} height={mockup.height} sizes="(max-width: 900px) 100vw, 560px"
        priority={i === 0} loading={i === 0 ? undefined : "lazy"} className={i === index ? "is-on" : ""} aria-hidden={i !== index} />)}
      <span className="sh-carousel-tag">Real mock-up</span>
      <button type="button" className="sh-carousel-nav is-prev" onClick={() => go(-1)} aria-label="Previous mock-up"><ChevronLeft aria-hidden /></button>
      <button type="button" className="sh-carousel-nav is-next" onClick={() => go(1)} aria-label="Next mock-up"><ChevronRight aria-hidden /></button>
    </div>
    <figcaption aria-live="polite"><span>Made for <Link href={`/case-studies/${current.slug}`}>{current.client}</Link></span><small>{index + 1} / {count}</small></figcaption>
  </figure>;
}
