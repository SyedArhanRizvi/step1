"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const PROJECT_STATS = [
  {
    metric: "120+",
    title: "Mobile Products Delivered",
    description:
      "Enterprise and high-growth startup mobile applications architected, built, and successfully deployed on iOS & Android.",
    linkHref: "/case-studies",
    linkLabel: "Explore Case Studies",
  },
  {
    metric: "15M+",
    title: "Active Monthly End-Users",
    description:
      "Scalable infrastructure designed to seamlessly process millions of concurrent user sessions without latency or downtime.",
    linkHref: "/services/mobile/app-architecture-audit",
    linkLabel: "See System Architecture",
  },
  {
    metric: "99.9%",
    title: "Crash-Free Session SLA",
    description:
      "Rigorous automated testing pipelines and thread-offloaded engineering ensuring industry-leading app stability.",
    linkHref: "/services/mobile/react-native-apps",
    linkLabel: "View Performance Benchmarks",
  },
  {
    metric: "4.9/5",
    title: "Average Store Rating",
    description:
      "Consistently high user satisfaction driven by intuitive micro-interactions, low latency, and offline-first dependability.",
    linkHref: "/contact-us",
    linkLabel: "Start Your Next Project",
  },
];

export default function S6() {
  return (
    <section className="relative w-full background-color2 py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16 font-inter-tight normal-text overflow-hidden border-t border-t-[#0a211f]/20">
      <div className="mx-auto w-full max-w-[1366px] space-y-16 sm:space-y-24">
        
        {/* Top Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.25em] uppercase opacity-70">
            PROVEN TRACK RECORD IN NUMBERS
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tight leading-[1.08] text-[#0a211f]">
            Engineering mobile impact{" "}
            <em className="font-instrument-serif italic font-normal text-[#0a211f]">
              backed by data
            </em>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed opacity-80 max-w-2xl mx-auto pt-2">
            A snapshot of our engineering scale, product stability benchmarks, and enterprise track record across global platforms.
          </p>
        </div>

        {/* Reference Image Layout Grid (2x2 with Large Metrics & Divider Borders) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-x-16 lg:gap-y-20 relative">
          {PROJECT_STATS.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-start justify-between gap-6 sm:gap-8 pb-10 border-b border-[#0a211f]/15"
            >
              {/* Left Column: Descriptive Text & Interlink */}
              <div className="order-2 sm:order-1 flex-1 space-y-4">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0a211f]">
                  {stat.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#0a211f]/75 font-normal">
                  {stat.description}
                </p>
                <div className="pt-2">
                  <Link
                    href={stat.linkHref}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-[#0a211f] hover:opacity-70 transition-opacity group"
                  >
                    <span>{stat.linkLabel}</span>
                    <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Large Display Number Metric */}
              <div className="order-1 sm:order-2 shrink-0">
                <span className="font-instrument-serif italic text-6xl sm:text-7xl lg:text-8xl text-[#0a211f] tracking-tight leading-none block">
                  {stat.metric}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}