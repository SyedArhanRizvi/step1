"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiTrendingUp,
  FiZap,
  FiShieldCheck,
  FiCpu,
  FiDollarSign,
  FiClock,
} from "react-icons/fi"; // Adjust import to "react-icons/fi" as needed

const METRICS_DATA = [
  {
    category: "Performance & Speed",
    usScore: 98,
    othersScore: 62,
    usLabel: "98/100 (Lighthouse)",
    othersLabel: "62/100 (Bloated Bundles)",
    icon: FiZap,
    description: "Sub-second load times via edge distribution and automated code-splitting.",
  },
  {
    category: "Development Velocity",
    usScore: 92,
    othersScore: 45,
    usLabel: "2x Faster Delivery",
    othersLabel: "Legacy Bottlenecks",
    icon: FiClock,
    description: "Reusable component libraries and modern CI/CD pipelines cut lead time in half.",
  },
  {
    category: "Code Quality & Architecture",
    usScore: 96,
    othersScore: 54,
    usLabel: "Strict Types & Tests",
    othersLabel: "Technical Debt High",
    icon: FiCpu,
    description: "End-to-end TypeScript, strict linting, and 90%+ test coverage out of the box.",
  },
  {
    category: "Long-term ROI & Maintenance",
    usScore: 95,
    othersScore: 40,
    usLabel: "60% Lower TCO",
    othersLabel: "High Refactoring Costs",
    icon: FiDollarSign,
    description: "Scalable architecture prevents expensive total rebuilds every two years.",
  },
];

const FEATURE_COMPARISON = [
  {
    feature: "Architecture",
    us: "Modern React/Next.js & Native Ecosystem",
    others: "Monolithic or outdated legacy setups",
  },
  {
    feature: "UI/UX & Motion",
    us: "60 FPS GSAP & Native Micro-animations",
    others: "Basic CSS transitions or template plugins",
  },
  {
    feature: "Code Ownership",
    us: "100% Client Ownership & Clean Docs",
    others: "Vendor lock-in & undocumented code",
  },
  {
    feature: "Post-Launch Support",
    us: "Agreed support plan after launch",
    others: "Slow email ticketing queues",
  },
];

export default function S8() {
  const [activeTab, setActiveTab] = useState("bars");

  return (
    <section className="background-color2 relative w-full overflow-hidden px-4 py-16 sm:px-8 sm:py-28 lg:px-12 lg:py-36 border-t border-[#0a211f]/10">
      {/* Background Decorative Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(#0a211f 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* HEADER SECTION */}
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:mb-20">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 sm:w-10 bg-[#0a211f]/40" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#0a211f]/70 font-semibold">
                08 / Why Choose Us
              </span>
            </div>

            <h2 className="normal-text text-[2.2rem] xs:text-[2.6rem] sm:text-[3.8rem] lg:text-[5rem] leading-[0.98] tracking-[-0.03em] font-light">
              Engineering impact.
              <br />
              <em className="font-instrument-serif italic font-normal">
                Measured in metrics.
              </em>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="normal-text text-sm sm:text-base leading-relaxed opacity-80">
              We don’t just build applications-we engineer high-performing digital platforms designed to outperform conventional agency alternatives across speed, quality, and lifetime ROI.
            </p>
          </div>
        </div>

        {/* VIEW TOGGLE SWITCH */}
        <div className="mb-8 flex items-center justify-between border-b border-[#0a211f]/15 pb-4">
          <div className="flex items-center gap-2 rounded-full border border-[#0a211f]/15 bg-[#0a211f]/5 p-1">
            <button
              onClick={() => setActiveTab("bars")}
              className={`rounded-full px-4 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 ${
                activeTab === "bars"
                  ? "background-color text-white shadow-md"
                  : "normal-text hover:opacity-70"
              }`}
            >
              Benchmark Metrics
            </button>
            <button
              onClick={() => setActiveTab("table")}
              className={`rounded-full px-4 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 ${
                activeTab === "table"
                  ? "background-color text-white shadow-md"
                  : "normal-text hover:opacity-70"
              }`}
            >
              Feature Breakdown
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 font-mono text-xs opacity-60">
            <span className="inline-block h-2 w-2 rounded-full bg-[#0a211f]" />
            <span>Updated 2026 Audit Standards</span>
          </div>
        </div>

        {/* VIEW 1: COMPARISON BARS / CHARTS */}
        {activeTab === "bars" && (
          <div className="grid gap-6 lg:grid-cols-2">
            {METRICS_DATA.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative rounded-2xl border border-[#0a211f]/10 bg-white/70 p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:border-[#0a211f]/30 hover:shadow-xl"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl background-color text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="normal-text text-lg sm:text-xl font-medium tracking-tight">
                        {item.category}
                      </h3>
                    </div>
                  </div>

                  <p className="normal-text mb-6 text-xs sm:text-sm leading-relaxed opacity-75">
                    {item.description}
                  </p>

                  {/* BAR 1: US */}
                  <div className="mb-4">
                    <div className="mb-1.5 flex justify-between font-mono text-xs">
                      <span className="normal-text font-bold">Us (Our Standard)</span>
                      <span className="normal-text font-bold">{item.usLabel}</span>
                    </div>
                    <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#0a211f]/10 p-0.5">
                      <div
                        className="h-full rounded-full bg-[#0a211f] transition-all duration-1000 ease-out group-hover:bg-[#184d43]"
                        style={{ width: `${item.usScore}%` }}
                      />
                    </div>
                  </div>

                  {/* BAR 2: OTHERS */}
                  <div>
                    <div className="mb-1.5 flex justify-between font-mono text-xs opacity-60">
                      <span>Traditional Agencies / Freelancers</span>
                      <span>{item.othersLabel}</span>
                    </div>
                    <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#0a211f]/10 p-0.5">
                      <div
                        className="h-full rounded-full bg-[#0a211f]/30 transition-all duration-1000 ease-out"
                        style={{ width: `${item.othersScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 2: COMPARISON TABLE */}
        {activeTab === "table" && (
          <div className="overflow-hidden rounded-2xl border border-[#0a211f]/15 bg-white/80 backdrop-blur-md">
            <div className="grid grid-cols-12 background-color p-4 font-mono text-xs uppercase tracking-wider text-white">
              <div className="col-span-4 sm:col-span-3">Deliverable / Standard</div>
              <div className="col-span-4 sm:col-span-5 text-emerald-300 font-bold">Our Approach</div>
              <div className="col-span-4 sm:col-span-4 opacity-60">Other Agencies</div>
            </div>

            <div className="divide-y divide-[#0a211f]/10">
              {FEATURE_COMPARISON.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 items-center p-4 sm:p-6 text-xs sm:text-sm transition-colors hover:bg-[#0a211f]/5"
                >
                  <div className="col-span-4 sm:col-span-3 font-medium normal-text">
                    {row.feature}
                  </div>
                  <div className="col-span-4 sm:col-span-5 flex items-center gap-2 font-semibold text-[#0a211f]">
                    <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{row.us}</span>
                  </div>
                  <div className="col-span-4 sm:col-span-4 flex items-center gap-2 opacity-60">
                    <FiXCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    <span>{row.others}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INTERLINKING & CALL TO ACTION CARD */}
        <div className="mt-12 sm:mt-16 rounded-3xl background-color p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#d8ff85]">
                Proven ROI Framework
              </span>
              <h3 className="text-2xl xs:text-3xl sm:text-4xl font-light leading-tight tracking-tight">
                Ready to elevate your engineering standard?
              </h3>
              <p className="mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-white/70">
                Explore our full technical services or schedule a code audit to see how your current codebase compares against modern performance benchmarks.
              </p>

              {/* INTERLINKS */}
              <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs">
                <Link
                  href="/app-development"
                  className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-white/80 transition-colors hover:border-[#d8ff85] hover:text-[#d8ff85]"
                >
                  Mobile Engineering
                  <FiArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  href="/website-devlopment"
                  className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-white/80 transition-colors hover:border-[#d8ff85] hover:text-[#d8ff85]"
                >
                  Web Platforms
                  <FiArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  href="/customer-stories"
                  className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-white/80 transition-colors hover:border-[#d8ff85] hover:text-[#d8ff85]"
                >
                  Case Studies & Metrics
                  <FiArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* CTAS */}
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end justify-center">
              <Link
                href="/contact-us"
                className="highlight-button-styling inline-flex items-center justify-center gap-2 px-8 py-4 font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-lg"
              >
                Start Your Project
                <FiArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 font-mono text-xs uppercase tracking-wider text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0a211f]"
              >
                Request Free Audit
              </Link>
            </div>
          </div>

          {/* Background Accent Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#d8ff85]/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}