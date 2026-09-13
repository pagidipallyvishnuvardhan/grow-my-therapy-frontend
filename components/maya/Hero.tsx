import Image from "next/image";
import { Sparkles, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { mayaProfile } from "@/data/mayaProfile";

export function Hero() {
  const { hero } = mayaProfile;

  return (
    <section className="relative bg-[#f5f0e8] pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden border-b border-[#243e36]/10">
      {/* Subtle organic background accent */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#e8e0d4]/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#edf4f0]/60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Heading & Messaging */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#243e36]/10 text-[#243e36] text-xs font-semibold tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5 text-[#b86847]" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-serif font-medium text-[#182d27] leading-[1.18] tracking-tight">
              {hero.heading}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#52665e] max-w-2xl leading-relaxed">
              {hero.subheading}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button href="#consultation" variant="terracotta" size="lg">
                {hero.primaryCta}
              </Button>
              <Button href="#services" variant="outline" size="lg">
                {hero.secondaryCta}
              </Button>
            </div>

            {/* Value Trust Points */}
            <div className="pt-6 border-t border-[#243e36]/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-[#243e36]/80 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#b86847] shrink-0" />
                <span>Evidence-Based CBT &amp; EMDR</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#b86847] shrink-0" />
                <span>Santa Monica In-Person</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#b86847] shrink-0" />
                <span>California Telehealth</span>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Dr. Maya Portrait */}
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              {/* Decorative arched framing */}
              <div className="relative aspect-[4/5] w-full arch-top rounded-b-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-[#e2dad0]">
                <Image
                  src={hero.portraitImage}
                  alt={hero.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 left-2 sm:left-4 bg-white/95 backdrop-blur-md px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl shadow-xl border border-[#243e36]/10 flex items-center gap-3 sm:gap-3.5 max-w-[calc(100%-16px)]">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#243e36] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#c87d55]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#52665e] font-semibold">
                    Clinical Practice
                  </p>
                  <p className="text-sm font-serif font-bold text-[#182d27]">
                    Adults, Trauma &amp; Burnout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
