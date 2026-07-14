import { Resend } from "resend";
import type { ApplicationInput } from "@/lib/application-schema";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL =
  process.env.RESEND_FROM ?? "GOAT Mastermind <onboarding@resend.dev>";
const ADMIN_EMAIL = process.env.ADMIN_NOTIFY_EMAIL ?? "hello@goatmastermind.in";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getResend(): Resend | null {
  if (!RESEND_API_KEY) return null;
  return new Resend(RESEND_API_KEY);
}

/**
 * Sends the applicant confirmation and the internal notification email.
 * Failures are thrown to the caller, which logs them safely without
 * affecting the already-saved application.
 */
export async function sendApplicationEmails(data: ApplicationInput) {
  const resend = getResend();
  if (!resend) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Resend is not configured");
    }
    // Local dev without Resend — skip sending, log only.
    console.warn("[DEV] Resend not configured — skipping email send");
    return;
  }

  const name = escapeHtml(data.fullName);

  await resend.emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: "Your GOAT Mastermind application is received",
    html: `<p>Hi ${name},</p>
<p>Thank you for applying to <strong>GOAT Mastermind — Edition III</strong>. We have received your application and our team reviews every application within 24 hours.</p>
<p>You will hear from us shortly with your next steps.</p>
<p>— The GOAT Media Team</p>`,
  });

  await resend.emails.send({
    from: FROM_EMAIL,
    to: ADMIN_EMAIL,
    subject: "New GOAT Mastermind Application",
    html: `<p>A new application has been submitted.</p>
<ul>
<li><strong>Name:</strong> ${name}</li>
<li><strong>Email:</strong> ${escapeHtml(data.email)}</li>
<li><strong>Phone:</strong> ${escapeHtml(data.phone)}</li>
<li><strong>Business:</strong> ${escapeHtml(data.businessName)}</li>
<li><strong>Industry:</strong> ${escapeHtml(data.industry)}</li>
<li><strong>Revenue:</strong> ${escapeHtml(data.monthlyRevenueRange)}</li>
<li><strong>Goal:</strong> ${escapeHtml(data.authorityGoal)}</li>
<li><strong>Readiness:</strong> ${escapeHtml(data.investmentReadiness)}</li>
<li><strong>Timeline:</strong> ${escapeHtml(data.decisionTimeline)}</li>
</ul>
<p><strong>Biggest challenge:</strong><br/>${escapeHtml(data.biggestChallenge)}</p>
<p><strong>Why join:</strong><br/>${escapeHtml(data.applicationReason)}</p>`,
  });
}
