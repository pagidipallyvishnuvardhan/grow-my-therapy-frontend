import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneBreaker() {
  const { breakerQuote } = cloneData;

  return (
    <section className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center text-center">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={breakerQuote.backgroundImage}
          alt="Honoring where you've been"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#2d3a34]/65 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-relaxed font-light">
          {breakerQuote.heading}
        </h2>
      </div>
    </section>
  );
}
