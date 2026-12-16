// Sign Here: the weekly free sign design giveaway (/sign-here). Entries are stored as enquiries of type "sign-here".
// Add each Friday's picks to `signHerePicks` (newest first); until there are any, the page shows the examples.

export const SIGN_HERE_PATH = "/sign-here";
/** Quick contact on the Sign Here pages: the studio mobile, for calls and WhatsApp. */
export const SIGN_HERE_PHONE = { display: "0415 153 767", tel: "tel:+61415153767" };
export const signHereWhatsApp = (text: string) => `https://wa.me/61415153767?text=${encodeURIComponent(text)}`;
export const PICKS_PER_WEEK = 5;

export const signHereSignTypes = ["Shopfront sign", "Lightbox", "3D letters", "Van/ute wrap", "Not sure"] as const;
export type SignHereSignType = (typeof signHereSignTypes)[number];
export const signHereTimings = ["As soon as possible", "Within a month", "In 1–3 months", "Just looking"] as const;

export type SignHerePick = { business: string; suburb: string; image: string; alt: string; week: string };
/** This week's picks (newest first), e.g. { business: "…", suburb: "Laverton", image: "/media/sign-here/…webp", alt: "…", week: "2026-12-12" }. */
export const signHerePicks: SignHerePick[] = [];

/** Until the first picks are posted, the page shows mock-ups we've made for real clients (from the case studies). */

/** Instagram posts shown on the page (the id from instagram.com/p/<id>/), newest first, each with the case study it's about. */
export const signHereInstagramPosts: { id: string; caseStudy?: string }[] = [
  { id: "DgratxgAcQw", caseStudy: "lentils-indian-cuisine-armstrong-creek-signage" },
  { id: "DgqjyNKCJ3u", caseStudy: "bombay-real-estate-truganina-signage" },
  { id: "DgobBRQI69T", caseStudy: "car-pro-automotive-3d-signage-geelong" },
  { id: "DgoaAkXIwPa", caseStudy: "feelgood-australia-laverton-north-building-sign" },
];

export const signHereFaqs = [
  { question: "Is it really free?", answer: "Yes. No catch, no obligation. If you're picked, we design your sign mock-up for free." },
  { question: "Who can enter?", answer: "Any business. Local businesses in Melbourne's west get priority." },
  { question: "How are picks chosen?", answer: "Each Friday we pick five entries, aiming for a variety of businesses and sign types. Picks are at Signs N' Wraps' discretion." },
  { question: "When will I hear back?", answer: "We'll be in touch soon after you enter. Picks are announced every Friday on Instagram and Facebook (@signsnwraps), and we contact the businesses we pick." },
  { question: "Can I get a quote without being picked?", answer: "Yes. Tick \"I'd also like a quote\" after entering, or get a quote any time: we aim to reply within 24 hours." },
  { question: "What if I'm not picked?", answer: "Everyone who enters gets a free \"sign check\": a quick tip on their current sign, plus an invitation to a free quote." },
  { question: "Do I have to buy a sign?", answer: "No. If you love your mock-up, we can make it real, but there's no obligation." },
];

/** "Joe's Pizza Pty Ltd" and "joes pizza" count as the same business. */
export const businessKey = (name: string) => name.toLowerCase().normalize("NFKD").replace(/\b(pty|ltd|limited|co|the)\b/g, "").replace(/[^a-z0-9]/g, "").slice(0, 80);
