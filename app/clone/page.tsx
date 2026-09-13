import type { Metadata } from "next";
import { CloneNavbar } from "@/components/clone/CloneNavbar";
import { CloneHero } from "@/components/clone/CloneHero";
import { CloneIntro } from "@/components/clone/CloneIntro";
import { CloneAudience } from "@/components/clone/CloneAudience";
import { CloneQuoteBanner } from "@/components/clone/CloneQuoteBanner";
import { CloneExpertise } from "@/components/clone/CloneExpertise";
import { CloneHowWeWork } from "@/components/clone/CloneHowWeWork";
import { CloneBreaker } from "@/components/clone/CloneBreaker";
import { CloneSpecialties } from "@/components/clone/CloneSpecialties";
import { CloneAppointment } from "@/components/clone/CloneAppointment";
import { CloneFooter } from "@/components/clone/CloneFooter";
import { ViewSwitcher } from "@/components/ui/ViewSwitcher";

export const metadata: Metadata = {
  title: "Counseling in Newbury Park, CA | Conejo Valley Family Counseling (Original Clone)",
  description:
    "Counseling for adults, couples, and children in Newbury Park & across CA. EMDR, trauma & dissociation, special needs parenting, anxiety, & more. In-person & online.",
};

export default function ClonePage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#2d3734] font-sans antialiased selection:bg-[#3c504a] selection:text-white">
      {/* View Switcher for easy evaluation */}
      <ViewSwitcher />

      {/* 1. Header Navigation */}
      <CloneNavbar />

      {/* 2. Hero Section */}
      <CloneHero />

      {/* 3. Intro / Hope Section */}
      <CloneIntro />

      {/* 4. Who We Help (3-card grid) */}
      <CloneAudience />

      {/* 5. Full-Width Quote Banner */}
      <CloneQuoteBanner />

      {/* 6. Areas of Expertise (Tags Cloud) */}
      <CloneExpertise />

      {/* 7. How We Work */}
      <CloneHowWeWork />

      {/* 8. Breaker Statement */}
      <CloneBreaker />

      {/* 9. Specialties Grid */}
      <CloneSpecialties />

      {/* 10. Appointment Booking CTA */}
      <CloneAppointment />

      {/* 11. Multi-Column Footer & Disclaimer */}
      <CloneFooter />
    </main>
  );
}
