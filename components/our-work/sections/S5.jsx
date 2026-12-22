"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiSearch,
  FiTarget,
  FiBarChart2,
  FiCheckCircle,
} from "react-icons/fi";

const SEO_RANKINGS = [
  { keyword: "Conveyancing Solicitor in Stourport-on-Severn", rank: "#2" },
  { keyword: "conveyancing solicitors Kidderminster", rank: "#2" },
  { keyword: "property solicitors in kidderminster", rank: "#3" },
  { keyword: "Property solicitors in Stourport-on-severn", rank: "#3" },
  { keyword: "legal conveyancing in Kidderminster", rank: "#3" },
  { keyword: "commercial property solicitor in Kidderminster", rank: "#4" },
  { keyword: "best conveyancing in Kidderminster", rank: "#4" },
  { keyword: "wills and probate solicitors in kidderminster", rank: "#5" },
  { keyword: "wills and probate solicitors wolverhampton", rank: "#7" },
  { keyword: "property solicitors in Wolverhampton", rank: "#7" },
];

export default function S5() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark font-inter-tight border-t border-[#011120]/10 py-16 sm:py-24 md:py-32">
      {/* Subtle Theme Radial Glow */}
      <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

      <div className="relative z-10 mx-auto w-full max-w-[1366px] ">
        {/* Section Header */}
        <div className="mb-14 flex max-w-3xl flex-col gap-4 sm:mb-16 md:mb-24">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ad459e]/25 bg-white/75 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
            <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
            Growth &amp; Digital Marketing
          </span>

          <h2 className="text-[2.1rem] leading-[1.06] font-semibold tracking-tight theme-text-dark sm:text-[2.9rem] lg:text-[3.6rem] xl:text-[60px]">
            SEO and paid-media campaigns,{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              reported in plain language
            </em>
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
            From dominating top-page Google rankings to engineering high-ROAS
            Meta and Google ad funnels, see how{" "}
            <strong className="font-semibold theme-text-dark">
              Marketing Potter
            </strong>{" "}
            drives measurable revenue growth.
          </p>
        </div>

        {/* -------------------------------------------------------------------------------- */}
        {/* BLOCK 1: SEO WORK & KEYWORD RANKING PROOF (HB121 Solicitors Case Study)          */}
        {/* -------------------------------------------------------------------------------- */}
        <div className="mb-14 w-full rounded-3xl border border-[#011120]/10 bg-white/70 p-6 shadow-sm sm:mb-16 sm:p-10 md:mb-24 md:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Client & SEO Context */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                  <FiSearch className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                  SEO Case Study
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-widest theme-text-primary font-semibold">
                  Client Proven Results
                </p>
                <h3 className="text-2xl font-semibold tracking-tight theme-text-dark sm:text-3xl md:text-4xl">
                  HB121 Solicitors
                </h3>
              </div>

              <p className="text-sm leading-relaxed theme-text-muted sm:text-base">
                Through comprehensive technical audits, high-intent local
                keyword mapping, and targeted link-building strategies, we
                secured top Page 1 Google rankings across high-competition legal
                search queries.
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <div className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <span className="text-sm font-medium theme-text-dark">
                    Top 3 Rank Dominance across key target regions
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <span className="text-sm font-medium theme-text-dark">
                    Substantial increase in organic high-intent lead flow
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/digital-marketing/seo-services"
                  className="group inline-flex items-center gap-2 text-[15px] font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
                >
                  <span>Explore Our SEO Strategies</span>
                  <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Live Data Table Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border theme-border-accent theme-bg-dark p-5 text-white shadow-2xl sm:p-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h4 className="text-base font-semibold text-white sm:text-lg">
                      Google Organic Performance
                    </h4>
                    <p className="text-xs theme-text-muted2">
                      Live Target Keyword Rankings
                    </p>
                  </div>
                  <span className="rounded-full theme-gradient-btn px-3 py-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white">
                    PAGE 1 DOMINANCE
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {SEO_RANKINGS.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between gap-4 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="truncate text-white/85">
                        {item.keyword}
                      </span>
                      <span className="shrink-0 rounded-md border border-[#fa9756]/30 bg-[#fa9756]/10 px-2.5 py-0.5 font-mono text-xs font-bold theme-text-secondary">
                        Rank {item.rank}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------------------------- */}
        {/* BLOCK 2: META ADS & GOOGLE ADS SHOWCASE                                          */}
        {/* -------------------------------------------------------------------------------- */}
        <div className="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-2">
          {/* META ADS CARD */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#011120]/10 bg-white/80 p-7 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#ad459e]/40 hover:shadow-lg sm:p-10">
            <div className="flex flex-col gap-5 sm:gap-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                  <FiTarget className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-[#ad459e]/25 bg-[#ad459e]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider theme-text-primary">
                  Paid Social
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight theme-text-dark sm:text-3xl">
                Meta Ads Performance Marketing
              </h3>

              <p className="text-sm leading-relaxed theme-text-muted sm:text-base">
                We design dynamic visual creatives, test micro-audiences, and
                scale Facebook &amp; Instagram ad campaigns focused entirely on
                lowering Cost-Per-Acquisition (CPA) and maximizing ROAS.
              </p>

              <div className="my-2 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#011120]/10 bg-[#F7F9F2] p-4">
                  <p className="text-2xl font-bold theme-gradient-text sm:text-3xl">
                    4.8x
                  </p>
                  <p className="mt-1 text-xs font-medium theme-text-muted">
                    Average Campaign ROAS
                  </p>
                </div>
                <div className="rounded-2xl border border-[#011120]/10 bg-[#F7F9F2] p-4">
                  <p className="text-2xl font-bold theme-gradient-text sm:text-3xl">
                    -35%
                  </p>
                  <p className="mt-1 text-xs font-medium theme-text-muted">
                    CPA Reduction
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/digital-marketing/meta-ads-agency"
                className="group theme-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Scale Meta Ads Funnel</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* GOOGLE ADS CARD */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#011120]/10 bg-white/80 p-7 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#ad459e]/40 hover:shadow-lg sm:p-10">
            <div className="flex flex-col gap-5 sm:gap-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                  <FiBarChart2 className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-[#fa9756]/35 bg-[#fa9756]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider theme-text-dark">
                  Paid Search
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight theme-text-dark sm:text-3xl">
                Google Search &amp; PPC Campaigns
              </h3>

              <p className="text-sm leading-relaxed theme-text-muted sm:text-base">
                Capture high-intent buyers at the exact moment they search for
                your solutions. We build granular negative keyword lists,
                optimized bidding strategies, and seamless landing page funnels.
              </p>

              <div className="my-2 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#011120]/10 bg-[#F7F9F2] p-4">
                  <p className="text-2xl font-bold theme-gradient-text sm:text-3xl">
                    98%
                  </p>
                  <p className="mt-1 text-xs font-medium theme-text-muted">
                    Impression Share
                  </p>
                </div>
                <div className="rounded-2xl border border-[#011120]/10 bg-[#F7F9F2] p-4">
                  <p className="text-2xl font-bold theme-gradient-text sm:text-3xl">
                    3.2x
                  </p>
                  <p className="mt-1 text-xs font-medium theme-text-muted">
                    Higher Lead Quality
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/digital-marketing/google-ads-services"
                className="group theme-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Launch Google PPC Campaign</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}