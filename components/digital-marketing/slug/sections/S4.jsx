"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const DEFAULT_S4_DATA = {
  topLabel: "How we work",
  titlePrefix: "A clear, proven path to",
  titleHighlight: "better rankings",
  ctaText: "Book a Free SEO Consultation",
  ctaLink: "/contact-us",
  steps: [
    {
      number: "01",
      title: "Full SEO Audit",
      description: "We diagnose technical, content, and authority gaps first.",
    },
    {
      number: "02",
      title: "Custom Strategy",
      description: "A roadmap built around your industry and competitors.",
    },
    {
      number: "03",
      title: "Execution Across All Layers",
      description: "On-page, off-page, technical, and local SEO implemented together.",
    },
    {
      number: "04",
      title: "Ongoing Optimization",
      description: "Monthly refinement based on real ranking and traffic data.",
    },
  ],
};

export default function S4({ teamImpactData }) {
  const data = {
    ...DEFAULT_S4_DATA,
    ...teamImpactData,
    steps: teamImpactData?.steps || DEFAULT_S4_DATA.steps,
  };

  return (
    <section className="normal-text font-inter-tight relative w-full overflow-hidden bg-[#011120] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      {/* Section top strip */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#ad459e] via-[#fa9756] to-[#ad459e]" />

      {/* Ambient light */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[24rem] w-[40rem] -translate-x-1/2 rounded-full bg-[#ad459e]/15 blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* HEADING (FIXED CLIPPING & BOUNDS) */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fa9756]" />
            <span className="text-[11px] font-semibold tracking-wide text-white/80">
              {data.topLabel}
            </span>
          </div>
          <h2 className="text-[1.6rem] font-semibold leading-[1.25] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.5rem] break-words">
            {data.titlePrefix}{" "}
            <span className="inline-block pr-2 py-0.5 bg-gradient-to-r from-[#fa9756] via-[#f07fa8] to-[#ad459e] bg-clip-text font-instrument-serif font-normal italic tracking-normal text-transparent">
              {data.titleHighlight}
            </span>
          </h2>
        </div>

        {/* STEPS: each card has a top border strip */}
        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {data.steps?.map((step, idx) => (
            <li
              key={idx}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.06] sm:p-7"
            >
              {/* Top border strip */}
              <span className="absolute inset-x-0 top-0 h-[3px] bg-white/10" />
              <span className="absolute left-0 top-0 h-[3px] w-1/3 bg-gradient-to-r from-[#ad459e] to-[#fa9756] transition-all duration-500 group-hover:w-full" />

              <span className="mb-8 font-instrument-serif text-4xl italic leading-none text-white/25 transition-colors duration-300 group-hover:text-[#fa9756] sm:text-5xl">
                {step.number}
              </span>

              <h3 className="mb-2 text-base font-semibold leading-snug text-white sm:text-lg">
                {step.title}
              </h3>
              <p className="text-[13px] leading-[1.65] text-white/60 sm:text-sm">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* CTA */}
        {data.ctaText && (
          <div className="mt-12 flex justify-center sm:mt-14">
            <Link
              href={data.ctaLink || "/contact-us"}
              className="theme-gradient-btn group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-lg shadow-[#ad459e]/30 transition-all hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#011120] sm:w-auto"
            >
              <span>{data.ctaText.replace(/\s*→\s*$/, "")}</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}