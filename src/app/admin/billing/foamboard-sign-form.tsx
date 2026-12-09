"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { planAcpSigns } from "@/lib/acp-panels";
import { AcpDiagram } from "@/components/billing/acp-diagram";
import { FOAMBOARD, FOAMBOARD_SHEET, foamboardCode, foamboardSheetCents, foamboardSizesText, foamboardPrice, foamboardRateCents, needsJoins } from "@/lib/foamboard";
import type { PickedLine } from "./catalog-picker";

const money = (cents: number) => `$${(cents / 100).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const digits = (value: string) => value.replace(/[^\d]/g, "");
type Row = { key: number; width: string; height: string; qty: string; customCut: boolean };
let nextRow = 1;
const blankRow = (): Row => ({ key: nextRow++, width: "", height: "", qty: "1", customCut: false });

/**
 * Foamboard signs priced by size (minimum per sign, custom cut extra), one quote line per size, but never more than
 * the full sheets the order uses: then the order is one line charged as whole sheets.
 */
export function FoamboardSignForm({ kind, onAdd, onBack }: { kind: "quote" | "invoice"; onAdd: (line: PickedLine) => void; onBack: () => void }) {
  const [rows, setRows] = useState<Row[]>(() => [blankRow()]);
  const [doubleSided, setDoubleSided] = useState(false);
  const update = (key: number, change: Partial<Row>) => setRows((current) => current.map((row) => (row.key === key ? { ...row, ...change } : row)));
  const priced = rows.map((row) => {
    const sign = { widthMm: Number(row.width) || 0, heightMm: Number(row.height) || 0, doubleSided, customCut: row.customCut };
    const qty = Number(row.qty) || 0;
    const ok = sign.widthMm >= 20 && sign.heightMm >= 20 && sign.widthMm <= 30000 && sign.heightMm <= 30000 && qty >= 1 && qty <= 500;
    return { row, sign, qty, ok, price: ok ? foamboardPrice(sign) : null };
  });
  const ready = priced.length > 0 && priced.every((item) => item.ok);
  // How many full sheets the whole batch uses: every sign of every size nested onto 2400 x 1200 sheets.
  const sheets = ready ? planAcpSigns(priced.map((item) => ({ widthMm: item.sign.widthMm, heightMm: item.sign.heightMm, qty: item.qty })), [FOAMBOARD_SHEET]) : null;
  const sheetsText = sheets ? `${sheets.count} sheet${sheets.count === 1 ? "" : "s"} of 2400 x 1200 mm (${Math.round((sheets.signAreaM2 / sheets.panelAreaM2) * 100)}% used, ${(sheets.panelAreaM2 - sheets.signAreaM2).toFixed(2)} m² offcut)` : "";
  const bySizeTotal = priced.reduce((sum, item) => sum + (item.price ? item.price.cents * item.qty : 0), 0);
  // Never more than the full sheets the order uses: then it's charged as whole sheets on one line.
  const sheetsCap = sheets ? sheets.count * foamboardSheetCents(doubleSided) : Infinity;
  const capped = !!sheets && bySizeTotal > sheetsCap;
  const total = capped ? sheetsCap : bySizeTotal;
  const sizes = priced.map((item) => ({ widthMm: item.sign.widthMm, heightMm: item.sign.heightMm, qty: item.qty, customCut: item.sign.customCut }));
  const sides = doubleSided ? "double-sided" : "single-sided";
  const minimum = doubleSided ? FOAMBOARD.minDoubleCents : FOAMBOARD.minSingleCents;

  function add() {
    if (!ready) return;
    if (capped && sheets) {
      onAdd({
        description: `Foamboard sign${sheets.qty === 1 ? "" : "s"}, ${sides} printed & laminated\nSizes: ${foamboardSizesText(sizes)}\nCharged as ${sheets.count} full sheet${sheets.count === 1 ? "" : "s"} (2400 x 1200 mm)`,
        qty: sheets.count, unitCents: foamboardSheetCents(doubleSided), code: `FOAM-SHEETS-${doubleSided ? "D" : "S"}`,
        production: [`Foamboard: print ${doubleSided ? "BOTH sides" : "single-sided"} to artwork, laminate`, `Signs: ${foamboardSizesText(sizes)}`, `Sheets: ${sheetsText}`,
          ...sheets.sheets.map((sheet, index) => `Sheet ${index + 1}: ${sheet.placements.map((item) => `S${item.piece.id.toUpperCase()} ${item.piece.widthMm}x${item.piece.heightMm}${item.rotated ? " rotated" : ""}`).join(", ")}`)].join("\n"),
      });
      return;
    }
    for (const { sign, qty, price } of priced) {
      onAdd({
        description: `Foamboard sign, ${sides} printed & laminated\nSize: ${sign.widthMm} x ${sign.heightMm} mm${sign.customCut ? "\nCustom cut shape" : ""}`,
        qty, unitCents: price!.cents, code: foamboardCode(sign),
        production: [`Foamboard ${sign.widthMm} x ${sign.heightMm} mm × ${qty}: print ${doubleSided ? "BOTH sides" : "single-sided"} to artwork, laminate`, sign.customCut ? "Cut to the custom shape in the artwork" : "Cut square (rectangle)", needsJoins(sign.widthMm, sign.heightMm) ? "Bigger than one 2400 x 1200 sheet: make from joined pieces" : "",
          sheets ? `Sheets for this batch (${priced.length > 1 ? "all foamboard sizes added together" : "this size"}): ${sheetsText}` : ""].filter(Boolean).join("\n"),
      });
    }
  }

  return <div className="cat-detail ls-form">
    <button type="button" className="cat-back" onClick={onBack}>← Back to products</button>
    <h3>Foamboard sign, {sides} printed &amp; laminated</h3>
    <p className="admin-hint">Priced by size at {money(Math.round(foamboardRateCents(doubleSided)))} per m², minimum {money(minimum)} per sign, custom cut shapes +{money(FOAMBOARD.customCutCents)} per sign, but never more than {money(foamboardSheetCents(doubleSided))} per full 2400 × 1200 mm sheet used. Prices ex GST.</p>
    <div className="field"><span className="ls-label">Printing</span><div className="ls-chips" role="radiogroup" aria-label="Printing">
      {([[false, "Single-sided"], [true, `Double-sided (+${money(FOAMBOARD.doubleExtraCents)} per full sheet)`]] as const).map(([value, label]) => <button key={label} type="button" role="radio" aria-checked={doubleSided === value} className={`ls-chip${doubleSided === value ? " is-on" : ""}`} onClick={() => setDoubleSided(value)}>{label}</button>)}
    </div></div>
    {priced.map(({ row, sign, price, qty }, index) => <div className="foam-row" key={row.key}>
      <div className="cs-size acp-size-row">
        <div className="field"><label htmlFor={`foam-w-${row.key}`}>Width (mm)</label><input id={`foam-w-${row.key}`} inputMode="numeric" value={row.width} onChange={(event) => update(row.key, { width: digits(event.target.value).slice(0, 5) })} placeholder="e.g. 900" /></div>
        <span aria-hidden>×</span>
        <div className="field"><label htmlFor={`foam-h-${row.key}`}>Height (mm)</label><input id={`foam-h-${row.key}`} inputMode="numeric" value={row.height} onChange={(event) => update(row.key, { height: digits(event.target.value).slice(0, 5) })} placeholder="e.g. 600" /></div>
        <div className="field"><label htmlFor={`foam-q-${row.key}`}>Number of signs</label><input id={`foam-q-${row.key}`} inputMode="numeric" value={row.qty} onChange={(event) => update(row.key, { qty: digits(event.target.value).slice(0, 3) })} /></div>
        {rows.length > 1 && <button type="button" className="bill-remove" aria-label={`Remove size ${index + 1}`} onClick={() => setRows((current) => current.filter((item) => item.key !== row.key))}><Trash2 aria-hidden /></button>}
      </div>
      <label className="foam-cut"><input type="checkbox" checked={row.customCut} onChange={(event) => update(row.key, { customCut: event.target.checked })} /> Custom cut shape <small>+{money(FOAMBOARD.customCutCents)} per sign</small></label>
      {price && <p className="cat-area">{price.areaM2.toFixed(2)} m² · {price.minimumApplies ? <>minimum {money(minimum)} applies (by size {money(price.bySize)})</> : <>by size {money(price.bySize)}</>}{sign.customCut ? ` + custom cut ${money(FOAMBOARD.customCutCents)}` : ""} = <b>{money(price.cents)} per sign</b>{qty > 1 ? <> × {qty} = <b>{money(price.cents * qty)}</b></> : null}{needsJoins(sign.widthMm, sign.heightMm) ? " · bigger than one sheet: made from joined pieces" : ""}</p>}
    </div>)}
    {rows.length < 10 && <button type="button" className="bill-add" onClick={() => setRows((current) => [...current, blankRow()])}><Plus aria-hidden /> Add another size</button>}
    {sheets && <>
      <p className="cat-area">Sheets used: <b>{sheetsText.replace(/ x /g, " × ")}</b>. {capped ? "Charged as these full sheets." : `Charged by size (no more than ${money(sheetsCap)} for ${sheets.count === 1 ? "this sheet" : "these sheets"}).`}</p>
      <details className="foam-plan"><summary>Show cutting plan</summary><AcpDiagram widthMm={priced[0].sign.widthMm} heightMm={priced[0].sign.heightMm} job={sheets} showCost={false} id="foam-plan" /></details>
    </>}
    {capped && <p className="cat-area">By size this comes to {money(bySizeTotal)}, more than {sheets!.count} full sheet{sheets!.count === 1 ? "" : "s"} ({money(sheetsCap)}), so it&apos;s charged as <b>{sheets!.count} × {money(foamboardSheetCents(doubleSided))}</b> on one line.</p>}
    {ready && <div className="cat-price"><span>{capped ? `${sheets!.count} full sheet${sheets!.count === 1 ? "" : "s"}` : priced.length > 1 ? `${priced.length} sizes (one line each)` : "Total (ex GST)"}</span><b>{money(total)}</b></div>}
    <button type="button" className="button button-orange" disabled={!ready} onClick={add}>{ready ? `Add to ${kind}` : "Enter the sign size"}</button>
  </div>;
}
