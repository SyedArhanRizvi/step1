"use client";

import React from "react";
import Link from "next/link";
import { FiSmartphone, FiRepeat, FiArrowUpRight } from "react-icons/fi";

const SERVICES_ITEMS = [
  {
    id: "android",
    number: "01",
    label: "Android App Development",
    subtitle: "Native Android Development",
    description:
      "Intuitive, high-performance Android applications built with Kotlin and Jetpack Compose-featuring smooth data sync, push notifications, and scalable backends.",
    tags: ["Kotlin", "Jetpack Compose", "Android SDK"],
    href: "/app-development/android-apps",
    icon: FiSmartphone,
    image: "/app-development/Neon Android Development Showcase.jpg",
  },
  {
    id: "ios",
    number: "02",
    label: "iOS App Development",
    subtitle: "Native iOS Development",
    description:
      "Clean, secure iPhone and iPad experiences engineered with Swift and SwiftUI, following Apple’s Human Interface Guidelines for fluid interactions.",
    tags: ["Swift", "SwiftUI", "iOS Ecosystem"],
    href: "/app-development/ios-apps",
    icon: FiSmartphone,
    image: "/app-development/Neon iOS Development Workspace.jpg",
  },
  {
    id: "cross-platform",
    number: "03",
    label: "Cross-Platform App Development",
    subtitle: "iOS & Android from One Codebase",
    description:
      "Cost-effective mobile apps built with React Native and Flutter-cutting duplicate effort and speeding up updates without compromising native feel.",
    tags: ["React Native", "Flutter", "Unified API"],
    href: "/app-development/cross-platform-apps",
    icon: FiRepeat,
    image: "/app-development/Build Once, Run Everywhere.jpg",
  },
];

export default function S7() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark font-inter-tight px-4 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
      {/* Subtle Theme Radial Glow */}
      <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

      <div className="relative z-10 mx-auto w-full mp-container">
        {/* HEADER */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#011120]/10 pb-6 sm:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#ad459e]/25 bg-white/70 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] theme-text-muted">
                07 / Mobile Engineering
              </span>
            </div>

            <h2 className="text-2xl font-semibold leading-[1.1] tracking-tight sm:text-3xl lg:text-4xl xl:text-[60px]">
              Mobile App Development{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text">
                Services
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed theme-text-muted sm:text-sm">
            From native platforms to unified ecosystems, we build fast, reliable
            mobile apps tailored to your product goals.
          </p>
        </div>

        {/* 3-COLUMN RESPONSIVE GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#011120]/10 theme-bg-dark theme-text-light shadow-sm transition-[border-color,box-shadow] duration-500 ease-out hover:border-[#ad459e]/50 hover:shadow-[0_20px_40px_-15px_rgba(1,17,32,0.35)]"
              >
                {/* SMOOTH GPU-ACCELERATED IMAGE CONTAINER */}
                <div className="relative h-52 w-full overflow-hidden bg-[#011120] sm:h-60 lg:h-64">
                  <img
                    src={item.image}
                    alt={`${item.label} - mobile app development services in Delhi NCR`} title={item.label}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />

                  {/* LOCKED GRADIENT OVERLAY (NO FLICKER / NO 1PX GAP) */}
                  <div className="pointer-events-none absolute -inset-x-px -bottom-px top-0 bg-gradient-to-t from-[#011120] via-[#011120]/35 to-transparent transform-gpu" />

                  {/* Number & Icon Overlay */}
                  <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-[#011120]/75 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-white/85 backdrop-blur-md">
                      {item.number}
                    </span>

                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#011120]/75 theme-text-secondary backdrop-blur-md transition-colors duration-500 group-hover:border-transparent group-hover:bg-[var(--color-primary)] group-hover:text-white">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>

                {/* CARD BODY */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] theme-text-secondary">
                      {item.subtitle}
                    </p>

                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {item.label}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed theme-text-muted2 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>

                  {/* TECH TAGS & CTA */}
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={item.href}
                      className="relative inline-flex w-full items-center justify-between overflow-hidden rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-white transition-colors duration-500 group-hover:border-transparent"
                    >
                      {/* Smooth Gradient Fade-in Layer for Button */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#ad459e] to-[#fa9756] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                      />
                      <span className="relative z-10">Explore Service</span>
                      <FiArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}