"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

export default function S2() {
  return (
    <section className="relative background-color2 w-full overflow-hidden px-5 py-12 sm:px-8 sm:py-16 md:px-12 md:py-24 font-inter-tight border-t border-[#0a211f]/10">
      <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        
        {/* Left Side: Editorial Featured Image */}
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#0a211f]/5 border border-[#0a211f]/10 shadow-lg group">
            <img
              src="https://picsum.photos/seed/marketingbutchers/800/1000"
              alt="Marketing Potter at work"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f]/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

            {/* Floating Glassmorphism Badge */}
            <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-[#0a211f]/75 border border-white/10 rounded-2xl p-4 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#c9f06a] font-semibold">
                    Proven Impact
                  </p>
                  <p className="text-lg font-semibold tracking-tight">
                    Precision Marketing & Growth
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c9f06a] text-[#183319] font-bold">
                  98%
                </span>
              </div>
            </div>
          </div>

          {/* Accent Graphic Element */}
          <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-[#c9f06a]/20 blur-2xl pointer-events-none" />
        </div>

        {/* Right Side: Copy, Highlights, Interlinks, & CTA */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Tag */}
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0a211f]/20 px-3.5 py-1.5 text-[12.5px] uppercase tracking-[0.14em] normal-text font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0a211f]" />
            Who We Are
          </span>

          {/* Main Title */}
          <h2 className="text-[2.2rem] normal-text leading-[1.08] font-inter-tight sm:text-[3rem] lg:text-[3.6rem]">
            We trim the noise to execute{" "}
            <span className="bg-gradient-to-r from-[#0a211f] to-[#183319] bg-clip-text text-transparent underline decoration-[#c9f06a] decoration-4 underline-offset-4">
              high-impact digital work
            </span>.
          </h2>

          {/* Descriptive Content with Highlighted Keywords and Interlinks */}
          <div className="flex flex-col gap-4 normal-text font-inter-tight leading-relaxed opacity-90 sm:text-lg">
            <p>
              At{" "}
              <strong className="font-semibold text-[#0a211f]">
                Marketing Potter
              </strong>
              , we don’t do fluff or superficial metrics. We carve out market dominance through precise strategy, bespoke{" "}
              <Link
                href="/services/website"
                className="font-medium text-[#0a211f] underline decoration-[#c9f06a] underline-offset-2 hover:bg-[#c9f06a]/30 transition-colors rounded px-0.5"
              >
                Website Development
              </Link>
              , and result-focused{" "}
              <Link
                href="/services/marketing"
                className="font-medium text-[#0a211f] underline decoration-[#c9f06a] underline-offset-2 hover:bg-[#c9f06a]/30 transition-colors rounded px-0.5"
              >
                Digital Marketing
              </Link>{" "}
              campaigns built for maximum ROI.
            </p>
            <p>
              Whether it’s engineering scalable{" "}
              <Link
                href="/services/ai"
                className="font-medium text-[#0a211f] underline decoration-[#c9f06a] underline-offset-2 hover:bg-[#c9f06a]/30 transition-colors rounded px-0.5"
              >
                AI Automations
              </Link>{" "}
              or crafting cross-platform{" "}
              <Link
                href="/services/mobile"
                className="font-medium text-[#0a211f] underline decoration-[#c9f06a] underline-offset-2 hover:bg-[#c9f06a]/30 transition-colors rounded px-0.5"
              >
                Mobile Applications
              </Link>
              , our work turns complex business goals into clean, profitable digital products.
            </p>
          </div>

          {/* Key Value Highlights */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
            {[
              "Performance-First Engineering",
              "Data-Driven Growth Strategies",
              "Luxury Editorial Design Standards",
              "Transparent ROI & Analytics",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <FiCheckCircle className="h-5 w-5 text-[#0a211f] shrink-0" />
                <span className="text-sm font-medium normal-text">{item}</span>
              </div>
            ))}
          </div>

          {/* CTA & Interlink Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/our-work"
              className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-inter-tight font-medium transition-all duration-300 shadow-sm group"
            >
              Explore Our Case Studies
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-inter-tight font-semibold normal-text transition-colors hover:opacity-75 px-4 py-3"
            >
              More About Marketing Potter →
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}