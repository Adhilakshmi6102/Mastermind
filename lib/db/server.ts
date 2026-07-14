import { neon } from "@neondatabase/serverless";
import type { ApplicationInput } from "@/lib/application-schema";

const DATABASE_URL = process.env.DATABASE_URL;

type ApplicationRow = {
  full_name: string;
  email: string;
  phone: string;
  instagram_url: string;
  business_name: string;
  industry: string;
  current_job_role: string;
  monthly_revenue_range: string;
  authority_goal: string;
  biggest_challenge: string;
  application_reason: string;
  investment_readiness: string;
  decision_timeline: string;
  status: "NEW";
  source: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

export function mapApplicationToRow(data: ApplicationInput): ApplicationRow {
  return {
    full_name: data.fullName,
    email: data.email,
    phone: data.phone,
    instagram_url: data.instagramUrl,
    business_name: data.businessName,
    industry: data.industry,
    current_job_role: data.currentJobRole,
    monthly_revenue_range: data.monthlyRevenueRange,
    authority_goal: data.authorityGoal,
    biggest_challenge: data.biggestChallenge,
    application_reason: data.applicationReason,
    investment_readiness: data.investmentReadiness,
    decision_timeline: data.decisionTimeline,
    status: "NEW",
    source: data.source ?? null,
    utm_source: data.utmSource ?? null,
    utm_medium: data.utmMedium ?? null,
    utm_campaign: data.utmCampaign ?? null,
  };
}

/** Returns a Neon SQL executor, or null when DATABASE_URL is unset. */
export function getDb(): ReturnType<typeof neon> | null {
  return DATABASE_URL ? neon(DATABASE_URL) : null;
}

export async function insertApplication(
  data: ApplicationInput,
): Promise<{ id: string | null }> {
  const sql = getDb();
  if (!sql) return { id: null };

  const row = mapApplicationToRow(data);
  const rows = await sql`
    INSERT INTO public.applications (
      full_name, email, phone, instagram_url,
      business_name, industry, current_job_role,
      monthly_revenue_range, authority_goal, biggest_challenge,
      application_reason, investment_readiness, decision_timeline,
      status, source, utm_source, utm_medium, utm_campaign
    ) VALUES (
      ${row.full_name}, ${row.email}, ${row.phone}, ${row.instagram_url},
      ${row.business_name}, ${row.industry}, ${row.current_job_role},
      ${row.monthly_revenue_range}, ${row.authority_goal}, ${row.biggest_challenge},
      ${row.application_reason}, ${row.investment_readiness}, ${row.decision_timeline},
      ${row.status}, ${row.source}, ${row.utm_source}, ${row.utm_medium},
      ${row.utm_campaign}
    )
    RETURNING id
  ` as unknown as { id: string }[];
  return { id: rows[0]?.id ?? null };
}
