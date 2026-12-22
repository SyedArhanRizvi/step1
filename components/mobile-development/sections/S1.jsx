"use client";

import React from "react";
import Link from "next/link";
import {
  FiSmartphone,
  FiRepeat,
  FiArrowUpRight,
  FiCheckCircle,
  FiZap,
  FiLayers,
} from "react-icons/fi";

const MOBILE_INNER_PAGES = [
  {
    label: "Android App Development",
    subtitle: "Native Android applications engineered for performance",
    href: "/app-development/android-apps",
    icon: FiSmartphone,
  },
  {
    label: "iOS App Development",
    subtitle: "Sleek iOS applications built for Apple ecosystems",
    href: "/app-development/ios-apps",
    icon: FiSmartphone,
  },
  {
    label: "Cross-Platform App Development",
    subtitle: "Single codebase solutions for maximum efficiency",
    href: "/app-development/cross-platform-apps",
    icon: FiRepeat,
  },
];

const KEY_PILLARS = [
  {
    title: "Cross-Platform, iOS & Android",
    description:
      "Tailored architecture for native platform polish or shared-codebase speed.",
    icon: FiCheckCircle,
    accent: "text-emerald-400",
  },
  {
    title: "Scalable Backend & APIs",
    description:
      "Engineered for reliable performance, clean integrations, and growing user demand.",
    icon: FiZap,
    accent: "text-amber-300",
  },
  {
    title: "Practical AI & Workflows",
    description:
      "Smart search, recommendations, and automation built around real product needs.",
    icon: FiLayers,
    accent: "text-purple-300",
  },
];

export default function S1() {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-screen bg-[#07090e] text-white font-inter-tight overflow-x-clip py-16 sm:py-20 lg:py-24 flex items-center">
      {/* Background Aesthetic Gradient Glow (Marketing Potter Vibe) */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[340px] sm:w-[600px] lg:w-[800px] h-[340px] sm:h-[600px] lg:h-[800px] bg-gradient-to-br from-purple-600/30 via-pink-500/20 to-amber-400/20 blur-[120px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/4"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-0 w-[220px] sm:w-[320px] h-[220px] sm:h-[320px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none -translate-x-1/2"
      />

      {/* Main Hero Container */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Copy & Contact CTA */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-[11px] sm:text-xs font-mono tracking-wider uppercase text-white/85">
                Mobile App Development · Greater Noida, Delhi NCR
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-light tracking-tight text-white leading-[1.08]">
              Mobile App Development Company in{" "}
              <em className="font-instrument-serif italic font-normal pr-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-200 to-amber-200">
                Greater Noida{" "}
              </em>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-white/75 font-light leading-relaxed max-w-2xl">
              Marketing Potter is a founder-led mobile app development company
              in Greater Noida, Delhi NCR, serving businesses in Noida and
              across India online or by appointment. From first-version MVPs
              to full-scale mobile products, we design and engineer Android,
              iOS and cross-platform applications around your users,
              performance goals, and long-term roadmap.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-lime-400 to-emerald-400 text-black font-semibold py-3.5 px-7 rounded-full text-xs sm:text-sm uppercase tracking-wider hover:brightness-105 transition-all duration-200"
              >
                <span>Start a Project Enquiry</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>

           
            </div>

            {/* Concise Value Pillars */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {KEY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 shrink-0 ${pillar.accent}`} />
                      <p className="text-xs sm:text-sm font-medium text-white">
                        {pillar.title}
                      </p>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Clean Inner Mobile Pages Panel */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-7 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-white/55">
                    Specializations
                  </p>
                  <h2 className="text-lg sm:text-xl font-medium text-white mt-0.5">
                    Android, iOS &amp; Cross-Platform App Development Services
                  </h2>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/10 text-white/80">
                  iOS · Android
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {MOBILE_INNER_PAGES.map((page) => {
                  const Icon = page.icon;
                  return (
                    <Link
                      key={page.href}
                      href={page.href}
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/40 hover:bg-white/[0.08] hover:border-white/25 p-4 transition-all duration-200"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white group-hover:bg-gradient-to-br group-hover:from-purple-400/30 group-hover:to-amber-300/30 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-medium text-white group-hover:text-amber-200 transition-colors">
                            {page.label}
                          </h3>
                          <p className="text-xs text-white/65 mt-0.5 leading-relaxed">
                            {page.subtitle}
                          </p>
                        </div>
                      </div>
                      <FiArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-white/65 border-t border-white/10">
                <span>Need guidance choosing a stack?</span>
                <Link
                  href="/contact-us"
                  className="font-medium text-emerald-400 hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>Enquire now</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}