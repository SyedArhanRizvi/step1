"use client";

import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const DEFAULT_FAQ_DATA = [
  {
    id: "1",
    question: "What's included in Marketing Potter's web design services?",
    answer:
      "Our web design services cover end-to-end digital experience design, including UI/UX wireframing, high-fidelity mockups, design systems, responsive layout architecture, micro-interactions, and developer handoff assets.",
  },
  {
    id: "2",
    question: "How is brand consistency maintained across web design work?",
    answer:
      "We build and strictly adhere to centralized design systems, component libraries, and brand guidelines, ensuring every page variant and micro-interaction aligns perfectly with your overall visual identity.",
  },
  {
    id: "3",
    question: "How are enterprise web design projects structured at Marketing Potter?",
    answer:
      "Projects are structured in clear milestones, with UI/UX and development specialists brought in when the scope needs them. We work with milestone-based reviews and real-time collaboration tools.",
  },
  {
    id: "4",
    question: "How does Marketing Potter use AI in web design?",
    answer:
      "We utilize AI-assisted workflows for rapid conceptual exploration, asset generation, layout variations, and accessibility auditing-accelerating production times without sacrificing human craft.",
  },
  {
    id: "5",
    question: "Should I use Marketing Potter or a traditional web design agency?",
    answer:
      "Unlike traditional agencies with slow turnaround times and rigid retainers, Marketing Potter provides a flexible, subscription-based model with transparent turnarounds and dedicated creative teams on demand.",
  },
  {
    id: "6",
    question: "How is design work reviewed for web design projects?",
    answer:
      "Reviews happen asynchronously via Figma and collaborative feedback boards, supplemented by weekly strategy calls to ensure rapid iteration and zero communication friction.",
  },
  {
    id: "7",
    question: "How does handoff to your development team work?",
    answer:
      "We provide clean, fully documented Figma files, auto-layout component specs, exported assets, and interactive prototyping notes to ensure seamless transition to front-end engineering teams.",
  },
  {
    id: "8",
    question: "What does Marketing Potter need to kick off a web design project?",
    answer:
      "To start, we need your brand guidelines, project brief or objectives, target audience insights, any current analytics/audit data, and reference sites you admire.",
  },
];

export default function S7({ faqs = DEFAULT_FAQ_DATA }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split FAQs evenly into 2 columns for desktop matching the layout
  const midPoint = Math.ceil(faqs.length / 2);
  const leftColFaqs = faqs.slice(0, midPoint);
  const rightColFaqs = faqs.slice(midPoint);

  return (
    <section className="relative w-full theme-bg-light theme-text-dark py-20 sm:py-28 px-4 sm:px-8 lg:px-12 font-inter-tight border-t theme-border-accent overflow-hidden">
      {/* 1400px MAX CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1366px]">
        
        {/* EDITORIAL HEADING */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-[2.5rem] sm:text-[3.8rem] lg:text-[4.2rem] leading-[1.05] tracking-[-0.03em] font-light theme-text-dark">
            Frequently Asked{" "}
            <em className="font-serif italic font-normal font-instrument-serif theme-gradient-text">
              Questions
            </em>
          </h2>
        </div>

        {/* 2-COLUMN FAQ GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-16 items-start">
          
          {/* LEFT COLUMN */}
          <div className="flex flex-col">
            {leftColFaqs.map((faq, idx) => {
              const actualIndex = idx;
              const isOpen = openIndex === actualIndex;

              return (
                <div
                  key={faq.id || idx}
                  className="border-b theme-border-accent transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(actualIndex)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg lg:text-[1.125rem] font-normal leading-snug theme-text-dark group-hover:theme-text-primary transition-colors">
                      {faq.question}
                    </span>
                    <span className="shrink-0 theme-text-dark group-hover:theme-text-primary text-xl transition-transform duration-300">
                      {isOpen ? (
                        <FiMinus className="h-5 w-5" />
                      ) : (
                        <FiPlus className="h-5 w-5" />
                      )}
                    </span>
                  </button>

                  {/* ACCORDION EXPANDABLE BODY */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6"
                        : "grid-rows-[0fr] opacity-0 pb-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base leading-relaxed theme-text-muted font-normal pr-4">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col">
            {rightColFaqs.map((faq, idx) => {
              const actualIndex = midPoint + idx;
              const isOpen = openIndex === actualIndex;

              return (
                <div
                  key={faq.id || idx}
                  className="border-b theme-border-accent transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(actualIndex)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg lg:text-[1.125rem] font-normal leading-snug theme-text-dark group-hover:theme-text-primary transition-colors">
                      {faq.question}
                    </span>
                    <span className="shrink-0 theme-text-dark group-hover:theme-text-primary text-xl transition-transform duration-300">
                      {isOpen ? (
                        <FiMinus className="h-5 w-5" />
                      ) : (
                        <FiPlus className="h-5 w-5" />
                      )}
                    </span>
                  </button>

                  {/* ACCORDION EXPANDABLE BODY */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6"
                        : "grid-rows-[0fr] opacity-0 pb-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base leading-relaxed theme-text-muted font-normal pr-4">
                        {faq.answer}
                      </p>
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