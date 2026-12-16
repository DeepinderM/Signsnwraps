"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { signHereSignTypes, signHereTimings, SIGN_HERE_PATH } from "@/lib/data/sign-here";
import { FileUploader } from "./file-uploader";
import { addAttribution, Honeypot } from "./intake-forms";
import { SignHereAnimation } from "@/components/sign-here/sign-here-animation";

/**
 * Sign Here entry in two steps. Step 1 (four fields) saves the entry straight away, so every entrant is a lead.
 * Step 2 is optional: files, sign type, timing, email, social handle, "I'd also like a quote" (a hot lead) and the
 * separate marketing opt-in. Skipping it still counts as entered.
 */
export function SignHereForm() {
  const router = useRouter();
  const [entry, setEntry] = useState<{ id: string; token: string; business: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function enter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage("");
    const form = new FormData(event.currentTarget);
    addAttribution(form);
    try {
      const response = await fetch("/api/sign-here", { method: "POST", body: form });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't save your entry. Please try again.");
      trackEvent("sign_here_submit");
      if (!result.id) { router.push(`${SIGN_HERE_PATH}/thank-you`); return; }
      setEntry({ id: result.id, token: result.token, business: String(form.get("business") ?? "") });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We couldn't save your entry. Please try again.");
    } finally { setBusy(false); }
  }

  async function addDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!entry) return;
    setBusy(true); setMessage("");
    const form = new FormData(event.currentTarget);
    form.set("id", entry.id); form.set("token", entry.token);
    const wantsQuote = form.get("wantsQuote") === "on";
    try {
      const response = await fetch("/api/sign-here/details", { method: "POST", body: form });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't save these details. Your entry is still in.");
      trackEvent("sign_here_details", { sign: String(form.get("sign") ?? "") });
      if (wantsQuote) trackEvent("sign_here_quote_request");
      router.push(`${SIGN_HERE_PATH}/thank-you${wantsQuote ? "?quote=1" : ""}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We couldn't save these details. Your entry is still in.");
      setBusy(false);
    }
  }

  if (entry) return <form className="quote-form sign-here-form sh-step2" onSubmit={addDetails}>
    <div className="sh-step2-done" role="status"><SignHereAnimation name="youre-in" /><p><b>You&apos;re in! 🎉</b> Picks are announced Friday. {entry.business} is in the draw.</p></div>
    <h3>Want a better mock-up? <small>(optional)</small></h3>
    <div className="form-grid">
      <div className="field form-wide"><FileUploader label="Your logo, and a photo of your shopfront or vehicle" onBusyChange={setUploading} /></div>
      <fieldset className="field form-wide sign-here-signs"><legend>Which sign would you like?</legend>
        <div>{signHereSignTypes.map((type) => <label key={type}><input type="radio" name="sign" value={type} defaultChecked={type === "Not sure"} /> {type}</label>)}</div>
      </fieldset>
      <div className="field"><label htmlFor="sh-timing">When do you need it?</label><select id="sh-timing" name="timing" defaultValue=""><option value="">Choose…</option>{signHereTimings.map((timing) => <option key={timing}>{timing}</option>)}</select></div>
      <div className="field"><label htmlFor="sh-email">Email</label><input id="sh-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="So we can email your mock-up" /></div>
      <div className="field form-wide"><label htmlFor="sh-social">Instagram or Facebook handle</label><input id="sh-social" name="social" maxLength={120} placeholder="@yourbusiness, so we can tag you" /></div>
      <div className="field form-wide sign-here-consents">
        <label className="sh-quote-tick"><input type="checkbox" name="wantsQuote" /> <span><b>I&apos;d also like a quote, not just the free design</b><small>We&apos;ll call you to talk sizes and price. No need to be picked.</small></span></label>
        <label><input type="checkbox" name="consentMarketing" /> <span>Send me tips and offers from Signs N&apos; Wraps. <small>Optional. You can unsubscribe any time.</small></span></label>
      </div>
    </div>
    {message && <p className="form-message" role="alert">{message}</p>}
    <div className="sh-step2-actions">
      <button className="button button-orange" type="submit" disabled={busy || uploading}>{busy ? "Saving…" : uploading ? "Uploading files…" : "Save and finish"}</button>
      <Link className="sh-skip" href={`${SIGN_HERE_PATH}/thank-you`}>Skip</Link>
    </div>
  </form>;

  return <form className="quote-form sign-here-form" onSubmit={enter}><Honeypot />
    <div className="form-grid">
      <div className="field"><label htmlFor="sh-business">Business name</label><input id="sh-business" name="business" autoComplete="organization" required maxLength={120} /></div>
      <div className="field"><label htmlFor="sh-name">Your name</label><input id="sh-name" name="name" autoComplete="name" required maxLength={120} /></div>
      <div className="field"><label htmlFor="sh-phone">Mobile</label><input id="sh-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={40} placeholder="04…" /></div>
      <div className="field"><label htmlFor="sh-suburb">Suburb</label><input id="sh-suburb" name="suburb" autoComplete="address-level2" required maxLength={80} placeholder="e.g. Laverton North" /></div>
    </div>
    {message && <p className="form-message" role="alert">{message}</p>}
    <button className="button button-orange sign-here-submit" type="submit" disabled={busy}>{busy ? "Entering…" : "Enter free ✍️"}</button>
    <p className="sh-form-meta">30 seconds · 4 fields · Free</p>
    <p className="sign-here-small">One entry per business. By entering you agree that if you&apos;re picked we can post your mock-up and tag your business (<a href="#terms">terms</a> · <Link href="/legal/privacy">privacy</Link>).</p>
  </form>;
}
