import { cn } from "@/lib/utils";
import type { MastermindSecret } from "@/data/mastermind-secrets";
import { Reveal } from "@/components/ui/Reveal";

export function SecretCard({
  secret,
  className,
}: {
  secret: MastermindSecret;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col rounded-2xl border border-white/10 bg-deep-black p-7",
        className,
      )}
    >
      <span className="font-serif text-3xl text-gold/70">{secret.number}</span>
      <h3 className="mt-4 text-xl font-medium text-white">{secret.title}</h3>

      <div className="mt-5 space-y-4 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">
            The Problem
          </p>
          <p className="mt-1 leading-relaxed text-white/90">
            {secret.problem}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">
            What You&apos;ll Discover
          </p>
          <p className="mt-1 leading-relaxed text-white/90">
            {secret.discover}
          </p>
        </div>
        <div className="border-t border-white/10 pt-4">
          <p className="text-xs uppercase tracking-wide text-gold">
            Takeaway
          </p>
          <p className="mt-1 leading-relaxed text-white/90">
            {secret.takeaway}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
