import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneHowWeWork() {
  const { howWeWork } = cloneData;

  return (
    <section className="py-20 md:py-28 bg-[#f7f6f2]" id="methods">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest text-[#616e68] font-semibold">
              {howWeWork.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2d3734] leading-[1.2]">
              {howWeWork.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#3c504a] font-medium leading-relaxed">
              {howWeWork.p1}
            </p>
            <p className="text-base text-[#55635d] leading-relaxed">
              {howWeWork.p2}
            </p>
            <p className="text-base text-[#55635d] leading-relaxed">
              {howWeWork.p3}
            </p>
            <div className="pt-2">
              <a
                href={howWeWork.buttonHref}
                className="inline-block text-xs uppercase tracking-widest font-semibold px-8 py-4 bg-[#3c504a] text-white rounded-full hover:bg-[#2b3a36] shadow-sm transition-all active:scale-[0.99]"
              >
                {howWeWork.buttonLabel}
              </a>
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-xl">
              <Image
                src={howWeWork.image}
                alt="Therapy process at Conejo Valley Family Counseling"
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
