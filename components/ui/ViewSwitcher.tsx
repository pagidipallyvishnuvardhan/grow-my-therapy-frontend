"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Layers } from "lucide-react";

export function ViewSwitcher() {
  const pathname = usePathname();
  const isClone = pathname === "/clone";

  return (
    <aside
      aria-label="Internship Submission View Switcher"
      className="fixed bottom-4 right-4 z-50 bg-[#182d27]/95 backdrop-blur-md text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-2xl border border-white/20 flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium transition-transform hover:scale-105 max-w-[calc(100vw-32px)]"
    >
      <span className="hidden sm:inline text-white/70">Internship Mode:</span>
      <div className="flex items-center bg-black/40 rounded-full p-1 border border-white/10">
        <Link
          href="/"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all ${
            !isClone
              ? "bg-[#b86847] text-white font-semibold shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dr. Maya Reynolds</span>
        </Link>
        <Link
          href="/clone"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all ${
            isClone
              ? "bg-[#3c504a] text-white font-semibold shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Original Clone</span>
        </Link>
      </div>
    </aside>
  );
}
