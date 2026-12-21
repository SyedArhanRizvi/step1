"use client";

import React from "react";
import Link from "next/link";
import { FiTrendingUp, FiActivity, FiPhoneCall } from "react-icons/fi";

export default function S1({ data }) {

  const StatIcon1 = data?.statCard1?.icon || FiTrendingUp;
  const StatIcon2 = data?.statCard2?.icon || FiActivity;

  return (
    <section className="w-full background-color2 normal-text font-inter-tight overflow-hidden">
      {/* MAIN CONTAINER */}
      <div className="w-full mx-auto bg-[#0a211f] text-white shadow-2xl relative border-b border-b-[#0a211fa8]">
        {/* TOP HERO MEDIA BLOCK */}
        <div className="relative w-full min-h-[360px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-between px-6 pt-8 pb-16 sm:px-12 sm:pt-12 sm:pb-20 lg:px-20 lg:pt-16 lg:pb-24 overflow-hidden">
          {/* Background Image with Dark Overlay */}
          <div className="absolute inset-0 z-0">
            {data?.heroImage && (
              <img loading="lazy" decoding="async"
                src={data.heroImage}
                alt={`${data?.title || "Custom software development"} services in Greater Noida, Delhi NCR — Marketing Potter`} title={data?.title || "Custom software development services"}
                className="w-full h-full object-cover object-center opacity-45 scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a211f] via-[#0a211f]/80 to-transparent" />
          </div>

          {/* LEFT CONTENT: Heading & Badge */}
          <div className="relative z-10 max-w-2xl space-y-4 sm:space-y-5">
            {data?.badgeText && (
              <div className="inline-block bg-[#EEE2CA] text-[#0a211f] font-mono font-bold text-xs uppercase px-4 py-1.5 rounded-full shadow-md">
                {data.badgeText}
              </div>
            )}

            {data?.title && (
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                {data.title.split(" ").map((word, i) =>
                  i % 3 === 2 ? (
                    <span
                      key={i}
                      className="font-instrument-serif italic font-normal text-[#d8ff85] ml-2"
                    >
                      {word}{" "}
                    </span>
                  ) : (
                    `${word} `
                  )
                )}
              </h1>
            )}
          </div>

          {/* RIGHT FLOATING GLASS CARDS */}
          <div className="hidden lg:flex flex-col gap-5 relative z-10 pr-4">
            {/* Floating Glass Card 1 */}
            {data?.statCard1 && (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-[18px] w-60 shadow-xl translate-x-4">
                <div className="flex items-center gap-3 text-[#d8ff85] mb-1.5">
                  <StatIcon1 className="w-4 h-4" />
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-white/80">
                    {data.statCard1.label}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-wide">
                  {data.statCard1.value}
                </p>
                <div className="w-full bg-white/20 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-[#d8ff85] h-full w-[75%]" />
                </div>
              </div>
            )}

            {/* Floating Glass Card 2 */}
            {data?.statCard2 && (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-[18px] w-60 shadow-xl -translate-x-4">
                <div className="flex items-center justify-between text-white/90 mb-1.5">
                  <div className="flex items-center gap-2">
                    <StatIcon2 className="w-4 h-4 text-[#d8ff85]" />
                    <span className="text-[11px] font-mono font-semibold">
                      {data.statCard2.label}
                    </span>
                  </div>
                </div>
                <p className="text-xl font-bold text-[#d8ff85]">
                  {data.statCard2.value}
                </p>
              </div>
            )}
          </div>

          {/* CURVED BOTTOM WAVE DIVIDER */}
          <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none translate-y-[1px]">
            <svg
              viewBox="0 0 1440 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-12 sm:h-16 lg:h-20 block"
              preserveAspectRatio="none"
            >
              <path
                d="M0 100H1440V30C1180 80 850 90 550 40C300 0 120 20 0 50V100Z"
                fill="#f7f9f2"
              />
            </svg>
          </div>
        </div>

        {/* BOTTOM SECTION: Quote & Action Buttons */}
        <div className="background-color2 text-[#0a211f] px-6 pt-2 pb-8 sm:px-12 sm:pt-2 sm:pb-12 lg:px-20 lg:pt-2 lg:pb-14 space-y-6 relative -mt-1 z-20">
          {/* Quote Block */}
          {data?.quote && (
            <div className="max-w-4xl">
              <p className="text-xs sm:text-sm md:text-base text-[#0a211f]/85 font-medium leading-relaxed">
                {data.quote}
              </p>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Primary Button */}
            {data?.primaryCtaText && (
              <Link
                href={data.primaryCtaLink || "#"}
                className="normal-button font-bold text-xs sm:text-sm py-3.5 px-7 inline-flex items-center justify-center transition-all duration-300 shadow-md"
              >
                {data.primaryCtaText}
              </Link>
            )}

            {/* Secondary Button */}
            {data?.secondaryCtaText && (
              <Link
                href={data.secondaryCtaLink || "#"}
                className="highlight-button-styling font-bold text-xs sm:text-sm py-3 px-5 inline-flex items-center gap-2.5 transition-all duration-300 shadow-md"
              >
                <span>{data.secondaryCtaText}</span>
                <span className="w-6 h-6 rounded-full bg-[#0a211f] text-white flex items-center justify-center shrink-0">
                  <FiPhoneCall className="w-3 h-3 fill-current ml-0.5" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}