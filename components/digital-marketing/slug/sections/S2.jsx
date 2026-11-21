"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiTrendingUp } from "react-icons/fi";

const DEFAULT_S2_DATA = {
  topLabel: "THE FUTURE OF OFF-PAGE SEO",
  titlePrefix: "Beyond link building.",
  titleHighlight: "Authority-first SEO,",
  titleSuffix: "built to dominate organic search.",
  subQuestion: "What happens when we rethink how backlink authority is built?",
  description:
    "By designing our entire link-acquisition model around high-tier editorial placements, contextual domain equity, and data-backed digital PR, your brand gets real search engine trust, higher ranking velocity, and sustainable organic traffic growth that actually lasts.",
  ctaText: "Book an Off-Page Strategy Call",
  ctaLink: "/contact-us",
  imageSrc:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
  imageAlt: "Off-Page SEO Strategy & Digital PR Team",
  highlights: [],
};

export default function S2({ introData = DEFAULT_S2_DATA }) {
  const data = { ...DEFAULT_S2_DATA, ...introData };

  return (
    <section className="background-color2 normal-text font-inter-tight relative w-full overflow-hidden px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 border-b border-[#011120]/10 theme-text-dark">
      {/* AMBIENT LIGHT HIGHLIGHTS */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#ad459e]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#fa9756]/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="mx-auto w-full max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT CONTENT SECTION (COL 6) */}
          <div className="lg:col-span-6 flex flex-col items-start z-10 space-y-4 sm:space-y-5">
            {/* TOP SUB-LABEL WITH ACTIVE GLOW BADGE */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#011120]/10 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#fa9756] animate-ping" />
              <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider theme-text-dark">
                {data.topLabel}
              </span>
            </div>

            {/* MAIN HEADLINE WITH ITALIC SERIF HIGHLIGHT */}
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.12] tracking-tight font-bold theme-text-dark">
              {data.titlePrefix}{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text">
                {data.titleHighlight}
              </span>{" "}
              {data.titleSuffix}
            </h2>

            {/* QUESTION INTRO SUBTITLE */}
            <p className="text-xs sm:text-sm lg:text-base font-bold theme-text-dark leading-snug">
              {data.subQuestion}
            </p>

            {/* BODY PARAGRAPH WITH ELEGANT LEFT BORDER */}
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted font-normal max-w-xl border-l-2 border-[#ad459e]/40 pl-4 py-0.5">
              {data.description}
            </p>

            {/* KEY METRIC HIGHLIGHTS STRIP */}
            <div className="flex flex-wrap items-center gap-2 pt-1 w-full max-w-xl">
         
              {data.highlights.map((para) => {
                return (
                  <div className="flex items-center gap-1.5 text-xs font-semibold theme-text-dark bg-white/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#011120]/10 shadow-2xs">
                    <FiCheckCircle className="h-3.5 w-3.5 text-[#fa9756] shrink-0" />
                    <span>{para}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA BUTTON */}
            <div className="pt-2">
              <Link
                href={data.ctaLink}
                className="theme-gradient-btn px-7 py-3 rounded-full font-semibold text-xs sm:text-sm shadow-md transition-all duration-300 inline-flex items-center gap-2 group cursor-pointer"
              >
                <span>{data.ctaText}</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE FEATURE IMAGE CARD (COL 6) */}
          <div className="lg:col-span-6 w-full relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] lg:max-w-none">
              {/* MAIN FEATURE IMAGE CONTAINER */}
              <div className="relative w-full h-[320px] xs:h-[380px] sm:h-[420px] lg:h-[460px] rounded-2xl overflow-hidden shadow-xl border border-[#011120]/10 group">
                <img
                  src={data.imageSrc}
                  alt={data.imageAlt}
                  className="w-full h-full object-cover object-center filter brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
                />

                {/* SUBTLE GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/80 via-transparent to-transparent pointer-events-none" />

                {/* OVERLAY FEATURE BADGE CARD */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/90 backdrop-blur-md border border-[#011120]/10 shadow-lg theme-text-dark flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fa9756]">
                      HIGH-TIER AUTHORITY
                    </p>
                    <p className="text-xs sm:text-sm font-bold theme-text-dark mt-0.5">
                      Contextual Backlink Acquisition
                    </p>
                  </div>
                  <div className="p-2 rounded-lg theme-bg-dark theme-text-secondary shrink-0">
                    <FiTrendingUp className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
