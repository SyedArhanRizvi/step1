"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiZap,
  FiTrendingUp,
  FiTarget,
  FiShield,
  FiAward,
  FiPlay,
} from "react-icons/fi";

export default function S1() {
  return (
    <section className="background-color2 normal-text relative min-h-screen w-full overflow-hidden px-5 sm:px-8 lg:px-12 py-16 lg:py-24 font-inter-tight flex items-center">
      
      {/* -------------------------------------------------------------------------------- */}
      {/* BACKGROUND GRAPHIC ACCENTS & AURAS */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="absolute top-[-15%] left-[-10%] w-[550px] h-[550px] rounded-full bg-[#e3a92b]/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#0a211f]/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] right-[30%] w-[250px] h-[250px] rounded-full bg-[#c9f06a]/20 blur-[90px] pointer-events-none" />

      {/* BACKGROUND SUBTLE GRID PATTERN */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0a211f 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* 1400px CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px] relative z-10">
        
        {/* HERO MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ---------------------------------------------------------------------------- */}
          {/* LEFT COLUMN: HIGH-IMPACT ATTRACTIVE COPY & CTAs */}
          {/* ---------------------------------------------------------------------------- */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* BADGE 1: NOIDA HQ AGENCY */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#0a211f]/15 shadow-sm mb-6 transition-transform hover:scale-105">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#e3a92b] animate-ping" />
              <FiAward className="text-[#0a211f] h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono text-[#0a211f]">
                Noida’s Premier Growth & Performance Agency
              </span>
            </div>

            {/* MAIN HEADLINE */}
            <h1 className="text-[2.8rem] xs:text-[3.6rem] sm:text-[4.4rem] xl:text-[5rem] leading-[0.98] tracking-[-0.03em] font-bold mb-6 text-[#0a211f]">
              We Cut The Noise.{" "}
              <span className="block font-instrument-serif italic font-normal text-[#e3a92b] mt-1">
                We Engineer Revenue
              </span>
              <span className="block font-instrument-serif italic font-normal text-[#0a211f]">
                That Scalably Grows.
              </span>
            </h1>

            {/* ATTRACTIVE SUBTITLE */}
            <p className="text-base sm:text-lg leading-relaxed text-[#0a211f]/80 font-normal mb-8 max-w-xl">
              Welcome to <strong className="font-semibold text-[#0a211f]">Marketing Potter</strong>. We replace bloated agency fluff, vanity metrics, and empty promises with precision-targeted Meta Ads, top-page Google rankings, and high-converting performance designs.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="/contact-us"
                className="highlight-button-styling px-8 py-4 font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2.5 group rounded-full"
              >
                <span>Scale Your Brand</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              
              <Link
                href="/services"
                className="normal-button px-8 py-4 font-bold text-sm transition-all duration-300 border border-[#0a211f]/20 hover:bg-[#0a211f]/5 rounded-full flex items-center gap-2"
              >
                <FiPlay className="w-3.5 h-3.5 fill-[#0a211f]" />
                <span>Our Capabilities</span>
              </Link>
            </div>

            {/* TRUST METRICS STRIP */}
            <div className="w-full pt-6 border-t border-[#0a211f]/15 grid grid-cols-3 gap-4">
              <div>
                <p className="font-instrument-serif text-3xl sm:text-4xl font-bold text-[#0a211f]">
                  ₹100Cr+
                </p>
                <p className="text-xs font-semibold text-[#0a211f]/70 mt-1 uppercase tracking-wider">
                  Ad Spend Managed
                </p>
              </div>

              <div>
                <p className="font-instrument-serif text-3xl sm:text-4xl font-bold text-[#e3a92b]">
                  4.8x
                </p>
                <p className="text-xs font-semibold text-[#0a211f]/70 mt-1 uppercase tracking-wider">
                  Average Client ROAS
                </p>
              </div>

              <div>
                <p className="font-instrument-serif text-3xl sm:text-4xl font-bold text-[#0a211f]">
                  250+
                </p>
                <p className="text-xs font-semibold text-[#0a211f]/70 mt-1 uppercase tracking-wider">
                  Brands Scaled
                </p>
              </div>
            </div>

          </div>

          {/* ---------------------------------------------------------------------------- */}
          {/* RIGHT COLUMN: UNIQUE GRAPHIC SHAPES & MULTI-IMAGE COMPOSITION */}
          {/* ---------------------------------------------------------------------------- */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[500px] sm:min-h-[600px] w-full">
            
            {/* DOODLE 1: TOP LEFT SPARKLE (YELLOW) */}
            <svg
              className="absolute top-2 left-2 sm:left-6 w-12 sm:w-16 h-12 sm:h-16 fill-[#e3a92b] animate-spin [animation-duration:12s] z-30"
              viewBox="0 0 24 24"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>

            {/* DOODLE 2: MID-LEFT SQUIGGLE */}
            <svg
              className="absolute top-36 left-[-20px] sm:left-0 w-24 sm:w-32 h-12 stroke-[#0a211f]/25 stroke-[3] fill-none z-0 pointer-events-none hidden xs:block"
              viewBox="0 0 100 50"
            >
              <path d="M10,25 Q30,5 50,25 T90,25" />
            </svg>

            {/* DOODLE 3: BOTTOM RIGHT BURST LINES */}
            <svg
              className="absolute bottom-2 right-2 sm:right-6 w-20 sm:w-28 h-20 sm:h-28 stroke-[#e3a92b] stroke-[2.5] z-30 opacity-90"
              viewBox="0 0 100 100"
            >
              <line x1="10" y1="90" x2="30" y2="70" />
              <line x1="25" y1="95" x2="40" y2="65" />
              <line x1="50" y1="100" x2="50" y2="60" />
              <line x1="75" y1="95" x2="60" y2="65" />
              <line x1="90" y1="90" x2="70" y2="70" />
            </svg>

            {/* FLOATING CARD 1: LIVE GOOGLE RANKING PROOF */}
            <div className="absolute top-6 right-0 sm:right-2 z-40 bg-white/90 backdrop-blur-md border border-[#0a211f]/15 p-4 rounded-2xl shadow-xl flex items-center gap-3.5 transform hover:scale-105 transition-transform">
              <div className="p-3 rounded-xl bg-[#c9f06a] text-[#183319]">
                <FiTrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#0a211f]/60 font-mono font-bold">
                  SEO Dominance
                </p>
                <p className="text-sm font-bold text-[#0a211f]">Top Page 1 Google Rank</p>
              </div>
            </div>

            {/* FLOATING CARD 2: VERIFIED METRICS BADGE */}
            <div className="absolute bottom-8 left-0 sm:left-2 z-40 bg-[#0a211f] text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3.5 transform hover:scale-105 transition-transform">
              <div className="p-2.5 rounded-xl bg-[#e3a92b] text-[#0a211f]">
                <FiShield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60 font-mono font-bold">
                  Zero Vanity Metrics
                </p>
                <p className="text-sm font-bold text-white">100% Bottom-Line ROI</p>
              </div>
            </div>

            {/* PRIMARY ARCH FRAME 1 (CENTER MAIN) */}
            <div className="relative z-10 w-[220px] xs:w-[250px] sm:w-[280px] h-[350px] xs:h-[410px] sm:h-[480px] rounded-t-[140px] bg-[#e3a92b] overflow-hidden shadow-2xl border-4 border-white transform -rotate-1 hover:rotate-0 transition-transform duration-500 group">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Marketing Potter Campaign Strategy Session"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* SECONDARY ARCH STACK (RIGHT COLUMN) */}
            <div className="flex flex-col gap-6 ml-[-20px] sm:ml-[-30px] z-20">
              
              {/* TOP RIGHT ARCH 2 (PURPLE ACCENT BACKDROP) */}
              <div className="w-[130px] xs:w-[155px] sm:w-[185px] h-[170px] xs:h-[195px] sm:h-[235px] rounded-t-[90px] rounded-br-[40px] bg-[#0a211f] overflow-hidden shadow-xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500 group">
                <img
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600"
                  alt="Performance Creative Design & Media Buying"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* BOTTOM RIGHT ARCH 3 (BLUE ACCENT BACKDROP) */}
              <div className="w-[130px] xs:w-[155px] sm:w-[185px] h-[170px] xs:h-[195px] sm:h-[235px] rounded-b-[90px] rounded-tl-[40px] bg-[#e3a92b]/30 overflow-hidden shadow-xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-500 group">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                  alt="Growth Marketing Data & Analytics"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}