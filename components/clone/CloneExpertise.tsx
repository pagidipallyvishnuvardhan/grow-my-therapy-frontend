import { cloneData } from "@/data/cloneData";

export function CloneExpertise() {
  const { expertise } = cloneData;

  return (
    <section className="py-16 md:py-24 bg-[#ffffff]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#2d3734] mb-10">
          {expertise.heading}
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-3xl mx-auto">
          {expertise.tags.map((tag, idx) => (
            <span
              key={idx}
              className="inline-block px-5 py-2.5 rounded-full bg-[#f4f2ec] text-[#3c504a] text-sm md:text-base font-medium tracking-wide transition-colors hover:bg-[#ebe7de]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
