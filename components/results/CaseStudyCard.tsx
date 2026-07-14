import { cn } from "@/lib/utils";
import type { SuccessStory } from "@/data/success-stories";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function CaseStudyCard({
  story,
  className,
}: {
  story: SuccessStory;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl border border-white/10 bg-deep-black p-6",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <div
          aria-hidden
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-gold/10 font-serif text-sm text-gold"
        >
          {initials(story.name)}
        </div>
        <div>
          <h3 className="font-medium text-white">{story.name}</h3>
          <p className="text-sm text-muted">
            {story.role}
            {story.business ? ` · ${story.business}` : ""}
          </p>
        </div>
      </div>

      {story.verifiedMetric ? (
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="font-serif text-3xl text-gold">
            {story.verifiedMetric.value}
          </p>
          <p className="mt-1 text-xs uppercase tracking-wide text-muted">
            {story.verifiedMetric.label}
          </p>
        </div>
      ) : null}

      {story.result ? (
        <p className="mt-4 text-sm leading-relaxed text-white/90">
          {story.result}
        </p>
      ) : null}

      <p className="mt-auto pt-6 text-xs text-muted">{story.location}</p>
    </article>
  );
}
