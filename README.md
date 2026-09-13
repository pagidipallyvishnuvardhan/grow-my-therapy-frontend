# Therapist Website: Faithful UI Clone & Dr. Maya Reynolds Redesign

A production-grade web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

This repository contains the complete Front-End Development Internship practical assignment, demonstrating high-fidelity UI cloning, responsive engineering, design system development, and clinical copywriting strictly grounded in an authoritative case study profile.

---

## 🌟 Live Routes & Showcase

The project features a dual-route structure with an interactive floating switcher for seamless evaluation:

| Route | View | Description |
|---|---|---|
| **`/`** | **Dr. Maya Reynolds, PsyD** | **Primary Redesign**: Warm, grounded, modern clinical psychology website strictly built from Dr. Maya's official profile. |
| **`/clone`** | **Conejo Valley Family Counseling** | **Faithful Clone**: Pixel-accurate architectural and layout replication of the original Squarespace homepage. |

---

## 📋 Assignment Requirements & Implementation

### 1. UI Cloning Accuracy (Original Homepage)
The `/clone` route faithfully replicates the layout, hierarchy, and responsive behavior of `https://www.conejovalleycounseling.com/home`:
- **Sticky Header**: Responsive navigation, brand identity, and appointment CTA with mobile drawer menu.
- **Hero Section**: Architectural dual-arch image framing, exact typographic scale, and value propositions.
- **Narrative Section**: Compassionate space introduction and side-by-side portrait card.
- **Client Population Grid (3 Cards)**: Adults, Couples, and Children & Teens with responsive multi-column stacking.
- **Quote Callout Banner**: Full-bleed background texture with contrast overlay.
- **Areas of Expertise**: Interactive tag cloud layout.
- **"How We Work" Section**: Philosophy narrative paired with visual balance.
- **Mid-Page Breaker**: Atmospheric reflection banner.
- **Specialties Grid (4 Cards)**: Dedicated cards for Trauma, Dissociation, EMDR, and Special Needs Parenting.
- **Appointment Booking CTA**: High-visibility consultation action with offset photo layout.
- **Multi-Column Footer**: Complete directory including office address, service area, navigation, and team roster.

### 2. Design System & Theme for Dr. Maya Reynolds
A completely new, cohesive, and sophisticated visual identity created specifically for a Santa Monica clinical psychology practice:
- **Primary Color**: Deep Forest Slate (`#243e36` / `#182d27`) — conveys clinical authority, stability, and grounded safety.
- **Secondary Accent**: Warm Sage Taupe (`#4a6f62` / `#edf4f0`) — brings natural warmth and calm.
- **Restrained Highlight**: Terracotta Amber (`#b86847` / `#c87d55`) — intentional, warm accent for primary actions and active focus states.
- **Neutrals**: Soft Alabaster Linen (`#faf8f5`) and Warm Sand (`#f2ece4`) providing high contrast without the sterile harshness of pure white.
- **Typography System**: 
  - *Headings*: `Cormorant Garamond` (editorial humanist serif).
  - *Body*: `Plus Jakarta Sans` (crisp, modern sans-serif optimized for legibility).
- **Accessibility**: Full compliance with WCAG 2.1 AA/AAA contrast ratios, keyboard navigation, and visible focus indicators.

### 3. Profile Grounding & Copywriting (Single Source of Truth)
Every claim, service, and detail is derived strictly from Dr. Maya Reynolds' official profile without fabrication:
- **Therapist**: Dr. Maya Reynolds, PsyD — Licensed Clinical Psychologist (Santa Monica, CA).
- **Physical Address**: `123th Street 45 W, Santa Monica, CA 90401`
- **Telehealth**: Secure video sessions for clients across California.
- **Target Populations**: Thoughtful, high-achieving adults, professionals, creatives, and entrepreneurs who appear functional externally but experience chronic anxiety, nervous system tension, or trauma patterns.
- **Clinical Approaches**: Cognitive-Behavioral Therapy (CBT), Eye Movement Desensitization and Reprocessing (EMDR), mindfulness-based practices, and body-oriented (somatic) techniques.
- **Tone**: Warm, human, grounded, and clinical—avoiding generic AI filler.

### 4. Exactly Three Profile-Supported Services
1. **Anxiety & Panic Therapy**: Interrupting catastrophic worry loops, calming somatic nervous system tension, and addressing sleep disruptions.
2. **Trauma Recovery & EMDR**: Carefully paced care for single-incident trauma and complex developmental/relational patterns with emphasis on safety and regulation.
3. **Burnout & High-Achiever Support**: Dedicated space for perfectionists and professionals to step off the chronic performance treadmill and establish sustainable boundaries.

### 5. Dedicated "Our Office" Section (New Creative Section)
A custom, native homepage section titled **"A Calm, Grounding Space for Healing in Santa Monica"**:
- **Authentic Imagery**: Integrates genuine high-resolution office photographs directly from Dr. Maya's profile folder (`office1.jpg` and `office2.jpg`).
- **Environmental Narrative**: Emphasizes acoustic privacy, natural light, uncluttered comfort, and emotional safety.
- **Location Transparency**: Clarifies the Santa Monica physical office address and seamless hybrid telehealth flexibility.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [next/font/google](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Cormorant Garamond & Plus Jakarta Sans)
- **Linting**: ESLint 9

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ or 20+ (tested on Node v24)
- npm 9+

### Installation
```bash
# Clone repository
git clone https://github.com/your-username/therapist-website-clone.git
cd therapist-website-clone

# Install dependencies
npm install
```

### Running Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser:
- Main Redesign: `http://localhost:3000/`
- Faithful Clone: `http://localhost:3000/clone`

### Production Build
```bash
npm run build
npm run start
```

### Code Quality & Type Checks
```bash
npm run lint
npx tsc --noEmit
```

---

## 📱 Responsive Testing Matrix

Tested and verified across key viewport widths with **zero horizontal overflow**:
- **375px & 390px** (Mobile — iPhone SE, iPhone 14/15)
- **640px** (Large mobile / small tablet)
- **768px** (Tablet portrait — iPad)
- **1024px** (Tablet landscape — iPad Pro)
- **1280px & 1440px** (Desktop & Large display)

---

## 🚢 Deployment on Vercel

The application is configured for zero-configuration deployment on [Vercel](https://vercel.com):
1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Framework Preset: **Next.js**.
4. Deploy!

All assets, fonts, sitemaps, and robots.txt files are prerendered as static assets for optimal performance.
