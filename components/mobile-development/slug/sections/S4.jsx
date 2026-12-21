"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiGitCommit,
  FiCheckCircle,
  FiArrowUpRight,
  FiLayers,
} from "react-icons/fi";

const DEFAULT_S4_DATA = {
  chapterNumber: "CHAPTER 04 / METHODOLOGY ENGINE",
  titlePrefix: "Interactive",
  highlightedTitle: "Android Engineering Lifecycle.",
  shortDescription:
    "Explore how we build production-grade Android apps. Toggle between our step-by-step engineering timeline and active sprint deliverables.",
  phases: [
    {
      id: "phase-1",
      number: "01",
      name: "Architecture & Blueprints",
      sprintTag: "Sprint 01",
      status: "Verified Schema",
      imageTag: "image_agent_tag_13223616342336442530",
      imageAlt: "Android app development architecture and planning in Greater Noida",
      summary:
        "Drafting clean MVVM/MVI application contracts, database schemas, and Binder IPC proxy interfaces before writing single line of UI.",
      commitHash: "git commit -m 'arch: init Hilt modules & Room migration schemas'",
      deliverables: [
        "Repository Pattern & Clean Domain Layers",
        "SQLite Room Database Schema Mapping",
        "OAuth2 & Biometric Hardware Handshake",
        "Protobuf & REST API Contract Definitions",
      ],
      interlink: {
        label: "View Clean Architecture Specs",
        href: "/app-development/android-apps",
      },
    },
    {
      id: "phase-2",
      number: "02",
      name: "Declarative Jetpack UI",
      sprintTag: "Sprint 02 - 04",
      status: "60 FPS Targeted",
      imageTag: "image_agent_tag_13223616342336443044",
      imageAlt: "Mobile app UI UX design, wireframing and prototyping in Delhi NCR",
      summary:
        "Building atomic Jetpack Compose views, setting up non-blocking Kotlin Coroutines, and binding reactive StateFlow streams.",
      commitHash: "git commit -m 'feat: compose UI components with async StateFlow'",
      deliverables: [
        "Fluid Jetpack Compose Custom Canvas Nodes",
        "Offline-First Data Sync with Room Engine",
        "Coroutines Worker for Background Threads",
        "Dynamic Dark Mode & Material 3 Theming",
      ],
      interlink: {
        label: "Explore Kotlin UI Stack",
        href: "/app-development/android-apps",
      },
    },
    {
      id: "phase-3",
      number: "03",
      name: "Memory Profiling & Hardening",
      sprintTag: "Sprint 05",
      status: "Zero Leaks",
      imageTag: "image_agent_tag_13223616342336442787",
      imageAlt: "Android app development and performance optimisation by Marketing Potter",
      summary:
        "Rigorous performance tuning using Android Profiler, LeakCanary heap tracking, and R8/ProGuard code obfuscation.",
      commitHash: "git commit -m 'security: R8 ProGuard obfuscation & LeakCanary pass'",
      deliverables: [
        "Memory and performance checks during testing",
        "Sub-Second Cold Boot & Warm Boot Tuning",
        "Espresso & UI Automator Integration Tests",
        "Hardware CameraX & Sensor Calibration",
      ],
      interlink: {
        label: "Hardware & Security Engineering",
        href: "/app-development",
      },
    },
    {
      id: "phase-4",
      number: "04",
      name: "Play Store CI/CD Deployment",
      sprintTag: "Sprint 06",
      status: "Production Ready",
      imageTag: "image_agent_tag_13223616342336443301",
      imageAlt: "Android app launch and Google Play Store deployment support",
      summary:
        "Automated build pipelines pushing verified AAB binaries directly to Google Play Console staging tracks with Crashlytics monitoring.",
      commitHash: "git commit -m 'ci: Fastlane Play Console release track V15'",
      deliverables: [
        "Automated Fastlane Deployment Pipeline",
        "Firebase Crashlytics & Realtime Analytics",
        "Google Play V15 API 35 Compliance Shield",
        "Staged Rollout & Remote Config Controls",
      ],
      interlink: {
        label: "Parallel Cross-Platform Stacks",
        href: "/app-development/cross-platform-apps",
      },
    },
  ],
  stats: [
    { label: "Pipeline Speed", value: "< 8 Min CI Build" },
    { label: "Test Coverage", value: "88%+ Automated" },
    { label: "Target FPS", value: "120Hz Fluid" },
    { label: "Memory Overhead", value: "< 45MB Footprint" },
  ],
  relatedLinks: [
    { name: "iOS Engineering Workflow", href: "/app-development/ios-apps" },
    { name: "Enterprise SDK Modules", href: "/app-development" },
  ],
};

export default function S4({ serviceData }) {
  const {
    chapterNumber,
    titlePrefix,
    highlightedTitle,
    shortDescription,
    phases,
    stats,
    relatedLinks,
  } = serviceData;

  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState("timeline");

  return (
    <section className="background-color2 relative w-full overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-28 font-inter-tight">
      {/* 1400px MAX CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* CHAPTER HEADER */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#0a211f]/8">
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase normal-text opacity-50">
            {chapterNumber}
          </span>

          {/* VIEW SWITCHER TOGGLE */}
          <div className="flex items-center gap-1 rounded-full border border-[#0a211f]/10 bg-white p-1 shadow-sm">
            <button
              onClick={() => setViewMode("timeline")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 ${
                viewMode === "timeline"
                  ? "bg-[#0a211f] text-white shadow-sm"
                  : "normal-text opacity-60 hover:opacity-100"
              }`}
            >
              Timeline view
            </button>
            <button
              onClick={() => setViewMode("kanban")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 ${
                viewMode === "kanban"
                  ? "bg-[#0a211f] text-white shadow-sm"
                  : "normal-text opacity-60 hover:opacity-100"
              }`}
            >
              Grid view
            </button>
          </div>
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

        {/* VIEW MODE 1: TIMELINE */}
        {viewMode === "timeline" && (
          <div className="space-y-8">
            {/* PHASE SELECTOR STRIP */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {phases.map((phase, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={phase.id}
                    onClick={() => setActiveTab(idx)}
                    className={`group text-left p-5 rounded-2xl border transition-all duration-300 relative cursor-pointer ${
                      isActive
                        ? "bg-[#0a211f] text-white border-[#0a211f] shadow-lg"
                        : "bg-white normal-text border-[#0a211f]/8 hover:border-[#0a211f]/25 hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-semibold ${
                          isActive ? "text-white/60" : "normal-text opacity-40"
                        }`}
                      >
                        Phase {phase.number}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-[#0a211f]/[0.05] normal-text opacity-60"
                        }`}
                      >
                        {phase.sprintTag}
                      </span>
                    </div>
                    <div className="font-semibold text-sm sm:text-base leading-snug">
                      {phase.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* EXPANDED PHASE DETAIL CARD */}
            <div className="rounded-[28px] border border-[#0a211f]/8 bg-white p-6 sm:p-9 shadow-[0_20px_60px_-25px_rgba(10,33,31,0.15)]">
              <div className="grid gap-8 lg:grid-cols-12 items-center">

                {/* LEFT CONTENT AREA */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#0a211f]/8">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide normal-text opacity-50 block mb-1.5">
                        {phases[activeTab].sprintTag} · {phases[activeTab].status}
                      </span>
                      <h3 className="normal-text text-2xl sm:text-3xl font-medium tracking-tight">
                        {phases[activeTab].name}
                      </h3>
                    </div>
                  </div>

                  <p className="normal-text text-sm sm:text-base leading-relaxed opacity-65 mb-6">
                    {phases[activeTab].summary}
                  </p>

                  {/* REFERENCE CAPTION (was terminal strip) */}
                  <div className="flex items-center gap-2.5 text-xs normal-text opacity-40 mb-8">
                    <FiGitCommit className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{phases[activeTab].commitHash}</span>
                  </div>

                  {/* DELIVERABLES */}
                  <div className="mb-8">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] normal-text opacity-45 mb-4">
                      What this phase delivers
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {phases[activeTab].deliverables.map((item, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-start gap-2.5 rounded-xl bg-[#0a211f]/[0.03] p-3.5"
                        >
                          <FiCheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-sm font-medium normal-text leading-snug">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* INTERLINK FOOTER */}
                  <div className="pt-5 border-t border-[#0a211f]/8">
                    <Link
                      href={phases[activeTab].interlink.href}
                      className="group inline-flex items-center gap-2 text-sm font-semibold normal-text"
                    >
                      <span className="relative">
                        {phases[activeTab].interlink.label}
                        <span className="absolute left-0 -bottom-0.5 h-px w-full bg-current scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                      </span>
                      <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                {/* RIGHT IMAGE DISPLAY */}
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-[20px] bg-[#0a211f]/[0.03] shadow-md group">
                    <img loading="lazy" decoding="async"
                      src={phases[activeTab].imageTag}
                      alt={`${phases[activeTab].imageAlt} — mobile app development in Greater Noida`} title={phases[activeTab].imageAlt}
                      className="h-64 sm:h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block rounded-full bg-white/95 backdrop-blur px-3.5 py-1.5 text-xs font-medium normal-text shadow-sm">
                        {phases[activeTab].name}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: GRID */}
        {viewMode === "kanban" && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className="rounded-[20px] border border-[#0a211f]/8 bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-[0_20px_45px_-20px_rgba(10,33,31,0.25)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  {/* CARD IMAGE HEADER */}
                  <div className="relative h-40 w-full overflow-hidden bg-[#0a211f]/[0.03]">
                    <img loading="lazy" decoding="async"
                      src={phase.imageTag}
                      alt={`${phase.imageAlt} — app development process by Marketing Potter`} title={phase.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-semibold normal-text shadow-sm">
                      {phase.status}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <span className="text-xs font-semibold normal-text opacity-45 block mb-2">
                      {phase.sprintTag}
                    </span>

                    <h3 className="font-semibold text-base normal-text mb-2 tracking-tight">
                      {phase.name}
                    </h3>
                    <p className="text-sm normal-text opacity-60 leading-relaxed mb-4">
                      {phase.summary}
                    </p>

                    <div className="space-y-2 mb-2">
                      {phase.deliverables.slice(0, 3).map((item, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-center gap-2 text-xs font-medium normal-text opacity-70"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0">
                  <Link
                    href={phase.interlink.href}
                    className="group flex items-center justify-between rounded-xl bg-[#0a211f]/[0.04] p-3 text-sm font-semibold normal-text hover:bg-[#0a211f] hover:text-white transition-colors duration-300"
                  >
                    <span>Explore this phase</span>
                    <FiArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* METRICS STRIP */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#0a211f]/8">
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