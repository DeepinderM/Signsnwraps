"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { MAX_ACP_SIZES, describeJobBill, planAcpSigns, signNumbers } from "@/lib/acp-panels";
import { AcpDiagram } from "@/components/billing/acp-diagram";
import { CORFLUTE, CORFLUTE_CODE, CORFLUTE_DESIGN, CORFLUTE_SHEET, corflutePrice, corfluteRatesText, corfluteSizesText, sheetChargeText } from "@/lib/corflute";
import type { PickedLine } from "./catalog-picker";

const money = (cents: number) => `$${(cents / 100).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const digits = (value: string) => value.replace(/[^\d]/g, "");
type Row = { key: number; width: string; height: string; qty: string };
let nextRow = 1;
const blankRow = (): Row => ({ key: nextRow++, width: "", height: "", qty: "1" });

/**
 * Corflute signs at any size (one or more sizes): priced from the corflute price list by area and quantity, or per sheet when the job uses enough sheets (see CORFLUTE.sheetRates).
 * The cutting plan shows how the signs are cut from 2400 x 1200 sheets. One quote line for the job.
 */
export function CorfluteSignForm({ kind, onAdd, onBack }: { kind: "quote" | "invoice"; onAdd: (line: PickedLine) => void; onBack: () => void }) {
  const [rows, setRows] = useState<Row[]>(() => [blankRow()]);
  const [design, setDesign] = useState(0);
  const update = (key: number, change: Partial<Row>) => setRows((current) => current.map((row) => (row.key === key ? { ...row, ...change } : row)));
  const sizes = rows.map((row) => ({ widthMm: Number(row.width) || 0, heightMm: Number(row.height) || 0, qty: Math.max(Number(row.qty) || 0, 0) }));
  const complete = sizes.every((size) => size.widthMm >= 50 && size.heightMm >= 50 && size.qty >= 1 && size.widthMm <= 30000 && size.heightMm <= 30000);
  const signs = sizes.reduce((sum, size) => sum + size.qty, 0);
  const job = complete && signs <= 200 ? planAcpSigns(sizes, [CORFLUTE_SHEET]) : null;
  const price = job ? corflutePrice(sizes, job.count) : null;
  const designCents = CORFLUTE_DESIGN[design].cents;
  const total = price ? price.cents + designCents : 0;

  function add() {
    if (!job || !price) return;
    const lines = [`Corflute sign${signs === 1 ? "" : "s"}, 5 mm with eyelets, printed`, `Sizes: ${corfluteSizesText(sizes)}`,
      ...(price.bySheet ? [`2400 x 1200 mm: ${sheetChargeText(job.count, price.sheet!, money)}`] : []),
      ...(designCents ? [`Design: ${CORFLUTE_DESIGN[design].label}`] : [])];
    onAdd({
      description: lines.join("\n"), qty: 1, unitCents: total, code: CORFLUTE_CODE,
      production: [`Corflute 5 mm: print to artwork, cut to size, eyelets`, `Signs: ${corfluteSizesText(sizes)}`, ...(sizes.length > 1 ? [`Sign numbers: ${signNumbers(sizes).map((size) => `${size.label} = ${size.widthMm} x ${size.heightMm} mm`).join(", ")}`] : []), `Sheets: ${describeJobBill(job)}`,
        ...job.sheets.map((sheet, index) => `Sheet ${index + 1}: ${sheet.placements.map((item) => `S${item.piece.id.toUpperCase()} ${item.piece.widthMm}x${item.piece.heightMm}${item.rotated ? " rotated" : ""}`).join(", ")}`)].join("\n"),
    });
  }

  return <div className="cat-detail ls-form">
    <button type="button" className="cat-back" onClick={onBack}>← Back to products</button>
    <h3>Corflute signs, any size</h3>
    <p className="admin-hint">5 mm corflute with eyelets. Under {CORFLUTE.sheetRates[0].fromSheets} sheets (2400 × 1200 mm), each size is priced from the corflute price list by its area and quantity (bigger signs and more signs always cost more). Bigger jobs are charged per sheet: {corfluteRatesText(money)}. Never less than {money(CORFLUTE.minSheetCents)} per sheet used. Prices ex GST.</p>
    {rows.map((row, index) => <div className="cs-size acp-size-row" key={row.key}>
      {rows.length > 1 && <b className="acp-size-num">{signNumbers(sizes)[index].label}</b>}
      <div className="field"><label htmlFor={`cf-w-${row.key}`}>Width (mm)</label><input id={`cf-w-${row.key}`} inputMode="numeric" value={row.width} onChange={(event) => update(row.key, { width: digits(event.target.value).slice(0, 5) })} placeholder="e.g. 600" /></div>
      <span aria-hidden>×</span>
      <div className="field"><label htmlFor={`cf-h-${row.key}`}>Height (mm)</label><input id={`cf-h-${row.key}`} inputMode="numeric" value={row.height} onChange={(event) => update(row.key, { height: digits(event.target.value).slice(0, 5) })} placeholder="e.g. 900" /></div>
      <div className="field"><label htmlFor={`cf-q-${row.key}`}>Number of signs</label><input id={`cf-q-${row.key}`} inputMode="numeric" value={row.qty} onChange={(event) => update(row.key, { qty: digits(event.target.value).slice(0, 3) })} /></div>
      {rows.length > 1 && <button type="button" className="bill-remove" aria-label={`Remove size ${index + 1}`} onClick={() => setRows((current) => current.filter((item) => item.key !== row.key))}><Trash2 aria-hidden /></button>}
    </div>)}
    {rows.length < MAX_ACP_SIZES && <button type="button" className="bill-add" onClick={() => setRows((current) => [...current, blankRow()])}><Plus aria-hidden /> Add another size</button>}
    <div className="field"><label htmlFor="cf-design">Designing</label><select id="cf-design" value={design} onChange={(event) => setDesign(Number(event.target.value))}>
      {CORFLUTE_DESIGN.map((option, index) => <option key={option.label} value={index}>{option.label}{option.cents ? ` (+${money(option.cents)})` : ""}</option>)}
    </select></div>
    {complete && signs > 200 && <p className="admin-error">Up to 200 signs on one line. Add another line for more.</p>}
    {job && price && <>
      {price.bySheet
        ? <p className="cat-area">Sheet rate: <b>{sheetChargeText(job.count, price.sheet!, money)}</b> = <b>{money(price.cents)}</b> for {signs} signs <small>({corfluteRatesText(money)})</small></p>
        : <div className="cat-area">{price.lines.map((line, index) => <div key={index}>{line.qty} × {line.widthMm} × {line.heightMm} mm, priced {line.basis}: <b>{money(line.cents)}</b>{line.qty > 1 ? ` (${money(Math.round(line.cents / line.qty))} each)` : ""}</div>)}
          {price.atMinimum && <div>Minimum <b>{money(CORFLUTE.minSheetCents)} per sheet</b> used: {job.count} sheet{job.count === 1 ? "" : "s"} = <b>{money(price.minimum)}</b>.</div>}
          {price.capped && <div>Capped at <b>{money(price.cap)}</b>, the price of {CORFLUTE.sheetRates[0].fromSheets} sheets at {money(CORFLUTE.sheetRates[0].cents)}.</div>}
          <small>Uses {job.count} sheet{job.count === 1 ? "" : "s"} of 2400 × 1200 mm{job.count >= CORFLUTE.sheetRates[0].fromSheets - 3 ? `. From ${CORFLUTE.sheetRates[0].fromSheets} sheets it's charged per sheet (${corfluteRatesText(money)})` : ""}.</small></div>}
      <details className="foam-plan"><summary>Show cutting plan ({job.count} sheet{job.count === 1 ? "" : "s"})</summary><AcpDiagram widthMm={sizes[0].widthMm} heightMm={sizes[0].heightMm} job={job} showCost={false} id="cf-plan" /></details>
      <div className="cat-price"><span>{signs} sign{signs === 1 ? "" : "s"}{designCents ? " + design" : ""}</span><b>{money(total)}</b></div>
    </>}
    <button type="button" className="button button-orange" disabled={!job} onClick={add}>{job ? `Add to ${kind}` : "Enter the sign size"}</button>
  </div>;
}
