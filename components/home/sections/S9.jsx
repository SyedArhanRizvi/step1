"use client";

import PopupButton from "@/components/modal/PopupButton";

import React from "react";
import Link from "next/link";

const EXPECTATIONS = [
  {
    title: "A direct line to your project lead",
    description:
      "You speak directly with the person leading your work on calls and WhatsApp — no account-manager layers, no chasing for updates.",
  },
  {
    title: "Specialists when you need them",
    description:
      "SEO experts, paid media specialists, designers and developers are brought in as freelancers for the parts of your project that need them.",
  },
  {
    title: "Reporting on enquiries",
    description:
      "We track calls, WhatsApp chats and form enquiries, so you can see what your marketing spend is actually producing.",
  },
];

export default function S9() {
  return (
    <section className="relative w-full background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12 border-t border-[#011120]/10">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] theme-text-muted font-mono mb-4">
            Working with Marketing Potter
          </span>
          <h2 className="text-[2.4rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.05] tracking-[-0.03em] font-semibold theme-text-dark">
            Why businesses choose Marketing Potter: honest marketing,{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              built around enquiries.
            </em>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed theme-text-muted">
            We are a focused digital tech agency in Greater Noida, Delhi NCR. We
            would rather earn your trust with clear scope, real tracking and
            steady follow-up than with inflated claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPECTATIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-[#011120]/10 bg-white/70 p-7 shadow-sm"
            >
              <h3 className="text-lg font-bold theme-text-dark mb-3">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed theme-text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <PopupButton className="theme-gradient-btn inline-block rounded-full px-7 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
            Talk to us about your enquiries
          </PopupButton>
        </div>
      </div>
    </section>
  );
}
