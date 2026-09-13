import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneIntro() {
  const { intro } = cloneData;

  return (
    <section className="py-20 md:py-28 bg-[#ffffff]" id="about">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#2d3734] leading-[1.2]">
              {intro.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#3c504a] font-medium leading-relaxed">
              {intro.p1}
            </p>
            <p className="text-base text-[#55635d] leading-relaxed">
              {intro.p2}
            </p>
            <p className="text-base text-[#55635d] leading-relaxed">
              {intro.p3}
            </p>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-xl">
              <Image
                src={intro.image}
                alt="Compassionate guidance at Conejo Valley Family Counseling"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
