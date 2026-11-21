"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

const DEFAULT_CONTENT = {
  sectionTag: "STRATEGIC BRAND IDENTITY DESIGN",
  titlePrefix: "Your Brand Deserves",
  titleItalic: "More Than Generic Design",
  headline:
    "Creative visual assets are often the very first touchpoint where your business meets your market. Distinction is a genuine competitive advantage, especially when you're competing for attention in a crowded space.",
  paragraph:
    "We help growing businesses turn ideas into a cohesive brand identity design. From logo design and visual branding to social media graphics and marketing collateral, our creative design services build visual experiences that build trust and support your broader marketing and SEO efforts.",
  highlights: [
    "Cohesive Design Language Across All Platforms",
    "Custom Typography & Content Design",
    "Visuals Built for Audience Engagement",
  ],
  imageSrc:
    "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=1200",
  ctaText: "Explore Creative Services",
  ctaHref: "/services/creatives",
};

export default function S3() {
  return (
    <section className="w-full theme-bg-light theme-text-dark font-inter-tight pb-20 lg:pb-32 px-5 sm:px-10 lg:px-16 border-b theme-border-accent relative overflow-hidden">
      
      {/* Background Atmosphere */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] theme-hero-radial pointer-events-none -z-0" />

      <div className="mx-auto w-full max-w-[1400px] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* LEFT COLUMN: EDITORIAL CONTENT */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Section Tag with Underline Accent */}
          <div className="space-y-2 pb-2 border-b theme-border-accent max-w-xs">
            <span className="text-xs font-mono font-bold tracking-[0.2em] theme-text-muted uppercase block">
              {DEFAULT_CONTENT.sectionTag}
            </span>
          </div>

          {/* Main Editorial Heading */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight theme-text-dark leading-[1.08]">
            {DEFAULT_CONTENT.titlePrefix}{" "}
            <em className="font-instrument-serif italic font-normal theme-text-primary block sm:inline">
              {DEFAULT_CONTENT.titleItalic}
            </em>
          </h2>

          {/* Lead Highlight Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl font-normal theme-text-dark leading-snug tracking-tight">
            {DEFAULT_CONTENT.headline}
          </p>

          {/* Body Paragraph */}
          <p className="theme-text-muted text-sm sm:text-base leading-relaxed font-normal max-w-xl">
            {DEFAULT_CONTENT.paragraph}
          </p>

          {/* Key Differentiators Checklist */}
          <div className="space-y-3 pt-2">
            {DEFAULT_CONTENT.highlights.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <FiCheckCircle className="w-5 h-5 theme-text-primary shrink-0" />
                <span className="text-sm sm:text-base font-medium theme-text-dark">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Link Button */}
          <div className="pt-4">
            <Link
              href={DEFAULT_CONTENT.ctaHref}
              className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-full shadow-lg transition-all duration-300 group"
            >
              <span>{DEFAULT_CONTENT.ctaText}</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

        </div>

        {/* RIGHT COLUMN: DISPLAY SHOWCASE CARD */}
        <div className="lg:col-span-6">
          <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden border theme-border-accent shadow-2xl group theme-bg-alt p-3 sm:p-5">
            
            {/* Image Wrapper */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[14/10] rounded-[20px] sm:rounded-[28px] overflow-hidden theme-bg-dark">
              <img
                src={DEFAULT_CONTENT.imageSrc}
                alt="Brand Identity Design Showcase"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Floating Glassmorphism Badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-6 rounded-2xl theme-bg-light/90 backdrop-blur-md border theme-border-accent shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] sm:text-xs font-mono font-bold  uppercase tracking-widest block text-white">
                    BRAND ELEVATION
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[#ffffff]">
                    Visual Impact Driven by Purpose
                  </h4>
                </div>

                <div className="w-10 h-10 rounded-full theme-bg-dark theme-text-secondary flex items-center justify-center shrink-0">
                  <FiArrowUpRight className="w-5 h-5" />
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}