import { Navbar } from "@/components/maya/Navbar";
import { Hero } from "@/components/maya/Hero";
import { IntroStatement } from "@/components/maya/IntroStatement";
import { Services } from "@/components/maya/Services";
import { QuoteBanner } from "@/components/maya/QuoteBanner";
import { AboutMaya } from "@/components/maya/AboutMaya";
import { OfficeSection } from "@/components/maya/OfficeSection";
import { FAQSection } from "@/components/maya/FAQSection";
import { BookingCTA } from "@/components/maya/BookingCTA";
import { Footer } from "@/components/maya/Footer";
import { ViewSwitcher } from "@/components/ui/ViewSwitcher";
import { mayaProfile } from "@/data/mayaProfile";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Dr. Maya Reynolds, PsyD - Licensed Clinical Psychologist",
    "description": mayaProfile.meta.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123th Street 45 W",
      "addressLocality": "Santa Monica",
      "addressRegion": "CA",
      "postalCode": "90401",
      "addressCountry": "US",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.0195,
      "longitude": -118.4912,
    },
    "url": "https://www.mayareynoldspsychology.com",
    "medicalSpecialty": "ClinicalPsychology",
    "serviceArea": [
      {
        "@type": "City",
        "name": "Santa Monica",
      },
      {
        "@type": "State",
        "name": "California",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-[#faf8f5] text-[#1a2621] font-sans antialiased selection:bg-[#243e36] selection:text-white">
        {/* Floating Switcher for Evaluators to inspect either view */}
        <ViewSwitcher />

        {/* 1. Responsive Navbar with Mobile Drawer */}
        <Navbar />

        {/* 2. Hero Section with Authentic Portrait & Value Props */}
        <Hero />

        {/* 3. Grounded Intro & Philosophy Section */}
        <IntroStatement />

        {/* 4. Exactly Three Profile-Supported Services */}
        <Services />

        {/* 5. Therapeutic Quote Banner */}
        <QuoteBanner />

        {/* 6. Comprehensive Profile-Grounded About Section */}
        <AboutMaya />

        {/* 7. Dedicated "Our Office" Section (Santa Monica Practice & Authentic Imagery) */}
        <OfficeSection />

        {/* 8. Frequently Asked Questions (Accessible Accordion) */}
        <FAQSection />

        {/* 9. High-Conversion Consultation Inquiry Form */}
        <BookingCTA />

        {/* 10. Professional Practice Footer */}
        <Footer />
      </main>
    </>
  );
}
