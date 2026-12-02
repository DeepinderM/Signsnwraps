"use client";

import Image from "next/image";
import { startTransition, useActionState, useState, type FormEvent } from "react";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { rollUsage, type CatalogItem } from "@/lib/catalog-types";
import { acpSizesOf, describeSizes, panelSetLabel } from "@/lib/acp-panels";
import type { RollDetails } from "@/lib/billing";
import { discountAmount, STAGED_OVER_CENTS, type Discount } from "@/lib/billing-discount";
import { CatalogPicker, type PickedLine } from "./catalog-picker";
import { saveBilling } from "./actions";

type Item = { key: number; description: string; qty: string; price: string; gst: boolean; roll?: RollDetails; code?: string; production?: string; image?: string; acp?: { widthMm: number; heightMm: number; signs?: number; showDiagram?: boolean; panelSet?: string; more?: { widthMm: number; heightMm: number; qty: number }[] } };
type Customer = { name: string; business: string; email: string; phone: string; address: string; abn: string };
type Props = {
  id?: string; kind: "quote" | "invoice"; gstRegistered: boolean;
  /** Super admins set prices; store staff build from the catalog and calculators, and can only change quantities. */
  canEditPrices: boolean; stores: { value: string; label: string }[] | null; catalog: CatalogItem[];
  initial: { store: string; customer: Customer; discount: Discount | null; items: { description: string; qty: number; unitCents: number; gst: boolean; roll?: RollDetails; code?: string; production?: string; image?: string; acp?: { widthMm: number; heightMm: number; signs?: number; showDiagram?: boolean; panelSet?: string; more?: { widthMm: number; heightMm: number; qty: number }[] } }[]; title: string; notes: string; issueDate: string; dueDate: string; enquiryId: string; userId: string; payInFull: boolean };
};

const money = (cents: number) => `$${(cents / 100).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const toCents = (value: string) => Math.round(Number(value.replace(/[$,\s]/g, "")) * 100);
let nextKey = 1;

/** Quote / invoice editor: customer, line items (ex GST) with live GST and totals, dates and notes. */
export function BillingEditor({ id, kind, gstRegistered, canEditPrices, stores, catalog, initial }: Props) {
  const [showCatalog, setShowCatalog] = useState(false);
  const [state, action, pending] = useActionState(saveBilling, null);
  const [customer, setCustomer] = useState(initial.customer);
  const [items, setItems] = useState<Item[]>(() => (initial.items.length ? initial.items : [{ description: "", qty: 1, unitCents: 0, gst: true }]).map((item) => ({ key: nextKey++, description: item.description, qty: String(item.qty), price: item.unitCents ? (item.unitCents / 100).toFixed(2) : "", gst: item.gst, roll: item.roll, code: item.code, production: item.production, acp: item.acp, image: item.image })));

  const lines = items.map((item) => { const qty = Number(item.qty) || 0, unit = toCents(item.price) || 0, amount = Math.round(qty * unit); return { ...item, qty, unit, amount, gstCents: gstRegistered && item.gst ? Math.round(amount * 0.1) : 0 }; });
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  // Discount on the whole job (ex GST), before GST; GST is on the discounted price (same maths as totals() on the server).
  const [payInFull, setPayInFull] = useState(initial.payInFull);
  const [discount, setDiscount] = useState({ type: initial.discount?.type ?? "none", value: initial.discount ? String(initial.discount.type === "amount" ? (initial.discount.value / 100).toFixed(2) : initial.discount.value) : "", reason: initial.discount?.reason ?? "" });
  const discountValue = Number(discount.value.replace(/[$,%\s]/g, "")) || 0;
  const discountCents = discount.type === "none" ? 0 : discountAmount({ type: discount.type as Discount["type"], value: discount.type === "amount" ? Math.round(discountValue * 100) : discountValue, reason: "" }, subtotal);
  const discountTooBig = (discount.type === "percent" && discountValue > 100) || (discount.type === "amount" && Math.round(discountValue * 100) > subtotal && subtotal > 0);
  const taxable = lines.reduce((sum, line) => sum + (line.gstCents ? line.amount : 0), 0);
  const gst = gstRegistered ? Math.round((taxable - (subtotal ? Math.round((discountCents * taxable) / subtotal) : 0)) * 0.1) : 0;

  // A catalog product fills the starter line if it's still empty, otherwise it's added below.
  const addFromCatalog = (line: PickedLine) => setItems((current) => {
    const next: Item = { key: nextKey++, description: line.description, qty: String(line.qty), price: (line.unitCents / 100).toFixed(2), gst: true, roll: line.roll, code: line.code, production: line.production, acp: line.acp, image: line.image };
    const blank = (item: Item) => !item.description.trim() && !item.price;
    return current.length === 1 && blank(current[0]) ? [next] : [...current.filter((item) => !blank(item)), next];
  });
  const update = (key: number, change: Partial<Item>) => setItems((current) => current.map((item) => (item.key === key ? { ...item, ...change } : item)));
  const setField = (key: keyof Customer) => (event: { target: { value: string } }) => setCustomer((current) => ({ ...current, [key]: event.target.value }));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    form.set("items", JSON.stringify(lines.filter((line) => line.description.trim() || line.unit).map((line) => ({ description: line.description, qty: line.qty, unitCents: line.unit, gst: line.gst, ...(line.roll ? { roll: line.roll } : {}), ...(line.code ? { code: line.code } : {}), ...(line.production ? { production: line.production } : {}), ...(line.acp ? { acp: line.acp } : {}), ...(line.image ? { image: line.image } : {}) }))));
    startTransition(() => action(form));
  }

  return <form onSubmit={submit} className="bill-editor">
    {id && <input type="hidden" name="id" value={id} />}
    <input type="hidden" name="kind" value={kind} /><input type="hidden" name="enquiryId" value={initial.enquiryId} /><input type="hidden" name="userId" value={initial.userId} />

    <section className="admin-card"><h2>{kind === "quote" ? "Quote for" : "Bill to"}</h2>
      <div className="bill-grid">
        <div className="field"><label htmlFor="b-name">Contact name</label><input id="b-name" name="name" value={customer.name} onChange={setField("name")} maxLength={120} /></div>
        <div className="field"><label htmlFor="b-business">Business</label><input id="b-business" name="business" value={customer.business} onChange={setField("business")} maxLength={120} /></div>
        <div className="field"><label htmlFor="b-email">Email</label><input id="b-email" name="email" type="email" value={customer.email} onChange={setField("email")} /></div>
        <div className="field"><label htmlFor="b-phone">Phone</label><input id="b-phone" name="phone" value={customer.phone} onChange={setField("phone")} maxLength={40} /></div>
        <div className="field bill-wide"><label htmlFor="b-address">Address</label><input id="b-address" name="address" value={customer.address} onChange={setField("address")} maxLength={300} placeholder="Street, suburb, state, postcode" /></div>
        <div className="field"><label htmlFor="b-abn">Customer ABN (optional)</label><input id="b-abn" name="abn" value={customer.abn} onChange={setField("abn")} maxLength={20} /></div>
      </div>
    </section>

    <section className="admin-card"><h2>Details</h2>
      <div className="bill-grid">
        <div className="field bill-wide"><label htmlFor="b-title">Project / title</label><input id="b-title" name="title" defaultValue={initial.title} maxLength={200} placeholder="e.g. Ford Ranger colour PPF, satin black" /></div>
        <div className="field"><label htmlFor="b-issue">Issue date</label><input id="b-issue" name="issueDate" type="date" defaultValue={initial.issueDate} required /></div>
        <div className="field"><label htmlFor="b-due">{kind === "quote" ? "Valid until" : "Due date"}</label><input id="b-due" name="dueDate" type="date" defaultValue={initial.dueDate} required /></div>
        {stores && <div className="field"><label htmlFor="b-store">Managing store</label><select id="b-store" name="store" defaultValue={initial.store} required><option value="" disabled>Choose a store</option>{stores.map((store) => <option key={store.value} value={store.value}>{store.label}</option>)}</select></div>}
      </div>
    </section>

    <section className="admin-card"><h2>Line items <small>Prices exclude GST</small></h2>
      <div className="bill-items" role="table" aria-label="Line items">
        <div className="bill-row bill-head" role="row"><span>Description</span><span>Qty</span><span>Unit price</span>{gstRegistered && <span>GST</span>}<span>Amount</span><span /></div>
        {lines.map((line, index) => <div className="bill-row" role="row" key={line.key}>
          <textarea aria-label={`Line ${index + 1} description`} value={line.description} onChange={(event) => update(line.key, { description: event.target.value })} rows={2} maxLength={2000} placeholder="What's included" />
          <input aria-label={`Line ${index + 1} quantity`} inputMode="decimal" value={items[index].qty} onChange={(event) => update(line.key, { qty: event.target.value })} />
          <div className={`bill-money${canEditPrices ? "" : " is-locked"}`}><span>$</span><input aria-label={`Line ${index + 1} unit price`} inputMode="decimal" value={items[index].price} onChange={(event) => update(line.key, { price: event.target.value })} placeholder="0.00" readOnly={!canEditPrices} title={canEditPrices ? undefined : "Prices are set by the super admin"} /></div>
          {gstRegistered && <label className="bill-gst"><input type="checkbox" checked={line.gst} onChange={(event) => update(line.key, { gst: event.target.checked })} disabled={!canEditPrices} /> 10%</label>}
          <b className="bill-amount">{money(line.amount)}</b>
          <button type="button" className="bill-remove" aria-label={`Remove line ${index + 1}`} onClick={() => setItems((current) => current.length > 1 ? current.filter((item) => item.key !== line.key) : current)} disabled={items.length === 1}><Trash2 aria-hidden /></button>
          {line.image && <div className="bill-line-image"><Image src={line.image} alt="" width={544} height={187} /><small>Picture shown to the customer with this line (online and PDF)</small>
            <button type="button" className="bill-link-btn" onClick={() => update(line.key, { image: undefined })}>Remove picture</button></div>}
          {line.roll && <label className="bill-roll"><input type="checkbox" checked={line.roll.showDiagram} onChange={(event) => update(line.key, { roll: { ...line.roll!, showDiagram: event.target.checked } })} /> Show roll diagram to customer <small>{line.roll.widthMm} × {line.roll.heightMm} mm · {rollUsage(line.roll.widthMm, line.roll.heightMm, line.roll.rollWidthMm).areaM2.toFixed(2)} m² of {line.roll.rollWidthMm} mm roll</small></label>}
          {line.acp && <label className="bill-roll"><input type="checkbox" checked={!!line.acp.showDiagram} onChange={(event) => update(line.key, { acp: { ...line.acp!, showDiagram: event.target.checked } })} /> Show {panelSetLabel(line.acp.panelSet)} cutting plan to customer <small>{describeSizes(acpSizesOf(line.acp, line.qty)).replace(/ x /g, " × ")}</small></label>}
          <details className="bill-meta" open={!!(line.code || line.production)}><summary>{line.code ? <>Code <code className="prod-code">{line.code}</code></> : "Add product code / production notes"}{line.production ? " · production notes" : ""}</summary>
            <div className="bill-meta-fields"><label>Product code <small>(client + production)</small><input value={line.code ?? ""} onChange={(event) => update(line.key, { code: event.target.value.toUpperCase() })} maxLength={80} placeholder="e.g. 3DL-LF-H300-D45-ACR-ALU-PVC" /></label>
              <label>Production notes <small>(job sheet only, not shown to the client)</small><textarea value={line.production ?? ""} onChange={(event) => update(line.key, { production: event.target.value })} rows={3} maxLength={2000} /></label></div>
          </details>
        </div>)}
      </div>
      <div className="bill-add-row">
        {catalog.length > 0 && <button type="button" className="bill-add bill-add-catalog" onClick={() => setShowCatalog(true)} aria-expanded={showCatalog}><BookOpen aria-hidden /> Add from catalog</button>}
        {canEditPrices ? <button type="button" className="bill-add" onClick={() => setItems((current) => [...current, { key: nextKey++, description: "", qty: "1", price: "", gst: true }])}><Plus aria-hidden /> Add custom line</button>
          : <small className="bill-locked-note">Prices come from the catalog and can only be changed by a super admin. Ask them for a custom price or a discount.</small>}
      </div>
      {showCatalog && <CatalogPicker items={catalog} kind={kind} onAdd={addFromCatalog} onClose={() => setShowCatalog(false)} />}
      {canEditPrices ? <fieldset className="bill-discount"><legend>Discount <small>(optional, off the subtotal before GST)</small></legend>
        <div className="bill-discount-type" role="radiogroup" aria-label="Discount type">
          {([["none", "No discount"], ["percent", "% off"], ["amount", "$ off"]] as const).map(([value, text]) => <label key={value} className={discount.type === value ? "is-on" : ""}><input type="radio" name="discountType" value={value} checked={discount.type === value} onChange={() => setDiscount((current) => ({ ...current, type: value }))} />{text}</label>)}
        </div>
        {discount.type !== "none" && <>
          <div className="field"><label htmlFor="b-discount">{discount.type === "percent" ? "Percent off" : "Amount off (ex GST)"}</label>
            <div className="bill-money">{discount.type === "amount" && <span>$</span>}<input id="b-discount" name="discountValue" inputMode="decimal" value={discount.value} onChange={(event) => setDiscount((current) => ({ ...current, value: event.target.value }))} placeholder={discount.type === "percent" ? "10" : "100.00"} />{discount.type === "percent" && <span>%</span>}</div>
            {discount.type === "percent" && <div className="bill-discount-quick">{[5, 10, 15, 20].map((percent) => <button key={percent} type="button" className={`ls-chip${discountValue === percent ? " is-on" : ""}`} onClick={() => setDiscount((current) => ({ ...current, value: String(percent) }))}>{percent}%</button>)}</div>}</div>
          <div className="field"><label htmlFor="b-discount-reason">Reason <small>(shown to the customer, optional)</small></label><input id="b-discount-reason" name="discountReason" value={discount.reason} onChange={(event) => setDiscount((current) => ({ ...current, reason: event.target.value }))} maxLength={120} placeholder="e.g. Repeat customer, Bundle deal" /></div>
          {discountTooBig && <p className="admin-error" role="alert">{discount.type === "percent" ? "A discount can't be more than 100%." : "The discount can't be more than the subtotal."}</p>}
        </>}
      </fieldset> : discountCents > 0 && <p className="bill-locked-note">Discount set by a super admin: {discount.type === "percent" ? `${discountValue}%` : money(Math.round(discountValue * 100))}{discount.reason.trim() ? ` (${discount.reason.trim()})` : ""}.</p>}
      <dl className="bill-totals">
        <div><dt>Subtotal (ex GST)</dt><dd>{money(subtotal)}</dd></div>
        {discountCents > 0 && <><div className="is-discount"><dt>Discount{discount.type === "percent" ? ` (${discountValue}%)` : ""}{discount.reason.trim() ? `: ${discount.reason.trim()}` : ""}</dt><dd>−{money(discountCents)}</dd></div>
          <div><dt>Subtotal after discount</dt><dd>{money(subtotal - discountCents)}</dd></div></>}
        {gstRegistered && <div><dt>GST (10%)</dt><dd>{money(gst)}</dd></div>}
        <div className="is-total"><dt>Total{gstRegistered ? " incl. GST" : ""}</dt><dd>{money(subtotal - discountCents + gst)}</dd></div>
      </dl>
      <fieldset className="bill-pay-terms"><legend>Payment terms</legend>
        <label className="bill-pay-toggle"><input type="checkbox" name="payInFull" checked={payInFull} onChange={(event) => setPayInFull(event.target.checked)} />
          <span><strong>Payment at once only</strong><small>No 40% / 40% / 20% stages, even over {money(STAGED_OVER_CENTS)}. Use for work other than signage that must be paid in one go.</small></span></label>
        <p className="admin-hint">{subtotal - discountCents + gst > STAGED_OVER_CENTS && !payInFull ? "The customer can pay in stages (40% deposit, 40% before installation, 20% on completion) or the full amount at once." : "The customer pays the full amount at once, before work starts."}</p>
      </fieldset>
    </section>

    <section className="admin-card"><h2>Notes for the customer</h2>
      <div className="field"><label htmlFor="b-notes" className="sr-only">Notes</label><textarea id="b-notes" name="notes" defaultValue={initial.notes} rows={4} maxLength={3000} placeholder="Scope, inclusions, timing, warranty… (printed on the document)" /></div>
    </section>

    <div className="bill-save">
      {state?.error && <p className="admin-error" role="alert">{state.error}</p>}
      {state?.ok && <p className="admin-ok" role="status">{state.ok}</p>}
      <button className="button button-orange" type="submit" disabled={pending}>{pending ? "Saving…" : id ? "Save changes" : `Create ${kind}`}</button>
    </div>
  </form>;
}
