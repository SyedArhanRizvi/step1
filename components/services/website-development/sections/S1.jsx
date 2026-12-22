"use client";

import React from "react";
import Link from "next/link";
import { useContext } from "react";
import { PopupFormContext } from "@/context/Form.Context";

export default function S1() {
  const { openPopup } = useContext(PopupFormContext);
  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen bg-black text-white flex items-center overflow-hidden">
      {/* Background Image Layer with Dark Overlay & Lighting Gradients */}
      <div className="absolute inset-0 z-0">
        <img loading="lazy" decoding="async"
          src="/website-development/service/best-web-development.jpg"
          alt="Website development services by Marketing Potter, creating responsive, SEO-friendly websites for businesses in Greater Noida, Delhi NCR."
          title="Website Development Company in Greater Noida | Marketing Potter"
          className="w-full h-full object-cover object-center opacity-70 filter brightness-[0.75] contrast-[1.1]"
        />

        {/* Left-side dark gradient overlay to ensure high contrast for typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent w-full md:w-[75%] lg:w-[60%]" />

        {/* Top and Bottom soft vignetting for smooth layout integration */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-[1366px] px-6 sm:px-10 md:px-12 lg:px-16 py-20 lg:py-28 flex flex-col justify-between">
        <div className="max-w-xl xl:max-w-2xl">
          {/* Subtitle / Category Label */}
          <span className="block text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-white/70 mb-4 sm:mb-6">
            WEBSITE DEVELOPMENT SERVICES
          </span>

          {/* Main Hero Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-normal leading-[1.05] tracking-tight mb-6 sm:mb-8">
            Website Development Company in{" "}
            <span className="font-serif italic font-light text-white">
              Greater Noida
            </span>
          </h1>

          {/* Description Paragraph */}
          <p className="text-base sm:text-lg text-white/80 font-normal leading-relaxed mb-8 sm:mb-10 max-w-lg sm:max-w-xl">
            Great code disappears into the experience. As a{" "}
            <strong>website development company</strong> built on SEO-first
            architecture, we blend fast-loading, search-optimized builds with
            clean design, so your website is fast, mobile-first and
            built to support calls, WhatsApp chats and genuine enquiries
            across Delhi NCR and India.
          </p>

          {/* Primary Call to Action Button */}
          <div>
            <button
              onClick={openPopup}
              className="inline-flex items-center justify-center rounded-full theme-gradient-btn px-8 py-3.5 text-sm sm:text-base font-semibold text-[#111111] "
            >
              Book a Website Audit
            </button>
          </div>
        </div>

        {/* Floating Subtle Side Watermark */}
        <div className="hidden md:flex absolute right-12 lg:right-20 top-1/2 -translate-y-1/2 items-center gap-4 text-white/70 font-light text-xs sm:text-sm tracking-widest uppercase">
          <span className="w-12 h-[1px] bg-white inline-block" />
          <span>
            BUILT WITH CODE,{" "}
            <em className="font-serif italic font-normal text-white">
              OPTIMIZED FOR SEARCH
            </em>
          </span>
        </div>
      </div>
    </section>
  );
}
