"use client";

import { useState } from "react";
import type { Testimonial } from "@/data/testimonials";
import { trackEvent } from "@/lib/analytics";

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="h-6 w-6"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function VideoThumbnail({
  testimonial,
  primary = false,
}: {
  testimonial: Testimonial;
  primary?: boolean;
}) {
  const [active, setActive] = useState(false);
  const hasVideo = Boolean(testimonial.videoSrc);

  return (
    <div
      className={
        primary
          ? "relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10"
          : "relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10"
      }
    >
      {active && hasVideo ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={testimonial.videoSrc as string}
          title={`${testimonial.name} testimonial`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gold/15 via-deep-black to-deep-black">
          <div className="px-6 text-center">
            <span
              aria-hidden
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/90 text-deep-black"
            >
              <PlayIcon />
            </span>
            <p className="mt-4 font-medium text-white">
              {testimonial.name}
              {testimonial.business ? ` · ${testimonial.business}` : ""}
            </p>
            <p className="mt-1 text-xs text-muted">{testimonial.role}</p>
            {!hasVideo ? (
              <p className="mt-3 text-[11px] uppercase tracking-wide text-muted">
                Video pending from GOAT team
              </p>
            ) : null}
          </div>
          {hasVideo ? (
            <button
              type="button"
              onClick={() => {
                trackEvent("testimonial_played", {
                  name: testimonial.name,
                });
                setActive(true);
              }}
              className="absolute inset-0"
              aria-label={`Play ${testimonial.name} testimonial`}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
