import Link from "next/link";
import { MapPin, ShieldCheck } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function Footer() {
  const { footer } = mayaProfile;

  return (
    <footer className="bg-[#182d27] text-[#edf4f0] pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Practice Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h3 className="font-serif text-2xl font-bold tracking-tight text-white">
                {footer.practiceName}
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#c87d55] font-semibold mt-1">
                {footer.title}
              </p>
            </div>
            <p className="text-sm text-[#edf4f0]/80 leading-relaxed max-w-sm">
              Warm, grounded, and collaborative clinical psychology for adults navigating anxiety, trauma, and burnout. Combining practical cognitive tools with depth-oriented somatic regulation.
            </p>
          </div>

          {/* Location & Practice Info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Practice Location
            </h4>
            <div className="space-y-2 text-sm text-[#edf4f0]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c87d55] shrink-0 mt-0.5" />
                <span>{footer.officeAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#c87d55] shrink-0 mt-0.5" />
                <span>{footer.telehealthNote}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#edf4f0]/80">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>&bull;</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer Callout */}
        <div className="py-6 border-b border-white/10 text-xs text-[#edf4f0]/60 leading-relaxed">
          <p>{footer.disclaimer}</p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#edf4f0]/60">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="/clone" className="hover:text-white underline underline-offset-4">
              View Original Conejo Valley Clone
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
