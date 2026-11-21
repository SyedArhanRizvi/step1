"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";


gsap.registerPlugin(ScrollTrigger);

export default function S3() {
  const containerRef = useRef(null);
  const rightContentRef = useRef(null);

  return (
    // FIX: overflow-hidden -> overflow-clip (overflow-hidden breaks position: sticky)
    <section
      ref={containerRef}
      className="relative w-full theme-bg-light py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark border-t theme-border-accent overflow-clip"
    >
      <div className="mx-auto w-full max-w-[1366px] space-y-12 sm:space-y-16">
        {/* Top Header Section */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.25em] uppercase theme-text-primary">
            CRAFT A WINNING PRODUCT STRATEGY AND ROADMAP
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.08] theme-text-dark">
            Essential Steps in Mobile App Development:{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              From Concept to Launch
            </em>
          </h2>

          <div className="space-y-3 text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted max-w-3xl mx-auto pt-2">
            <p>
              Every successful app begins with a clear understanding of the problem it needs to solve. Marketing Potter identifies the target audience, core features, platform requirements, integrations, and business objectives before defining the development roadmap. The scope, milestones, estimated app development cost, and priorities are established according to the application's complexity and requirements.
            </p>
            <p className="font-medium theme-text-dark">
              A structured roadmap gives every development stage a clear purpose, helps control unnecessary scope changes, and keeps the product focused on delivering useful functionality.
            </p>
          </div>
        </div>

        {/* Scroll Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start relative pt-4">
          {/* LEFT SIDE: Sticky Image Showcase Container */}
          {/* sticky + items-start on the grid = pinned until the right column finishes */}
          <div className="lg:col-span-5 w-full lg:sticky lg:top-12 z-10 self-start">
            <div className="w-full aspect-[4/5] max-h-[520px] rounded-[24px] overflow-hidden shadow-xl border theme-border-accent relative group mx-auto">
              <img
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1200&auto=format&fit=crop"
                alt="Mobile Development Architecture Showcase"
                onLoad={() => ScrollTrigger.refresh()}
                className="w-full h-full object-cover object-center filter brightness-[0.95] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Overlay Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/50 text-[10px] font-mono font-semibold theme-text-dark flex items-center gap-1.5 shadow-sm">
                <FiCheckCircle className="theme-text-primary w-3.5 h-3.5" />
                <span>STRUCTURED ROADMAP</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 theme-text-dark shadow-lg">
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider theme-text-primary">
                  DEVELOPMENT STRATEGY
                </p>
                <p className="text-xs sm:text-sm font-semibold">
                  From initial planning through successful launch
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Scrollable Cards with Reveal Animation */}
          <div
            ref={rightContentRef}
            className="lg:col-span-7 space-y-8 sm:space-y-10"
          >
            {/* Card 1 — Product Strategy and Roadmap */}
            <div className="p-6 rounded-2xl bg-white/70 border theme-border-accent space-y-3 shadow-sm hover:border-[var(--color-primary)] transition-colors">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider theme-text-primary">
                CRAFT A WINNING PRODUCT STRATEGY AND ROADMAP
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight theme-text-dark">
                Turn Your App Idea into a Clear Development Plan
              </h3>
              <p className="text-sm sm:text-base leading-relaxed font-normal">
                Before development begins, the product needs a defined purpose and a realistic plan. Marketing Potter works through target users, business objectives, essential features, user journeys, platform selection, and third-party requirements to establish the initial scope.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed theme-text-muted pt-1">
                The roadmap prioritizes features for the first release, identifies technical dependencies, and outlines development milestones. This gives startups and businesses a clearer understanding of what it takes to create an app, from initial planning through launch.
              </p>
            </div>

            {/* Card 2 — User Experience and Adoption */}
            <div className="p-6 rounded-2xl bg-white/70 border theme-border-accent space-y-3 shadow-sm hover:border-[var(--color-primary)] transition-colors">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider theme-text-primary">
                ENHANCING MOBILE UX FOR INCREASED ADOPTION
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight theme-text-dark">
                Optimize the User Experience for App Adoption
              </h3>
              <p className="text-sm sm:text-base leading-relaxed font-normal">
                An intuitive mobile experience helps users understand an application and complete important tasks with less friction. Marketing Potter focuses on clear navigation, consistent interface patterns, responsive layouts, accessible controls, and efficient onboarding.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed theme-text-muted pt-1">
                User journeys are evaluated throughout design and testing to identify confusing interactions and usability issues. The result is a mobile interface built around how people actually use the product, supporting a more consistent experience and stronger opportunities for adoption and retention.
              </p>
            </div>

            {/* Card 3 — Engineering and Scalability */}
            <div className="p-6 rounded-2xl bg-white/70 border theme-border-accent space-y-3 shadow-sm hover:border-[var(--color-primary)] transition-colors">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider theme-text-primary">
                BUILDING FOR ENGINEERING EXCELLENCE AND SCALABILITY
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight theme-text-dark">
                Build a Mobile App Ready for Growing Demand
              </h3>
              <p className="text-sm sm:text-base leading-relaxed font-normal">
                As an application attracts more users, its frontend, backend, database, and external integrations must work together efficiently. Marketing Potter selects technologies and designs application architecture according to the expected workload, data requirements, and product roadmap.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed theme-text-muted pt-1">
                Modular code, efficient API communication, appropriate caching, database optimization, and performance testing help establish a reliable technical foundation. This approach supports future features and planned growth without relying on unrealistic promises about unlimited capacity.
              </p>
            </div>

            {/* Card 4 — Measurement and Improvement */}
            <div className="p-6 rounded-2xl bg-white/70 border theme-border-accent space-y-3 shadow-sm hover:border-[var(--color-primary)] transition-colors">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider theme-text-primary">
                DRIVING SUCCESS THROUGH MEASUREMENT AND ITERATION
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight theme-text-dark">
                Improve Your App Through Analytics and Iteration
              </h3>
              <p className="text-sm sm:text-base leading-relaxed font-normal">
                Mobile app development continues after the initial release. Marketing Potter uses agreed analytics, crash reports, performance indicators, and user feedback to identify areas that need improvement.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed theme-text-muted pt-1">
                Depending on the product, important measurements include onboarding completion, feature usage, application crashes, response times, and user retention. These insights help prioritize bug fixes, usability improvements, and new features so the application continues to meet changing user needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}