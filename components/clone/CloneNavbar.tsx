"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cloneData } from "@/data/cloneData";

export function CloneNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#fdfdfc]/95 backdrop-blur-md border-b border-[#2d3734]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/clone" className="flex items-center gap-3">
          <div className="relative w-44 h-12">
            <Image
              src="/images/clone/logo.png"
              alt={cloneData.header.logoText}
              fill
              sizes="180px"
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2d3734]">
          {cloneData.header.navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#c2704e] transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href={cloneData.header.cta.href}
            className="inline-block text-xs uppercase tracking-widest font-semibold px-6 py-3 bg-[#3c504a] text-white rounded-full hover:bg-[#2b3a36] transition-colors"
          >
            {cloneData.header.cta.label}
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 text-[#2d3734] hover:text-[#c2704e] focus-visible:outline-2 focus-visible:outline-[#c2704e]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#fdfdfc] border-b border-[#2d3734]/10 px-6 py-6 space-y-4 shadow-lg animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-3 text-base text-[#2d3734]">
            {cloneData.header.navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#2d3734]/5 hover:text-[#c2704e] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href={cloneData.header.cta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center text-xs uppercase tracking-widest font-semibold px-6 py-3 bg-[#3c504a] text-white rounded-full hover:bg-[#2b3a36] transition-colors"
            >
              {cloneData.header.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
