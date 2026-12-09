// Sign Here: the weekly free sign design giveaway (/sign-here). Entries are stored as enquiries of type "sign-here".
// Add each Friday's picks to `signHerePicks` (newest first); until there are any, the page shows the examples.

export const SIGN_HERE_PATH = "/sign-here";
export const PICKS_PER_WEEK = 5;

export const signHereSignTypes = ["Shopfront sign", "Lightbox", "3D letters", "Van/ute wrap", "Not sure"] as const;
export type SignHereSignType = (typeof signHereSignTypes)[number];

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
  { question: "When will I hear back?", answer: "Picks are posted every Friday on Instagram and Facebook (@signsnwraps), and we email the businesses we pick." },
  { question: "Do I have to buy a sign?", answer: "No. If you love your mock-up, we can make it real, but there's no obligation." },
];

/** "Joe's Pizza Pty Ltd" and "joes pizza" count as the same business. */
export const businessKey = (name: string) => name.toLowerCase().normalize("NFKD").replace(/\b(pty|ltd|limited|co|the)\b/g, "").replace(/[^a-z0-9]/g, "").slice(0, 80);
