import { Accordion } from "@/components/ui/Accordion";
import { mayaProfile } from "@/data/mayaProfile";

export function FAQSection() {
  const { faqs } = mayaProfile;

  return (
    <section className="py-20 md:py-32 bg-[#faf8f5] border-t border-[#243e36]/10" id="faqs">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20 space-y-4">
          <span className="inline-block text-xs uppercase tracking-widest text-[#b86847] font-semibold">
            COMMON QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#182d27] leading-[1.2]">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-[#52665e] leading-relaxed max-w-2xl mx-auto">
            Clear information about session formats, evidence-based approaches, and what to expect when beginning therapy with Dr. Maya Reynolds.
          </p>
        </div>

        {/* Accessible Accordion */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#243e36]/10 shadow-sm">
          <Accordion items={faqs} />
        </div>

        {/* Bottom Help note */}
        <div className="mt-8 text-center text-sm text-[#52665e]">
          <span>Have an additional question about my practice? </span>
          <a
            href="#consultation"
            className="text-[#b86847] font-semibold hover:underline underline-offset-4"
          >
            Reach out through the consultation form below &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
