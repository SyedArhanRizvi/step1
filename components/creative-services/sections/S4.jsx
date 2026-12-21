"use client";

import React from "react";

const STATS_DATA = [
  {
    value: "Brand",
    label: "Identity & Logo Design",
    subtext: "Logos, brand guidelines and visual systems for growing businesses",
  },
  {
    value: "Social",
    label: "Social Media Creatives",
    subtext: "Posts, reels covers and campaign creatives for Meta and Google Ads",
  },
  {
    value: "Ads",
    label: "Ad Creatives That Convert",
    subtext: "Creative tested against enquiries and sales, not just likes",
  },
  {
    value: "Web",
    label: "Landing Page Design",
    subtext: "Fast, mobile-first pages built to turn clicks into enquiries",
  },
  {
    value: "Print",
    label: "Print & Packaging",
    subtext: "Brochures, packaging and print collateral that matches your brand",
  },
  {
    value: "Clear",
    label: "Transparent Process",
    subtext: "Agreed scope, timelines and revisions before work begins",
  },
];

export default function S4() {
  return (
    <section className="w-full background-color2 normal-text font-inter-tight py-20 lg:py-28 px-5 sm:px-10 lg:px-16 border-b border-[#0a211f]/10 relative overflow-hidden">
      
      {/* Background Radial Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#EEE2CA]/40 blur-[130px] pointer-events-none -z-0" />

      <div className="mx-auto w-full max-w-[1366px] relative z-10 space-y-16 lg:space-y-20">
        
        {/* CENTER HEADER BLOCK */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto">
          {/* Top Tag */}
          <span className="text-xs font-mono font-bold tracking-[0.22em] text-[#0a211f]/60 uppercase">
            TRUSTED BY INDUSTRY LEADING TEAMS
          </span>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0a211f] leading-[1.12]">
            Your dedicated{" "}
            <em className="font-instrument-serif italic font-normal text-[#184d43]">
              creative design partner
            </em>
          </h2>

          {/* Subtitle */}
          <p className="text-[#0a211f]/75 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl pt-2">
            Our specialized creative team has engineered thousands of visual assets to elevate brand storytelling, accelerate conversion, and scale modern enterprise presence.
          </p>
        </div>

        {/* METRICS GRID - 3 COLS x 2 ROWS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {STATS_DATA.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center space-y-3 pb-8 border-b border-[#0a211f]/20"
            >
              {/* Metric Value */}
              <span className="text-5xl sm:text-6xl lg:text-7xl font-light font-instrument-serif text-[#0a211f] tracking-tight leading-none">
                {stat.value}
              </span>

              {/* Metric Label */}
              <h3 className="text-base sm:text-lg font-bold text-[#0a211f] pt-2">
                {stat.label}
              </h3>

              {/* Supporting Subtext */}
              <p className="text-xs sm:text-sm text-[#0a211f]/70 font-normal leading-relaxed max-w-xs">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}