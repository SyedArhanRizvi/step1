"use client";

import React from "react";
import Link from "next/link";
import {
  FiCheckCircle,
  FiXCircle,
  FiGlobe,
  FiPenTool,
  FiBarChart2,
  FiArrowUpRight,
} from "react-icons/fi";

const STRATEGY_NODE = {
  id: "01",
  title: "Strategy Before Ad Spend",
  tag: "STRATEGIC FOUNDATION",
  growthTag: "DIFFERENTIATOR · 01",
  shortDesc:
    "Thorough market & audience research before investing a single rupee in ads.",
  fullDesc:
    "Every successful campaign starts with understanding the business, audience, and market. We research customer behaviour, identify high-potential audiences, and build campaign strategies around your goals before investing in advertising.",
  traditional:
    "Launches paid ads immediately without deep audience research or clear target positioning.",
  rmwApproach:
    "Conducts audience mapping and strategic alignment before spending any budget.",
  icon: FiGlobe,
};

const CREATIVE_NODE = {
  id: "02",
  title: "Creative That Drives Action",
  tag: "CONVERSION-FIRST",
  growthTag: "DIFFERENTIATOR · 02",
  shortDesc:
    "Persuasive ad copy, creatives, and landing pages designed to convert.",
  fullDesc:
    "The right message can make the difference between being noticed and being chosen. We develop persuasive ad creatives, relevant messaging, and conversion-focused landing experiences that encourage people to take the next step.",
  traditional:
    "Focuses on generic visuals and surface polish disconnected from user intent.",
  rmwApproach:
    "Pairs high-converting ad copy with tailored landing pages built specifically for action.",
  icon: FiPenTool,
};

const ROI_NODE = {
  id: "03",
  title: "Performance You Can Measure",
  tag: "DATA-DRIVEN ROI",
  growthTag: "DIFFERENTIATOR · 03",
  shortDesc: "Track real enquiries, leads, and revenue beyond vanity clicks.",
  fullDesc:
    "We look beyond impressions and clicks to understand what drives enquiries, leads, and sales. With conversion tracking, campaign analysis, and continuous optimisation, we help make your marketing decisions more informed and accountable.",
  traditional:
    "Reports on vanity metrics like impressions and click-through rates with zero revenue clarity.",
  rmwApproach:
    "Implements full conversion tracking and continuous optimization tied directly to revenue.",
  icon: FiBarChart2,
};

function DifferentiatorCard({
  node,
  className = "",
}) {
  const Icon = node.icon;

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border border-[#011120]/10 bg-white/90 p-5 sm:p-6 lg:p-7 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ad459e]/30 hover:shadow-md ${className}`}
    >
      {/* Top row: icon + tag */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#011120]/8">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#011120] text-[#fa9756] transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="rounded-full border border-[#ad459e]/20 bg-[#ad459e]/[0.06] px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider text-[#ad459e] text-right">
          {node.tag}
        </span>
      </div>

      {/* Title & description block */}
      <div className="mt-4 flex-1 flex flex-col">
        <p className="text-[10px] font-mono font-bold tracking-widest text-[#fa9756] uppercase">
          {node.growthTag}
        </p>
        <h3 className="mt-1 text-lg sm:text-xl font-bold leading-snug tracking-[-0.015em] text-[#011120]">
          {node.title}
        </h3>
        <p className="mt-2.5 text-sm font-semibold leading-snug text-[#011120]/90">
          {node.shortDesc}
        </p>
        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#495464] font-normal">
          {node.fullDesc}
        </p>
      </div>

      {/* Comparison Stacked at Bottom */}
      <div className="mt-6 pt-4 border-t border-[#011120]/8 space-y-2.5">
        <div className="rounded-xl border border-red-200/90 bg-red-50/70 p-3.5">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider text-red-600 uppercase mb-1">
            <FiXCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Traditional Agency</span>
          </div>
          <p className="text-xs leading-relaxed text-[#495464] font-normal">
            {node.traditional}
          </p>
        </div>

        <div className="rounded-xl border border-[#ad459e]/25 bg-gradient-to-br from-[#ad459e]/[0.06] to-[#fa9756]/[0.06] p-3.5">
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider text-[#ad459e] uppercase mb-1">
            <FiCheckCircle
              className="h-3.5 w-3.5 shrink-0 text-[#fa9756]"
              aria-hidden="true"
            />
            <span>Marketing Potter Approach</span>
          </div>
          <p className="text-xs sm:text-[13px] font-semibold leading-relaxed text-[#011120]">
            {node.rmwApproach}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function S5() {
  return (
    <section
      aria-labelledby="s5-heading"
      className="theme-bg-light border-b border-[#011120]/10 text-[#011120] relative w-full overflow-x-clip pb-14 sm:pb-20 lg:pb-24 px-5 sm:px-8 lg:px-12 font-inter-tight"
    >
      {/* Subtle ambient glow aligned with theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ad459e]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#fa9756]/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        {/* ───────── TOP ROW: LEFT HEADING + RIGHT PARAGRAPH ───────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-10 sm:pb-12 lg:pb-14 border-b border-[#011120]/10">
          {/* Left: label + headline */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#011120]/10 bg-white/80 px-3.5 py-1.5 backdrop-blur-xs">
              <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#011120]/70">
                WHY MARKETING POTTER IS DIFFERENT
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#fa9756]"
              />
              <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#ad459e]">
                STRATEGY · CREATIVITY · TECH
              </span>
            </div>

            <h2
              id="s5-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-[-0.025em] font-bold text-[#011120]"
            >
              A Digital Marketing Agency{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text block text-[2.1rem] sm:text-[2.75rem] lg:text-[3.25rem] leading-[1.12] mt-1">
                Focused on More Than Just Clicks
              </span>
            </h2>
          </div>

          {/* Right: paragraph */}
          <div className="lg:col-span-6 lg:pt-1">
            <p className="text-sm sm:text-base leading-[1.75] text-[#495464] font-normal">
              As a tech based digital marketing agency in Delhi NCR serving
              businesses across India, Marketing Potter brings strategy,
              creativity, and technology together to support measurable
              business growth. We don&apos;t treat campaigns as isolated
              advertising activities. We connect audience research, compelling
              creatives, conversion-focused landing pages, and performance
              tracking to build campaigns around real business objectives.
              Whether you&apos;re comparing digital marketing agencies or looking
              for a digital marketing company that understands both marketing
              and engineering, our approach focuses on turning opportunities
              into meaningful results.
            </p>
          </div>
        </div>

        {/* ───────── 4-COLUMN BENTO GRID (50/50 PER ROW ON DESKTOP) ───────── */}
        <div className="mt-10 sm:mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {/* Row 1, Left 50%: Strategic Foundation */}
          <DifferentiatorCard node={STRATEGY_NODE} className="lg:col-span-2" />

          {/* Row 1, Right 50%: Conversion-First */}
          <DifferentiatorCard node={CREATIVE_NODE} className="lg:col-span-2" />

          {/* Row 2, Left 50%: Data-Driven ROI */}
          <DifferentiatorCard node={ROI_NODE} className="lg:col-span-2" />

          {/* Row 2, Right 50%: Leadership Quote + CTA */}
          <div className="lg:col-span-2 flex h-full flex-col justify-between rounded-2xl border border-[#011120]/10 bg-white/95 p-6 sm:p-7 lg:p-8 shadow-2xs">
            <blockquote className="space-y-5 my-auto">
              <span className="inline-block rounded-full border border-[#ad459e]/20 bg-[#ad459e]/[0.06] px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#ad459e]">
                LEADERSHIP PERSPECTIVE
              </span>

              <p className="font-instrument-serif italic text-xl sm:text-2xl lg:text-[1.75rem] leading-snug text-[#011120]">
                &ldquo;We don&apos;t just build and deliver campaigns. We
                strategise, build, and scale digital systems designed to
                support measurable business growth.&rdquo;
              </p>

              <footer className="flex items-center gap-3 pt-4 border-t border-[#011120]/8">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full theme-gradient-btn text-xs font-bold text-white font-mono">
                  MP
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold leading-tight text-[#011120] truncate">
                    CEO, Marketing Potter
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#495464] leading-tight mt-0.5 truncate">
                    A Message from Leadership
                  </p>
                </div>
              </footer>
            </blockquote>

            <div className="mt-6 pt-5 border-t border-[#011120]/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#495464] max-w-xs">
                Ready to build a performance system tailored to your business goals?
              </p>

              <Link
                href="/contact-us"
                className="group inline-flex w-full sm:w-auto shrink-0 items-center justify-between sm:justify-center gap-3 rounded-full bg-[#011120] py-2 pl-5 pr-2 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:bg-[#ad459e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011120]"
              >
                <span>Start a Strategy Call</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#011120] transition-colors duration-300 group-hover:bg-[#fa9756] group-hover:text-white">
                  <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}