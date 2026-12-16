import { NextResponse } from "next/server";
import { updateSignHereEntry } from "@/lib/services/enquiries";
import { asText, isEmail } from "@/lib/validation";
import { uploadsFromForm } from "@/lib/services/uploads";
import { MAX_UPLOAD_FILES } from "@/lib/uploads";
import { signHereSignTypes, signHereTimings } from "@/lib/data/sign-here";

// Sign Here step 2 (optional): files, sign type, timing, email, social handle, "I'd also like a quote" and marketing opt-in.
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 1024 * 1024) return NextResponse.json({ error: "Too large." }, { status: 413 });
  const form = await request.formData();
  const id = asText(form, "id"), token = asText(form, "token");
  const email = asText(form, "email"), social = asText(form, "social"), sign = asText(form, "sign"), timing = asText(form, "timing");
  if (email && (!isEmail(email) || email.length > 254)) return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 });
  if (social.length > 120) return NextResponse.json({ error: "Please shorten the handle." }, { status: 400 });
  const uploads = uploadsFromForm(form);
  if (uploads.files.length > MAX_UPLOAD_FILES) return NextResponse.json({ error: "Attach up to five files." }, { status: 400 });
  const wantsQuote = form.get("wantsQuote") === "on", marketing = form.get("consentMarketing") === "on";
  const today = new Date().toISOString().slice(0, 10);
  try {
    const result = await updateSignHereEntry(id, token, {
      email, uploads, wantsQuote,
      details: {
        ...(email ? { Email: email } : {}), ...(social ? { "Instagram / Facebook": social } : {}),
        ...((signHereSignTypes as readonly string[]).includes(sign) ? { "Sign wanted": sign } : {}),
        ...((signHereTimings as readonly string[]).includes(timing) ? { Timing: timing } : {}),
        ...(wantsQuote ? { "Wants a quote": "YES: call them today" } : {}),
        ...(marketing ? { "Marketing emails": `Yes, opted in (${today})` } : {}),
      },
    });
    if ("error" in result) return NextResponse.json({ error: "We couldn't find your entry. It's still saved; you can skip this step." }, { status: 404 });
    return NextResponse.json({ ok: true, files: result.files, filesFailed: result.filesFailed });
  } catch (error) {
    console.error("Sign Here details failed", error);
    return NextResponse.json({ error: "We couldn't save these details just now. Your entry is still in." }, { status: 503 });
  }
}
