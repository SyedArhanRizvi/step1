"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function S7({
  eyebrow = "JOIN 400+ FORWARD-THINKING BRANDS",
  titlePrefix = "Get ready for AI that is",
  titleItalic = "tangible, not theoretical",
  description = "You've seen how our end-to-end AI architecture transforms workflows, agents, and data models. Now, let's talk about building your AI advantage.",
  ctaText = "Book a demo",
  ctaHref = "/contact-us",
  bgImageSrc = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop",
}) {
  return (
    <section className="w-full theme-bg-light py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px]">
        {/* HERO BANNER CONTAINER */}
        <div className="relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl border border-[#011120]/10 flex items-center">
          
          {/* Background Image */}
          <img loading="lazy" decoding="async"
            src={bgImageSrc}
            alt="Start your AI automation project with Marketing Potter in Greater Noida, Delhi NCR" title="AI solutions enquiry — Marketing Potter"
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.9] contrast-[1.05]"
          />

          {/* Dark scrim gradient using --bg-dark (#011120) for crisp readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#011120]/95 via-[#011120]/80 to-transparent sm:w-4/5 lg:w-3/5" />
          <div className="absolute inset-0 bg-[#011120]/40 sm:hidden" />

          {/* CONTENT BLOCK */}
          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl space-y-6 text-white">
            
            {/* Eyebrow */}
            <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase theme-text-secondary">
              {eyebrow}
            </span>

            {/* Title */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] text-white">
              {titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text block sm:inline">
                {titleItalic}
              </em>
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted2 max-w-xl">
              {description}
            </p>

            {/* Action CTA Button */}
            <div className="pt-2">
              <Link
                href={ctaHref}
                className="theme-gradient-btn inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-semibold transition-all duration-300"
              >
                <span>{ctaText}</span>
                <FiArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}