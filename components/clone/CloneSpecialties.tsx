import { cloneData } from "@/data/cloneData";

export function CloneSpecialties() {
  const { specialties } = cloneData;

  return (
    <section className="py-20 md:py-28 bg-[#ffffff]" id="specialties">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2d3734]">
            {specialties.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specialties.cards.map((card) => (
            <div
              key={card.title}
              className="bg-[#f7f6f2] rounded-3xl p-8 flex flex-col justify-between hover:bg-[#f1efe8] transition-colors border border-[#2d3734]/5"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-[#2d3734]">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-[#55635d] leading-relaxed">
                  {card.description}
                </p>
              </div>
              <div className="pt-6">
                <a
                  href={card.href}
                  className="inline-block text-xs uppercase tracking-widest font-semibold text-[#3c504a] hover:text-[#c2704e] transition-colors border-b border-[#3c504a]/40 pb-1"
                >
                  {card.linkText} &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
