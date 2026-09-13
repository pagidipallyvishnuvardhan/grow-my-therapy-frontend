export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  image: string;
  altText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const mayaProfile = {
  meta: {
    name: "Dr. Maya Reynolds, PsyD",
    title: "Dr. Maya Reynolds, PsyD | Licensed Clinical Psychologist Santa Monica, CA",
    description:
      "Grounded, evidence-based therapy for adults, professionals, and high-achievers in Santa Monica and across California. Specializing in anxiety, panic, trauma, EMDR, and burnout.",
    canonicalUrl: "https://www.mayareynoldspsychology.com",
    city: "Santa Monica",
    state: "CA",
    zip: "90401",
    address: "123th Street 45 W, Santa Monica, CA 90401",
  },
  therapist: {
    name: "Dr. Maya Reynolds",
    credential: "PsyD",
    licenseTitle: "Licensed Clinical Psychologist",
    fictionalDisclaimer: "(Fictional Therapist for Demonstration)",
    approachSummary:
      "A warm, collaborative, and grounded approach combining evidence-based methods with depth-oriented care for lasting emotional and physiological regulation.",
    locationInfo:
      "In-person sessions in Santa Monica, CA, and secure telehealth across California.",
  },
  hero: {
    eyebrow: "LICENSED CLINICAL PSYCHOLOGIST • SANTA MONICA & ACROSS CALIFORNIA",
    heading: "Grounded therapy for thoughtful, high-achieving adults navigating anxiety, trauma, and burnout.",
    subheading:
      "When you appear functional on the outside but internally feel exhausted, stuck in overthinking, or on edge—therapy offers a quiet, structured space to rebuild stability, insight, and genuine ease.",
    primaryCta: "Schedule a Consultation",
    secondaryCta: "Explore Therapy Services",
    portraitImage: "/images/maya/maya_reynolds.png",
    portraitAlt: "Portrait of Dr. Maya Reynolds, PsyD, Licensed Clinical Psychologist in Santa Monica",
  },
  introStatement: {
    heading: "Functional on the outside. Internally exhausted, on edge, or bracing for what's next.",
    p1: "Many of the adults I work with are thoughtful, self-aware, and accomplished. Yet beneath everyday success lies persistent anxiety, physical tension, disrupted sleep, or the lingering weight of earlier life experiences.",
    p2: "I offer in-person therapy from my private Santa Monica office and secure telehealth sessions throughout California. Our work focuses on understanding both the emotional and physiological sides of what you are experiencing—giving you practical, evidence-based tools alongside depth-oriented reflection.",
    quote: "Therapy works best when you feel respected, understood, and actively involved in every step of the process.",
  },
  services: [
    {
      id: "anxiety-panic",
      title: "Anxiety & Panic Therapy",
      subtitle: "Relief from chronic worry, panic, and physiological nervous system tension.",
      description:
        "Specialized care for adults feeling constantly on guard, stuck in analysis paralysis, or overwhelmed by sudden panic. We integrate Cognitive-Behavioral Therapy (CBT), mindfulness-based practices, and body-oriented techniques to help you understand your triggers, calm physical reactivity, and restore steady confidence in your day-to-day life.",
      benefits: [
        "Interrupt runaway catastrophic thinking cycles and panic triggers",
        "Regulate physical nervous system tension, racing heart, and sleep disruption",
        "Develop grounded coping practices for demanding everyday environments",
      ],
      image: "/images/maya/anxiety-therapy.jpg",
      altText: "Calm, focused atmosphere representing anxiety and panic relief",
    },
    {
      id: "trauma-emdr",
      title: "Trauma Recovery & EMDR",
      subtitle: "Paced, safe reprocessing for single-incident and complex life experiences.",
      description:
        "Trauma work is a cornerstone of my clinical practice. Whether you are addressing a single traumatic event or complex, long-standing patterns from childhood, relationships, or chronic stress, our work is paced carefully. Utilizing Eye Movement Desensitization and Reprocessing (EMDR) and somatic stabilization, we focus on safety and real-life nervous system regulation—not just talking through painful memories.",
      benefits: [
        "Reprocess distressing memories without feeling re-traumatized or flooded",
        "Heal deep-rooted patterns rooted in early relationships or chronic stress",
        "Build dependable emotional safety, internal boundaries, and body regulation",
      ],
      image: "/images/maya/emdr-trauma.jpg",
      altText: "Serene natural texture conveying trauma stabilization and EMDR healing",
    },
    {
      id: "burnout-high-achievers",
      title: "Burnout & High-Achiever Support",
      subtitle: "Sustainable living and emotional reconnection for professionals and creatives.",
      description:
        "For entrepreneurs, executives, creatives, and dedicated professionals who feel depleted after years of pushing through high internal pressure and perfectionism. Therapy becomes a protected, reflective space to step off the treadmill of relentless performance, reconnect with your authentic values, and establish sustainable boundaries without sacrificing your capabilities.",
      benefits: [
        "Unpack the relentless perfectionism and fear that drive chronic overworking",
        "Recover from emotional depletion, cognitive fatigue, and internal pressure",
        "Cultivate sustainable boundaries that honor both your wellbeing and your work",
      ],
      image: "/images/maya/burnout-support.jpg",
      altText: "Restful, contemplative workspace symbolizing balance and burnout recovery",
    },
  ] as ServiceItem[],
  quoteBanner: {
    quote:
      "“My goal is not just symptom relief, but helping clients develop insight, resilience, and a stronger relationship with themselves over time.”",
    author: "Dr. Maya Reynolds, PsyD",
    title: "Licensed Clinical Psychologist",
  },
  about: {
    eyebrow: "ABOUT DR. MAYA REYNOLDS, PSYD",
    heading: "A collaborative, grounded clinical psychologist based in Santa Monica.",
    bioParagraphs: [
      "I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences. Many of the people I work with are high-achieving, thoughtful, and self-aware—but internally feel exhausted, stuck in overthinking, or emotionally on edge.",
      "My work often focuses on anxiety, panic, trauma, and burnout. Clients frequently come to me feeling “functional” on the outside while quietly struggling with constant worry, tension in their body, difficulty sleeping, or a sense that they’re always bracing for something to go wrong. Others are navigating the impact of earlier life experiences that continue to affect their relationships, confidence, or sense of safety.",
      "I take a warm, collaborative, and grounded approach to therapy. Sessions are structured enough to feel supportive, while still leaving space for reflection and depth. I integrate evidence-based methods such as cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques to help clients understand both the emotional and physiological sides of what they’re experiencing.",
      "Trauma work is an important part of my practice. I work with adults who have experienced single-incident trauma as well as more complex, long-standing patterns that may stem from childhood, relationships, or chronic stress. My approach is paced carefully, with an emphasis on safety, stabilization, and helping clients feel more regulated in their daily lives—not just during sessions.",
    ],
    modalities: [
      { name: "Cognitive-Behavioral Therapy (CBT)", desc: "Practical cognitive tools to identify and reframe maladaptive worry and thought loops." },
      { name: "EMDR Therapy", desc: "Evidence-based bilateral reprocessing to resolve traumatic memories and chronic somatic triggers." },
      { name: "Mindfulness-Based Practices", desc: "Grounded attention practices to foster emotional presence and reduce chronic stress reactivity." },
      { name: "Body-Oriented (Somatic) Techniques", desc: "Physiological techniques to soothe nervous system tension, panic symptoms, and chronic bracing." },
    ],
    portraitImage: "/images/maya/maya_reynolds.png",
    portraitAlt: "Dr. Maya Reynolds, PsyD, Santa Monica Clinical Psychologist",
  },
  office: {
    eyebrow: "OUR PRACTICE SPACE",
    heading: "A Calm, Grounding Space for Healing in Santa Monica",
    subheading:
      "Physical comfort, natural light, and discretion are essential to meaningful therapeutic work.",
    description:
      "My office is a quiet, private space designed to feel calm and grounding, with natural light and a comfortable, uncluttered environment. Clients often share that the space itself helps them feel more at ease the moment they arrive. Located in Santa Monica, California, the space offers an intentional sanctuary away from the fast-paced demands of everyday life.",
    telehealthNote:
      "In addition to in-person sessions at our Santa Monica office, I provide secure, HIPAA-compliant telehealth for clients residing throughout California.",
    address: "123th Street 45 W, Santa Monica, CA 90401",
    images: [
      {
        src: "/images/maya/office1.jpg",
        alt: "Private therapy office consultation room with comfortable seating and natural lighting",
        caption: "Private therapy space designed for reflection, safety, and conversation.",
      },
      {
        src: "/images/maya/office2.jpg",
        alt: "Quiet and uncluttered waiting and consultation environment in Santa Monica",
        caption: "Uncluttered, serene interior providing a calming transition before your session.",
      },
    ],
    features: [
      "Quiet, private environment ensuring complete confidentiality",
      "Abundant natural light with warm, organic design elements",
      "Comfortable, uncluttered seating arrangement for deep reflection",
      "Convenient Santa Monica location with telehealth throughout California",
    ],
  },
  faqs: [
    {
      question: "Do you offer in-person or telehealth sessions?",
      answer:
        "I offer both in-person therapy from my quiet, private office at 123th Street 45 W in Santa Monica, California, as well as secure, HIPAA-compliant telehealth sessions for adult clients located anywhere in the state of California.",
    },
    {
      question: "What therapeutic modalities and evidence-based methods do you use?",
      answer:
        "I integrate evidence-based approaches including Cognitive-Behavioral Therapy (CBT), Eye Movement Desensitization and Reprocessing (EMDR), mindfulness-based practices, and body-oriented (somatic) techniques. This combination addresses both cognitive patterns and nervous system physiology.",
    },
    {
      question: "What kinds of clients do you typically work with?",
      answer:
        "I work with adults who feel overwhelmed by anxiety, stress, or past experiences. Many of my clients are thoughtful, self-aware professionals, entrepreneurs, and creatives who seem functional on the outside but are internally exhausted, perfectionistic, or caught in chronic overthinking.",
    },
    {
      question: "How is trauma therapy approached in your practice?",
      answer:
        "Trauma work is paced carefully with a primary emphasis on safety, nervous system stabilization, and real-life emotional regulation. We work with both single-incident trauma and complex, long-standing patterns stemming from childhood or chronic relationship stress, ensuring you feel supported and never overwhelmed.",
    },
    {
      question: "How do we get started with therapy?",
      answer:
        "You can request an initial consultation through the booking form on this website. This brief conversation allows us to discuss what you're experiencing, answer any questions you have about my approach, and determine whether my practice is the right fit for your goals.",
    },
  ] as FAQItem[],
  cta: {
    eyebrow: "BEGIN THERAPY",
    heading: "Ready to move from feeling overwhelmed to feeling grounded?",
    subheading:
      "Whether you prefer to meet in person at our Santa Monica office or virtually across California, take the first step toward collaborative, depth-oriented care.",
    buttonLabel: "Request an Initial Consultation",
    officeLocation: "123th Street 45 W, Santa Monica, CA 90401",
    telehealthAvailability: "Telehealth available across all of California",
  },
  footer: {
    practiceName: "Dr. Maya Reynolds, PsyD",
    title: "Licensed Clinical Psychologist",
    officeAddress: "123th Street 45 W, Santa Monica, CA 90401",
    telehealthNote: "In-person therapy in Santa Monica • Telehealth throughout California",
    disclaimer:
      "Dr. Maya Reynolds, PsyD is a fictional clinical psychologist created for this front-end development internship assignment. All information strictly reflects the provided case study profile.",
    quickLinks: [
      { label: "About Dr. Maya", href: "#about" },
      { label: "Specialized Services", href: "#services" },
      { label: "Our Office", href: "#office" },
      { label: "Therapy FAQs", href: "#faqs" },
      { label: "Original Clone View", href: "/clone" },
    ],
    copyright: `© ${new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.`,
  },
};
