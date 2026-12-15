// Corflute signs at any size. Client-safe: used by the quote calculator and the server price check. Prices ex GST.
//
// Pricing comes from the corflute price list (docs/Product (product.template) (16).xlsx, the 5 mm corflutes with
// eyelets). The list barely changes with size (and at volume sometimes goes the wrong way), so at each listed quantity
// (1, 5, 10, 15, 20, 50) a per-sign price of "fixed + per m²" is fitted to the standard sizes, with at least
// MIN_PER_M2_CENTS per m² so a bigger sign always costs more. Quantities in between are on a straight line between those
// totals (past 50, at the 50-sign rate), so more signs always cost more too. Every sign is also planned on 2400 x 1200 sheets, and jobs of 10+ sheets are charged a flat rate
// for every sheet (CORFLUTE.sheetRates: 10–15 sheets $60 each, more than 15 sheets $55 each), whatever the price list
// says. So that more signs never cost less: a job under 10 sheets never costs more than 10 sheets at $60 ($600), and a
// job never costs less than the biggest job of the tier below it (16 × $55 < 15 × $60, so 16 sheets are $900).
// In every case a job costs at least CORFLUTE.minSheetCents ($55) for each sheet it uses.

import type { AcpPanel } from "./acp-panels";

type Standard = { name: string; widthMm: number; heightMm: number; totals: Record<number, number> };
/** Price-list totals (cents) by quantity. The 600 x 1200 board ($110 for one) is left out: it doesn't fit the rest of the list. */
export const CORFLUTE_STANDARDS: Standard[] = [
  { name: "600 x 400", widthMm: 600, heightMm: 400, totals: { 1: 4000, 5: 6500, 10: 11200, 15: 14200, 20: 18500 } },
  { name: "600 x 800", widthMm: 600, heightMm: 800, totals: { 1: 3900, 5: 6400, 10: 11400, 15: 14400, 20: 19400 } },
  { name: "600 x 900", widthMm: 600, heightMm: 900, totals: { 1: 3950, 5: 7950, 10: 11950, 15: 15950, 20: 17950, 50: 38950 } },
  { name: "800 x 1200", widthMm: 800, heightMm: 1200, totals: { 1: 3800, 5: 13800, 10: 20800, 15: 29800, 20: 34400, 50: 78800 } },
  { name: "900 x 1200", widthMm: 900, heightMm: 1200, totals: { 1: 4000, 5: 14000, 10: 21000, 15: 30000, 20: 38000 } },
  { name: "1200 x 1200", widthMm: 1200, heightMm: 1200, totals: { 1: 4300, 5: 7900, 10: 11100, 15: 14600, 20: 18300, 50: 36300 } },
];

export const CORFLUTE = {
  sheet: { widthMm: 2400, heightMm: 1200 },
  /** Flat per-sheet rates (in order): a job using at least `fromSheets` sheets pays `cents` for every sheet. Fewer sheets than the first tier: the price list. */
  sheetRates: [{ fromSheets: 10, cents: 6_000 }, { fromSheets: 16, cents: 5_500 }],
  /** In every case a job costs at least this much per sheet it uses. */
  minSheetCents: 5_500,
};

/** Sheet-rate charge for a job using `sheets` sheets (null under the first tier): every sheet at the job's tier rate. */
export function corfluteSheetCharge(sheets: number) {
  const tiers = CORFLUTE.sheetRates;
  const index = tiers.map((tier) => tier.fromSheets <= sheets).lastIndexOf(true);
  if (index < 0) return null;
  const rate = tiers[index].cents;
  // Never less than the largest job of the tier below (e.g. 16 × $55 = $880 would undercut 15 × $60 = $900).
  const floor = index > 0 ? (tiers[index].fromSheets - 1) * tiers[index - 1].cents : 0;
  return { cents: Math.max(sheets * rate, floor), rate, floored: sheets * rate < floor };
}
/** "10–15 sheets: $60 per sheet · more than 15 sheets: $55 per sheet" */
export const corfluteRatesText = (money: (cents: number) => string) => CORFLUTE.sheetRates.map((tier, i, all) => {
  const next = all[i + 1];
  return `${next ? `${tier.fromSheets}–${next.fromSheets - 1}` : `more than ${tier.fromSheets - 1}`} sheets: ${money(tier.cents)} per sheet`;
}).join(" · ");

/** The sheet as a panel for the cutting planner. */
export const CORFLUTE_SHEET: AcpPanel = { code: "CF-1224", widthMm: CORFLUTE.sheet.widthMm, heightMm: CORFLUTE.sheet.heightMm, priceCents: 5_500 };

/** The smallest amount per m² in the fitted prices, so that size always matters. */
const MIN_PER_M2_CENTS = 200;
/** Per-sign price at each listed quantity: fixed + perM2 × area (m²), fitted to the price list by least squares. */
const FITTED = [1, 5, 10, 15, 20, 50].map((tier) => {
  const points = CORFLUTE_STANDARDS.filter((standard) => standard.totals[tier] !== undefined).map((standard) => ({ area: (standard.widthMm * standard.heightMm) / 1e6, each: standard.totals[tier] / tier }));
  const meanArea = points.reduce((sum, point) => sum + point.area, 0) / points.length, meanEach = points.reduce((sum, point) => sum + point.each, 0) / points.length;
  const slope = points.reduce((sum, point) => sum + (point.area - meanArea) * (point.each - meanEach), 0) / points.reduce((sum, point) => sum + (point.area - meanArea) ** 2, 0);
  const perM2 = Math.max(slope, MIN_PER_M2_CENTS);
  return { tier, fixed: meanEach - perM2 * meanArea, perM2 };
});

/** Total (cents) for `qty` signs of `areaM2` each: the fitted price at the listed quantities, on a straight line in between. */
function fittedTotal(areaM2: number, qty: number) {
  const total = (point: (typeof FITTED)[number]) => point.tier * (point.fixed + point.perM2 * areaM2);
  const exact = FITTED.find((point) => point.tier === qty);
  if (exact) return total(exact);
  const last = FITTED[FITTED.length - 1];
  if (qty > last.tier) return total(last) + (qty - last.tier) * (last.fixed + last.perM2 * areaM2);
  const upper = FITTED.findIndex((point) => point.tier > qty), high = FITTED[upper], low = FITTED[upper - 1];
  return total(low) + ((total(high) - total(low)) * (qty - low.tier)) / (high.tier - low.tier);
}

/** Price of `qty` signs of one size from the (fitted) price list. */
export function corfluteSizePrice(widthMm: number, heightMm: number, qty: number) {
  const areaM2 = (widthMm * heightMm) / 1e6;
  return { cents: Math.round(fittedTotal(areaM2, qty)), basis: `by size (${areaM2.toFixed(2)} m² each)` };
}

export type CorfluteSize = { widthMm: number; heightMm: number; qty: number };

/** Total for a job: the sheet-rate charge for 10+ sheets, otherwise the price list (capped at the 10-sheet charge). */
export function corflutePrice(sizes: CorfluteSize[], sheets: number) {
  const lines = sizes.map((size) => ({ ...size, ...corfluteSizePrice(size.widthMm, size.heightMm, size.qty) }));
  const list = lines.reduce((sum, line) => sum + line.cents, 0);
  const sheet = corfluteSheetCharge(sheets);
  const first = CORFLUTE.sheetRates[0], cap = first.fromSheets * first.cents;
  const capped = !sheet && list > cap;
  const charge = sheet ? sheet.cents : Math.min(list, cap);
  // Never less than the minimum per sheet used (e.g. one full 2400 x 1200 sign is at least $55).
  const minimum = sheets * CORFLUTE.minSheetCents;
  return { bySheet: !!sheet, sheet, list, lines, capped, cap, minimum, atMinimum: charge < minimum, cents: Math.max(charge, minimum) };
}
/** "16 sheets at $55 per sheet (minimum $900, the price of 15 sheets at $60)" */
export const sheetChargeText = (sheets: number, charge: { cents: number; rate: number; floored: boolean }, money: (cents: number) => string) =>
  `${sheets} sheets at ${money(charge.rate)} per sheet${charge.floored ? ` (minimum ${money(charge.cents)}, the price of the tier below)` : ""}`;

/** Design service from the price list, charged once per job. */
export const CORFLUTE_DESIGN = [
  { label: "I have print-ready files", cents: 0 },
  { label: "I have a design, need a print-ready file", cents: 2500 },
  { label: "I need a design from scratch", cents: 6500 },
];

/** "2 x 600 x 900 mm + 1 x 2400 x 1200 mm", as written on the quote line (and read back by the price check). */
export const corfluteSizesText = (sizes: CorfluteSize[]) => sizes.map((size) => `${size.qty} x ${size.widthMm} x ${size.heightMm} mm`).join(" + ");
export const parseCorfluteSizes = (text: string): CorfluteSize[] => [...text.matchAll(/(\d{1,3}) x (\d{2,5}) x (\d{2,5}) mm/g)].map((match) => ({ qty: Number(match[1]), widthMm: Number(match[2]), heightMm: Number(match[3]) }));
export const CORFLUTE_CODE = "CF-SIGNS";
