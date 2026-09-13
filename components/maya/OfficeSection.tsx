import Image from "next/image";
import { MapPin, Sun, Shield, Sofa, Laptop } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function OfficeSection() {
  const { office } = mayaProfile;

  return (
    <section className="py-20 md:py-32 bg-[#f4efea] border-t border-[#243e36]/10" id="office">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20 space-y-4">
          <span className="inline-block text-xs uppercase tracking-widest text-[#b86847] font-semibold">
            {office.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#182d27] leading-[1.2]">
            {office.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#52665e] leading-relaxed">
            {office.description}
          </p>
        </div>

        {/* Office Photos Showcase (Authentic assets from Dr. Maya's Google Drive) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-14">
          {office.images.map((img, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-[#243e36]/10 flex flex-col group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e2dad0]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-[#52665e] font-medium leading-relaxed">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Office Details & Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Location & Practice Info Card */}
          <div className="lg:col-span-6 bg-white p-8 md:p-10 rounded-3xl border border-[#243e36]/10 shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#b86847] font-semibold">
                <MapPin className="w-4 h-4" />
                <span>Physical Office Address</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#182d27]">
                Santa Monica, California
              </h3>
              <p className="text-base sm:text-lg font-medium text-[#243e36]">
                {office.address}
              </p>
              <p className="text-sm text-[#52665e] leading-relaxed">
                Conveniently situated in Santa Monica with nearby parking and complete acoustic privacy, our office provides a discreet setting tailored for focused, uninterrupted therapy sessions.
              </p>
            </div>

            <div className="pt-6 border-t border-[#243e36]/10 flex items-center gap-3 text-xs sm:text-sm text-[#52665e]">
              <Laptop className="w-4 h-4 text-[#b86847] shrink-0" />
              <span>{office.telehealthNote}</span>
            </div>
          </div>

          {/* Environmental Qualities Card */}
          <div className="lg:col-span-6 bg-[#edf4f0] p-8 md:p-10 rounded-3xl border border-[#243e36]/10 shadow-sm space-y-6 flex flex-col justify-center">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#182d27]">
              Designed for Comfort, Discretion &amp; Ease
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-medium text-sm text-[#182d27]">
                  <Sun className="w-4 h-4 text-[#b86847]" />
                  <span>Abundant Natural Light</span>
                </div>
                <p className="text-xs text-[#52665e] leading-relaxed">
                  Soft natural daylight that fosters an open, calming atmosphere.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 font-medium text-sm text-[#182d27]">
                  <Shield className="w-4 h-4 text-[#b86847]" />
                  <span>Confidential &amp; Private</span>
                </div>
                <p className="text-xs text-[#52665e] leading-relaxed">
                  Strict acoustic and visual privacy for emotional safety.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 font-medium text-sm text-[#182d27]">
                  <Sofa className="w-4 h-4 text-[#b86847]" />
                  <span>Uncluttered Comfort</span>
                </div>
                <p className="text-xs text-[#52665e] leading-relaxed">
                  Thoughtfully arranged seating free of sterile clinical distractions.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 font-medium text-sm text-[#182d27]">
                  <Laptop className="w-4 h-4 text-[#b86847]" />
                  <span>In-Person or Telehealth</span>
                </div>
                <p className="text-xs text-[#52665e] leading-relaxed">
                  Seamless hybrid options for clients residing across California.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
