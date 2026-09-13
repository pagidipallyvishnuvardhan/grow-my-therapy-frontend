import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function AboutMaya() {
  const { about } = mayaProfile;

  return (
    <section className="py-20 md:py-32 bg-[#faf8f5]" id="about">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Portrait & Credentials card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative max-w-md mx-auto">
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-xl border border-[#243e36]/10 bg-[#e2dad0]">
                <Image
                  src={about.portraitImage}
                  alt={about.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover object-top"
                />
              </div>

              {/* Bottom Credential Bar */}
              <div className="mt-4 p-5 bg-white rounded-2xl border border-[#243e36]/10 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#182d27]">
                  <GraduationCap className="w-5 h-5 text-[#b86847]" />
                  <span>Dr. Maya Reynolds, PsyD</span>
                </div>
                <p className="text-xs text-[#52665e] leading-relaxed">
                  Licensed Clinical Psychologist &bull; Santa Monica Office &bull; California Telehealth Provider
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Modalities */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest text-[#b86847] font-semibold">
              {about.eyebrow}
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#182d27] leading-[1.2]">
              {about.heading}
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#52665e] leading-relaxed">
              {about.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Modalities Section */}
            <div className="pt-6 border-t border-[#243e36]/15" id="approach">
              <h3 className="text-sm uppercase tracking-wider text-[#182d27] font-bold mb-4">
                Evidence-Based Modalities Integrated in Practice:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {about.modalities.map((mod, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-4 rounded-2xl bg-[#edf4f0]/70 border border-[#243e36]/10 space-y-1.5"
                  >
                    <p className="font-serif font-bold text-base text-[#182d27]">
                      {mod.name}
                    </p>
                    <p className="text-xs text-[#52665e] leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
