"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiTrendingUp,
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
    <section className="relative w-full background-color2 font-inter-tight border-t border-[#0a211f]/10 py-16 sm:py-24 md:py-32 overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] px-5 sm:px-8 md:px-12">
        
        {/* Section Header */}
        <div className="flex max-w-3xl flex-col gap-4 mb-16 md:mb-24">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0a211f]/20 px-3.5 py-1.5 text-[12.5px] uppercase tracking-[0.14em] normal-text font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0a211f]" />
            Growth & Digital Marketing
          </span>

          <h2 className="text-[2.4rem] normal-text leading-[1.05] font-inter-tight sm:text-[3.2rem] lg:text-[4rem]">
            Data-backed campaigns,{" "}
            <em className="font-instrument-serif italic font-normal">
              unrivaled SERP authority
            </em>
          </h2>

          <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 max-w-2xl leading-relaxed">
            From dominating top-page Google rankings to engineering high-ROAS Meta and Google ad funnels, see how <strong className="font-semibold">Marketing Potter</strong> drive measurable revenue growth.
          </p>
        </div>

        {/* -------------------------------------------------------------------------------- */}
        {/* BLOCK 1: SEO WORK & KEYWORD RANKING PROOF (HB121 Solicitors Case Study) */}
        {/* -------------------------------------------------------------------------------- */}
        <div className="w-full rounded-3xl border border-[#0a211f]/15 bg-[#0a211f]/5 p-6 sm:p-10 md:p-14 mb-16 md:mb-24 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Client & SEO Context */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-full bg-[#0a211f] text-white">
                  <FiSearch className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                  SEO Case Study
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-[#0a211f]/60 font-mono">
                  Client Proven Results
                </p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl normal-text font-semibold">
                  HB121 Solicitors
                </h3>
              </div>

              <p className="normal-text font-inter-tight text-base opacity-80 leading-relaxed">
                Through comprehensive technical audits, high-intent local keyword mapping, and targeted link-building strategies, we secured top Page 1 Google rankings across high-competition legal search queries.
              </p>

              <div className="flex flex-col gap-2.5 pt-2">
                <div className="flex items-center gap-2.5">
                  <FiCheckCircle className="text-[#0a211f] w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium normal-text">Top 3 Rank Dominance across key target regions</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FiCheckCircle className="text-[#0a211f] w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium normal-text">Substantial increase in organic high-intent lead flow</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/services/marketing/seo"
                  className="inline-flex items-center gap-2 text-[15px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75 transition-opacity group"
                >
                  Explore Our SEO Strategies
                  <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Live Data Table Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#0a211f]/20 bg-[#0a211f] text-white p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-lg text-white">
                      Google Organic Performance
                    </h4>
                    <p className="text-xs text-white/60">
                      Live Target Keyword Rankings
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-[#c9f06a] text-[#183319] text-xs font-bold rounded-full">
                    PAGE 1 DOMINANCE
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {SEO_RANKINGS.map((item, index) => (
                    <div
                      key={index}
                      className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <span className="text-white/80 font-inter-tight truncate">
                        {item.keyword}
                      </span>
                      <span className="font-mono font-bold text-[#c9f06a] px-2 py-0.5 rounded bg-white/5 border border-white/10 shrink-0">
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
        {/* BLOCK 2: META ADS & GOOGLE ADS SHOWCASE */}
        {/* -------------------------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* META ADS CARD */}
          <div className="rounded-3xl border border-[#0a211f]/15 bg-white/60 p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-full bg-[#0a211f] text-white">
                  <FiTarget className="w-5 h-5" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f] bg-[#0a211f]/5 px-3 py-1 rounded-full border border-[#0a211f]/10">
                  Paid Social
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl normal-text font-semibold">
                Meta Ads Performance Marketing
              </h3>

              <p className="normal-text font-inter-tight text-base opacity-80 leading-relaxed">
                We design dynamic visual creatives, test micro-audiences, and scale Facebook & Instagram ad campaigns focused entirely on lowering Cost-Per-Acquisition (CPA) and maximizing ROAS.
              </p>

              <div className="grid grid-cols-2 gap-4 my-2">
                <div className="p-4 rounded-2xl bg-[#0a211f]/5 border border-[#0a211f]/10">
                  <p className="text-2xl sm:text-3xl font-bold normal-text">4.8x</p>
                  <p className="text-xs opacity-75 mt-1 font-medium">Average Campaign ROAS</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#0a211f]/5 border border-[#0a211f]/10">
                  <p className="text-2xl sm:text-3xl font-bold normal-text">-35%</p>
                  <p className="text-xs opacity-75 mt-1 font-medium">CPA Reduction</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/services/marketing/meta-ads"
                className="highlight-button-styling inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Scale Meta Ads Funnel
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* GOOGLE ADS CARD */}
          <div className="rounded-3xl border border-[#0a211f]/15 bg-white/60 p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-full bg-[#0a211f] text-white">
                  <FiBarChart2 className="w-5 h-5" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f] bg-[#0a211f]/5 px-3 py-1 rounded-full border border-[#0a211f]/10">
                  Paid Search
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl normal-text font-semibold">
                Google Search & PPC Campaigns
              </h3>

              <p className="normal-text font-inter-tight text-base opacity-80 leading-relaxed">
                Capture high-intent buyers at the exact moment they search for your solutions. We build granular negative keyword lists, optimized bidding strategies, and seamless landing page funnels.
              </p>

              <div className="grid grid-cols-2 gap-4 my-2">
                <div className="p-4 rounded-2xl bg-[#0a211f]/5 border border-[#0a211f]/10">
                  <p className="text-2xl sm:text-3xl font-bold normal-text">98%</p>
                  <p className="text-xs opacity-75 mt-1 font-medium">Impression Share</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#0a211f]/5 border border-[#0a211f]/10">
                  <p className="text-2xl sm:text-3xl font-bold normal-text">3.2x</p>
                  <p className="text-xs opacity-75 mt-1 font-medium">Higher Lead Quality</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/services/marketing/google-ads"
                className="highlight-button-styling inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Launch Google PPC Campaign
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}