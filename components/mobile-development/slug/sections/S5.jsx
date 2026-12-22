"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiCheck,
  FiX,
  FiArrowUpRight,
  FiLayers,
  FiBarChart2,
} from "react-icons/fi";

const DEFAULT_S5_DATA = {
  chapterNumber: "CHAPTER 05 / THE ADVANTAGE",
  titlePrefix: "Why Our Android",
  highlightedTitle: "Engineering Outperforms.",
  shortDescription:
    "We don't build generic web wrappers or bloatware. We engineer native, zero-lag Android applications with low-level runtime optimizations, modular architecture, and military-grade security.",
  differentiators: [
    {
      id: "architecture",
      title: "Clean Architecture vs. Monolithic Bloat",
      tag: "Runtime Architecture",
      imageTag: "image_agent_tag_13223616342336442530",
      imageAlt: "Native and cross-platform mobile app architecture for fast performance",
      ourWay: "Modular MVVM/MVI with Hilt dependency injection, isolated feature modules, and strict protocol boundaries.",
      othersWay: "Monolithic, tightly coupled spaghetti code that crashes on updates and scales poorly under load.",
      metric: "Tested Before Release",
      interlink: { label: "Explore Architecture Specs", href: "/app-development/android-apps" },
    },
    {
      id: "performance",
      title: "120Hz Vulkan Canvas vs. Laggy WebViews",
      tag: "Rendering Engine",
      imageTag: "image_agent_tag_13223616342336443044",
      imageAlt: "Fast, smooth mobile app UI performance for Android and iOS users",
      ourWay: "Native Jetpack Compose accelerated via Skia & Vulkan APIs for constant 60–120 FPS fluid motion.",
      othersWay: "Hybrid WebViews masked as native apps, leading to frame drops, battery drain, and sluggish scrolling.",
      metric: "120 FPS Native",
      interlink: { label: "View Kotlin UI Capabilities", href: "/app-development/android-apps" },
    },
    {
      id: "security",
      title: "R8 Obfuscation vs. Plain Bytecode",
      tag: "Security & Hardening",
      imageTag: "image_agent_tag_13223616342336442787",
      imageAlt: "Secure mobile app development with data protection best practices",
      ourWay: "Hardened R8/ProGuard rules, EncryptedSharedPreferences, biometric keystores, and anti-reverse engineering.",
      othersWay: "Standard compiled binaries easily decompiled with default reverse-engineering utilities.",
      metric: "Banking-Grade Security",
      interlink: { label: "Hardware & Security Engineering", href: "/app-development" },
    },
    {
      id: "lifecycle",
      title: "Automated Fastlane CI/CD vs. Manual Releases",
      tag: "Deployment Pipeline",
      imageTag: "image_agent_tag_13223616342336443301",
      imageAlt: "Mobile app testing and deployment pipeline for reliable releases",
      ourWay: "Continuous testing, automated Play Store staging tracks, LeakCanary profiling, and automated builds.",
      othersWay: "Manual APK compilation, untested production pushes, and delayed bug fixes.",
      metric: "< 8 Min CI Deployment",
      interlink: { label: "Cross-Platform Workflows", href: "/app-development/cross-platform-apps" },
    },
  ],
  comparisonTable: [
    { feature: "UI Engine", us: "Jetpack Compose + Vulkan", others: "WebView / Hybrid Wrappers" },
    { feature: "Memory Optimization", us: "LeakCanary & Custom Heap GC", others: "Standard Garbage Collection" },
    { feature: "Cold Start Time", us: "< 400ms Sub-Second", others: "2.5s - 4.0s Delayed" },
    { feature: "Security Layer", us: "Keystore + R8 Obfuscation", others: "Basic ProGuard Defaults" },
  ],
  stats: [
    { label: "App Boot Speed", value: "3x Faster" },
    { label: "Battery Efficiency", value: "40% Savings" },
    { label: "Frame Rate Stability", value: "120Hz Target" },
    { label: "Code Reusability", value: "Modular Core" },
  ],
  relatedLinks: [
    { name: "iOS Engineering Difference", href: "/app-development/cross-platform-apps" },
    { name: "Enterprise Modular SDKs", href: "/app-development" },
  ],
};

export default function S5({ serviceData }) {
  const {
    chapterNumber,
    titlePrefix,
    highlightedTitle,
    shortDescription,
    differentiators,
    comparisonTable,
    stats,
    relatedLinks,
  } = serviceData;

  const [activeTab, setActiveTab] = useState(0);
  const active = differentiators[activeTab];

  return (
    <section className="background-color2 relative w-full overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-28 font-inter-tight">
      {/* 1400px MAX CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* SECTION EYEBROW ROW */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#0a211f]/8">
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase normal-text opacity-50">
            {chapterNumber}
          </span>
        </div>

        {/* SECTION HEADER INTRO */}
        <div className="max-w-2xl mb-14">
          <h2 className="normal-text text-3xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight font-light mb-6">
            {titlePrefix}{" "}
            <em className="font-instrument-serif italic font-normal block sm:inline">
              {highlightedTitle}
            </em>
          </h2>
          <p className="normal-text text-sm sm:text-base lg:text-lg leading-relaxed opacity-60">
            {shortDescription}
          </p>
        </div>

        {/* INTERACTIVE COMPARISON SHOWCASE */}
        <div className="grid gap-8 lg:grid-cols-12 items-start mb-16">

          {/* LEFT: PILLAR SELECTORS */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] normal-text opacity-45 mb-2">
              Engineering pillars
            </div>

            {differentiators.map((diff, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={diff.id}
                  onClick={() => setActiveTab(idx)}
                  className={`group text-left p-5 rounded-2xl border transition-all duration-300 w-full cursor-pointer ${
                    isActive
                      ? "bg-[#0a211f] text-white border-[#0a211f] shadow-lg"
                      : "bg-white normal-text border-[#0a211f]/8 hover:border-[#0a211f]/25 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span
                        className={`text-[11px] uppercase tracking-wide font-medium block mb-1 ${
                          isActive ? "text-white/55" : "normal-text opacity-45"
                        }`}
                      >
                        {diff.tag}
                      </span>
                      <h3 className="text-base font-semibold leading-snug">
                        {diff.title}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-[#0a211f]/[0.05] normal-text opacity-70"
                      }`}
                    >
                      {diff.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: COMPARISON DETAIL */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#0a211f]/8 bg-white p-6 sm:p-9 shadow-[0_20px_60px_-25px_rgba(10,33,31,0.15)]">

              {/* IMAGE SHOWCASE */}
              <div className="relative h-48 sm:h-56 w-full rounded-[20px] overflow-hidden mb-7 bg-[#0a211f]/[0.03]">
                <img loading="lazy" decoding="async"
                  src={active.imageTag}
                  alt={`${active.imageAlt} — mobile app development services in Delhi NCR`} title={active.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 backdrop-blur px-3.5 py-1.5 text-xs font-medium normal-text shadow-sm">
                    {active.tag}
                  </span>
                  <span className="rounded-full bg-[#0a211f] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm">
                    {active.metric}
                  </span>
                </div>
              </div>

              {/* OUR APPROACH VS INDUSTRY AVERAGE */}
              <div className="grid gap-4 sm:grid-cols-2 mb-7">

                {/* OUR WAY */}
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5">
                  <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold text-emerald-800">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <FiCheck className="h-3 w-3" />
                    </div>
                    <span>Our engineering</span>
                  </div>
                  <p className="text-sm normal-text leading-relaxed opacity-80">
                    {active.ourWay}
                  </p>
                </div>

                {/* OTHERS WAY */}
                <div className="rounded-2xl border border-[#0a211f]/8 bg-[#0a211f]/[0.02] p-5">
                  <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold normal-text opacity-50">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0a211f]/15 normal-text">
                      <FiX className="h-3 w-3" />
                    </div>
                    <span>Industry average</span>
                  </div>
                  <p className="text-sm normal-text leading-relaxed opacity-55">
                    {active.othersWay}
                  </p>
                </div>
              </div>

              {/* FOOTER LINK */}
              <div className="pt-5 border-t border-[#0a211f]/8">
                <Link
                  href={active.interlink.href}
                  className="group inline-flex items-center gap-2 text-sm font-semibold normal-text"
                >
                  <span className="relative">
                    {active.interlink.label}
                    <span className="absolute left-0 -bottom-0.5 h-px w-full bg-current scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* COMPARISON TABLE */}
        <div className="rounded-[28px] border border-[#0a211f]/8 bg-white p-6 sm:p-9 shadow-[0_20px_60px_-25px_rgba(10,33,31,0.12)] mb-14">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] normal-text opacity-45 mb-7">
            <FiBarChart2 className="h-4 w-4" />
            <span>Side-by-side comparison</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#0a211f]/8">
                  <th className="py-3.5 px-4 font-semibold normal-text opacity-45 text-xs uppercase tracking-wide">
                    What matters
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-emerald-800 text-xs uppercase tracking-wide">
                    Our standard
                  </th>
                  <th className="py-3.5 px-4 font-semibold normal-text opacity-45 text-xs uppercase tracking-wide">
                    Conventional agency
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0a211f]/6">
                {comparisonTable.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#0a211f]/[0.02] transition-colors">
                    <td className="py-4 px-4 font-medium normal-text">{row.feature}</td>
                    <td className="py-4 px-4 font-semibold text-emerald-800 bg-emerald-50/40 rounded-lg">
                      {row.us}
                    </td>
                    <td className="py-4 px-4 normal-text opacity-55">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* METRICS STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#0a211f]/8">
          {stats.map((stat, sIdx) => (
            <div
              key={sIdx}
              className="rounded-2xl border border-[#0a211f]/8 bg-white/70 p-5 text-center sm:text-left"
            >
              <div className="text-[11px] uppercase tracking-wide normal-text opacity-50 mb-1.5">
                {stat.label}
              </div>
              <div className="text-lg sm:text-xl font-medium normal-text">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER INTERLINKS */}
        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 rounded-2xl bg-white/60 border border-[#0a211f]/8 p-5 sm:px-7">
          <div className="flex items-center gap-2 text-sm normal-text opacity-60">
            <FiLayers className="h-4 w-4" />
            <span>Related services:</span>
          </div>
          {relatedLinks.map((rel, rIdx) => (
            <Link
              key={rIdx}
              href={rel.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold normal-text hover:opacity-70 transition-opacity"
            >
              <span>{rel.name}</span>
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}