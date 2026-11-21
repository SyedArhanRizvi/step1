"use client";

import React from "react";
import Link from "next/link";
import {
  FiTrendingUp,
  FiGlobe,
  FiTarget,
  FiArrowUpRight,
} from "react-icons/fi";

export default function S2() {
  return (
    <section className="background-color2 relative w-full overflow-hidden py-12 lg:py-16 px-5 sm:px-8 lg:px-12 font-inter-tight theme-text-dark border-t border-[#011120]/10">
      {/* 1400px MAX CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px]">
        
        {/* HEADER BLOCK */}
        <div className="w-full mb-8 sm:mb-10 border-b border-[#011120]/10 pb-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-2 w-2 rounded-full theme-bg-dark shrink-0" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold theme-text-muted">
              STRATEGIC DIGITAL MARKETING SPECIALISTS IN DELHI NCR
            </span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight font-bold max-w-4xl theme-text-dark">
            Your Growth Partner for SEO,{" "}
            <span className="font-instrument-serif italic font-normal theme-gradient-text block xs:inline">
              Performance Marketing,
            </span>{" "}
            and Digital Brand Building
          </h2>
        </div>

        {/* MAIN LAYOUT: LEFT COLUMN + IMAGE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN (COL 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 lg:sticky lg:top-8">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted font-normal">
                Marketing Potter is a technology-driven digital growth and engineering agency based in Delhi NCR, helping businesses across India strengthen their digital presence and reach new audiences worldwide. Through data-driven{" "}
                <Link
                  href="/digital-marketing/seo-services"
                  title="Explore SEO Services by Delhi NCR Specialists"
                  className="font-semibold theme-text-dark underline decoration-[var(--color-primary)] decoration-2 underline-offset-4 hover:theme-text-primary transition-colors"
                >
                  SEO strategies
                </Link>{" "}
                , we improve search visibility and help businesses attract relevant organic traffic from search engines. Our Google Ads and Meta Ads campaigns connect brands with their ideal audiences, creating opportunities to generate qualified leads and drive conversions.
              </p>

              <p className="text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted font-normal">
                With strategic social media marketing, we help businesses build stronger audience connections, increase engagement, and expand brand awareness. We also develop high-performance websites with conversion-focused{" "}
                <Link
                  href="/website-devlopment"
                  title="Explore Website Development Services"
                  className="font-semibold theme-text-dark underline decoration-[var(--color-primary)] decoration-2 underline-offset-4 hover:theme-text-primary transition-colors"
                >
                  web development
                </Link>{" "}
                , supported by compelling{" "}
                <Link
                  href="/creative-services"
                  title="Explore Creative Services & Content Branding"
                  className="font-semibold theme-text-dark underline decoration-[var(--color-secondary)] decoration-2 underline-offset-4 hover:theme-text-secondary transition-colors"
                >
                  creative content
                </Link>{" "}
                and effective{" "}
                <Link
                  href="/digital-marketing/lead-generation"
                  title="Explore Lead Generation Solutions"
                  className="font-semibold theme-text-dark underline decoration-[var(--color-secondary)] decoration-2 underline-offset-4 hover:theme-text-secondary transition-colors"
                >
                  lead generation
                </Link>{" "}
                systems. Whether you're a growing business in Delhi NCR, an established brand elsewhere in India, or looking to connect with customers worldwide, we bring strategy, creativity, and technology together to deliver solutions that support sustainable growth.
              </p>
            </div>

            {/* KEY HIGHLIGHT CARDS */}
            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-white/70 backdrop-blur-md border border-[#011120]/10 shadow-2xs flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#ad459e]/10 theme-text-primary border border-[#ad459e]/20 shrink-0">
                  <FiTarget className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm theme-text-dark">
                    SEO & Performance Marketing
                  </h3>
                  <p className="text-[11px] sm:text-xs theme-text-muted mt-0.5 leading-normal">
                    Technical on-page SEO paired with high-converting Google & Meta Ads built for sustainable ROI.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/70 backdrop-blur-md border border-[#011120]/10 shadow-2xs flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#fa9756]/10 theme-text-secondary border border-[#fa9756]/20 shrink-0">
                  <FiGlobe className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm theme-text-dark">
                    High-Performance Digital Builds
                  </h3>
                  <p className="text-[11px] sm:text-xs theme-text-muted mt-0.5 leading-normal">
                    Fast, conversion-focused websites engineered to turn web visitors into active leads and buyers.
                  </p>
                </div>
              </div>
            </div>

            {/* INTERLINK CTA BUTTON */}
            <div className="pt-2">
              <Link
                href="/digital-marketing"
                title="Discover Our Digital Marketing & Growth Methodology"
                className="theme-gradient-btn inline-flex items-center gap-2 px-6 py-3 font-semibold text-xs sm:text-sm shadow-md transition-all group rounded-full"
              >
                <span>Discover Our Growth Methodology</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: MULTI-IMAGE GRAPHIC GRID (COL 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            
            {/* IMAGE CARD 1: MAIN FEATURE IMAGE */}
            <div className="sm:col-span-2 relative h-[220px] sm:h-[280px] lg:h-[300px] rounded-2xl overflow-hidden border border-[#011120]/10 shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
                alt="Digital Marketing Strategy Team Collaboration & Lead Generation Planning Session"
                title="Digital Marketing Strategy & Lead Generation Planning"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/90 via-[#011120]/30 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between text-white">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#011120]/80 border border-white/20 font-mono text-[9px] uppercase font-bold text-[#fa9756] mb-1.5">
                    SEARCH & PERFORMANCE GROWTH
                  </span>
                  <h3 className="text-base sm:text-lg font-bold leading-tight text-white">
                    SEO & Paid Media, Engineered for Scale
                  </h3>
                </div>
                <div className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shrink-0">
                  <FiTrendingUp className="h-4 w-4 text-[#fa9756]" />
                </div>
              </div>
            </div>

            {/* IMAGE CARD 2: LEAD GENERATION DASHBOARD */}
            <div className="relative h-[180px] sm:h-[220px] rounded-2xl overflow-hidden border border-[#011120]/10 shadow-sm group">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                alt="Analytics Dashboard displaying SEO ranking graphs and lead generation metrics"
                title="Organic Growth Analytics & SEO Performance Tracking"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/85 via-transparent to-transparent" />

              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <span className="text-[10px] font-mono text-[#fa9756] font-semibold block mb-0.5">
                  01 / DATA-DRIVEN MARKETING
                </span>
                <p className="text-xs sm:text-sm font-bold leading-snug text-white">
                  Search rankings & audience growth optimization.
                </p>
              </div>
            </div>

            {/* IMAGE CARD 3: GLOBAL CONNECTIVITY & TEAM */}
            <div className="relative h-[180px] sm:h-[220px] rounded-2xl overflow-hidden border border-[#011120]/10 shadow-sm group">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Creative Marketing Team working on client brand expansion and content systems"
                title="Creative Content & Lead Generation Integration"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/85 via-transparent to-transparent" />

              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <span className="text-[10px] font-mono text-[#fa9756] font-semibold block mb-0.5">
                  02 / CREATIVE + LEAD SYSTEMS
                </span>
                <p className="text-xs sm:text-sm font-bold leading-snug text-white">
                  Content strategy that accelerates brand reach.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}