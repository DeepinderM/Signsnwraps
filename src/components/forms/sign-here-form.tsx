"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { signHereSignTypes, SIGN_HERE_PATH } from "@/lib/data/sign-here";
import { FileUploader } from "./file-uploader";
import { addAttribution, Honeypot } from "./intake-forms";

/** Sign Here entry form: one entry per business; posting consent is required, marketing consent is separate and optional. */
export function SignHereForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage("");
    const form = new FormData(event.currentTarget);
    addAttribution(form);
    try {
      const response = await fetch("/api/sign-here", { method: "POST", body: form });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't save your entry. Please try again.");
      trackEvent("sign_here_submit", { sign: String(form.get("sign") ?? "") });
      router.push(`${SIGN_HERE_PATH}/thank-you`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We couldn't save your entry. Please try again.");
      setBusy(false);
    }
  }

  return <form className="quote-form sign-here-form" onSubmit={submit}><Honeypot />
    <div className="form-grid">
      <div className="field"><label htmlFor="sh-business">Business name *</label><input id="sh-business" name="business" autoComplete="organization" required maxLength={120} /></div>
      <div className="field"><label htmlFor="sh-name">Your name *</label><input id="sh-name" name="name" autoComplete="name" required maxLength={120} /></div>
      <div className="field"><label htmlFor="sh-email">Email *</label><input id="sh-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className="field"><label htmlFor="sh-phone">Phone</label><input id="sh-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
      <div className="field"><label htmlFor="sh-suburb">Suburb *</label><input id="sh-suburb" name="suburb" autoComplete="address-level2" required maxLength={80} placeholder="e.g. Laverton North" /></div>
      <div className="field"><label htmlFor="sh-social">Instagram or Facebook handle</label><input id="sh-social" name="social" maxLength={120} placeholder="@yourbusiness, so we can tag you" /></div>
      <fieldset className="field form-wide sign-here-signs"><legend>Which sign would you like? *</legend>
        <div>{signHereSignTypes.map((type, index) => <label key={type}><input type="radio" name="sign" value={type} required defaultChecked={index === 0} /> {type}</label>)}</div>
      </fieldset>
      <div className="field form-wide"><FileUploader label="Upload your logo and a photo of your shopfront or vehicle (optional, helps the mock-up)" onBusyChange={setUploading} /></div>
      <div className="field form-wide sign-here-consents">
        <label><input type="checkbox" name="consentPost" required /> <span>I agree that if I&apos;m picked, Signs N&apos; Wraps can post my mock-up and tag my business. *</span></label>
        <label><input type="checkbox" name="consentMarketing" /> <span>Send me tips and offers from Signs N&apos; Wraps. <small>Optional. You can unsubscribe any time.</small></span></label>
      </div>
    </div>
    {message && <p className="form-message" role="alert">{message}</p>}
    <button className="button button-orange sign-here-submit" type="submit" disabled={busy || uploading}>{busy ? "Entering…" : uploading ? "Uploading files…" : "Enter Sign Here ✍️"}</button>
    <p className="sign-here-small">One entry per business. By entering you agree to the <a href="#terms">Sign Here terms</a> and our <Link href="/legal/privacy">privacy policy</Link>.</p>
  </form>;
}
