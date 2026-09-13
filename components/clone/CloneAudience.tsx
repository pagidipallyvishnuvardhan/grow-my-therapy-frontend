import Image from "next/image";
import { cloneData } from "@/data/cloneData";

export function CloneAudience() {
  const { whoWeHelp } = cloneData;

  return (
    <section className="py-20 md:py-28 bg-[#f7f6f2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2d3734]">
            {whoWeHelp.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {whoWeHelp.cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-serif text-[#2d3734] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#55635d] text-sm sm:text-base leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
