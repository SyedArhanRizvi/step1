"use client";

import React from "react";
import { FiArrowUpRight, FiAward, FiTrendingUp } from "react-icons/fi";

export default function S1() {
  return (
    <section className="bg-[#011120] text-white relative w-full lg:min-h-[90vh] flex items-center overflow-hidden px-5 sm:px-8 lg:px-12 py-8 lg:py-12 font-inter-tight border-b border-white/10">
      {/* Subtle Ambient Background Highlights for Dark Mode */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#ad459e]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#fa9756]/15 rounded-full blur-[120px] pointer-events-none" />

      {/* 1400px CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px] relative z-10">
        
        {/* HERO MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT CONTENT COLUMN (COL 7) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-4 sm:space-y-5">
            
            {/* TOP BADGE / EYEBROW */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md shadow-2xs">
              <FiAward className="text-[#fa9756] h-3.5 w-3.5 shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider font-mono text-white/90">
                BEST DIGITAL MARKETING AGENCY IN DELHI NCR
              </span>
            </div>

            {/* MAIN HEADLINE WITH ELEGANT TYPOGRAPHY */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.6rem] leading-[1.08] tracking-tight font-bold text-white">
              Grow Your Brand.{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text block mt-1">
                Generate More Leads. Turn Digital Marketing Into Real Business Growth.
              </span>
            </h1>

            {/* SUBTITLE PARAGRAPH WITH ELEGANT ACCENT BORDER */}
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-white/75 font-normal border-l-2 border-[#ad459e]/60 pl-4 py-1 max-w-2xl">
              Are you seeking a digital marketing company who knows how to convert your online presence into business opportunities? Marketing Potter is here to help your start-up, D2C brand, B2B company or business reach new heights using our expert services such as SEO, Google Ads, Meta ads, Social Media Marketing and Lead Generation. As a digital marketing agency in Delhi NCR, we offer creative strategies, performance marketing and data driven optimisation to help you attract potential customers and improve your campaigns. Whether you're looking to increase your search rankings or boost your leads and sales, all our strategies are designed to help you build sustainable growth within your business.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button className="theme-gradient-btn px-7 py-3 font-bold text-xs sm:text-sm shadow-md transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer rounded-full text-white">
                <span>Book Free Strategy Call</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button className="text-white border border-white/20 hover:border-[#ad459e] hover:bg-white/10 px-7 py-3 font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer rounded-full backdrop-blur-xs">
                See Our Work
              </button>
            </div>
            
          </div>

          {/* RIGHT VISUAL COLUMN (COL 5) - COMPACT HIGH-IMPACT COMPOSITION */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none">
              
              {/* PRIMARY COMPACT IMAGE CONTAINER */}
              <div className="relative w-full h-[280px] xs:h-[320px] sm:h-[360px] lg:h-[400px] rounded-[24px] overflow-hidden shadow-2xl border border-white/15 group">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                  alt="Top Digital Marketing Strategist in India"
                  className="w-full h-full object-cover object-center filter brightness-[0.95] transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/90 via-[#011120]/20 to-transparent pointer-events-none" />

                {/* BOTTOM FLOATING BRAND BADGE */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#011120]/90 backdrop-blur-md border border-white/15 text-white shadow-lg flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#fa9756]">
                      Marketing Potter
                    </p>
                    <p className="text-xs font-medium text-white/90">
                      Performance & Growth Studio
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#ad459e]/20 border border-[#ad459e]/40 flex items-center justify-center text-[#fa9756]">
                    <FiTrendingUp className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* FLOATING TEAM BADGE (Overlapping) */}
              <div className="hidden sm:flex absolute -bottom-4 -left-4 p-2.5 bg-[#011120]/90 backdrop-blur-md rounded-xl border border-white/15 shadow-xl items-center gap-2.5">
                <div className="flex -space-x-2.5 shrink-0">
                  <div className="w-8 h-8 rounded-lg overflow-hidden border-2 border-[#011120] shadow-2xs">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600"
                      alt="SEO Expert and Growth Lead"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-8 h-8 rounded-lg overflow-hidden border-2 border-[#011120] shadow-2xs">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600"
                      alt="Performance Marketing Strategist"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="pr-1">
                  <p className="text-xs font-bold text-white leading-none">Growth Leads</p>
                  <p className="text-[9px] text-white/70 mt-0.5">SEO & Performance</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}