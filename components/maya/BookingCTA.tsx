"use client";

import * as React from "react";
import { MapPin, ShieldCheck, CheckCircle, Send } from "lucide-react";
import { mayaProfile } from "@/data/mayaProfile";

export function BookingCTA() {
  const { cta } = mayaProfile;

  const [formState, setFormState] = React.useState({
    name: "",
    email: "",
    sessionType: "in-person",
    serviceInterest: "anxiety",
    message: "",
  });

  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate brief processing
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section
      className="py-20 md:py-32 bg-[#243e36] text-white relative overflow-hidden"
      id="consultation"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#345c6d]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading & Practice Information */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest text-[#c87d55] font-semibold">
              {cta.eyebrow}
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-[1.2] text-[#edf4f0] font-light">
              {cta.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#edf4f0]/80 leading-relaxed max-w-xl">
              {cta.subheading}
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-start gap-3 text-sm text-[#edf4f0]/90">
                <MapPin className="w-5 h-5 text-[#c87d55] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Santa Monica Office</p>
                  <p className="text-[#edf4f0]/70">{cta.officeLocation}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#edf4f0]/90">
                <ShieldCheck className="w-5 h-5 text-[#c87d55] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Telehealth Throughout California</p>
                  <p className="text-[#edf4f0]/70">HIPAA-compliant video sessions for California residents</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-[#edf4f0]/70 leading-relaxed">
              <span className="font-semibold text-white">Privacy &amp; Discretion: </span>
              Your inquiry is treated with strict clinical confidentiality. We do not share personal information with third parties.
            </div>
          </div>

          {/* Right Column: Accessible Interactive Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-white text-[#182d27] p-8 sm:p-10 rounded-3xl shadow-2xl border border-white/20">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#edf4f0] text-[#243e36] flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-[#243e36]" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#182d27]">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-[#52665e] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold">{formState.name}</span>. Your inquiry has been submitted. Dr. Maya Reynolds’ practice will follow up via email at <span className="font-semibold">{formState.email}</span> to coordinate your initial consultation.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: "",
                        email: "",
                        sessionType: "in-person",
                        serviceInterest: "anxiety",
                        message: "",
                      });
                    }}
                    className="text-xs uppercase tracking-wider font-semibold text-[#b86847] hover:underline pt-4"
                  >
                    Submit another inquiry &rarr;
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#182d27] font-semibold">
                      Request an Initial Consultation
                    </h3>
                    <p className="text-xs text-[#52665e] mt-1">
                      Complete this brief form to discuss therapy fit and availability.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#243e36]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl border border-[#243e36]/20 text-sm focus:border-[#b86847] focus:ring-1 focus:ring-[#b86847] outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#243e36]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#243e36]/20 text-sm focus:border-[#b86847] focus:ring-1 focus:ring-[#b86847] outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label
                        htmlFor="session-type"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#243e36]"
                      >
                        Preferred Format
                      </label>
                      <select
                        id="session-type"
                        value={formState.sessionType}
                        onChange={(e) =>
                          setFormState({ ...formState, sessionType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#243e36]/20 text-sm focus:border-[#b86847] outline-none bg-white text-[#243e36]"
                      >
                        <option value="in-person">In-Person (Santa Monica)</option>
                        <option value="telehealth">Telehealth (California)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="service-interest"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#243e36]"
                      >
                        Primary Focus
                      </label>
                      <select
                        id="service-interest"
                        value={formState.serviceInterest}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            serviceInterest: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#243e36]/20 text-sm focus:border-[#b86847] outline-none bg-white text-[#243e36]"
                      >
                        <option value="anxiety">Anxiety &amp; Panic</option>
                        <option value="trauma">Trauma &amp; EMDR</option>
                        <option value="burnout">Burnout &amp; High-Achiever Support</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="client-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#243e36]"
                    >
                      Brief Message (Optional)
                    </label>
                    <textarea
                      id="client-message"
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="What brings you to therapy at this time?"
                      className="w-full px-4 py-3 rounded-xl border border-[#243e36]/20 text-sm focus:border-[#b86847] focus:ring-1 focus:ring-[#b86847] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 bg-[#b86847] text-white font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-[#a15536] shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Consultation Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
