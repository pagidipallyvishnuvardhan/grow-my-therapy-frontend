import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneQuoteBanner() {
  const { quoteBanner } = cloneData;

  return (
    <section className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={quoteBanner.backgroundImage}
          alt="Serene background"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#24342f]/70 mix-blend-multiply" />
      </div>

      {/* Centered Quote */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-relaxed font-light">
          “{quoteBanner.quote}”
        </h2>
      </div>
    </section>
  );
}
