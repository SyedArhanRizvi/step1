"use client";

import React, { useState } from "react";
import { TbFeather, TbListCheck, TbHandClick } from "react-icons/tb";
import { FiStar } from "react-icons/fi";

export default function S10() {
  const [features] = useState([
    {
      id: "feat-1",
      tag: "01 · STRATEGY OVER GUESSWORK",
      title: "Every Decision Starts With Data",
      description:
        "We build SEO and website strategies around search intent, competitor analysis, keyword research, and user behavior. Every recommendation has a purpose: improving visibility, strengthening user experience, and helping your business attract the right customers.",
      icon: TbFeather,
    },
    {
      id: "feat-2",
      tag: "02 · BUILT FOR LONG-TERM GROWTH",
      title: "SEO That Goes Beyond Quick Wins",
      description:
        "Shortcuts can put long-term search visibility at risk. We focus on sustainable SEO foundations, including technical optimization, useful content, and a strong website structure, to help your business build lasting organic visibility as search evolves.",
      icon: TbListCheck,
    },
    {
      id: "feat-3",
      tag: "03 · PERFORMANCE MEETS EXPERIENCE",
      title: "Fast Websites Built to Convert",
      description:
        "A great website should look sharp, load quickly, and make taking action easy. We prioritize website performance, mobile responsiveness, and Core Web Vitals to create better user experiences that support search visibility and conversions.",
      icon: FiStar,
    },
    {
      id: "feat-4",
      tag: "04 · ONE TEAM, SHARED GOALS",
      title: "SEO and Development Under One Roof",
      description:
        "Your SEO strategy and website development should work together, not in separate silos. Our integrated approach brings technical SEO, web development, and conversion-focused improvements together to reduce friction and keep your business goals at the center.",
      icon: TbHandClick,
    },
  ]);

  return (
    <section className="w-full background-color2 px-5 pb-16 sm:px-8 sm:pb-20 md:px-12 md:pb-28 theme-text-dark">
      {/* Container wrapper locked to max 1366px */}
      <div className="mx-auto flex w-full max-w-[1366px] flex-col gap-12 sm:gap-16">
        {/* ---------------- Header Section ---------------- */}
        <div className="flex flex-col items-center text-center gap-3 max-w-4xl mx-auto">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] theme-text-dark opacity-75">
            WHY BRANDS CHOOSE US
          </span>

          <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4.2rem] font-inter-tight leading-[1.06] tracking-tight theme-text-dark">
            SEO and ads reporting you can understand. <br className="hidden sm:inline" />
            <em className="font-instrument-serif font-normal italic theme-text-primary">
              Enquiries first, vanity metrics never.
            </em>
          </h2>
        </div>

        {/* ---------------- 4-Column Features Grid ---------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {features.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col items-start text-left gap-4 group"
              >
                {/* Icon Container Box */}
                <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-current/10 theme-text-dark transition-transform duration-300 group-hover:scale-105">
                  <IconComponent className="h-5 w-5 stroke-[1.8]" />
                </div>

                {/* Subtag & Text Content */}
                <div className="flex flex-col gap-2 pt-1">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] theme-text-dark opacity-60">
                    {item.tag}
                  </span>

                  <h3 className="text-xl sm:text-[1.35rem] font-medium font-inter-tight leading-snug tracking-tight theme-text-dark">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed theme-text-dark opacity-75 font-inter-tight">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
