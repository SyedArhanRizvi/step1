"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiUsers, FiBookOpen } from "react-icons/fi";

const INDUSTRIES = [
  "Real Estate",
  "Retail & D2C",
  "Healthcare",
  "Education",
  "SaaS & Tech",
  "B2B Services",
];

export default function S2() {
  return (
    <section className="relative w-full background-color2 theme-text-dark font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#011120]/10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px]">
        {/* MAIN 2-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: EDITORIAL CONTENT & LINKS */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* SUB-HEADER & HORIZONTAL LINE */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.2em] theme-text-muted font-mono">
                WHO WE ARE
              </span>
              <div className="h-[1px] flex-1 bg-[#011120]/15" />
            </div>

            {/* MAIN DISPLAY HEADLINE WITH MIXED TYPOGRAPHY */}
            <h2 className="text-[2.5rem] sm:text-[3.5rem] lg:text-[4rem] leading-[1.04] tracking-[-0.03em] font-semibold mb-6 theme-text-dark">
              Tailored growth engines,{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                built under one roof.
              </em>
            </h2>

            {/* PRIMARY VALUE PROPOSITION */}
            <p className="text-lg sm:text-xl font-medium leading-relaxed theme-text-dark mb-6 max-w-xl">
              Marketing Potter is a full-service Digital Marketing Agency in
              Noida and across Delhi NCR, based in Greater Noida, Delhi NCR.
            </p>

            {/* DETAILED BODY COPY */}
            <p className="text-sm sm:text-base leading-relaxed theme-text-muted mb-8 max-w-xl">
              Marketing Potter is founder-led, with SEO experts, paid media specialists, web developers and copywriters brought in as freelancers when a project needs them. We
              work with high-growth startups and established brands across real
              estate, retail, healthcare, education, and beyond—engineering
              strategies built strictly for your business, never copy-pasted from
              a template.
            </p>

            {/* INDUSTRY COVERAGE TAGS */}
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest theme-text-muted mb-3">
                Industries We Scale
              </p>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((industry, index) => (
                  <span
                    key={index}
                    className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#011120]/15 bg-white/75 theme-text-dark"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            {/* ACTION BUTTONS & INTERLINKINGS */}
            <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-[#011120]/10">
              <Link
                href="/customer-stories"
                className="theme-gradient-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 shadow-sm group"
              >
                <span>View Case Studies</span>
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-sm font-semibold theme-text-dark hover:text-[var(--color-primary)] underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors"
              >
                <FiBookOpen className="w-4 h-4 text-[var(--color-primary)]" />
                <span>Read Agency Insights &amp; Blogs</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: HIGH-IMPACT BILLBOARD SHOWCASE */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#011120]/15 shadow-2xl group">
              {/* MAIN SHOWCASE IMAGE */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200"
                alt="Marketing Potter Office Strategy Showcase"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* OVERLAY BADGE (FLOATING CARD) */}
              <div className="absolute bottom-6 left-6 right-6 theme-bg-dark text-white backdrop-blur-md p-5 rounded-2xl border border-white/15 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest theme-text-secondary">
                    SURROUNDING NCR REGION
                  </p>
                  <p className="text-sm sm:text-base font-bold mt-0.5 text-white">
                    Greater Noida, Delhi NCR
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white">
                  <FiUsers className="w-3.5 h-3.5 theme-text-secondary" />
                  Founder-led
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}