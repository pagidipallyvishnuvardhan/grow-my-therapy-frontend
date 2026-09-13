import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneHero() {
  const { hero } = cloneData;

  return (
    <section className="relative bg-[#f7f6f2] pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest text-[#616e68] font-semibold">
              {hero.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2d3734] leading-[1.15]">
              {hero.heading}
            </h1>
            <p className="text-base sm:text-lg text-[#55635d] max-w-xl leading-relaxed">
              {hero.subheading}
            </p>
            <div className="pt-2">
              <a
                href={hero.ctaHref}
                className="inline-block text-xs uppercase tracking-widest font-semibold px-8 py-4 bg-[#3c504a] text-white rounded-full hover:bg-[#2b3a36] shadow-sm transition-all active:scale-[0.99]"
              >
                {hero.cta}
              </a>
            </div>
          </div>

          {/* Right Dual Arched Images Column */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-lg mx-auto lg:max-w-none">
              {/* Arched Image 1 */}
              <div className="relative aspect-[3/4] w-full arch-top rounded-b-2xl overflow-hidden shadow-lg transform -translate-y-4">
                <Image
                  src={hero.image1}
                  alt="Counseling session at Conejo Valley Family Counseling"
                  fill
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Arched Image 2 */}
              <div className="relative aspect-[3/4] w-full arch-top rounded-b-2xl overflow-hidden shadow-lg transform translate-y-4">
                <Image
                  src={hero.image2}
                  alt="Supportive therapist conversation at Newbury Park"
                  fill
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
