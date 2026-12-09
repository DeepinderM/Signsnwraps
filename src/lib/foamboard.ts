// Foamboard signs (printed & laminated). Client-safe: used by the quote calculator and the server price check.
// Prices are ex GST. Each sign is charged by area at the full-sheet rate, with a minimum per sign and an extra for
// custom cut shapes, but an order never costs more than the full sheets it uses (FOAMBOARD.singleSheetCents each,
// plus doubleExtraCents for double-sided).

export const FOAMBOARD = {
  sheet: { widthMm: 2400, heightMm: 1200 },
  singleSheetCents: 26_000,
  doubleExtraCents: 12_000,
  /** Minimum per sign: single-sided as given; double-sided scaled to the double-sided sheet price (55 × 380 / 260 ≈ $80). */
  minSingleCents: 5_500,
  minDoubleCents: 8_000,
  /** Cutting to a custom shape (not a plain rectangle), per sign. */
  customCutCents: 2_500,
};

const SHEET_M2 = (FOAMBOARD.sheet.widthMm * FOAMBOARD.sheet.heightMm) / 1e6;

export type FoamboardSign = { widthMm: number; heightMm: number; doubleSided: boolean; customCut: boolean };

/** Price per m² (cents) for single or double-sided. */
export const foamboardRateCents = (doubleSided: boolean) => (FOAMBOARD.singleSheetCents + (doubleSided ? FOAMBOARD.doubleExtraCents : 0)) / SHEET_M2;

/** Price of one sign (ex GST, cents): area × rate, at least the minimum, plus the custom cut if any. */
export function foamboardPrice(sign: FoamboardSign) {
  const areaM2 = (sign.widthMm * sign.heightMm) / 1e6;
  const bySize = Math.round(areaM2 * foamboardRateCents(sign.doubleSided));
  const minimum = sign.doubleSided ? FOAMBOARD.minDoubleCents : FOAMBOARD.minSingleCents;
  return { areaM2, bySize, minimumApplies: bySize < minimum, cents: Math.max(bySize, minimum) + (sign.customCut ? FOAMBOARD.customCutCents : 0) };
}

/** Price of one full sheet (ex GST, cents). */
export const foamboardSheetCents = (doubleSided: boolean) => FOAMBOARD.singleSheetCents + (doubleSided ? FOAMBOARD.doubleExtraCents : 0);

/** One size in an order, as written on a capped line: "2 x 1800 x 600 mm (custom cut)". */
export type FoamboardSize = { widthMm: number; heightMm: number; qty: number; customCut: boolean };
export const foamboardSizesText = (sizes: FoamboardSize[]) => sizes.map((size) => `${size.qty} x ${size.widthMm} x ${size.heightMm} mm${size.customCut ? " (custom cut)" : ""}`).join(" + ");
export function parseFoamboardSizes(text: string): FoamboardSize[] {
  return [...text.matchAll(/(\d{1,3}) x (\d{2,5}) x (\d{2,5}) mm( \(custom cut\))?/g)].map((match) => ({ qty: Number(match[1]), widthMm: Number(match[2]), heightMm: Number(match[3]), customCut: !!match[4] }));
}
/** Code for an order charged as whole sheets (the cap): FOAM-SHEETS-S / FOAM-SHEETS-D; qty = number of sheets. */
export const FOAMBOARD_SHEETS_CODE = /^FOAM-SHEETS-(S|D)$/;

/** The sheet as a panel for the cutting planner (sheet usage only; foamboard is priced by size, not by sheet). */
export const FOAMBOARD_SHEET = { code: "FOAM-1224", widthMm: FOAMBOARD.sheet.widthMm, heightMm: FOAMBOARD.sheet.heightMm, priceCents: FOAMBOARD.singleSheetCents };

/** Bigger than one sheet either way round: made from joined pieces. */
export const needsJoins = (widthMm: number, heightMm: number) => {
  const long = Math.max(widthMm, heightMm), short = Math.min(widthMm, heightMm);
  return long > FOAMBOARD.sheet.widthMm || short > FOAMBOARD.sheet.heightMm;
};

/** Product code on the quote line, e.g. FOAM-1800X600-S or FOAM-900X900-D-CUT (re-checked by the server). */
export const foamboardCode = (sign: FoamboardSign) => `FOAM-${sign.widthMm}X${sign.heightMm}-${sign.doubleSided ? "D" : "S"}${sign.customCut ? "-CUT" : ""}`;
export const FOAMBOARD_CODE = /^FOAM-(\d{2,5})X(\d{2,5})-(S|D)(-CUT)?$/;
