import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneAppointment() {
  const { appointment } = cloneData;

  return (
    <section className="py-20 md:py-28 bg-[#f7f6f2]" id="appointment">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest text-[#616e68] font-semibold">
              {appointment.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2d3734] leading-[1.2]">
              {appointment.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#55635d] leading-relaxed">
              {appointment.p1}
            </p>
            <p className="text-sm sm:text-base text-[#55635d] font-medium">
              {appointment.p2}
            </p>
            <div className="pt-2">
              <a
                href={appointment.ctaHref}
                className="inline-block text-xs uppercase tracking-widest font-semibold px-8 py-4 bg-[#3c504a] text-white rounded-full hover:bg-[#2b3a36] shadow-sm transition-all active:scale-[0.99]"
              >
                {appointment.cta}
              </a>
            </div>
          </div>

          {/* Right Column Offset Images */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-md mx-auto">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-lg transform -translate-y-4">
                <Image
                  src={appointment.image1}
                  alt="Therapy space at Newbury Park"
                  fill
                  sizes="(max-width: 768px) 50vw, 250px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-lg transform translate-y-4">
                <Image
                  src={appointment.image2}
                  alt="Welcoming consultation setting"
                  fill
                  sizes="(max-width: 768px) 50vw, 250px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
