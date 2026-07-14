"use client";

type AnalyticsParams = Record<string, string | number | boolean>;

export function trackEvent(
  name: string,
  params?: AnalyticsParams,
): void {
  if (typeof window === "undefined") return;

  const gtag = (
    window as unknown as { gtag?: (...args: unknown[]) => void }
  ).gtag;
  if (typeof gtag === "function") gtag("event", name, params ?? {});

  const fbq = (
    window as unknown as { fbq?: (...args: unknown[]) => void }
  ).fbq;
  if (typeof fbq === "function") fbq("trackCustom", name, params ?? {});
}

/** Fire a conversion event only once per browser session. */
export function trackOnce(name: string, params?: AnalyticsParams): void {
  if (typeof window === "undefined") return;
  const key = `goat_event_${name}`;
  if (window.sessionStorage.getItem(key)) return;
  window.sessionStorage.setItem(key, "1");
  trackEvent(name, params);
}
