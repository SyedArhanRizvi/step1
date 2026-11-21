"use client";

import React from "react";

const STATS = [
  {
    id: 1,
    stat: "One Team",
    label:
      "SEO, website design, and development working together toward your business goals.",
  },
  {
    id: 2,
    stat: "SEO-Ready",
    label:
      "Websites built with search-friendly structure, technical SEO fundamentals, and crawlability in mind.",
  },
  {
    id: 3,
    stat: "Performance-First",
    label:
      "Responsive website experiences designed around loading performance, usability, and conversion goals.",
  },
  {
    id: 4,
    stat: "End-to-End",
    label:
      "A connected process covering project discovery, design, development, testing, and launch.",
  },
];

export default function S9({ statsData = STATS }) {
  return (
    <section className="w-full bg-[var(--bg-dark)] font-inter-tight text-[var(--text-light)] py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 overflow-hidden relative">
      {/* Optional Theme Radial Background Glow */}
      <div className="absolute inset-0 theme-hero-radial pointer-events-none" />

      <div className="mx-auto w-full max-w-[1340px] relative z-10">
        
        {/* Section Header / Value Proposition (Centered) */}
        <div className="mb-14 sm:mb-20 max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest font-semibold text-[var(--color-secondary)] block mb-3">
            Why Businesses Choose Marketing Potter
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-light)] leading-[1.15]">
            Built for performance,{" "}
            <em className="font-instrument-serif italic font-normal text-[var(--color-secondary)]">
              designed for growth.
            </em>
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-light)]/70 max-w-2xl mx-auto">
            We combine website development, technical SEO, and conversion-focused
            design to help businesses build a stronger digital presence. From
            strategy to launch, every decision is guided by your business goals,
            customer experience, and long-term growth.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-10 sm:gap-y-16">
          {statsData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-start justify-between border-b border-white/15 pb-8 sm:pb-10 group gap-4"
            >
              {/* Big Serif Stat Callout */}
              <span className="font-instrument-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[var(--color-secondary)] tracking-tight leading-none shrink-0">
                {item.stat}
              </span>

              {/* Stat Description Label */}
              <p className="text-[var(--text-light)]/70 text-sm sm:text-base lg:text-lg font-normal leading-relaxed group-hover:text-[var(--text-light)] transition-colors">
                {item.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}