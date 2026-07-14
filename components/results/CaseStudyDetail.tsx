import { cn } from "@/lib/utils";
import type { SuccessStory } from "@/data/success-stories";
import { Reveal } from "@/components/ui/Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Field({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      {value ? (
        <p className="mt-2 text-sm leading-relaxed text-white/90">{value}</p>
      ) : (
        <p className="mt-2 text-xs italic text-gold/70">
          CONTENT REQUIRED FROM BUSINESS TEAM
        </p>
      )}
    </div>
  );
}

export function CaseStudyDetail({
  story,
  className,
}: {
  story: SuccessStory;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "grid gap-8 rounded-3xl border border-white/10 bg-deep-black p-8 lg:grid-cols-[280px_1fr]",
        className,
      )}
    >
      <div>
        <div
          aria-hidden
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-gold/10 font-serif text-lg text-gold"
        >
          {initials(story.name)}
        </div>
        <h2 className="mt-5 text-xl font-medium text-white">{story.name}</h2>
        <p className="mt-1 text-sm text-muted">
          {story.role}
          {story.business ? ` · ${story.business}` : ""}
        </p>
        <p className="mt-1 text-xs text-muted">{story.location}</p>

        {story.verifiedMetric ? (
          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="font-serif text-4xl text-gold">
              {story.verifiedMetric.value}
            </p>
            <p className="mt-1 text-xs uppercase tracking-wide text-muted">
              {story.verifiedMetric.label}
            </p>
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Before" value={story.before} />
        <Field label="Challenge" value={story.challenge} />
        <Field label="GOAT Strategy" value={story.goatStrategy} />
        <Field label="Transformation" value={story.transformation} />
        <div className="sm:col-span-2">
          <Field label="Verified Result" value={story.result} />
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs uppercase tracking-wide text-muted">
            Media Evidence
          </p>
          <div className="mt-2 flex h-40 items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] text-xs italic text-muted">
            Instagram analytics / performance screenshots to be supplied
          </div>
        </div>
      </div>
    </Reveal>
  );
}
