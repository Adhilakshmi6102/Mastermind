import { NextResponse } from "next/server";
import { applicationSchema } from "@/lib/application-schema";
import { insertApplication, getDb } from "@/lib/db/server";
import { sendApplicationEmails } from "@/lib/email";

export const runtime = "nodejs";

// Lightweight in-memory abuse protection (baseline; not shared across instances).
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = applicationSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const data = parsed.data;
  const db = getDb();
  const isDev = process.env.NODE_ENV !== "production";

  // No database configured.
  if (!db) {
    if (isDev) {
      // Explicit development fallback: validation passed, but nothing was
      // persisted. The client must NOT treat this as a production success.
      console.warn(
        "[DEV] Database not configured — skipping persistence, returning dev success",
      );
      return NextResponse.json({ ok: true, dev: true, persisted: false });
    }
    // In production, misconfiguration must fail loudly rather than silently
    // report a successful submission.
    console.error("[apply] Database not configured in production");
    return NextResponse.json(
      { error: "Service temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  // Persistence. A failure here must return an error — never a false success.
  try {
    await insertApplication(data);
  } catch (error) {
    console.error("[apply] database insert failed", error);
    return NextResponse.json(
      { error: "Could not save your application. Please try again later." },
      { status: 500 },
    );
  }

  // Emails. Failures are logged safely; they must NOT create a duplicate
  // application or convert the persisted row into a failed submission.
  try {
    await sendApplicationEmails(data);
  } catch (error) {
    console.error(
      "[apply] email send failed (application already saved)",
      error,
    );
  }

  return NextResponse.json({ ok: true, persisted: true });
}
