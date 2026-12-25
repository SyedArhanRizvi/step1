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
    // Side padding .mp-container se aata hai
    <section className="relative w-full border border-[#c1c1c16e] overflow-hidden theme-bg-light theme-text-dark py-12 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

      <div className="mp-container relative z-10">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14 lg:mb-16">
          <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.16em] theme-text-primary sm:text-xs">
            Why Businesses Choose Marketing Potter
          </span>

          <h2 className="text-balance theme-text-dark">
            Built for performance,{" "}
            <em className="font-instrument-serif italic theme-gradient-text">
              designed for growth.
            </em>
          </h2>

          <p className="mt-4 text-base theme-text-muted sm:mt-5 sm:text-lg">
            We combine website development, technical SEO, and
            conversion-focused design to help businesses build a stronger
            digital presence. From strategy to launch, every decision is guided
            by your business goals, customer experience, and long-term growth.
          </p>
        </div>

        {/* Mobile: 1 column, tablet aur desktop: 2x2 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {statsData.map((item) => (
            <div
              key={item.id}
              className="group flex min-w-0 flex-col gap-3 rounded-3xl border theme-border-accent bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:p-9"
            >
              <span className="h-1 w-10 rounded-full bg-[image:var(--gradient-primary)] transition-all duration-300 group-hover:w-20" />

              <span className="font-instrument-serif theme-gradient-text self-start text-[clamp(2rem,5vw,3.75rem)] leading-none">
                {item.stat}
              </span>

              <p className="text-base theme-text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}