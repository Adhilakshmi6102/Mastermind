"use client";

import type { ApplicationInput } from "@/lib/application-schema";

const STORAGE_KEY = "goat_utm";

type UtmState = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  source?: string;
};

/** Read UTM params from the current URL once and persist for the session. */
export function captureUtm(): UtmState {
  if (typeof window === "undefined") return {};
  const existing = window.sessionStorage.getItem(STORAGE_KEY);
  if (existing) return JSON.parse(existing) as UtmState;

  const params = new URLSearchParams(window.location.search);
  const state: UtmState = {
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    source: params.get("ref") ?? undefined,
  };
  const cleaned = Object.fromEntries(
    Object.entries(state).filter(([, v]) => v !== undefined),
  );
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
  return cleaned;
}

/** Returns captured UTM values to attach to an application submission. */
export function getUtm(): Partial<ApplicationInput> {
  if (typeof window === "undefined") return {};
  const existing = window.sessionStorage.getItem(STORAGE_KEY);
  if (!existing) return {};
  return JSON.parse(existing) as Partial<ApplicationInput>;
}
