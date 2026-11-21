"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiChevronDown,
  FiArrowRight,
  FiStar,
  FiSmartphone,
  FiRepeat,
  FiPhone,
  FiHelpCircle,
  FiMessageSquare,
  FiCheckCircle,
} from "react-icons/fi";

const TESTIMONIALS = [
  {
    quote:
      "They rebuilt our flagship app in React Native, cutting our deployment time in half while maintaining buttery-smooth 60 FPS performance across both iOS and Android.",
    author: "Elena Rostova",
    role: "VP of Product",
    company: "FinScale Technologies",
    serviceUsed: "React Native Apps",
    rating: 5,
  },
  {
    quote:
      "The native iOS app engineered by their team passed Apple App Store review on the first submission. Their Swift micro-animations and architectural cleanliness are unmatched.",
    author: "Marcus Vance",
    role: "Co-Founder & CTO",
    company: "Aura Health",
    serviceUsed: "iOS Apps",
    rating: 5,
  },
  {
    quote:
      "Our Android enterprise application handles over 100k daily active users without a hitch. Their Kotlin and background sync architecture is rock-solid.",
    author: "Devon Chen",
    role: "Head of Digital Transformation",
    company: "OmniLogistics",
    serviceUsed: "Android Apps",
    rating: 5,
  },
];

const FAQS = [
  {
    question: "Should we build native apps (iOS/Android) or opt for a Cross-Platform React Native app?",
    answer:
      "If you need rapid time-to-market, shared business logic, and lower maintenance overhead, React Native or Cross-Platform development is ideal. However, if your application requires heavy compute, complex Bluetooth/hardware interaction, or strict Apple/Android platform UI specs, native Swift or Kotlin is recommended.",
    linkHref: "/services/mobile/cross-platform-apps",
    linkLabel: "Compare Cross-Platform vs Native",
  },
  {
    question: "How do you ensure app performance and native feel on React Native?",
    answer:
      "We write native bridge modules when needed, offload complex logic from the JS thread, and utilize modern architecture engines (Fabric & TurboModules). This guarantees 60 FPS UI transitions and instant interaction response times.",
    linkHref: "/services/mobile/react-native-apps",
    linkLabel: "Explore React Native Services",
  },
  {
    question: "Do you assist with the Apple App Store and Google Play Store deployment?",
    answer:
      "Yes. We handle the entire submission lifecycle-including provisioning profiles, TestFlight beta distribution, metadata optimization, compliance verification, and post-launch app monitoring.",
    linkHref: "/services/mobile/ios-apps",
    linkLabel: "View iOS Launch Process",
  },
  {
    question: "How do you handle backend API integration and security?",
    answer:
      "We design mobile backends with encrypted JWT tokens, SSL pinning, biometrics (Face ID / Fingerprint), and scalable cloud architectures (AWS AppSync / GraphQL / REST) to protect your user data.",
    linkHref: "/services/mobile/android-apps",
    linkLabel: "Check Enterprise Security Standards",
  },
];

const MOBILE_SERVICES_LINKS = [
  {
    label: "Android Apps",
    subtitle: "Native Android applications engineered for performance",
    href: "/services/mobile/android-apps",
    icon: FiSmartphone,
  },
  {
    label: "iOS Apps",
    subtitle: "Sleek iOS applications built for Apple ecosystems",
    href: "/services/mobile/ios-apps",
    icon: FiSmartphone,
  },
  {
    label: "Cross Platform Apps",
    subtitle: "Single codebase solutions for maximum efficiency",
    href: "/services/mobile/cross-platform-apps",
    icon: FiRepeat,
  },
  {
    label: "React Native Apps",
    subtitle: "Fast, reliable hybrid apps with native quality",
    href: "/services/mobile/react-native-apps",
    icon: FiPhone,
    badge: "Top Pick",
  },
];

export default function S11() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="background-color relative w-full overflow-hidden text-white px-4 py-16 sm:px-8 sm:py-28 lg:px-12 lg:py-36 border-t border-white/10">
      {/* Background Decorative Mesh & Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#8dfdba]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* SECTION HEADER */}
        <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:mb-24">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 sm:w-10 bg-white/40" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#8dfdba] font-semibold">
                11 / Proof & Clarity
              </span>
            </div>

            <h2 className="text-[2.2rem] xs:text-[2.6rem] sm:text-[3.8rem] lg:text-[5rem] leading-[0.98] tracking-[-0.03em] font-light text-white">
              Client validation &
              <br />
              <em className="font-instrument-serif italic font-normal highlight-text">
                mobile expertise.
              </em>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-sm sm:text-base leading-relaxed text-white/70">
              Hear directly from companies who transformed their mobile presence with us, and get clear answers regarding our mobile architecture standards.
            </p>
          </div>
        </div>

        {/* 1. TESTIMONIALS GRID */}
        <div className="mb-20 sm:mb-28">
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#8dfdba]">
              Client Endorsements
            </h3>
            <span className="font-mono text-xs text-white/50 hidden sm:inline-block">
              5.0 ★ ★ ★ ★ ★ Average Rating
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md transition-all duration-500 hover:border-[#8dfdba]/40 hover:bg-white/[0.05]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex text-[#d8ff85]">
                      {[...Array(item.rating)].map((_, i) => (
                        <FiStar key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-0.5 font-mono text-[10px] uppercase text-[#8dfdba]">
                      {item.serviceUsed}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-white/90 italic mb-6">
                    “{item.quote}”
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 mt-auto">
                  <p className="font-semibold text-sm text-white">{item.author}</p>
                  <p className="font-mono text-xs text-white/60">
                    {item.role} • <span className="text-[#8dfdba]">{item.company}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. FAQS SECTION */}
        <div className="mb-20 sm:mb-28">
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#8dfdba] flex items-center gap-2">
              <FiHelpCircle className="h-4 w-4" />
              Frequently Asked Questions
            </h3>
            <span className="font-mono text-xs text-white/50 hidden sm:inline-block">
              Mobile Architecture & Delivery
            </span>
          </div>

          <div className="mx-auto max-w-4xl space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between p-5 sm:p-6 text-left transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="text-base sm:text-lg font-medium text-white pr-4">
                      {faq.question}
                    </span>
                    <FiChevronDown
                      className={`h-5 w-5 shrink-0 text-[#8dfdba] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm leading-relaxed text-white/70 border-t border-white/5 pt-4">
                      <p className="mb-4">{faq.answer}</p>
                      <Link
                        href={faq.linkHref}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8dfdba] hover:underline"
                      >
                        {faq.linkLabel}
                        <FiArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. MOBILE SERVICES QUICK NAVIGATION */}
        <div className="mb-20 sm:mb-28">
          <div className="mb-8 border-b border-white/10 pb-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#8dfdba]">
              Explore Mobile Development Capabilities
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MOBILE_SERVICES_LINKS.map((service, sIdx) => {
              const Icon = service.icon;
              return (
                <Link
                  key={sIdx}
                  href={service.href}
                  className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#8dfdba]/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#8dfdba]">
                        <Icon className="h-5 w-5" />
                      </div>
                      {service.badge && (
                        <span className="rounded-full bg-[#d8ff85] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#0a211f]">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-semibold text-white group-hover:text-[#8dfdba] transition-colors">
                      {service.label}
                    </h4>
                    <p className="mt-1 text-xs text-white/60 leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1 font-mono text-[11px] text-[#8dfdba] group-hover:translate-x-1 transition-transform">
                    Learn More <FiArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 4. FINAL CLOSING CTA BANNER */}
        <div className="relative rounded-3xl bg-gradient-to-r from-white/10 to-white/5 border border-white/20 p-8 sm:p-12 lg:p-16 text-center overflow-hidden shadow-2xl">
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="mb-4 inline-block rounded-full bg-[#d8ff85]/20 px-4 py-1 font-mono text-xs font-semibold text-[#d8ff85] uppercase tracking-widest">
              Ready to Build?
            </span>
            <h3 className="text-2xl xs:text-3xl sm:text-5xl font-light text-white tracking-tight">
              Turn your vision into a live mobile product.
            </h3>
            <p className="mt-4 text-xs sm:text-sm text-white/70 leading-relaxed">
              Book a technical scoping call to discuss your mobile application requirements, timeline, and architectural roadmap with our engineering team.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-us"
                className="highlight-button-styling w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-xl"
              >
                Start Your Project
                <FiArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/services/mobile/cross-platform-apps"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 font-mono text-xs uppercase tracking-wider text-white hover:bg-white hover:text-[#0a211f] transition-all duration-300"
              >
                View App Portfolio
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-[#d8ff85]/10 blur-2xl" />
        </div>
      </div>
    </section>
  );
}