import { NextResponse } from "next/server";

/**
 * Lead endpoint. Delivery is configured with environment variables (see docs/03-architecture.md):
 *  - LEAD_WEBHOOK_URL   POSTs the lead as JSON (Google Apps Script / Sheets, Zapier, Make, a CRM).
 *  - RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL)  emails the lead via Resend.
 * If neither is configured the endpoint answers 503 and the form falls back to WhatsApp.
 * Accepts JSON, or multipart/form-data with an optional "drawing" file (≤ 4 MB, the Vercel request limit is 4.5 MB; PDF/DXF/DWG/image),
 * which is attached to the Resend email; the webhook gets the file name and size only.
 */
export const runtime = "nodejs";

type Lead = Record<string, string | number | undefined>;
const MAX_FILE = 4 * 1024 * 1024;
const ALLOWED = /\.(pdf|dxf|dwg|jpe?g|png|webp|heic)$/i;
const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Lead;
  let drawing: File | null = null;
  const type = req.headers.get("content-type") || "";
  try {
    if (type.includes("multipart/form-data")) {
      const fd = await req.formData();
      body = {};
      for (const [k, v] of fd.entries()) {
        if (typeof v === "string") body[k] = k === "elapsedMs" ? Number(v) : v;
        else if (k === "drawing" && v.size > 0) drawing = v;
      }
    } else body = await req.json();
  } catch { return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 }); }
  if (drawing && (drawing.size > MAX_FILE || !ALLOWED.test(drawing.name))) return NextResponse.json({ ok: false, error: "bad_file" }, { status: 413 });

  // Basic spam guards: honeypot and a minimum fill time.
  if (clean(body.website)) return NextResponse.json({ ok: true });
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 2500) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 120), phone: clean(body.phone, 40), email: clean(body.email, 160), company: clean(body.company, 160),
    city: clean(body.city, 120), product: clean(body.product, 160), summary: clean(body.summary, 4000), source: clean(body.source, 500),
    receivedAt: new Date().toISOString(),
    drawing: drawing ? `${clean(drawing.name, 200)} (${Math.round(drawing.size / 1024)} KB)` : "",
  };
  if (!lead.name || !/\d{7,}/.test(lead.phone.replace(/\D/g, ""))) return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 422 });

  const tasks: Promise<Response>[] = [];
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) tasks.push(fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }));

  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_TO_EMAIL;
  if (key && to) {
    const text = `New enquiry from the website\n\nName: ${lead.name}\nPhone: ${lead.phone}\nEmail: ${lead.email}\nCompany: ${lead.company}\nCity: ${lead.city}\n\n${lead.summary}\n\nDrawing: ${lead.drawing || "none"}\nPage: ${lead.source}`;
    const attachments = drawing ? [{ filename: clean(drawing.name, 200), content: Buffer.from(await drawing.arrayBuffer()).toString("base64") }] : undefined;
    tasks.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.LEAD_FROM_EMAIL || "Website <onboarding@resend.dev>", to: to.split(",").map((x) => x.trim()), reply_to: lead.email || undefined, subject: `Quote request: ${lead.product || "Enquiry"} — ${lead.name}`, text, attachments }),
    }));
  }

  if (!tasks.length) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  const results = await Promise.allSettled(tasks);
  const ok = results.some((r) => r.status === "fulfilled" && r.value.ok);
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
}
