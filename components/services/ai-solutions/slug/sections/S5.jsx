"use client";

import React from "react";

const DEFAULT_DELIVERED_METRICS = [
  {
    label:
      "Startups, enterprise & high-growth brands trust Marketing Potter to deliver pixel-perfect digital systems.",
    value: "400+",
    linkText: "",
    linkHref: "#",
  },
  {
    label:
      "AI-powered custom platforms, web applications & micro-services delivered with ~35% higher efficiency.",
    value: "12k+",
    linkText: "",
    linkHref: "#",
  },
  {
    label:
      "Clients achieve an average 3-year ROI of 94% on custom digital transformations.",
    value: "94%",
    linkText: "Read execution case study ↗",
    linkHref: "#",
  },
  {
    label:
      "Enterprise brands realize a complete payback period on technical engagements.",
    value: "6 months",
    linkText: "Download architecture whitepaper ↗",
    linkHref: "#",
  },
];

export default function S5({
  badgeLabel = "[ 01 // QUANTIFIABLE PERFORMANCE ]",
  titlePrefix = "The best return on",
  titleItalic = "your investment",
  subtitle = "Data-backed execution metrics delivered across global enterprise systems and high-growth brands.",
  deliveredMetrics = DEFAULT_DELIVERED_METRICS,
}) {
  const metricsToRender =
    deliveredMetrics && deliveredMetrics.length > 0
      ? deliveredMetrics
      : DEFAULT_DELIVERED_METRICS;

  return (
    <section className="w-full background-color2 font-inter-tight text-[#091e1c] py-20 sm:py-28 lg:py-36 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="mx-auto w-full max-w-[1360px]">
        <div className="space-y-16">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0a211f]/15 pb-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#0a211f]/60 block">
                {badgeLabel}
              </span>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#091e1c] leading-[1.05]">
                {titlePrefix}{" "}
                <em className="font-instrument-serif italic font-normal text-[#0a211f]">
                  {titleItalic}
                </em>
              </h2>
            </div>
            {subtitle && (
              <p className="text-[#0a211f]/70 text-sm sm:text-base font-light max-w-md">
                {subtitle}
              </p>
            )}
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-12">
            {metricsToRender.map((item, index) => (
              <div
                key={index}
                className="group relative flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-6 pb-10 border-b border-[#0a211f]/15 hover:border-[#0a211f] transition-colors duration-500"
              >
                <div className="order-2 sm:order-1 sm:max-w-[280px] space-y-3">
                  <p className="text-sm sm:text-base text-[#0a211f]/75 font-light leading-relaxed">
                    {item.label}
                  </p>
                  {item.linkText && (
                    <a
                      href={item.linkHref || "#"}
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#091e1c] underline underline-offset-4 hover:text-emerald-800 transition-colors"
                    >
                      <span>{item.linkText}</span>
                    </a>
                  )}
                </div>

                <div className="order-1 sm:order-2 text-6xl sm:text-7xl lg:text-8xl font-light font-instrument-serif text-[#091e1c] tracking-tight shrink-0 group-hover:scale-105 transition-transform duration-500">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}