"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { trackEvent } from "@/lib/analytics";
import { captureUtm } from "@/lib/utm";

/**
 * Single analytics entry point. GA4 and Meta Pixel scripts load only when
 * their env IDs are configured. CTA clicks are tracked declaratively via
 * [data-analytics] attributes, keeping analytics separate from page logic.
 */
export function SiteAnalytics() {
  useEffect(() => {
    captureUtm();

    const handler = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-analytics]");
      const action = el?.getAttribute("data-analytics");
      if (action) trackEvent(action);
    };

    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, []);

  return (
    <>
      <Analytics />
      <GoogleAnalytics />
      <MetaPixel />
    </>
  );
}
