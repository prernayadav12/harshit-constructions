/**
 * POST /api/enquiry — receives every enquiry form on the site.
 *
 * Validates the submission with the same schema the browser uses, then
 * delivers it to whichever destinations are configured:
 *
 *   ENQUIRY_WEBHOOK_URL   JSON is POSTed here (e.g. a Zapier / Make / n8n /
 *                         Google Apps Script / CRM webhook that emails the
 *                         team or adds a row to a sheet).
 *   ENQUIRY_STORE         Set to "off" to disable the local file store.
 *   ENQUIRY_STORE_PATH    Where the local store appends one JSON line per
 *                         enquiry. Default: .data/enquiries.ndjson
 *
 * The local file store works on a normal Node server or VPS. On serverless
 * hosts the filesystem is temporary, so configure ENQUIRY_WEBHOOK_URL there.
 * If nothing accepts the enquiry the visitor is told so honestly and shown
 * the direct contact details instead — we never pretend it was received.
 */
import { randomBytes } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema, fieldErrors, formTypeLabels } from "@/lib/enquiry-schema";
import { siteConfig } from "@/config/site";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

function makeReference(now: number) {
  return `HC-${now.toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
}

async function sendToWebhook(url: string, record: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

async function appendToStore(record: unknown) {
  const file = process.env.ENQUIRY_STORE_PATH || path.join(process.cwd(), ".data", "enquiries.ndjson");
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, JSON.stringify(record) + "\n", "utf8");
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

  if (rateLimited(ip, now)) {
    return NextResponse.json({ message: "Too many enquiries from this connection. Please wait a few minutes, or contact us directly." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "The form could not be read. Please try again." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Answer as if it worked, store nothing.
  if (body && typeof body === "object" && typeof (body as Record<string, unknown>).website === "string" && (body as Record<string, string>).website !== "") {
    return NextResponse.json({ reference: makeReference(now) }, { status: 201 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const { website: _honeypot, ...data } = parsed.data;
  void _honeypot;
  const reference = makeReference(now);
  const record = {
    reference,
    receivedAt: new Date(now).toISOString(),
    type: formTypeLabels[data.formType],
    site: siteConfig.name,
    page: request.headers.get("referer") ?? undefined,
    ...data,
  };

  let delivered = false;
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      await sendToWebhook(webhook, record);
      delivered = true;
    } catch (err) {
      console.error("[enquiry] webhook delivery failed", err);
    }
  }
  if (process.env.ENQUIRY_STORE !== "off") {
    try {
      await appendToStore(record);
      delivered = true;
    } catch (err) {
      console.error("[enquiry] could not write to local store", err);
    }
  }

  if (!delivered) {
    return NextResponse.json(
      { message: "Online enquiries are not set up yet, so we could not receive this message. Please contact us directly using the details below." },
      { status: 503 },
    );
  }

  return NextResponse.json({ reference }, { status: 201 });
}
