"use client";

import React from "react";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";
import { mobileAppHubFaqs } from "@/data/mobile-app-dev-meta";

// FAQs are single-sourced in data/mobile-app-dev-meta.js so the visible
// text always matches the FAQPage schema in app/app-development/layout.js.
const mobileAppDevelopmentFaqs = mobileAppHubFaqs;

export default function Faq() {
  // Split FAQs into two balanced columns for desktop grid display
  const halfLength = Math.ceil(mobileAppDevelopmentFaqs.length / 2);
  const leftColumnFaqs = mobileAppDevelopmentFaqs.slice(0, halfLength);
  const rightColumnFaqs = mobileAppDevelopmentFaqs.slice(halfLength);

  return (
    <section className="relative w-full theme-bg-light py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 font-inter-tight theme-text-dark border-t theme-border-accent overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] space-y-12 sm:space-y-16">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border theme-border-accent shadow-sm">
            <FiHelpCircle className="w-4 h-4 theme-text-primary" />
            <span className="text-xs font-mono font-semibold tracking-widest uppercase theme-text-primary">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.08] theme-text-dark">
            Mobile App Development{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              FAQs
            </em>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted">
            Have questions about mobile app development costs, timelines, tech stacks, or deployment? Find key answers below.
          </p>
        </div>

        {/* TWO-COLUMN GRID ACCORDION FAQ CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          
          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {leftColumnFaqs.map((faq) => (
              <details
                key={faq.id}
                className="group border theme-border-accent rounded-2xl bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-primary)] overflow-hidden [&[open]]:bg-white [&[open]]:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none select-none">
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight theme-text-dark pr-2 leading-snug">
                    {faq.question}
                  </h3>
                 <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center shrink-0 theme-text-primary group-open:rotate-180 group-open:bg-[var(--color-primary)] group-open:text-white transition-all duration-300">
  <FiChevronDown className="w-5 h-5 group-open:text-white transition-colors duration-300" />
</div>
                </summary>

                <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted border-t border-black/5 mt-1 pt-4">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {rightColumnFaqs.map((faq) => (
              <details
                key={faq.id}
                className="group border theme-border-accent rounded-2xl bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-primary)] overflow-hidden [&[open]]:bg-white [&[open]]:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none select-none">
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight theme-text-dark pr-2 leading-snug">
                    {faq.question}
                  </h3>
                 <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center shrink-0 theme-text-primary group-open:rotate-180 group-open:bg-[var(--color-primary)] group-open:text-white transition-all duration-300">
  <FiChevronDown className="w-5 h-5 group-open:text-white transition-colors duration-300" />
</div>
                </summary>

                <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted border-t border-black/5 mt-1 pt-4">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}