"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}

export function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: AccordionItemProps) {
  const contentId = `content-${id}`;
  const headerId = `header-${id}`;

  return (
    <div className="border-b border-[#243e36]/15 py-5 transition-colors">
      <button
        id={headerId}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
        className="flex w-full items-center justify-between text-left focus-visible:outline-2 focus-visible:outline-[#b86847] rounded p-1 group"
      >
        <span className="text-lg md:text-xl font-serif text-[#182d27] group-hover:text-[#b86847] transition-colors pr-4">
          {question}
        </span>
        <span
          className={cn(
            "p-1.5 rounded-full bg-[#243e36]/5 text-[#243e36] transition-transform duration-200 shrink-0",
            isOpen && "rotate-180 bg-[#b86847]/10 text-[#b86847]"
          )}
        >
          <ChevronDown className="w-5 h-5" />
        </span>
      </button>
      <div
        id={contentId}
        role="region"
        aria-labelledby={headerId}
        className={cn(
          "grid transition-all duration-300 ease-in-out overflow-hidden text-sm md:text-base text-[#52665e] leading-relaxed",
          isOpen ? "grid-rows-[1fr] opacity-100 pt-3 pb-1" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

interface AccordionProps {
  items: { question: string; answer: string }[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className={cn("w-full divide-y-0", className)}>
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          id={`faq-${idx}`}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === idx}
          onToggle={() => toggle(idx)}
        />
      ))}
    </div>
  );
}
