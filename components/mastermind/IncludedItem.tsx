import { cn } from "@/lib/utils";
import type { OfferItem } from "@/data/offer-items";

export function IncludedItem({
  item,
  index,
  className,
}: {
  item: OfferItem;
  index: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-4 rounded-2xl border border-white/10 bg-deep-black p-6",
        className,
      )}
    >
      <span className="font-serif text-xl text-gold/70">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="text-base font-medium text-white">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {item.description}
        </p>
      </div>
    </div>
  );
}
