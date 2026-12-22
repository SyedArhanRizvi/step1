"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiAward } from "react-icons/fi";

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
                DIGITAL MARKETING AGENCY IN GREATER NOIDA · DELHI NCR
              </span>
            </div>

            {/* MAIN HEADLINE WITH ELEGANT TYPOGRAPHY */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.6rem] leading-[1.08] tracking-tight font-bold text-white">
              Digital Marketing Agency in Greater Noida{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text block mt-1">
                for Calls, WhatsApp Chats &amp; Real Enquiries.
              </span>
            </h1>

            {/* SUBTITLE PARAGRAPH WITH ELEGANT ACCENT BORDER */}
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-white/75 font-normal border-l-2 border-[#ad459e]/60 pl-4 py-1 max-w-2xl">
              Marketing Potter is a focused digital marketing agency in Greater Noida, Delhi NCR, serving businesses across India online and by appointment. SEO, Google Ads, Meta Ads, social media marketing and lead generation, planned around one measure: qualified calls, WhatsApp chats and enquiries. Your ad accounts and data stay in your name, and reporting shows exactly what your spend produced.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/contact-us" className="theme-gradient-btn px-7 py-3 font-bold text-xs sm:text-sm shadow-md transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer rounded-full text-white">
                <span>Book a Strategy Call</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/pricing" className="text-white border border-white/20 hover:border-[#ad459e] hover:bg-white/10 px-7 py-3 font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer rounded-full backdrop-blur-xs">
                See Pricing
              </Link>
            </div>
            
          </div>

          {/* RIGHT VISUAL COLUMN (COL 5) - COMPACT HIGH-IMPACT COMPOSITION */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none">
              
              {/* PRIMARY COMPACT IMAGE CONTAINER */}
              <div className="relative w-full h-[280px] xs:h-[320px] sm:h-[360px] lg:h-[400px] rounded-[24px] overflow-hidden shadow-2xl border border-white/15 group">
                <img loading="lazy" decoding="async"
                  src="/digital-marketing/Digital Marketing Growth in a Modern Office.jpg"
                  alt="Digital marketing agency in Greater Noida planning SEO, Google Ads and Meta Ads campaigns" title="Digital marketing agency in Greater Noida | Marketing Potter"
                  className="w-full h-full object-cover object-center filter brightness-[0.95] transition-transform duration-700 group-hover:scale-105"
                />
                
               

              </div>


            </div>
          </div>

        </div>

      </div>
    </section>
  );
}