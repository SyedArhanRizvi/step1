"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiCode,
  FiLayers,
  FiCloud,
  FiFigma,
  FiCheckCircle2,
  FiCpu,
  FiCheck,
} from "react-icons/fi";

const TECH_CATEGORIES = [
  { id: "all", label: "All Tech Stack" },
  { id: "languages", label: "Languages & Frameworks" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "design", label: "Design & UX" },
];

const TECHNOLOGIES = [
  {
    id: "react-native",
    name: "React Native",
    category: "languages",
    badge: "Primary Choice",
    subtitle: "Cross-Platform Mobile Development",
    description:
      "A cross-platform framework that uses React and either JavaScript or TypeScript to create mobile applications using native UI components. Marketing Potter uses React Native to create mobile applications by creating reusable components, reusing logic and integrating to APIs whilst utilising the native functionality of the devices. The application can still utilise specific platform code and native modules where needed for extra OS integration",
    benefits: [
      "Code can be reused between iOS and Android (where applicable)",
      "Reusable React components",
      "Access to native APIs and platform specific modules",
    ],
    whyWeUse:
      "Marketing Potter uses React Native to create products that require reusable components and common code. This allows us to ensure the application is balanced and will perform well whilst being easily maintained in the future.",
    tag: "Mobile Framework",
    href: "/services/mobile/react-native-apps",
  },
  {
    id: "kotlin",
    name: "Kotlin & Android Jetpack",
    category: "languages",
    badge: "Native Android",
    subtitle: "Native Android Application Development",
    description:
      "Kotlin is a modern programming language commonly used for Android development. Jetpack Compose is the recommended modern toolkit for creating native UIs. Marketing Potter uses these to create Android applications with logical application structures, responsive interfaces, asynchronous processes and device functionality",
    benefits: [
      "Null safety features to limit null reference errors",
      "Jetpack Compose for declarative, maintainable Android user interfaces",
      "Coroutines for structured asynchronous processes",
    ],
    whyWeUse:
      "Marketing Potter chooses to use Kotlin and Android Jetpack to create native Android applications. These technologies allow us to utilise device specific features, device integration, reliable background processes and an easily maintained code base. We choose to use these technologies based on the complexity of the application, what devices the application will run on and how easily it can be maintained in the future.",
    tag: "Native Android",
    href: "/app-development/cross-platform-apps",
  },
  {
    id: "swift",
    name: "Swift & SwiftUI",
    category: "languages",
    badge: "Native iOS",
    subtitle: "Native iOS Development",
    description:
      "Swift is the programming language created by Apple for native development. SwiftUI allows the creation of interfaces in a declarative manner for any supported apple platform. Marketing Potter uses Swift and SwiftUI to create iOS apps with interfaces appropriate for the platform, efficient application logic, animations, accessibility and device integration",
    benefits: [
      "Access to native iOS frameworks and device functionally",
      "SwiftUI for easy to maintain interfaces",
      "Access to Apple security features e.g. Keychain and biometric auth",
    ],
    whyWeUse:
      "Marketing Potter uses Swift and SwiftUI to create iOS applications that require integration with native Apple platforms. Using native development allows us to create a tailored experience for users with precise control over the application. This is ideal for products that rely on device specific features, complex interactions or have specific performance requirements.",
    tag: "Native iOS",
    href: "/app-development/cross-platform-apps",
  },
  {
    id: "java",
    name: "Java & Android SDK",
    category: "languages",
    badge: "Enterprise",
    subtitle: "Traditional Android & Enterprise Development",
    description:
      "Java is an important technology to use when maintaining traditional Android applications, integrating enterprise libraries, or extending existing Java code. Java provides logical application structures, networking, background processes, device integration and compatibility with traditional Android products. Marketing Potter will use Java if it is a good fit for an existing application or the technical requirements of a project",
    benefits: [
      "Can be used to maintain and extend existing Java based Android applications",
      "Access to mature libraries and enterprise integration",
      "Threading, background processes and Android SDK functionality",
    ],
    whyWeUse:
      "Marketing Potter will use Java and Android SDK for upgrading traditional applications, enterprise integration and projects that require existing Java based components. However for new native android applications we will look into using Kotlin depending on the requirements of the project and existing tech stack.",
    tag: "Enterprise Language",
    href: "/app-development/cross-platform-apps",
  },
  {
    id: "aws",
    name: "AWS Infrastructure",
    category: "cloud",
    badge: "Cloud & Deployment",
    subtitle: "Cloud Infrastructure",
    description:
      "Amazon Web Services provide managed infrastructure for mobile application back ends. Marketing Potter will choose the right services for the application e.g. AWS Lambda, Amazon Cognito, AWS AppSync, Amazon S3, API Gateway and CloudFront to provide authentication, back end processes, APIs, file storage and content delivery. The architecture will be structured based on the security requirements, expected load, data flow and budget of the application",
    benefits: [
      "Authentication & identity management using Amazon Cognito",
      "Back end processes & API integration using the right AWS services",
      "File storage & content delivery using Amazon S3 & CloudFront",
    ],
    whyWeUse:
      "Marketing Potter will use AWS infrastructure if the mobile application requires managed cloud services, scalable back end processes, centralised authentication and integration with other systems. We will decide which services to use, monitor, back up and scale depending on the requirements of the product.",
    tag: "Cloud Infrastructure",
    href: "/services/cloud-architecture",
  },
  {
    id: "figma",
    name: "Figma & Design Tokens",
    category: "design",
    badge: "UI/UX Architecture",
    subtitle: "Mobile UI/UX",
    description:
      "Figma can be used to create a collaborative UI/UX for mobile applications. Marketing Potter will use design components and design tokens to structure our colour schemes, fonts, spacing and interface styles. Having clear design specifications and handing off to developers will ensure the design and engineering are aligned",
    benefits: [
      "Create interactive prototypes for mobile applications",
      "Reusable design components & styling tokens",
      "Clean design specifications, assets & handoff to developers",
    ],
    whyWeUse:
      "Marketing Potter use Figma and design tokens to link product requirements, design and development of mobile applications. This helps us identify usability problems early, keep a consistent style across all screens and reduce confusion between approved designs and implementation.",
    tag: "Design System",
    href: "/services/ui-ux-design",
  },
];

export default function S9() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredTech =
    selectedCategory === "all"
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((item) => item.category === selectedCategory);

  return (
    <section className="background-color2 relative w-full overflow-hidden px-4 py-16 sm:px-8 sm:py-28 lg:px-12 lg:py-36 border-t border-[#0a211f]/10">
      {/* Background Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0a211f 1px, transparent 1px), linear-gradient(to bottom, #0a211f 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* SECTION HEADER */}
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:mb-20">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 sm:w-10 bg-[#0a211f]/40" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#0a211f]/70 font-semibold">
                09 / Tech Stack & Engine
              </span>
            </div>

            <h2 className="normal-text text-[2.2rem] xs:text-[2.6rem] sm:text-[3.8rem] lg:text-[5rem] leading-[0.98] tracking-[-0.03em] font-light">
              Powered by modern
              <br />
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                mobile technology.
              </em>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="normal-text text-sm sm:text-base leading-relaxed opacity-80">
              We leverage handpicked, production-proven tools and native frameworks to build mobile apps that are blazingly fast, cloud-scalable, and maintainable for years to come.
            </p>
          </div>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#0a211f]/15 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "theme-gradient-btn text-white shadow-md"
                    : "border border-[#0a211f]/15 bg-white/50 normal-text hover:bg-white hover:border-[#0a211f]/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2 font-mono text-xs opacity-60">
            <FiLayers className="h-4 w-4" />
            <span>Showing {filteredTech.length} Engineering Pillars</span>
          </div>
        </div>

        {/* TECH CARDS GRID */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTech.map((tech) => (
            <div
              key={tech.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#0a211f]/10 bg-white/80 p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-xl"
            >
              <div>
                {/* CARD TOP META */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-[#0a211f]/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0a211f]">
                    {tech.tag}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider theme-text-primary">
                    {tech.badge}
                  </span>
                </div>

                {/* TECH TITLE & SUBTITLE */}
                <h3 className="normal-text text-xl sm:text-2xl font-semibold tracking-tight">
                  {tech.name}
                </h3>
                <p className="font-mono text-xs theme-text-secondary mt-1 mb-4 font-medium">
                  {tech.subtitle}
                </p>

                <p className="normal-text text-xs sm:text-sm leading-relaxed opacity-80 mb-6">
                  {tech.description}
                </p>

                {/* BENEFITS LIST */}
                <div className="mb-6 border-t border-[#0a211f]/10 pt-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a211f]/70 block mb-3">
                    Key Performance Benefits
                  </span>
                  <ul className="space-y-2">
                    {tech.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-xs normal-text">
                        <FiCheck className="h-3.5 w-3.5 shrink-0 theme-text-primary mt-0.5" />
                        <span className="opacity-90">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WHY WE USE IT */}
                <div className="mb-6 rounded-xl bg-[#0a211f]/5 p-4 border border-[#0a211f]/5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a211f] block mb-1">
                    Why We Choose It
                  </span>
                  <p className="text-xs normal-text leading-relaxed opacity-80">
                    {tech.whyWeUse}
                  </p>
                </div>
              </div>

              {/* CARD INTERLINK */}
              <div className="border-t border-[#0a211f]/10 pt-4 mt-auto">
                <Link
                  href={tech.href}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider theme-text-primary font-bold transition-all duration-300 group-hover:theme-text-secondary group-hover:translate-x-1"
                >
                  Explore Capability
                  <FiArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM SUMMARY & CTA BANNER */}
        <div className="mt-12 sm:mt-16 rounded-3xl bg-[#061512] border border-white/10 p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--color-secondary)] font-semibold">
                Custom Stack Architecture
              </span>
              <h3 className="text-2xl xs:text-3xl sm:text-4xl font-light leading-tight tracking-tight text-white">
                Not sure which technology fits your mobile product?
              </h3>
              <p className="mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-white/75">
                Our mobile architects analyze your performance targets, feature set, and scaling roadmap to propose the ideal tech stack before a single line of code is written.
              </p>

              {/* QUICK NAV INTERLINKS */}
              <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs">
                <Link
                  href="/services/mobile/react-native-apps"
                  className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-white/90 transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                >
                  React Native Specs
                  <FiArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  href="/app-development/cross-platform-apps"
                  className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-white/90 transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                >
                  iOS Engineering
                  <FiArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  href="/app-development/cross-platform-apps"
                  className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-white/90 transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                >
                  Android Native
                  <FiArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end justify-center">
              <Link
                href="/contact-us"
                className="theme-gradient-btn inline-flex items-center justify-center gap-2 px-8 py-4 font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-lg text-center rounded-full text-white"
              >
                Schedule Architecture Call
                <FiArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 font-mono text-xs uppercase tracking-wider text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0a211f] text-center"
              >
                View Stack In Action
              </Link>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-[var(--color-primary)]/15 blur-3xl" />
        </div>
      </div>
    </section>
  );
}