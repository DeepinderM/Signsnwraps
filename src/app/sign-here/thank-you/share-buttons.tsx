"use client";

import { useState } from "react";

/** Pre-filled share links for the Sign Here page, plus copy link (and the phone's share sheet where available). */
export function ShareButtons({ url, text }: { url: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const message = `${text} ${url}`;
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(message)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "SMS", href: `sms:?&body=${encodeURIComponent(message)}` },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent("Free sign design for your business")}&body=${encodeURIComponent(message)}` },
  ];
  async function share() {
    if (navigator.share) { try { await navigator.share({ title: "Sign Here", text, url }); return; } catch { /* closed */ } }
    await navigator.clipboard?.writeText(url).catch(() => undefined);
    setCopied(true);
  }
  return <div className="sh-share">
    {links.map((link) => <a key={link.label} className="button button-light" href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{link.label}</a>)}
    <button type="button" className="button button-light" onClick={share}>{copied ? "Link copied" : "Copy link"}</button>
  </div>;
}
