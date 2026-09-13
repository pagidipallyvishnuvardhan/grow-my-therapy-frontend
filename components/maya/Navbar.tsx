"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { mayaProfile } from "@/data/mayaProfile";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About Dr. Maya", href: "#about" },
    { label: "Our Office", href: "#office" },
    { label: "Approach", href: "#approach" },
    { label: "FAQs", href: "#faqs" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#243e36]/10 transition-colors">
      {/* Top Clinical Announcement Bar */}
      <div className="bg-[#243e36] text-[#edf4f0] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wider font-medium flex items-center justify-center gap-2">
        <Shield className="w-3.5 h-3.5 text-[#c87d55]" />
        <span>In-Person Sessions in Santa Monica, CA &bull; Secure Telehealth Across California</span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Credential */}
        <Link href="/" className="group flex flex-col justify-center">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#182d27] group-hover:text-[#b86847] transition-colors">
            {mayaProfile.therapist.name}
            <span className="text-sm font-sans font-normal text-[#52665e] ml-1.5">
              {mayaProfile.therapist.credential}
            </span>
          </span>
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#52665e]">
            {mayaProfile.therapist.licenseTitle}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#243e36]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#b86847] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#b86847] hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Button href="#consultation" variant="terracotta" size="sm">
            Schedule Consultation
          </Button>
        </div>

        {/* Mobile Menu Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 text-[#243e36] hover:text-[#b86847] focus-visible:outline-2 focus-visible:outline-[#b86847]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#faf8f5] border-b border-[#243e36]/15 px-6 py-6 space-y-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3 text-base text-[#182d27]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-[#243e36]/10 font-medium hover:text-[#b86847] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 space-y-2">
            <Button
              href="#consultation"
              variant="terracotta"
              size="md"
              className="w-full text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Schedule Consultation
            </Button>
            <p className="text-center text-xs text-[#52665e] pt-1">
              Santa Monica Office &bull; California Telehealth
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
