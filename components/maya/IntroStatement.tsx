import { HeartHandshake, Compass, Brain } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function IntroStatement() {
  const { introStatement } = mayaProfile;

  return (
    <section className="py-20 md:py-28 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <span className="inline-block text-xs uppercase tracking-widest text-[#b86847] font-semibold">
            UNDERSTANDING YOUR EXPERIENCE
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#182d27] leading-[1.25]">
            {introStatement.heading}
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#52665e] leading-relaxed max-w-3xl mx-auto">
            <p>{introStatement.p1}</p>
            <p>{introStatement.p2}</p>
          </div>

          {/* Pull Quote Box */}
          <div className="bg-[#edf4f0] border-l-4 border-[#243e36] p-6 sm:p-8 rounded-r-2xl text-left my-8 shadow-sm">
            <p className="font-serif italic text-lg sm:text-xl text-[#182d27] leading-relaxed">
              “{introStatement.quote}”
            </p>
            <p className="text-xs uppercase tracking-wider text-[#4a6f62] font-semibold mt-3">
              — Dr. Maya Reynolds, PsyD
            </p>
          </div>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-left">
            <div className="bg-white p-6 rounded-2xl border border-[#243e36]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#243e36]/10 flex items-center justify-center text-[#243e36]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-[#182d27] font-medium">
                Warm &amp; Grounded
              </h3>
              <p className="text-sm text-[#52665e] leading-relaxed">
                Sessions are collaborative and structured enough to feel safe, while leaving ample room for depth and reflection.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#243e36]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#243e36]/10 flex items-center justify-center text-[#243e36]">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-[#182d27] font-medium">
                Evidence-Based
              </h3>
              <p className="text-sm text-[#52665e] leading-relaxed">
                Integrating CBT, EMDR, mindfulness, and somatic methods to address emotional and nervous system physiology.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#243e36]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#243e36]/10 flex items-center justify-center text-[#243e36]">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-[#182d27] font-medium">
                Carefully Paced
              </h3>
              <p className="text-sm text-[#52665e] leading-relaxed">
                Trauma and anxiety work emphasize safety and regulation in your daily life, never rushing past your window of tolerance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
