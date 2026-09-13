import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mayareynoldspsychology.com"),
  title: "Dr. Maya Reynolds, PsyD | Clinical Psychologist Santa Monica, CA",
  description:
    "Grounded, evidence-based therapy for adults and high-achieving professionals in Santa Monica and across California. Specializing in anxiety, panic, trauma, EMDR, and burnout.",
  keywords: [
    "Dr. Maya Reynolds",
    "Santa Monica Psychologist",
    "Therapist Santa Monica CA",
    "Anxiety Therapy Santa Monica",
    "EMDR Santa Monica",
    "Trauma Therapist California",
    "Burnout Therapy Los Angeles",
    "Telehealth California Psychologist",
  ],
  authors: [{ name: "Dr. Maya Reynolds, PsyD" }],
  openGraph: {
    title: "Dr. Maya Reynolds, PsyD | Clinical Psychologist Santa Monica, CA",
    description:
      "Grounded, evidence-based therapy for adults, professionals, and high-achievers in Santa Monica and across California.",
    url: "https://www.mayareynoldspsychology.com",
    siteName: "Dr. Maya Reynolds Psychology",
    images: [
      {
        url: "/images/maya/maya_reynolds.png",
        width: 1200,
        height: 630,
        alt: "Dr. Maya Reynolds, PsyD - Licensed Clinical Psychologist",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#faf8f5] text-[#1a2621]">
        {children}
      </body>
    </html>
  );
}
