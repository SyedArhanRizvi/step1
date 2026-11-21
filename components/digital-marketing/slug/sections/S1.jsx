"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiAward, FiTrendingUp, FiZap } from "react-icons/fi";

const DEFAULT_SERVICE_DATA = {
  badge: "COMPLETE SEO ARCHITECTURE",
  titlePrefix: "SEO Services in Delhi NCR",
  titleHighlight: "Every Discipline. One Growth Engine.",
  description:
    "Marketing Potter is an SEO company in Delhi NCR offering complete SEO services, on-page SEO, off-page SEO, technical SEO, local SEO, and full SEO audits, unified into one system built to help your website rank higher and convert better, not just generate traffic.",
  ctaPrimaryText: "Get a Free SEO Audit →",
  ctaPrimaryLink: "/contact-us",
  ctaSecondaryText: "See Our SEO Case Studies",
  ctaSecondaryLink: "/case-studies",
  stats: [
    { value: "+28 PTS", label: "Avg. Domain Rating Growth" },
    { value: "99.2%", label: "Editorial Indexation Speed" },
    { value: "3.4x Yield", label: "Target Organic Traffic Lift" },
  ],
  heroImages: {
    main: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    secondary: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
  },
  keyHighlights: [
    "On-Page SEO Services",
    "Off-Page SEO & Link Building",
    "Technical SEO Services",
    "Local SEO Services",
    "SEO Audit Services",
  ],
};

export default function S1({ serviceData = DEFAULT_SERVICE_DATA }) {
  const data = { ...DEFAULT_SERVICE_DATA, ...serviceData };

  return (
    <section className="bg-[#0a0f18] text-white relative w-full overflow-hidden px-5 sm:px-8 lg:px-12 py-12 lg:py-20 font-inter-tight border-b border-white/10">
      
      {/* AMBIENT GLOW BACKDROPS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ad459e]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#fa9756]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto w-full max-w-[1400px] relative z-10">
        
        {/* HERO MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT CONTENT COLUMN (COL 7) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* TOP CREATIVE BADGE */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md shadow-2xs">
              <span className="p-1 rounded-full bg-[#fa9756] text-[#0a0f18]">
                <FiAward className="h-3.5 w-3.5" />
              </span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider font-mono text-white/90">
                {data.badge}
              </span>
            </div>

            {/* H1 HEADLINE */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.12] tracking-tight font-bold text-white max-w-2xl">
              {data.titlePrefix}{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text block mt-1">
                {data.titleHighlight}
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-white/80 font-normal max-w-xl border-l-2 border-[#ad459e]/60 pl-4 py-0.5">
              {data.description}
            </p>

            {/* CHECKLIST PILLS */}
            <div className="flex flex-wrap gap-2 pt-1 w-full max-w-xl">
              {data.keyHighlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 text-xs font-medium text-white/90 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-2xs"
                >
                  <FiCheckCircle className="h-3.5 w-3.5 text-[#fa9756] shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={data.ctaPrimaryLink}
                className="theme-gradient-btn px-7 py-3 font-semibold text-xs sm:text-sm shadow-md transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer rounded-full text-white"
              >
                <span>{data.ctaPrimaryText}</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href={data.ctaSecondaryLink}
                className="px-7 py-3 font-semibold text-xs sm:text-sm transition-all duration-300 border border-white/20 rounded-full hover:bg-white/10 text-white backdrop-blur-xs"
              >
                {data.ctaSecondaryText}
              </Link>
            </div>

            {/* STATS STRIP */}
            <div className="w-full max-w-xl pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
              {data.stats.map((stat, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="text-[18px]  font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="text-[13px] font-medium text-white/70 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT VISUAL COLUMN (2-IMAGE DARK COMPOSITION) (COL 5) */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] lg:max-w-none">
              
              {/* IMAGE 1: PRIMARY PORTRAIT CARD WITH GLOW BORDER */}
              <div className="relative w-full h-[320px] xs:h-[380px] sm:h-[420px] lg:h-[460px] rounded-2xl overflow-hidden shadow-2xl border border-white/15 group">
                <img
                  src={data.heroImages.main}
                  alt={data.titleHighlight}
                  className="w-full h-full object-cover object-center filter brightness-[0.9] transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* DARK GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f18] via-[#0a0f18]/30 to-transparent pointer-events-none" />

              
              </div>


            </div>
          </div>

        </div>

      </div>
    </section>
  );
}