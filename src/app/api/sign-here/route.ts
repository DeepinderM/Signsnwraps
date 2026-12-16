import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { saveEnquiry, signHereEntered } from "@/lib/services/enquiries";
import { asText, formAttribution, isShortText } from "@/lib/validation";
import { businessKey } from "@/lib/data/sign-here";

// Sign Here step 1 (/sign-here): business name, name, mobile and suburb. Saved straight away as an enquiry of type
// "sign-here" (one per business), so every step-1 entry is a lead even if step 2 is skipped. Entering accepts the
// terms shown under the button (we may post the mock-up and tag the business if picked). Returns the entry id and a
// token the browser uses to add optional step-2 details (/api/sign-here/details).
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 64 * 1024) return NextResponse.json({ error: "The entry is too large." }, { status: 413 });
  const form = await request.formData();
  // Honeypot: real visitors never see or fill this field.
  if (asText(form, "website")) return NextResponse.json({ ok: true }, { status: 201 });
  const business = asText(form, "business"), name = asText(form, "name"), phone = asText(form, "phone"), suburb = asText(form, "suburb");
  const digits = phone.replace(/[^\d+]/g, "");
  if (!isShortText(business, 120) || !isShortText(name, 120) || !isShortText(suburb, 80)) return NextResponse.json({ error: "Please add your business name, your name and suburb." }, { status: 400 });
  if (digits.replace(/\D/g, "").length < 8 || phone.length > 40) return NextResponse.json({ error: "Please check your mobile number." }, { status: 400 });
  const key = businessKey(business);
  if (!key) return NextResponse.json({ error: "Please enter your business name." }, { status: 400 });
  try {
    if (await signHereEntered(key)) return NextResponse.json({ error: `${business} has already entered Sign Here. It's one entry per business, and your entry is still in the draw.` }, { status: 409 });
    const token = randomBytes(16).toString("hex");
    const today = new Date().toISOString().slice(0, 10);
    const saved = await saveEnquiry({
      type: "sign-here", name, business, email: "", phone, service: "Sign Here", location: suburb, businessKey: key, signHereToken: token,
      description: `Sign Here entry: free sign design for ${business}.`,
      details: { Suburb: suburb, "Entered terms (post mock-up and tag if picked)": `Yes (${today})`, "Marketing emails": "No" },
      attribution: formAttribution(form),
    });
    return NextResponse.json({ ok: true, id: saved.id, token }, { status: 201 });
  } catch (error) {
    console.error("Saving Sign Here entry failed", error);
    return NextResponse.json({ error: "We couldn't save your entry just now. Please try again in a minute." }, { status: 503 });
  }
}
