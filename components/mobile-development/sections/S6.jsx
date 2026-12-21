"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const PROJECT_STATS = [
  {
    metric: "iOS",
    title: "Android & iOS Development",
    description:
      "Mobile applications planned, built and prepared for release on Android and iOS, based on your product requirements.",
    linkHref: "/contact-us",
    linkLabel: "Discuss Your App",
  },
  {
    metric: "API",
    title: "Backend & Integrations",
    description:
      "APIs, admin panels, payments and third-party integrations scoped around what your app actually needs.",
    linkHref: "/contact-us",
    linkLabel: "Plan Your Architecture",
  },
  {
    metric: "Test",
    title: "Testing Before Release",
    description:
      "Device testing, bug fixing and release checks before submission to the app stores.",
    linkHref: "/contact-us",
    linkLabel: "Ask About Testing",
  },
  {
    metric: "UX",
    title: "Simple, Usable Design",
    description:
      "Clean screens and flows designed around the actions your users need to complete.",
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
            HOW WE APPROACH MOBILE APPS
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tight leading-[1.08] text-[#0a211f]">
            Mobile apps planned{" "}
            <em className="font-instrument-serif italic font-normal text-[#0a211f]">
              around your users
            </em>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed opacity-80 max-w-2xl mx-auto pt-2">
            A practical approach to planning, building and releasing a mobile app without unnecessary features or inflated promises.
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