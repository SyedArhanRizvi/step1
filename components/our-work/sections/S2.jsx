"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

export default function S2() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark font-inter-tight border-t border-[#011120]/10 px-4 py-12 sm:px-8 sm:py-16 md:px-10 lg:px-12 lg:py-24">
      {/* Subtle Theme Radial Glow */}
      <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        {/* Left Side: Editorial Featured Image */}
        <div className="relative lg:col-span-5">
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#011120]/10 theme-bg-dark shadow-lg transition-[border-color,box-shadow] duration-500 ease-out hover:border-[#ad459e]/50 hover:shadow-[0_24px_48px_-16px_rgba(1,17,32,0.35)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/marketingbutchers/800/1000"
              alt="Marketing Potter at work"
              decoding="async"
              className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />

            {/* Locked Dark Gradient Overlay (Zero Jitter) */}
            <div className="pointer-events-none absolute -inset-x-px -bottom-px top-0 bg-gradient-to-t from-[#011120]/90 via-[#011120]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-65 transform-gpu" />

            {/* Floating Glassmorphism Badge */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 rounded-2xl border border-white/15 bg-[#011120]/80 p-4 text-white shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] theme-text-secondary">
                    Proven Impact
                  </p>
                  <p className="mt-0.5 text-base sm:text-lg font-semibold tracking-tight text-white">
                    Precision Marketing &amp; Growth
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full theme-gradient-btn text-xs sm:text-sm font-bold text-white shadow-md">
                  98%
                </span>
              </div>
            </div>
          </div>

          {/* Subtle Theme Accent Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 -z-10 h-36 w-36 rounded-full bg-[#ad459e]/20 blur-2xl"
          />
        </div>

        {/* Right Side: Copy, Highlights, Interlinks, & CTA */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-7">
          {/* Tag */}
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ad459e]/25 bg-white/75 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
            <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
            Who We Are
          </span>

          {/* Main Title */}
          <h2 className="text-[2rem] leading-[1.08] font-semibold tracking-tight theme-text-dark sm:text-[2.75rem] md:text-[3.1rem] lg:text-[3.4rem] xl:text-[60px]">
            We trim the noise to execute{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              high-impact digital work
            </em>
            .
          </h2>

          {/* Descriptive Content with Highlighted Keywords and Interlinks */}
          <div className="flex flex-col gap-4 text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
            <p>
              At{" "}
              <strong className="font-semibold theme-text-dark">
                Marketing Potter
              </strong>
              , we don’t do fluff or superficial metrics. We carve out market
              dominance through precise strategy, bespoke{" "}
              <Link
                href="/website-devlopment"
                className="font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Website Development
              </Link>
              , and result-focused{" "}
              <Link
                href="/digital-marketing"
                className="font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Digital Marketing
              </Link>{" "}
              campaigns built for maximum ROI.
            </p>
            <p>
              Whether it’s engineering scalable{" "}
              <Link
                href="/ai-solutions"
                className="font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                AI Automations
              </Link>{" "}
              or crafting cross-platform{" "}
              <Link
                href="/app-development"
                className="font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Mobile Applications
              </Link>
              , our work turns complex business goals into clean, profitable
              digital products.
            </p>
          </div>

          {/* Key Value Highlights */}
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            {[
              "Performance-First Engineering",
              "Data-Driven Growth Strategies",
              "Luxury Editorial Design Standards",
              "Transparent ROI & Analytics",
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-xl border border-[#011120]/[0.07] bg-white/60 px-3.5 py-2.5"
              >
                <FiCheckCircle className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span className="text-xs sm:text-sm font-medium theme-text-dark">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA & Interlink Buttons */}
          <div className="mt-2 flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              href="/our-work"
              className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 sm:px-7 sm:py-3.5 sm:text-[15px]"
            >
              <span>Explore Our Case Studies</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold theme-text-dark transition-colors duration-300 hover:text-[var(--color-primary)] sm:text-[15px]"
            >
              <span>More About Marketing Potter</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}