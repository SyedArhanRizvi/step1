"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiCpu,
  FiSmartphone,
  FiDatabase,
  FiCode,
  FiArrowUpRight,
  FiLayers,
  FiGlobe,
  FiShield,
  FiZap,
  FiCpu as FiAi,
  FiGrid as FiModular,
} from "react-icons/fi";

// Register GSAP Plugin safely on client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Default Updated Fallback Data for Section 2
const DEFAULT_S2_DATA = {
  chapterNumber: "Expertise in Android Application Development",
  secondaryEyebrow: "Product Planning, Engineering & Support",
  titlePrefix: "Why Choose",
  highlightedTitle: "Marketing Potter for Mobile App Development?",
  shortDescription:
    "Creating an Android app requires more than just an aesthetically pleasing interface. It needs reliable workflows, intuitive navigation, secure integrations, and a maintainable architecture.",
  mainParagraphs: [
    "Marketing Potter will work with you to understand your business goals, target audience, key features, and technical requirements. We will then plan the structure and select the best technology for your application.",
    "We will ensure your Android app is developed with your product in mind, from prototyping and software development through testing, Google Play release preparation, and ongoing maintenance. We will also ensure your input is considered at key stages.",
    "Choosing Marketing Potter means your project will follow a structured process, and we'll discuss the technical aspects, deliverables, and next steps.",
  ],
  capabilities: [
    {
      title: "Android Architecture",
      desc: "We will create a scalable architecture for your Android app. This will ensure your application is structured with clear responsibilities, maintainable components, and reliable data flow. Your application will be developed with your current requirements in mind, with room to accommodate further features, integrations, and increased usage as it grows.",
      icon: FiCode,
      badge: "Scalable Architecture",
      ctaText: "Plan Your App Architecture",
      link: "/contact-us",
    },
    {
      title: "AI Features",
      desc: "If your product can benefit from AI, we'll help you include the right features. Whether it's intelligent search, chatbots, recommendations, or automation, we'll ensure these features are useful, have the correct data requirements, provide suitable response times, and protect user privacy.",
      icon: FiAi,
      badge: "AI Integration",
      ctaText: "Explore AI Integration",
      link: "/contact-us",
    },
    {
      title: "System Integration",
      desc: "We integrate your Android applications with relevant backend systems, APIs, CRM and ERP systems, payment providers, maps, and notification services. We will plan your integrations to ensure data, authentication, errors, and dependencies are handled properly.",
      icon: FiDatabase,
      badge: "System Integration",
      ctaText: "Discuss Your Integrations",
      link: "/contact-us",
    },
    {
      title: "Security",
      desc: "We will plan your application to protect your data, users, and business requirements. Depending on your project, the agreed scope includes authentication, authorisation, secure APIs, validation, permissions, dependency updates, and security testing.",
      icon: FiShield,
      badge: "Security & Privacy",
      ctaText: "Discuss Your App Security",
      link: "/contact-us",
    },
    {
      title: "Modular App & Backend",
      desc: "We will ensure your application has clear boundaries for its features and services. This makes the codebase easier to test, maintain, and extend. If your product requires a backend, we'll plan the APIs around the correct contracts, data responsibilities, and integrations for your application.",
      icon: FiModular,
      badge: "Modular Development",
      ctaText: "Discuss Your Technical Architecture",
      link: "/contact-us",
    },
    {
      title: "Android Compatibility",
      desc: "We will ensure your Android application is compatible with the appropriate range of OS versions, screen sizes, and device capabilities. We will plan your application around your target audience, choose suitable technologies, and test it against the agreed device and OS matrix.",
      icon: FiSmartphone,
      badge: "Android Compatibility",
      ctaText: "Plan Your Android App",
      link: "/contact-us",
    },
  ],
  relatedServices: [
    { name: "iOS Swift App Development", href: "/mobile-development/ios-apps" },
    {
      name: "Cross-Platform React Native",
      href: "/mobile-development/react-native-apps",
    },
    {
      name: "Enterprise SDK & SDK Modules",
      href: "/mobile-development/enterprise-sdks",
    },
  ],
};

export default function S2({ serviceData }) {
  const data = serviceData || DEFAULT_S2_DATA;

  const {
    chapterNumber = DEFAULT_S2_DATA.chapterNumber,
    secondaryEyebrow = DEFAULT_S2_DATA.secondaryEyebrow,
    titlePrefix = DEFAULT_S2_DATA.titlePrefix,
    highlightedTitle = DEFAULT_S2_DATA.highlightedTitle,
    shortDescription = DEFAULT_S2_DATA.shortDescription,
    mainParagraphs = DEFAULT_S2_DATA.mainParagraphs,
    capabilities = DEFAULT_S2_DATA.capabilities,
    relatedServices = DEFAULT_S2_DATA.relatedServices,
  } = data;

  const sectionRef = useRef(null);
  const paragraphRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth Text Scrubbing Effect with Hardware Acceleration
      paragraphRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 55%",
              scrub: 0.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full theme-bg-light py-16 sm:py-24 lg:py-32 font-inter-tight theme-text-dark border-t theme-border-accent overflow-visible"
    >
      {/* 1400px MAX CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* SECTION EYEBROW ROW */}
        <div className="mb-12 sm:mb-16 flex flex-wrap items-center justify-between gap-4 pb-5 border-b theme-border-accent">
          <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.2em] uppercase theme-text-primary">
            {chapterNumber}
          </span>

          <div className="flex items-center gap-2 text-xs sm:text-sm theme-text-muted">
            <FiGlobe className="h-3.5 w-3.5 theme-text-primary" />
            <span>{secondaryEyebrow}</span>
          </div>
        </div>

        {/* LEFT & RIGHT DIVIDED GRID SECTION */}
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: NATIVE CSS STICKY CONTAINER */}
          <div className="lg:col-span-5 w-full lg:sticky lg:top-28 z-20 self-start">
            <div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight font-light mb-6 theme-text-dark">
                {titlePrefix}{" "}
                <em className="font-instrument-serif italic font-normal theme-gradient-text block">
                  {highlightedTitle}
                </em>
              </h2>

              <p className="text-base sm:text-lg leading-relaxed theme-text-muted mb-8">
                {shortDescription}
              </p>

              {/* INTERLINKING CARD BOX */}
              <div className="rounded-[20px] border theme-border-accent bg-white/80 backdrop-blur-sm p-6 sm:p-7 shadow-sm">
                <div className="flex items-center gap-2.5 text-sm font-semibold theme-text-dark mb-3">
                  <FiLayers className="h-4 w-4 theme-text-primary" />
                  <span>Explore related capabilities</span>
                </div>
                <p className="text-sm theme-text-muted mb-5 leading-relaxed">
                  Need a multi-platform solution? Compare Android with our other
                  mobile stacks:
                </p>
                <div className="flex flex-col gap-2">
                  {relatedServices.map((rel, idx) => (
                    <Link
                      key={idx}
                      href={rel.href || "#"}
                      className="group flex items-center justify-between rounded-xl bg-black/5 hover:bg-[var(--color-primary)] px-4 py-3 text-sm font-medium theme-text-dark hover:text-white transition-all duration-300"
                    >
                      <span>{rel.name}</span>
                      <FiArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* QUICK HIGHLIGHT METRIC */}
              <div className="mt-6 flex items-center gap-2.5 text-sm theme-text-muted font-mono">
                <FiShield className="h-4 w-4 theme-text-primary" />
                <span>100% Android V15 (API 35) compatibility</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: RICH SCROLLABLE CONTENT */}
          <div className="lg:col-span-7">
            {/* ESSENCE PARAGRAPHS WITH SMOOTH GSAP SCRUB REVEAL */}
            <div className="space-y-6 text-xl sm:text-2xl lg:text-[1.7rem] leading-relaxed font-light mb-14 pb-10 border-b theme-border-accent">
              {mainParagraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  ref={(el) => (paragraphRefs.current[pIdx] = el)}
                  className="theme-text-dark will-change-opacity"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* CAPABILITIES CARDS GRID (Key Features) */}
            <div className="mb-12">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.14em] theme-text-primary mb-6">
                Key Features
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                {capabilities.map((cap, cIdx) => {
                  const Icon = cap.icon || FiCode;
                  return (
                    <div
                      key={cIdx}
                      className="group relative flex flex-col justify-between rounded-[20px] border theme-border-accent bg-white/70 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-xl"
                    >
                      <div>
                        {/* BADGE & ICON ROW */}
                        <div className="flex items-center justify-between mb-5">
                        
<div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 theme-text-primary transition-colors duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-white">
  <Icon className="h-5 w-5 group-hover:text-white transition-colors duration-300" />
</div>

                          {cap.badge && (
                            <span className="rounded-full bg-black/5 px-3 py-1.5 text-[11px] font-mono font-medium theme-text-muted">
                              {cap.badge}
                            </span>
                          )}
                        </div>

                        {/* H3 TITLE & DESCRIPTION */}
                        <h3 className="theme-text-dark text-lg font-semibold mb-2 tracking-tight">
                          {cap.title}
                        </h3>
                        <p className="theme-text-muted text-sm leading-relaxed font-normal">
                          {cap.desc}
                        </p>
                      </div>

                      {/* CARD CTA FOOTER */}
                      <div className="mt-6 pt-4 border-t theme-border-accent">
                        <Link
                          href={cap.link || "#"}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider uppercase theme-text-primary group-hover:theme-text-secondary transition-colors"
                        >
                          <span>{cap.ctaText}</span>
                          <FiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SUMMARY HIGHLIGHT BANNER */}
            <div className="rounded-[24px] border theme-border-accent bg-white p-7 sm:p-9 shadow-md">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-mono font-bold theme-text-primary">
                    <FiZap className="h-4 w-4" />
                    <span>Architected for scale</span>
                  </div>
                  <p className="text-sm sm:text-base theme-text-muted max-w-md leading-relaxed font-normal">
                    Ready to transform your legacy application or build a
                    zero-latency native Android product?
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="theme-gradient-btn whitespace-nowrap inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-md shrink-0"
                >
                  <span>Consult an architect</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}