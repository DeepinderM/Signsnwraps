"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { DEFAULT_ACP_SIZES, MAX_ACP_SIZES, acpPanelSet, describeJobBill, describeSizes, panelName, panelsForSet, planAcpSigns, signNumbers } from "@/lib/acp-panels";
import { AcpPanelPicker } from "./acp-panel-picker";
import { AcpDiagram } from "@/components/billing/acp-diagram";
import type { PickedLine } from "./catalog-picker";

const money = (cents: number) => `$${(cents / 100).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const digits = (value: string) => value.replace(/[^\d]/g, "");
type Row = { key: number; width: string; height: string; qty: string };
let nextRow = 1;
const blankRow = (): Row => ({ key: nextRow++, width: "", height: "", qty: "1" });

/**
 * ACP sign (vinyl printed & laminated) at any size, priced from the cheapest combination of panels.
 * Several sizes (e.g. 2025 × 440 and 4500 × 640) are planned together, so their pieces share sheets and offcut.
 */
export function AcpSignForm({ kind, onAdd, onBack }: { kind: "quote" | "invoice"; onAdd: (line: PickedLine) => void; onBack: () => void }) {
  const [rows, setRows] = useState<Row[]>(() => [blankRow()]);
  const [showDiagram, setShowDiagram] = useState(false);
  const [sizes, setSizes] = useState(DEFAULT_ACP_SIZES);
  const panelSet = acpPanelSet(sizes);
  const update = (key: number, change: Partial<Row>) => setRows((current) => current.map((row) => (row.key === key ? { ...row, ...change } : row)));
  const signs = rows.map((row) => ({ widthMm: Number(row.width) || 0, heightMm: Number(row.height) || 0, qty: Math.max(Number(row.qty) || 0, 0) }));
  const complete = signs.every((sign) => sign.widthMm >= 50 && sign.heightMm >= 50 && sign.qty >= 1);
  // The whole job is planned together, so pieces from every sign (of every size) can share a sheet.
  const job = complete ? planAcpSigns(signs, panelsForSet(panelSet)) : null;
  const qty = signs.reduce((sum, sign) => sum + sign.qty, 0);
  const single = signs.length === 1;
  const [first] = signs;
  // One size: prefer "qty × unit price"; if the total doesn't divide evenly into cents (or there are several sizes), one line for all signs.
  const even = !!job && single && job.costCents % qty === 0;
  const tooBig = signs.some((sign) => sign.widthMm > 30000 || sign.heightMm > 30000);

  return <div className="cat-detail ls-form">
    <button type="button" className="cat-back" onClick={onBack}>← Back to products</button>
    <h3>ACP sign, vinyl printed &amp; laminated</h3>
    <p className="admin-hint">Enter the size the client wants. For signs of different sizes, add each size: they&apos;re planned together so the pieces share sheets. The cheapest combination of the ticked sheet sizes is worked out for you.</p>
    {rows.map((row, index) => <div className="cs-size acp-size-row" key={row.key}>
      {!single && <b className="acp-size-num">{signNumbers(signs)[index].label}</b>}
      <div className="field"><label htmlFor={`acp-w-${row.key}`}>Sign width (mm)</label><input id={`acp-w-${row.key}`} inputMode="numeric" value={row.width} onChange={(event) => update(row.key, { width: digits(event.target.value).slice(0, 5) })} placeholder={index ? "e.g. 4500" : "e.g. 2025"} /></div>
      <span aria-hidden>×</span>
      <div className="field"><label htmlFor={`acp-h-${row.key}`}>Sign height (mm)</label><input id={`acp-h-${row.key}`} inputMode="numeric" value={row.height} onChange={(event) => update(row.key, { height: digits(event.target.value).slice(0, 5) })} placeholder={index ? "e.g. 640" : "e.g. 440"} /></div>
      <div className="field"><label htmlFor={`acp-qty-${row.key}`}>Number of signs</label><input id={`acp-qty-${row.key}`} inputMode="numeric" value={row.qty} onChange={(event) => update(row.key, { qty: digits(event.target.value).slice(0, 3) })} /></div>
      {!single && <button type="button" className="bill-remove" aria-label={`Remove size ${index + 1}`} onClick={() => setRows((current) => current.filter((item) => item.key !== row.key))}><Trash2 aria-hidden /></button>}
    </div>)}
    {rows.length < MAX_ACP_SIZES && <button type="button" className="bill-add" onClick={() => setRows((current) => [...current, blankRow()])}><Plus aria-hidden /> Add another sign size (planned on the same sheets)</button>}
    <AcpPanelPicker id="acp-sizes" value={sizes} onChange={setSizes} />
    {tooBig && <p className="admin-error">Sizes up to 30,000 mm. Split very large signs into sections.</p>}
    {complete && qty > 200 && <p className="admin-error">Up to 200 signs on one line.</p>}
    {job && <>
      <p className="cat-area">Cheapest sheets for {single ? `${qty} sign${qty === 1 ? "" : "s"}` : describeSizes(job.sizes)}: <b>{describeJobBill(job)}</b> = <b>{money(job.costCents)}</b>{single && qty > 1 ? ` (${money(Math.round(job.costCents / qty))} per sign)` : ""}</p>
      <AcpDiagram widthMm={first.widthMm} heightMm={first.heightMm} job={job} panelSet={panelSet} />
      <label className="cat-show-diagram"><input type="checkbox" checked={showDiagram} onChange={(event) => setShowDiagram(event.target.checked)} /> Show this cutting plan to the customer on the {kind} (online and PDF, without sheet prices)</label>
      <div className="cat-price"><span>{qty > 1 ? `${qty} signs, sheets shared` : "Price (ex GST)"}</span><b>{money(job.costCents)}</b></div>
    </>}
    <button type="button" className="button button-orange" disabled={!job} onClick={() => job && onAdd({
      description: single
        ? `ACP sign, vinyl printed & laminated\nSize: ${first.widthMm} x ${first.heightMm} mm${even || qty === 1 ? "" : ` (${qty} signs)`}`
        : `ACP signs, vinyl printed & laminated\nSizes: ${describeSizes(job.sizes)}`,
      qty: even ? qty : 1, unitCents: even ? job.costCents / qty : job.costCents, code: "ACP-SIGN",
      acp: { widthMm: first.widthMm, heightMm: first.heightMm, signs: first.qty, showDiagram, ...(panelSet ? { panelSet } : {}), ...(single ? {} : { more: signs.slice(1) }) },
      production: [single ? `ACP sign ${first.widthMm} x ${first.heightMm} mm × ${qty}: print vinyl to artwork, laminate, apply to ACP` : `ACP signs ${describeSizes(job.sizes)}: print vinyl to artwork, laminate, apply to ACP`,
        ...(single ? [] : [`Sign numbers: ${signNumbers(job.sizes).map((size) => `${size.label} = ${size.widthMm} x ${size.heightMm} mm`).join(", ")}`]),
        `Sheets: ${describeJobBill(job)} (${job.count} sheet${job.count === 1 ? "" : "s"}, pieces nested to reuse offcut)`,
        ...job.sheets.map((sheet, index) => `Sheet ${index + 1} (${panelName(sheet.panel)}): ${sheet.placements.map((item) => `S${item.piece.id.toUpperCase()} ${item.piece.widthMm}x${item.piece.heightMm}${item.rotated ? " rotated" : ""}`).join(", ")}`)].join("\n"),
    })}>{job ? `Add to ${kind}` : "Enter the sign size"}</button>
  </div>;
}
