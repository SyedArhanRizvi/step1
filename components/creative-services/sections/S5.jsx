"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const PROCESS_CARDS = [
  // Card 1: 01 · DISCOVERY (Dark Theme) -> Col 7
  {
    id: "discovery",
    stepTag: "01 · DISCOVERY",
    title: "Brand & Audience Research",
    description:
      "Before we design anything, we study your industry, competitors, and target audience - so your brand identity is built to stand out in your specific market, not just look generic-good.",
    bgColor: "theme-bg-dark",
    textColor: "theme-text-light",
    descColor: "theme-text-muted2",
    tagColor: "theme-text-secondary",
    borderColor: "theme-border-accent",
    colSpan: "lg:col-span-7",
    image: "/creative-services/Audience Insights Dashboard.jpg",
    imageAlt: "Brand and audience research for identity design",
  },
  // Card 2: 02 · SYSTEM BUILDING (Light/Alt Theme) -> Col 5
  {
    id: "system",
    stepTag: "02 · SYSTEM BUILDING",
    title: "Consistent Brand Guidelines",
    description:
      "We create clear brand guidelines, colors, typography, and visual rules, so your business looks consistent and credible everywhere it shows up: your website, social media, and marketing materials.",
    bgColor: "theme-bg-alt",
    textColor: "theme-text-dark",
    descColor: "theme-text-muted",
    tagColor: "theme-text-muted",
    borderColor: "theme-border-accent",
    colSpan: "lg:col-span-5",
    image: "/creative-services/Modern Branding Workspace Mockup.jpg",
    imageAlt: "Consistent brand guidelines, colours and typography",
  },
  // Card 3: 03 · APPLIED CREATIVE (Light/Alt Theme) -> Col 12 (Full Width)
  {
    id: "applied-creative",
    stepTag: "03 · APPLIED CREATIVE",
    title: "Design Built to Convert, Not Just Impress",
    description:
      "Every asset we design, from website visuals to social graphics, is built with one goal: turning attention into action. Design that looks good but doesn't convert isn't doing its job.",
    bgColor: "theme-bg-alt",
    textColor: "theme-text-dark",
    descColor: "theme-text-muted",
    tagColor: "theme-text-muted",
    borderColor: "theme-border-accent",
    colSpan: "lg:col-span-12",
    image: "/creative-services/Creative Growth Workspace Mockup.jpg",
    imageAlt: "Ad creatives and social media design built to convert",
  },
];

export default function S5() {
  return (
    <section className="w-full theme-bg-light theme-text-dark font-inter-tight py-20 lg:py-32 px-5 sm:px-10 lg:px-16 border-b theme-border-accent relative overflow-hidden">
      {/* SECTION HEADER */}
      <div className="mx-auto w-full max-w-[1400px] text-center space-y-4 mb-14 lg:mb-20">
        <span className="text-xs font-mono font-bold tracking-[0.2em] theme-text-muted uppercase">
          OUR CREATIVE DESIGN PROCESS
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight theme-text-dark leading-[1.12] max-w-4xl mx-auto">
          Our creative design process: from brief to{" "}
          <em className="font-instrument-serif italic font-normal theme-text-primary">
            ad-ready assets
          </em>
        </h2>

        <p className="theme-text-muted text-sm sm:text-base lg:text-lg max-w-3xl mx-auto font-normal">
          Great design isn't decoration, it's what makes your{" "}
          <strong>SEO</strong> and marketing efforts actually convert. From
          brand identity to ongoing content design, we follow a structured
          process so every visual asset supports your bigger growth goals, not
          just your aesthetics.
        </p>
      </div>

      {/* BENTO GRID */}
      <div className="mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* CARD 1: 01 · DISCOVERY (Col 7) */}
        <div
          className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 border ${PROCESS_CARDS[0].borderColor} ${PROCESS_CARDS[0].bgColor} ${PROCESS_CARDS[0].colSpan}`}
        >
          <div className="space-y-2 mb-6">
            <span
              className={`text-xs font-mono font-bold tracking-wider uppercase block ${PROCESS_CARDS[0].tagColor}`}
            >
              {PROCESS_CARDS[0].stepTag}
            </span>
            <h3
              className={`text-xl sm:text-2xl font-bold ${PROCESS_CARDS[0].textColor}`}
            >
              {PROCESS_CARDS[0].title}
            </h3>
            <p
              className={`text-sm sm:text-base ${PROCESS_CARDS[0].descColor} max-w-md`}
            >
              {PROCESS_CARDS[0].description}
            </p>
          </div>
          <div
            className={`relative w-full h-[220px] sm:h-[280px] rounded-2xl overflow-hidden mt-auto border ${PROCESS_CARDS[0].borderColor}`}
          >
            <img loading="lazy" decoding="async"
              src={PROCESS_CARDS[0].image}
              alt={`${PROCESS_CARDS[0].imageAlt} — creative design process by Marketing Potter in Greater Noida`}
              title={PROCESS_CARDS[0].title}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* CARD 2: 02 · SYSTEM BUILDING (Col 5) */}
        <div
          className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 border ${PROCESS_CARDS[1].borderColor} ${PROCESS_CARDS[1].bgColor} ${PROCESS_CARDS[1].colSpan}`}
        >
          <div className="space-y-2 mb-6">
            <span
              className={`text-xs font-mono font-bold tracking-wider uppercase block ${PROCESS_CARDS[1].tagColor}`}
            >
              {PROCESS_CARDS[1].stepTag}
            </span>
            <h3
              className={`text-xl sm:text-2xl font-bold ${PROCESS_CARDS[1].textColor}`}
            >
              {PROCESS_CARDS[1].title}
            </h3>
            <p className={`text-sm sm:text-base ${PROCESS_CARDS[1].descColor}`}>
              {PROCESS_CARDS[1].description}
            </p>
          </div>
          <div
            className={`relative w-full h-[220px] sm:h-[280px] rounded-2xl overflow-hidden mt-auto border ${PROCESS_CARDS[1].borderColor}`}
          >
            <img loading="lazy" decoding="async"
              src={PROCESS_CARDS[1].image}
              alt={`${PROCESS_CARDS[1].imageAlt} — creative design process by Marketing Potter in Delhi NCR`}
              title={PROCESS_CARDS[1].title}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* CARD 3: 03 · APPLIED CREATIVE (Full Width - Col 12) */}
        <div
          className={`rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 border ${PROCESS_CARDS[2].borderColor} ${PROCESS_CARDS[2].bgColor} ${PROCESS_CARDS[2].colSpan}`}
        >
          <div className="lg:col-span-5 space-y-3">
            <span
              className={`text-xs font-mono font-bold tracking-wider uppercase block ${PROCESS_CARDS[2].tagColor}`}
            >
              {PROCESS_CARDS[2].stepTag}
            </span>
            <h3
              className={`text-xl sm:text-3xl font-bold ${PROCESS_CARDS[2].textColor}`}
            >
              {PROCESS_CARDS[2].title}
            </h3>
            <p className={`text-sm sm:text-base ${PROCESS_CARDS[2].descColor}`}>
              {PROCESS_CARDS[2].description}
            </p>
          </div>
          <div
            className={`lg:col-span-7 relative w-full h-[220px] sm:h-[300px] rounded-2xl overflow-hidden border ${PROCESS_CARDS[2].borderColor}`}
          >
            <img loading="lazy" decoding="async"
              src={PROCESS_CARDS[2].image}
              alt={`${PROCESS_CARDS[2].imageAlt} — creative design process by Marketing Potter in India`}
              title={PROCESS_CARDS[2].title}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* BOTTOM CTA BUTTON */}
      <div className="mx-auto w-full max-w-[1400px] mt-12 text-center">
        <Link
          href="/creative-services"
          className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-full shadow-lg transition-all duration-300 group"
        >
          <span>Explore Our Creative Services</span>
          <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
