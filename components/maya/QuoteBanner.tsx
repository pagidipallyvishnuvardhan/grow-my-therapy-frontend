import { Quote } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function QuoteBanner() {
  const { quoteBanner } = mayaProfile;

  return (
    <section className="relative py-24 md:py-32 bg-[#243e36] text-white overflow-hidden">
      {/* Subtle organic light accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#edf4f0_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
        <Quote className="w-12 h-12 mx-auto text-[#c87d55] opacity-80" />
        <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif leading-relaxed font-light text-[#edf4f0]">
          {quoteBanner.quote}
        </blockquote>
        <div className="pt-4 space-y-1">
          <p className="font-serif text-lg text-white font-medium">
            {quoteBanner.author}
          </p>
          <p className="text-xs uppercase tracking-widest text-[#edf4f0]/70 font-sans">
            {quoteBanner.title} &bull; Santa Monica, California
          </p>
        </div>
      </div>
    </section>
  );
}
