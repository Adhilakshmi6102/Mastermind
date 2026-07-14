"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type FaqItem = {
  question: string;
  answer: string;
};

function AccordionRow({
  item,
  index,
}: {
  item: FaqItem;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-white/10">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="text-base font-medium text-white">
            {item.question}
          </span>
          <span
            aria-hidden
            className={cn(
              "shrink-0 text-xl text-gold transition-transform duration-200",
              open && "rotate-45",
            )}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="pb-5"
      >
        <p className="text-sm leading-relaxed text-muted">{item.answer}</p>
      </div>
    </div>
  );
}

export function Accordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-white/10">
      {items.map((item, i) => (
        <AccordionRow key={i} item={item} index={i} />
      ))}
    </div>
  );
}
