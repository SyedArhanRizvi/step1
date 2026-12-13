"use client";

import React from "react";
import { FiLayers, FiZap, FiBarChart2, FiMapPin } from "react-icons/fi";

const FEATURES = [
  {
    id: "01",
    icon: FiLayers,
    title: "One Integrated Team",
    description:
      "As a full-service Digital Marketing Agency in Noida and Delhi NCR, we handle SEO, ads, web, content, and branding all under one roof. No finger-pointing between agencies.",
    highlight: "Zero Friction Execution",
  },
  {
    id: "02",
    icon: FiZap,
    title: "No Recycled Strategies",
    description:
      "Unlike other Advertising Agencies in Noida, every plan we build is scratch-made around your specific business goals, never copy-pasted.",
    highlight: "100% Custom Tailored",
  },
  {
    id: "03",
    icon: FiBarChart2,
    title: "Transparent Reporting",
    description:
      "As an honest Online Advertising Agency, you get clear monthly reports with numbers that actually mean something. No jargon. No inflated vanity metrics.",
    highlight: "Real Revenue Metrics",
  },
  {
    id: "04",
    icon: FiMapPin,
    title: "Local Expertise",
    description:
      "Being a trusted SEO Agency in Noida, we have deep knowledge of the Noida, Delhi, and NCR market with scalable thinking for national growth.",
    highlight: "Deep NCR Market Insights",
  },
];

export default function S5() {
  return (
    <section className="relative w-full background-color2 theme-text-dark font-inter-tight pt-16 sm:pt-20 lg:pt-28 px-5 sm:px-8 lg:px-12 border-t border-[#011120]/10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px]">
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] theme-text-muted">
              WHY CHOOSE US
            </span>
            <div className="h-[1px] w-12 bg-[#011120]/20" />
          </div>

          <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] leading-[1.06] tracking-[-0.03em] font-semibold theme-text-dark">
            Why Businesses Across Noida &amp; Delhi NCR Choose{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              Marketing Potter
            </em>
          </h2>
        </div>

        {/* SIMPLE 2x2 CARDS GRID (2 ROWS x 2 COLUMNS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {FEATURES.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-[#011120]/12 bg-white/85 p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ad459e]/45 hover:shadow-lg"
              >
                <div>
                  {/* TOP ROW: ICON + NUMBER + HIGHLIGHT TAG */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl theme-bg-dark theme-text-secondary transition-transform duration-300 group-hover:scale-105">
                        <IconComponent className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-sm font-bold theme-text-muted">
                        {item.id}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#ad459e]/20 bg-[#ad459e]/[0.06] px-3 py-1 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider theme-text-primary">
                      {item.highlight}
                    </span>
                  </div>

                  {/* CARD TITLE & DESCRIPTION */}
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight theme-text-dark mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed theme-text-muted">
                    {item.description}
                  </p>
                </div>

                {/* BOTTOM ACCENT BAR */}
                <div className="mt-6 h-[2px] w-12 rounded-full theme-gradient-btn transition-all duration-300 group-hover:w-24" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}