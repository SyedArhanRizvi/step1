"use client";

import React, { useState } from "react";
import { FiPlus, FiMinus, FiHelpCircle } from "react-icons/fi";

const DEFAULT_FAQ_DATA = {
  topLabel: "GOT QUESTIONS?",
  titlePrefix: "Frequently Asked",
  titleHighlight: "Questions",
  description:
    "Everything you need to know about our growth architecture, off-page SEO strategy, and domain authority framework.",
  faqs: [
    {
      question: "What is included in your Off-Page SEO services?",
      answer:
        "Our Off-Page SEO services include high-authority editorial link building, contextual content placements, digital PR outreach, brand mention signal creation, toxic link analysis & disavow, and competitive link equity benchmarking.",
    },
    {
      question: "How do you ensure link placements are safe from Google penalties?",
      answer:
        "We strictly avoid PBNs, automated spam, and low-quality link networks. Every backlink is manually secured on genuine, high-traffic websites with strong domain rating (DR) and contextually relevant editorial standards.",
    },
    {
      question: "How long does it take to see results from Off-Page SEO?",
      answer:
        "Initial domain authority improvements and crawl frequency lifts occur within 3–6 weeks. Significant organic ranking velocity and traffic compounding typically show strong yields between months 3 and 6.",
    },
    {
      question: "Can you disavow or clean up existing toxic backlinks?",
      answer:
        "Yes, our team performs full backlink profile audits to identify spammy, non-indexed, or algorithmic penalty-inducing links, followed by comprehensive disavow file generation and submission to Google.",
    },
    {
      question: "Should I choose Off-Page SEO or traditional PR agencies?",
      answer:
        "Traditional PR focuses primarily on general brand exposure without technical SEO consideration. Our model combines Digital PR storytelling with precise target page anchor distribution to directly drive search engine ranking power.",
    },
    {
      question: "How do you select anchor text for backlink campaigns?",
      answer:
        "We build a natural anchor text ratio combining branded terms, naked URLs, partial-match, and target keywords to protect your site against over-optimization while maximizing page rank transfer.",
    },
    {
      question: "What metrics do you use to measure campaign success?",
      answer:
        "We track Domain Rating (DR) growth, organic traffic velocity for targeted target pages, keyword rank improvements on search result pages, referral traffic quality, and overall search visibility share.",
    },
    {
      question: "Can you handle international or multilingual Off-Page SEO?",
      answer:
        "Yes, we execute outreach campaigns across global markets and region-specific top-level domains (ccTLDs) to build geo-targeted domain authority tailored to your global audience.",
    },
  ],
};

export default function S8({ faqData = DEFAULT_FAQ_DATA }) {
  const data = { ...DEFAULT_FAQ_DATA, ...faqData };
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // SPLIT FAQS INTO TWO EQUAL COLUMNS
  const halfLength = Math.ceil(data.faqs.length / 2);
  const leftFaqs = data.faqs.slice(0, halfLength);
  const rightFaqs = data.faqs.slice(halfLength);

  return (
    <section className="bg-[#F7F9F2] text-[#011120] relative w-full overflow-hidden border-b border-[#011120]/10 py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 font-inter-tight">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-[#ad459e]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] space-y-10 sm:space-y-12">
        {/* ========================================================================= */}
        {/* TOP HEADER: EYEBROW & HEADING LEFT | 2-LINE PARAGRAPH RIGHT + TOP BORDER */}
        {/* ========================================================================= */}
        <div className="border-t border-[#011120]/15 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-4">
          {/* TOP LEFT: EYEBROW BADGE & HEADLINE */}
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 border border-[#011120]/10 bg-white/80 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#fa9756] shadow-2xs">
              <FiHelpCircle className="h-3.5 w-3.5 text-[#ad459e]" />
              {data.topLabel || "GOT QUESTIONS?"}
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-tight font-bold text-[#011120] break-words">
              {data.titlePrefix}{" "}
              <span className="inline-block pr-2 py-0.5 font-instrument-serif italic font-normal theme-gradient-text">
                {data.titleHighlight}
              </span>
            </h2>
          </div>

          {/* TOP RIGHT: 2-LINE PARAGRAPH */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-[#495464] font-normal border-l-2 border-[#ad459e]/50 pl-4 py-0.5 max-w-xl">
              {data.description}
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2-COLUMN ACCORDION GRID */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          {/* LEFT COLUMN FAQS */}
          <div className="space-y-3">
            {leftFaqs.map((faq, idx) => {
              const actualIndex = idx;
              const isOpen = openIndex === actualIndex;

              return (
                <div
                  key={actualIndex}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden bg-white/80 backdrop-blur-md ${
                    isOpen
                      ? "border-[#ad459e]/30 shadow-xs ring-1 ring-[#ad459e]/15"
                      : "border-[#011120]/10 hover:border-[#011120]/20 shadow-2xs"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(actualIndex)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3.5 group focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-[#011120] group-hover:text-[#ad459e] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`p-1.5 rounded-full shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#011120] text-white"
                          : "bg-[#011120]/5 text-[#011120] group-hover:bg-[#011120] group-hover:text-white"
                      }`}
                    >
                      {isOpen ? <FiMinus className="h-3.5 w-3.5" /> : <FiPlus className="h-3.5 w-3.5" />}
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-5 pb-4 pt-0 border-t border-[#011120]/10">
                        <p className="text-xs sm:text-sm text-[#495464] font-normal leading-relaxed pt-3">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN FAQS */}
          <div className="space-y-3">
            {rightFaqs.map((faq, idx) => {
              const actualIndex = halfLength + idx;
              const isOpen = openIndex === actualIndex;

              return (
                <div
                  key={actualIndex}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden bg-white/80 backdrop-blur-md ${
                    isOpen
                      ? "border-[#ad459e]/30 shadow-xs ring-1 ring-[#ad459e]/15"
                      : "border-[#011120]/10 hover:border-[#011120]/20 shadow-2xs"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(actualIndex)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3.5 group focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-[#011120] group-hover:text-[#ad459e] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`p-1.5 rounded-full shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#011120] text-white"
                          : "bg-[#011120]/5 text-[#011120] group-hover:bg-[#011120] group-hover:text-white"
                      }`}
                    >
                      {isOpen ? <FiMinus className="h-3.5 w-3.5" /> : <FiPlus className="h-3.5 w-3.5" />}
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-5 pb-4 pt-0 border-t border-[#011120]/10">
                        <p className="text-xs sm:text-sm text-[#495464] font-normal leading-relaxed pt-3">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}