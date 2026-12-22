"use client";

import React from "react";
import { FiArrowDown, FiStar, FiUsers, FiTrendingUp } from "react-icons/fi";

export default function S1() {
  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen flex items-center justify-center background-color font-inter-tight text-white py-24 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-white/10">
      
      {/* BACKGROUND IMAGE & OVERLAYS */}
      <div className="absolute inset-0 z-0">
        <img loading="lazy" decoding="async"
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
          alt="Marketing Potter team collaborating on SEO, web development and AI projects in Greater Noida" title="Careers at Marketing Potter — digital tech agency in Delhi NCR"
          className="w-full h-full object-cover object-center opacity-25 scale-105 transform transition-transform duration-1000"
        />

        {/* GRADIENT OVERLAYS FOR LUXURY DEPTH AND READABILITY */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f] via-[#0a211f]/70 to-[#0a211f]/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0a211f]/50 to-[#0a211f]" />
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* BADGE */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-8">
            <FiStar className="w-4 h-4 text-[#d8ff85]" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#d8ff85]">
              WE ARE HIRING THINKERS & BUILDERS
            </span>
          </div>

          {/* MAIN HEADING */}
          <h1 className="text-[2.8rem] sm:text-[4.2rem] lg:text-[5.4rem] leading-[1.02] tracking-[-0.03em] font-medium mb-6">
            Build the future of digital with{" "}
            <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
              uncompromising craft.
            </em>
          </h1>

          {/* SUBTITLE CONTENT */}
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-white/80 max-w-2xl font-normal mb-10">
            At Marketing Potter, we bypass cookie-cutter formulas. We are a focused studio working with specialist developers, growth specialists and creatives on digital experiences and campaigns across Delhi NCR.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16 sm:mb-20">
            <a
              href="#open-positions"
              className="highlight-button-styling w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
            >
              <span>Explore Open Roles</span>
              <FiArrowDown className="w-4 h-4" />
            </a>

            <a
              href="/about-us"
              className="w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-bold tracking-wider uppercase border border-white/20 rounded-full hover:bg-white hover:text-[#0a211f] transition-all duration-300 inline-flex items-center justify-center"
            >
              Our Culture & Values
            </a>
          </div>

          {/* STATS & TEAM HIGHLIGHTS BAR */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 w-full max-w-3xl pt-8 border-t border-white/15">
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-[#d8ff85] mb-1">
                Remote
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/60">
                Focused Studio
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-[#e3a92b] mb-1">
                Hands-On
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/60">
                Real Project Work
              </span>
            </div>

            <div className="col-span-2 md:col-span-1 flex flex-col items-center">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-white mb-1">
                Fresh
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/60">
                Recycled Ideas
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}