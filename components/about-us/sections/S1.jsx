"use client";

import PopupButton from "@/components/modal/PopupButton";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiTrendingUp,
  FiShield,
  FiAward,
  FiLayers,
} from "react-icons/fi";

export default function S1() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden theme-bg-dark text-white px-5 py-16 font-inter-tight sm:px-8 lg:px-12 lg:py-24">
      {/* -------------------------------------------------------------------------------- */}
      {/* DARK THEME AURA & SUBTLE GRID                                                    */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="pointer-events-none absolute -left-[10%] -top-[15%] h-[500px] w-[500px] rounded-full bg-[#ad459e]/20 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-[15%] -right-[10%] h-[550px] w-[550px] rounded-full bg-[#fa9756]/15 blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* 1366px CONTAINER WRAPPER */}
      <div className="relative z-10 mx-auto w-full mp-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ---------------------------------------------------------------------------- */}
          {/* LEFT COLUMN: COPY, CTAs & CLEAN VALUE PILLARS                              */}
          {/* ---------------------------------------------------------------------------- */}
          <div className="flex flex-col items-start lg:col-span-6">
            {/* EYEBROW BADGE */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full theme-badge-dot" />
              <FiAward className="h-4 w-4 theme-text-secondary" />
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white/90">
                Digital Marketing Agency in Greater Noida, Delhi NCR
              </span>
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="mb-6 text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.025em] text-white sm:text-[3.3rem] lg:text-[3.75rem] xl:text-[60px]">
              Digital Marketing Agency in Greater Noida{" "}
              <em className="mt-1 block font-instrument-serif italic font-normal theme-gradient-text">
                Built to Generate Enquiries
              </em>
            </h1>

            {/* SUBTITLE */}
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              <strong className="font-semibold text-white">
                Marketing Potter
              </strong>{" "}
              is a focused digital marketing agency in Greater Noida,
              serving businesses across Noida, Delhi NCR and India. We help
              local businesses get more calls, WhatsApp chats and form
              enquiries through SEO services, Google Ads, Meta Ads and fast,
              conversion-focused websites — without inflated claims or vanity
              metrics.
            </p>

            {/* ACTION BUTTONS: Scale Your Brand -> /contact-us | Our Work -> /our-work */}
            <div className="mb-10 flex flex-wrap items-center gap-4">
              <PopupButton className="group theme-gradient-btn inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm sm:text-[15px] font-semibold text-white shadow-lg transition-all duration-300 cursor-pointer">
                <span>Scale Your Brand</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </PopupButton>

              <Link
                href="/our-work"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-8 py-4 text-sm sm:text-[15px] font-semibold text-white transition-all duration-300 hover:border-[#fa9756] hover:bg-white/10"
              >
                <FiLayers className="h-4 w-4 theme-text-secondary" />
                <span>Our Work</span>
              </Link>
            </div>

            {/* CLEAN CAPABILITY PILLARS */}
            <div className="grid w-full grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-instrument-serif text-2xl sm:text-[28px] font-normal theme-gradient-text">
                  SEO Services
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/65">
                  Landing Pages That Convert
                </p>
              </div>

              <div>
                <p className="font-instrument-serif text-2xl sm:text-[28px] font-normal theme-gradient-text">
                  Google &amp; Meta Ads
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/65">
                  Lead Generation Campaigns
                </p>
              </div>

              <div>
                <p className="font-instrument-serif text-2xl sm:text-[28px] font-normal theme-gradient-text">
                  Website Development
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/65">
                  Landing Pages That Convert
                </p>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------------------------- */}
          {/* RIGHT COLUMN: SIMPLE SQUARE IMAGE + COMPACT BADGES                            */}
          {/* ---------------------------------------------------------------------------- */}
          <div className="relative flex w-full items-center justify-center lg:col-span-6">
            <div className="relative w-full max-w-[480px]">
              {/* SIMPLE SQUARE IMAGE CONTAINER */}
              <div className="group relative aspect-square w-full overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-2.5 shadow-2xl">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async"
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                    alt="Marketing Potter team planning SEO, ads and website strategy in Greater Noida, Delhi NCR" title="About Marketing Potter — digital tech agency in Greater Noida"
                    decoding="async"
                    className="h-full w-full object-cover object-center transform-gpu [backface-visibility:hidden] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* BOTTOM INFO BAR INSIDE SQUARE FRAME WIDTH */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-3.5 backdrop-blur-md">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full theme-gradient-btn text-white">
                    <FiTrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
                      Organic Growth
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      Page 1 Google Rankings
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-3.5 backdrop-blur-md">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fa9756]/15 theme-text-secondary">
                    <FiShield className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
                      Zero Vanity Metrics
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      100% Conversion Focus
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}