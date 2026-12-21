"use client";

import React from "react";
import { FiCheck } from "react-icons/fi";

const DEFAULT_APPROACHES = [
  {
    id: "full-ai",
    title: "Full AI",
    subtitle:
      "Fast and scalable, designed for maximum output and repetitive task execution.",
    cardBg: "bg-white/5 border border-white/10 text-white",
    borderStyle: "hover:border-[#ad459e]/50 transition-all duration-300",
    badge: null,
    features: [
      "Produce content and workflows at extreme volume, fast",
      "Always-on availability (24/7 autonomous agents)",
      "Lowest cost per task execution",
      "Ideal for handling structured data & simple tasks",
      "Requires clear initial prompt parameters",
    ],
  },
  {
    id: "hybrid",
    title: "Hybrid (AI + Human)",
    subtitle:
      "Balances speed, quality, strategic control, and enterprise scalability.",
    cardBg: "bg-gradient-to-b from-[#011120] to-[#011120]/90 border-2 border-[#ad459e] text-white shadow-[0_0_40px_rgba(173,69,158,0.25)]",
    borderStyle: "hover:scale-[1.02] transition-all duration-300",
    badge: "Recommended Choice",
    features: [
      "The sweet spot: AI does the heavy lifting, humans refine strategy",
      "Handle more enquiries without adding manual follow-up work",
      "Human-led oversight ensures 100% brand alignment",
      "Custom RAG & LLM layers tuned to your business data",
      "Maximum ROI for growing enterprises",
    ],
  },
  {
    id: "human-only",
    title: "Human-Only",
    subtitle:
      "100% manual effort. High-touch output, but slower and harder to scale.",
    cardBg: "bg-white/5 border border-white/10 text-white",
    borderStyle: "hover:border-[#fa9756]/50 transition-all duration-300",
    badge: null,
    features: [
      "The go-to for high-concept, bespoke creative work",
      "Craft original storytelling with nuanced human touch",
      "High emotional connection and deep strategic insight",
      "Originality without technological automation",
      "Higher cost per asset and limited operational throughput",
    ],
  },
];

export default function S4({
  eyebrow = "CHOOSE YOUR AI APPROACH",
  titlePrefix = "Your AI,",
  titleItalic = "your rules",
  description = "We deliver best AI solutions to suit your requirements. Whether you require fully automated AI processes, human assisted model building, or a mix of both.",
  approaches = DEFAULT_APPROACHES,
}) {
  return (
    <section className="relative w-full theme-bg-dark py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 font-inter-tight text-white overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ad459e]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1366px]">
        
        {/* TOP HEADER SECTION */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-5 mb-14 sm:mb-20">
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase theme-text-secondary">
            {eyebrow}
          </span>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.08] text-white">
            {titlePrefix}{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              {titleItalic}
            </em>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted2 max-w-2xl pt-1">
            {description}
          </p>
        </div>

        {/* COMPARISON CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {approaches.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-[24px] p-7 sm:p-9 flex flex-col justify-between backdrop-blur-md ${item.cardBg} ${item.borderStyle}`}
            >
              {/* Optional Recommended Badge */}
              {item.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#fa9756] text-white text-[11px] font-semibold tracking-wider uppercase px-4 py-1 rounded-full border border-white/20 shadow-lg">
                  {item.badge}
                </div>
              )}

              <div>
                {/* Card Title & Subtitle */}
                <div className="space-y-3 pb-6 border-b border-white/10">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-normal leading-relaxed theme-text-muted2 min-h-[40px]">
                    {item.subtitle}
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-4 py-6">
                  {item.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-3 text-xs sm:text-sm leading-snug font-medium pb-3 border-b border-white/5 last:border-b-0"
                    >
                      <span className="text-white/80">{feature}</span>
                      <FiCheck className="w-4 h-4 theme-text-secondary shrink-0 mt-0.5" />
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}