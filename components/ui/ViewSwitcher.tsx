"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Layers, ChevronDown, ChevronUp } from "lucide-react";

export function ViewSwitcher() {
  const pathname = usePathname();
  const isClone = pathname === "/clone";
  const [collapsed, setCollapsed] = React.useState(false);

  if (collapsed) {
    return (
      <aside
        aria-label="Internship Submission View Switcher"
        className="fixed bottom-4 right-4 z-50 animate-in fade-in"
      >
        <button
          onClick={() => setCollapsed(false)}
          className="bg-[#182d27]/90 hover:bg-[#182d27] backdrop-blur-md text-white text-xs font-medium px-3.5 py-2 rounded-full shadow-lg border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
          title="Open Internship Mode Switcher"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#c87d55]" />
          <span>Switch View</span>
          <ChevronUp className="w-3 h-3 text-white/60" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Internship Submission View Switcher"
      className="fixed bottom-4 right-4 z-50 bg-[#182d27]/95 backdrop-blur-md text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-2xl border border-white/20 flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium transition-all max-w-[calc(100vw-32px)]"
    >
      <span className="hidden sm:inline text-white/70 text-xs font-medium">Internship View:</span>
      <div className="flex items-center bg-black/40 rounded-full p-1 border border-white/10">
        <Link
          href="/"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all text-xs sm:text-sm ${
            !isClone
              ? "bg-[#b86847] text-white font-semibold shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dr. Maya</span>
        </Link>
        <Link
          href="/clone"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all text-xs sm:text-sm ${
            isClone
              ? "bg-[#3c504a] text-white font-semibold shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Clone</span>
        </Link>
      </div>
      <button
        onClick={() => setCollapsed(true)}
        className="p-1 text-white/50 hover:text-white transition-colors cursor-pointer rounded-full"
        aria-label="Minimize switcher"
        title="Minimize"
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </aside>
  );
}
