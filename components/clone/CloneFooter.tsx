import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneFooter() {
  const { footer } = cloneData;

  return (
    <footer className="bg-[#24342f] text-[#d4ded9] pt-20 pb-12 border-t border-white/10" id="contact">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Tagline */}
        <div className="pb-16 border-b border-white/10 max-w-3xl">
          <div className="relative w-44 h-12 mb-6 opacity-90">
            <Image
              src="/images/clone/logo.png"
              alt="Conejo Valley Family Counseling"
              fill
              sizes="180px"
              className="object-contain object-left brightness-0 invert"
            />
          </div>
          <p className="text-lg md:text-xl font-serif text-white/90 leading-relaxed font-light">
            {footer.tagline}
          </p>
        </div>

        {/* 4 Columns */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 border-b border-white/10">
          {/* Col 1: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Contact
            </h4>
            <p className="text-sm text-white/80 leading-relaxed">
              {footer.contact.address}
            </p>
            <p className="text-sm text-white/80">
              <a
                href={`mailto:${footer.contact.email}`}
                className="hover:text-white underline underline-offset-4"
              >
                {footer.contact.email}
              </a>
            </p>
            <p className="text-sm text-white/80">
              <a
                href={`tel:${footer.contact.phone.replace(/\./g, "")}`}
                className="hover:text-white"
              >
                {footer.contact.phone}
              </a>
            </p>
          </div>

          {/* Col 2: Areas Served */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Service Area
            </h4>
            <p className="text-sm text-white/80 leading-relaxed">
              {footer.contact.serving}
            </p>
            <p className="text-xs text-white/50 pt-2">
              Offering both in-person sessions at Newbury Park and telehealth throughout California.
            </p>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Navigate
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footer.navigate.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Our Team */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
              Our Team
            </h4>
            <ul className="grid grid-cols-1 gap-1.5 text-xs text-white/75">
              {footer.team.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            {footer.links.map((link, idx) => (
              <span key={idx} className="hover:text-white/80 transition-colors">
                {link}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
