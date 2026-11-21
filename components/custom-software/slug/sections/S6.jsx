"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiZap, FiCode, FiShield, FiTrendingUp } from "react-icons/fi";

const DEFAULT_DIFFERENTIATORS = {
  sectionTag: "WHY WE ARE DIFFERENT",
  titlePrefix: "The best return on",
  titleItalic: "your investment",
  features: [
    {
      id: "code-base",
      statNumber: "100%",
      statLabel: "",
      title: "Proprietary Codebase",
      description:
        "Zero monthly per-seat licensing fees. Get 100% full IP source code ownership and total operational control from day one.",
      linkText: "Explore Architecture Standards",
      href: "/services/software",
      icon: FiCode,
    },
    {
      id: "performance",
      statNumber: "10x",
      statLabel: "",
      title: "Velocity & Scalability",
      description:
        "High-performance microservices and modern Next.js 15 SSR architecture built to outpace legacy SaaS platforms by multiples.",
      linkText: "Schedule Tech Consultation",
      href: "/contact-us",
      icon: FiZap,
    },
    {
      id: "uptime",
      statNumber: "99.9%",
      statLabel: "",
      title: "Guaranteed SLA Uptime",
      description:
        "Engineered on fault-tolerant cloud infrastructure to ensure high availability, zero data loss, and uninterrupted 24/7 business continuity.",
      linkText: "Review Enterprise SLAs",
      href: "/about",
      icon: FiShield,
    },
    {
      id: "payback",
      statNumber: "6",
      statLabel: "Months",
      title: "Accelerated ROI Payback",
      description:
        "Eliminate redundant SaaS subscriptions and automate internal workflows to recoup total software development costs in under half a year.",
      linkText: "View Case Studies",
      href: "/work",
      icon: FiTrendingUp,
    },
  ],
};

export default function S6({ data }) {
  const content = { ...DEFAULT_DIFFERENTIATORS, ...data };
  const featuresList = content.features || DEFAULT_DIFFERENTIATORS.features;

  return (
    <section className="w-full background-color2 font-inter-tight normal-text py-20 lg:py-32 px-5 sm:px-10 lg:px-16 border-b border-[#0a211f]/10 relative overflow-hidden">
      
      {/* Subtle Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-[#d8ff85]/15 via-[#EEE2CA]/20 to-transparent blur-[140px] pointer-events-none -z-0" />

      <div className="mx-auto w-full max-w-[1400px] relative z-10 space-y-14 lg:space-y-20">
        
        {/* SECTION HEADER */}
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#0a211f]/5 border border-[#0a211f]/10 px-4 py-1.5 rounded-full shadow-sm mb-1">
            <span className="w-2 h-2 rounded-full bg-[#184d43] animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-widest text-[#0a211f] uppercase">
              {content.sectionTag}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0a211f] leading-[1.08]">
            {content.titlePrefix}{" "}
            <span className="font-instrument-serif italic font-normal text-[#184d43]">
              {content.titleItalic}
            </span>
          </h2>
        </div>

        {/* 2x2 INTERACTIVE GRID CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuresList.map((item, index) => {
            const Icon = item.icon || FiZap;

            return (
              <Link
                key={item.id || index}
                href={item.href || "#"}
                className="group relative flex flex-col justify-between p-8 sm:p-10 rounded-[24px] bg-white/60 hover:bg-white border border-[#0a211f]/10 hover:border-[#0a211f]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                {/* Top Row: Icon Badge & Stat Number */}
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="p-3 rounded-2xl bg-[#0a211f]/5 group-hover:bg-[#0a211f] text-[#0a211f] group-hover:text-[#d8ff85] transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="text-right">
                    <div className="font-instrument-serif text-5xl sm:text-7xl lg:text-8xl text-[#0a211f] leading-none tracking-tight font-normal group-hover:scale-105 transition-transform duration-500 origin-right">
                      {item.statNumber}
                    </div>
                    {item.statLabel && (
                      <div className="font-instrument-serif text-3xl sm:text-4xl lg:text-5xl text-[#0a211f] leading-tight -mt-1">
                        {item.statLabel}
                      </div>
                    )}
                  </div>
                </div>

                {/* Middle Row: Content */}
                <div className="space-y-3 mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0a211f] group-hover:text-[#184d43] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-[#0a211f]/75 text-sm sm:text-base leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row: Link Footer */}
                <div className="pt-6 border-t border-[#0a211f]/10 flex items-center justify-between text-xs font-mono font-bold text-[#0a211f] uppercase tracking-wider">
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    {item.linkText}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#0a211f]/5 group-hover:bg-[#d8ff85] group-hover:text-[#0a211f] flex items-center justify-center transition-colors duration-300">
                    <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>

              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}