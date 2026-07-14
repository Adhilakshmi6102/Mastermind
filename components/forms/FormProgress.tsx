"use client";

import { cn } from "@/lib/utils";

export function FormProgress({
  steps,
  current,
}: {
  steps: { title: string }[];
  current: number;
}) {
  return (
    <nav aria-label="Application progress" className="mb-10">
      <ol className="flex items-center gap-2 sm:gap-4">
        {steps.map((step, i) => {
          const completed = i < current;
          const active = i === current;
          return (
            <li key={step.title} className="flex flex-1 items-center gap-2">
              <span
                aria-hidden
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-medium transition-colors",
                  completed && "border-gold bg-gold text-deep-black",
                  active && "border-gold text-gold",
                  !completed && !active && "border-white/20 text-muted",
                )}
              >
                {completed ? "✓" : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-xs sm:block",
                  active ? "text-white" : "text-muted",
                )}
              >
                {step.title}
              </span>
              {i < steps.length - 1 ? (
                <span
                  aria-hidden
                  className={cn(
                    "ml-2 hidden h-px flex-1 sm:block",
                    completed ? "bg-gold/60" : "bg-white/10",
                  )}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
