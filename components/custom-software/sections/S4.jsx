"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

const DIFFERENTIATORS_STATS = [
  {
    id: "stat-1",
    metric: "100%",
    title: "Custom Code Base",
    description:
      "Startups and enterprises choose us for zero monthly per-seat licensing fees and 100% proprietary source code ownership from day one.",
    linkText: "Explore our architecture standards",
    href: "/contact-us",
  },
  {
    id: "stat-2",
    metric: "Fast",
    title: "Performance & Velocity",
    description:
      "Custom software systems built with Next.js 15, Node.js, and optimized database pipelines delivered with maximum speed and security.",
    linkText: "Schedule a tech stack consultation",
    href: "/contact-us",
  },
  {
    id: "stat-3",
    metric: "Cloud",
    title: "Reliable Cloud Hosting",
    description:
      "Business software hosted on reliable cloud infrastructure, with backups and monitoring agreed in your support plan.",
    linkText: "Discuss hosting and support",
    href: "/contact-us",
  },
  {
    id: "stat-4",
    metric: "ROI",
    title: "Built Around Payback",
    description:
      "We scope software around the manual work, subscriptions and delays it should reduce, so the business case is clear before development.",
    linkText: "Get an estimated cost breakdown",
    href: "/contact-us",
  },
];

export default function S4() {
  return (
    <section className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 overflow-hidden border-b border-[#0a211f]/10">
      
      {/* AMBIENT BACKGROUND GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] lg:w-[900px] h-[600px] lg:h-[900px] bg-gradient-to-br from-[#EEE2CA]/40 via-[#d8ff85]/15 to-transparent blur-[160px] rounded-full pointer-events-none -z-0" />

      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-16 relative z-10 space-y-16 lg:space-y-24">
        
        {/* SECTION HEADER (Matches Reference Center-Aligned Serif Header) */}
        <div className="text-center space-y-3 max-w-4xl mx-auto">
          <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#0a211f]/70 block">
            WHY WE ARE DIFFERENT
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#0a211f] leading-[1.08]">
            The best return on{" "}
            <em className="font-instrument-serif italic font-normal text-[#184d43]">
              your investment
            </em>
          </h2>
        </div>

        {/* 2x2 GRID METRICS SHOWCASE (Exact Match to Reference Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 lg:gap-y-16">
          {DIFFERENTIATORS_STATS.map((item) => (
            <div
              key={item.id}
              className="border-b border-[#0a211f]/15 pb-10 flex flex-col justify-between gap-6 group"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-baseline">
                {/* Left Description Text */}
                <div className="sm:col-span-7 order-2 sm:order-1 space-y-2">
                  <h3 className="text-lg font-bold text-[#0a211f]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0a211f]/70 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Right Giant Metric (Matches Reference Large Editorial Numbers) */}
                <div className="sm:col-span-5 order-1 sm:order-2 text-left sm:text-right">
                  <span className="font-instrument-serif text-6xl sm:text-7xl lg:text-8xl font-normal text-[#0a211f] tracking-tight leading-none group-hover:text-[#184d43] transition-colors">
                    {item.metric}
                  </span>
                </div>
              </div>

              {/* Link CTA Line */}
              <div className="pt-2">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0a211f] hover:text-[#184d43] transition-colors"
                >
                  <span>{item.linkText}</span>
                  <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* APPROACH CLIENT / CONVERSION CALL TO ACTION */}
        <div className="bg-[#0a211f] text-white p-8 sm:p-12 lg:p-16 rounded-[14px] shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#0a211f]">
          
          <div className="space-y-4 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-[#d8ff85] font-mono text-xs">
              <FiCheckCircle />
              <span>READY TO ELEVATE YOUR TECH STACK?</span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight">
              Ready to build custom software that{" "}
              <em className="font-instrument-serif italic text-[#d8ff85]">
                drives real growth?
              </em>
            </h3>
            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
              Book a direct strategy call with our engineering leaders to analyze your existing workflow and receive a custom development proposal within 48 hours.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <Link
              href="/contact-us"
              className="highlight-button-styling w-full sm:w-auto text-center inline-flex items-center justify-center gap-3 font-semibold py-4 px-8 text-xs uppercase tracking-wider transition-all duration-300 shadow-lg"
            >
              <span>Schedule Strategy Call</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact-us"
              className="normal-button w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 font-semibold py-4 px-8 text-xs uppercase tracking-wider border border-white/20 transition-all duration-300"
            >
              <span>Request Quote</span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}