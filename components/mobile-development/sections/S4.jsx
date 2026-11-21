"use client";

import React from "react";
import Link from "next/link";
import { 
  FiCpu, 
  FiZap, 
  FiLifeBuoy, 
  FiTrendingUp, 
  FiArrowUpRight,
  FiPhoneCall
} from "react-icons/fi";

const APPROACH_CARDS = [
  {
    step: "01",
    icon: FiCpu,
    title: "1. Selecting The Right Technology Stack",
    description:
      "Selecting the right technology stack affects your application's performance, development cost, maintenance, and scalability. Marketing Potter assesses the features you want to implement, your target platform, integration requirements, budget, and long-term goals.",
    detailParagraph:
      "Depending on your project requirements, Marketing Potter develops cross-platform apps with React Native or Flutter, native iOS apps with Swift, and native Android apps with Kotlin. Backend services use suitable technologies such as Node.js, PostgreSQL, or MongoDB.",
    interlinkHref: "/services/mobile/tech-stack",
    interlinkLabel: "Find Your Perfect Tech Stack Here →",
  },
  {
    step: "02",
    icon: FiZap,
    title: "2. Optimising Load Times And Performance",
    description:
      "Your application's performance depends on how well its codebase, networking, databases, media, and backend are implemented. Marketing Potter identifies bottlenecks, optimises API requests, removes unnecessary processes, improves media loading, and tests the application across all supported devices.",
    detailParagraph:
      "Marketing Potter tests your application across key user journeys and under the expected workload. This helps improve the app's responsiveness and usability.",
    interlinkHref: "/services/mobile/performance-optimization",
    interlinkLabel: "Improve Your App Performance Here →",
  },
  {
    step: "03",
    icon: FiLifeBuoy,
    title: "3. Full Support Throughout Development",
    description:
      "Marketing Potter provides support throughout the development of your mobile app, from requirements gathering and interface design to development, testing, deployment, and agreed maintenance. Marketing Potter develops the application according to the requested functionality, API integrations, and error-handling requirements; prepares it for deployment; and documents it according to the project scope.",
    detailParagraph:
      "After deployment, Marketing Potter provides support for your application under the agreed support arrangement. This includes bug fixes, dependency updates, security improvements, performance reviews, and feature enhancements based on agreed requirements. Marketing Potter clearly outlines the key milestones and support services included in the project.",
    interlinkHref: "/contact-us",
    interlinkLabel: "Talk to Us About Development Support Here →",
  },
  {
    step: "04",
    icon: FiTrendingUp,
    title: "4. Strategic Marketing With SEO, AEO, GEO & ASO",
    description:
      "When launching your app, it is important to help users find your product, understand its benefits, and move from interest to installation or enquiry.",
    detailParagraph:
      "Marketing Potter provides an app visibility strategy supported by digital marketing. App Store Optimisation (ASO) improves your app store listing through its description, images, keywords, and other relevant elements. Marketing Potter also provides SEO, Answer Engine Optimisation (AEO), and Generative Engine Optimisation (GEO) to improve the discoverability of related landing pages, product pages, and helpful content. Marketing Potter tailors the marketing strategy to your audience, business model, and launch goals.",
    interlinkHref: "/services/mobile/app-marketing",
    interlinkLabel: "Plan Your App Launch Strategy Here →",
  },
];

export default function S4() {
  return (
    <section className="relative w-full bg-[#07090e] text-white py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 font-inter-tight overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[500px] bg-[var(--color-primary)]/10 blur-[150px] rounded-full pointer-events-none -z-0" />

      <div className="mx-auto w-full max-w-[1366px] relative z-10 space-y-14 sm:space-y-20">
        
        {/* Top Header Section */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.25em] uppercase theme-text-secondary">
            UNIQUE PROBLEM-SOLVING APPROACH FOR MOBILE APPS
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.08] text-white">
            Problem-Solving Within{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              Mobile Apps
            </em>
          </h2>

          <div className="space-y-3 text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-white/75 max-w-3xl mx-auto pt-2">
            <p>
              Mobile apps are prone to issues that affect the user experience, including slow performance, poor API implementation, unexpected crashes, compatibility problems, and poor architecture.
            </p>
            <p className="font-medium text-white/90">
              Marketing Potter uses several techniques to address these issues. Marketing Potter selects the right technology based on your requirements, follows structured development methods, implements appropriate security measures, and tests the app on all supported devices. This helps reduce avoidable technical issues and keeps your app easy to maintain as its functionality and user base grow.
            </p>
          </div>
        </div>

        {/* 4-Step Cards Layout (2 Grid Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {APPROACH_CARDS.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                className="group relative p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.06] transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm"
              >
                <div className="space-y-4">
                  {/* Top Bar with Icon & Step Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/30 flex items-center justify-center theme-text-secondary group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold tracking-widest theme-text-secondary px-2.5 py-1 rounded-full border border-white/10 bg-white/5">
                      {card.step}
                    </span>
                  </div>

                  {/* Title & Content Paragraphs */}
                  <div className="space-y-2.5">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-white/70">
                      {card.description}
                    </p>
                    {card.detailParagraph && (
                      <p className="text-xs leading-relaxed text-white/55 pt-1">
                        {card.detailParagraph}
                      </p>
                    )}
                  </div>
                </div>

                {/* Interlink Footer */}
                <div className="pt-3 border-t border-white/10">
                  <Link
                    href={card.interlinkHref}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold theme-text-secondary hover:text-white transition-colors"
                  >
                    <span>{card.interlinkLabel}</span>
                    <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call-To-Action Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[var(--color-primary)]/20 via-white/[0.03] to-[var(--color-secondary)]/20 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider theme-text-secondary">
              GET EXPERT GUIDANCE
            </span>
            <h4 className="text-xl sm:text-2xl font-semibold text-white">
              Do You Need Expert Advice on Your Mobile App?
            </h4>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              When planning your mobile app, Marketing Potter asks the right questions to understand your product, target audience, core features, preferred platforms, integration requirements, budget, and expected timeframe. This establishes a clear direction for development and identifies the next steps.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-3 theme-gradient-btn px-7 py-3.5 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-300 shrink-0 shadow-lg"
          >
            <FiPhoneCall className="w-4 h-4" />
            <span>Book a Meeting Here</span>
            <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}