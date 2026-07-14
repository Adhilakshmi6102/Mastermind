import { cn } from "@/lib/utils";
import type { ScheduleDay } from "@/data/mastermind-schedule";
import { Reveal } from "@/components/ui/Reveal";

export function ScheduleTimeline({
  days,
  className,
}: {
  days: ScheduleDay[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-3", className)}>
      {days.map((day, i) => (
        <Reveal
          key={day.day}
          delay={i * 0.08}
          className="flex flex-col rounded-2xl border border-white/10 bg-deep-black p-7"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-gold">
              {day.day}
            </span>
            <span className="font-serif text-lg text-white">{day.title}</span>
          </div>
          <p className="mt-2 text-sm text-muted">{day.focus}</p>

          <ol className="mt-6 space-y-5 border-t border-white/10 pt-6">
            {day.blocks.map((block) => (
              <li key={block.label} className="relative pl-5">
                <span
                  aria-hidden
                  className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-gold"
                />
                <p className="font-medium text-white">{block.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {block.detail}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      ))}
    </div>
  );
}
