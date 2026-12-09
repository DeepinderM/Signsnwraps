import { NextResponse } from "next/server";
import { saveEnquiry, signHereEntered } from "@/lib/services/enquiries";
import { asText, formAttribution, isEmail, isShortText } from "@/lib/validation";
import { uploadsFromForm } from "@/lib/services/uploads";
import { MAX_UPLOAD_FILES } from "@/lib/uploads";
import { businessKey, signHereSignTypes } from "@/lib/data/sign-here";

// Sign Here entries (/sign-here): saved as enquiries of type "sign-here", one per business.
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 1024 * 1024) return NextResponse.json({ error: "The entry is too large." }, { status: 413 });
  const form = await request.formData();
  // Honeypot: real visitors never see or fill this field.
  if (asText(form, "website")) return NextResponse.json({ ok: true }, { status: 201 });
  const business = asText(form, "business"), name = asText(form, "name"), email = asText(form, "email"), phone = asText(form, "phone"), suburb = asText(form, "suburb");
  const social = asText(form, "social"), sign = asText(form, "sign");
  if (!isShortText(business, 120) || !isShortText(name, 120) || !isEmail(email) || email.length > 254 || !isShortText(suburb, 80) || phone.length > 40 || social.length > 120) {
    return NextResponse.json({ error: "Please check your business name, your name, email and suburb." }, { status: 400 });
  }
  if (!(signHereSignTypes as readonly string[]).includes(sign)) return NextResponse.json({ error: "Please choose which sign you'd like." }, { status: 400 });
  if (form.get("consentPost") !== "on") return NextResponse.json({ error: "Please agree that we can post your mock-up and tag your business if you're picked." }, { status: 400 });
  const key = businessKey(business);
  if (!key) return NextResponse.json({ error: "Please enter your business name." }, { status: 400 });
  const uploads = uploadsFromForm(form);
  if (uploads.files.length > MAX_UPLOAD_FILES) return NextResponse.json({ error: "Attach up to five files." }, { status: 400 });
  try {
    if (await signHereEntered(key)) return NextResponse.json({ error: `${business} has already entered Sign Here. It's one entry per business, and your entry is still in the draw.` }, { status: 409 });
    const marketing = form.get("consentMarketing") === "on";
    await saveEnquiry({
      type: "sign-here", name, business, email, phone, service: `Sign Here: ${sign}`, location: suburb, businessKey: key,
      description: `Sign Here entry: free sign design for ${business} (${sign}).`,
      details: {
        Suburb: suburb, "Instagram / Facebook": social || "—", "Sign wanted": sign,
        "Consent to post mock-up and tag": `Yes (${new Date().toISOString().slice(0, 10)})`,
        "Marketing emails": marketing ? `Yes, opted in (${new Date().toISOString().slice(0, 10)})` : "No",
      },
      uploads, attribution: formAttribution(form),
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Saving Sign Here entry failed", error);
    return NextResponse.json({ error: "We couldn't save your entry just now. Please try again in a minute." }, { status: 503 });
  }
}
