"use client";

import React from "react";
import { FiTrendingUp, FiShield, FiZap, FiCheckCircle } from "react-icons/fi";

const DEFAULT_S3_DATA = {
  topLabel: "SOLUTIONS FOR AMBITIOUS BRANDS",
  titlePrefix: "Your shortcut to",
  titleHighlight: "sustainable organic",
  titleSuffix: "market dominance.",
  description:
    "You're under pressure to scale search visibility, outperform entrenched competitors, and secure high-value organic conversions-without risking Google algorithmic penalties. That's where our authority-first Off-Page architecture comes in.",
  features: [
    {
      icon: FiTrendingUp,
      title: "Ranking velocity without risk",
      description:
        "Contextually relevant editorial backlinks built from high-traffic, real publications pass equity faster while strictly adhering to search engine quality guidelines.",
    },
    {
      icon: FiShield,
      title: "Integrated PR & Domain Equity",
      description:
        "Digital PR outreach grounds your backlink profile directly in tier-1 publications, elevating brand authority, indexing speed, and overall domain trust.",
    },
  ],
  capabilitiesLabel: "OUR SEO EXPERTISE",
  capabilities: [
    { label: "High-DR Editorial Links", badge: "POPULAR" },
    { label: "Digital PR Campaigns", badge: "HOT" },
    { label: "Brand Mention Signals" },
    { label: "Toxic Link Disavow" },
    { label: "Competitor Equity Analysis" },
    { label: "Authority Anchor Strategy" },
  ],
  imageSrc:
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1200",
  imageAlt: "Off-Page SEO Business Impact",
  roiTag: "BUSINESS ROI IMPACT",
  roiImpactText: "Boost Domain Equity & Referral Revenue by up to 68%",
};

export default function S3({ serviceImpactData = DEFAULT_S3_DATA }) {
  const data = { ...DEFAULT_S3_DATA, ...serviceImpactData };

  return (
    <section className="background-color2 relative w-full overflow-hidden border-t border-[#011120]/10 py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 font-inter-tight text-[#011120]">
      {/* AMBIENT GLOW BACKDROPS */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-[#ad459e]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#fa9756]/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="mx-auto w-full max-w-[1400px] space-y-8 lg:space-y-12 relative z-10">

        {/* ========================================================================= */}
        {/* TOP HEADER: EYEBROW & TITLE LEFT | DESCRIPTION RIGHT */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end border-b border-[#011120]/10 pb-8">
          
          {/* TOP LEFT: EYEBROW BADGE & HEADLINE */}
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#011120]/10 shadow-2xs">
              <FiZap className="text-[#fa9756] h-3.5 w-3.5" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider font-mono text-[#011120]">
                {data.topLabel}
              </span>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-tight font-bold text-[#011120]">
              {data.titlePrefix}{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text">
                {data.titleHighlight}
              </span>{" "}
              {data.titleSuffix}
            </h2>
          </div>

          {/* TOP RIGHT: DESCRIPTION PARAGRAPH */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-[#495464] font-normal border-l-2 border-[#ad459e]/50 pl-4 py-0.5">
              {data.description}
            </p>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* MAIN SPLIT GRID: LEFT CENTERED IMAGE & RIGHT CORE FEATURES */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* LEFT COLUMN: FEATURE IMAGE CARD WITH FLOATING ROI CHIP */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center my-auto lg:sticky lg:top-12 w-full">
            <div className="relative w-full max-w-[460px] lg:max-w-none rounded-2xl overflow-hidden border border-[#011120]/10 shadow-xl group">

              <div className="h-[340px] sm:h-[400px] lg:h-[440px] w-full">
                <img
                  src={data.imageSrc}
                  alt={data.imageAlt}
                  className="w-full h-full object-cover object-center filter brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* IMAGE GRADIENT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/90 via-[#011120]/20 to-transparent pointer-events-none" />

              {/* FLOATING ROI IMPACT BANNER */}
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-[#011120]/10 shadow-lg text-[#011120] flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fa9756]">
                    {data.roiTag}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#011120] mt-0.5 leading-snug">
                    {data.roiImpactText}
                  </p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-[#fa9756] shrink-0 animate-ping" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: FEATURES & CAPABILITIES */}
          <div className="lg:col-span-7 space-y-6 w-full">

            {/* CORE FEATURES GRID WITH HIGH-VISIBILITY ICONS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.features.map((feature, idx) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-white/80 backdrop-blur-md border border-[#011120]/10 shadow-2xs hover:shadow-md transition-all duration-300 space-y-2.5 group"
                  >
    

                    <h3 className="font-bold text-xs sm:text-sm text-[#011120] leading-snug">
                      {feature.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-[#495464] leading-relaxed font-normal">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* ALL SEO SERVICES STATIC LIST */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#495464]">
                  {data.capabilitiesLabel}
                </h3>
              </div>

              {/* PLAIN PARAGRAPH PILLS LIST (NO LINKS) */}
              <div className="flex flex-wrap gap-2">
                {data.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#011120]/15 text-xs font-semibold text-[#011120] shadow-2xs"
                  >
                    <FiCheckCircle className="h-3.5 w-3.5 text-[#fa9756] shrink-0" />
                    <span>{cap.label}</span>
                    {cap.badge && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[#fa9756] text-[9px] font-mono font-bold text-white uppercase shrink-0">
                        {cap.badge}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}