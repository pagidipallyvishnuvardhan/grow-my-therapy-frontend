import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function Services() {
  const { services } = mayaProfile;

  return (
    <section className="py-20 md:py-32 bg-[#f2ece4] border-t border-[#243e36]/10" id="services">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 space-y-4">
          <span className="inline-block text-xs uppercase tracking-widest text-[#b86847] font-semibold">
            AREAS OF SPECIALIZATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#182d27] leading-[1.2]">
            Evidence-Based Care Tailored for Real-World Demands
          </h2>
          <p className="text-base sm:text-lg text-[#52665e] leading-relaxed">
            Exactly three focused clinical specializations rooted in Dr. Maya Reynolds’ training, combining practical cognitive tools with depth-oriented trauma and nervous system work.
          </p>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-[#243e36]/10 group"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e2dad0]">
                <Image
                  src={service.image}
                  alt={service.altText}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-serif font-bold text-[#243e36] shadow-sm">
                  0{index + 1}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-serif font-semibold text-[#182d27] group-hover:text-[#b86847] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#b86847] font-semibold">
                    {service.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-[#52665e] leading-relaxed pt-2">
                    {service.description}
                  </p>
                </div>

                {/* Key Benefits */}
                <div className="pt-4 border-t border-[#243e36]/10 space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#182d27]/70">
                    Clinical Focus &amp; Outcomes:
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#52665e]">
                    {service.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#b86847] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Consultation Link */}
                <div className="pt-2">
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#243e36] hover:text-[#b86847] transition-colors"
                  >
                    <span>Inquire about this service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
