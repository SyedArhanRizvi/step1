"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCpu } from "react-icons/fi";

export default function S1({
  category = "INTELLIGENT SYSTEMS. REAL BUSINESS GROWTH.",
  titlePrefix = "Turn Complex Business Workflows Into",
  titleItalic = "Intelligent AI Automations.",
  titleSuffix = "",
  description = "Turn time-consuming tasks into intelligent, automated workflows with AI solutions built around your business needs. AI agents work around the clock, AI workflow automation streamlines complex operations, and machine learning models transform business data into actionable insights. With custom AI development, predictive analytics, and seamless AI integration, Marketing Potter helps businesses to reduce manual effort, improve productivity, and unlock new opportunities for growth.",
  primaryCtaText = "Explore AI Capabilities",
  primaryCtaHref = "/contact-us",
  badgeText = "AI AUTOMATION & DEVELOPMENT",
  bgImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
}) {
  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen theme-bg-dark text-white flex items-center overflow-hidden font-inter-tight">
      {/* Background Layer: High-Tech Abstract AI Image & Lighting Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img loading="lazy" decoding="async"
          src={bgImage}
          alt="Artificial Intelligence Network"
          className="w-full h-full object-cover object-right lg:object-center opacity-30 mix-blend-luminosity filter contrast-[1.2]"
        />

        {/* Ambient Glow Spheres using Primary & Secondary Colors */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#ad459e]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#fa9756]/15 rounded-full blur-[150px]" />

        {/* High Contrast Multi-Stage Scrim Overlay with Theme Dark Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#011120] via-[#011120]/90 to-transparent w-full md:w-[80%] lg:w-[65%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#011120] via-transparent to-[#011120]/60" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1366px] px-6 sm:px-10 md:px-12 lg:px-16 pt-20 pb-20 lg:pb-28 flex flex-col justify-between h-full">
        <div className="max-w-2xl xl:max-w-4xl space-y-6 sm:space-y-8">
          
          {/* Live Status Badge & Category */}
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fa9756]/10 theme-badge text-[#fa9756] text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full theme-badge-dot opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 theme-badge-dot"></span>
              </span>
              <span>{badgeText}</span>
            </div>

            <span className="text-xs sm:text-sm font-medium tracking-widest text-white/60 uppercase hidden sm:inline-block">
              • {category}
            </span>
          </div>

          {/* High-Impact Hero Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light leading-[1.05] tracking-tight text-white">
            {titlePrefix}{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text block sm:inline">
              {titleItalic}
            </em>{" "}
            {titleSuffix}
          </h1>

          {/* Value Proposition Description */}
          <p className="text-base sm:text-lg lg:text-xl theme-text-muted2 font-normal leading-relaxed max-w-2xl">
            {description}
          </p>

          {/* Interactive CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full theme-gradient-btn px-8 py-4 text-sm sm:text-base font-semibold transition-all duration-300"
            >
              <span>{primaryCtaText}</span>
              <FiArrowUpRight className="h-5 w-5" />
            </Link>

            {/* <a
              href="#ai-use-cases"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm sm:text-base font-medium text-white transition-all duration-300 hover:border-[#ad459e]/50 hover:bg-white/5"
            >
              <FiCpu className="h-4 w-4 theme-text-secondary" />
              <span>See AI Use Cases</span>
            </a> */}
          </div>
        </div>

        {/* Floating Side Watermark Accent */}
        <div className="hidden lg:flex absolute right-12 xl:right-16 top-1/2 -translate-y-1/2 flex-col items-end gap-3 text-white/40 font-light text-xs tracking-[0.3em] uppercase pointer-events-none">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[1px] bg-white/20 inline-block" />
            <span>Autonomous Intelligence</span>
          </div>
          <span className="text-[10px] theme-text-secondary opacity-70 font-mono">
            SYS_STATUS: OPTIMIZED
          </span>
        </div>
      </div>
    </section>
  );
}