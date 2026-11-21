"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiZap,
  FiHelpCircle,
  FiCheckCircle,
  FiArrowUpRight,
  FiTrendingUp,
  FiShield,
  FiLock,
  FiFileText,
  FiRefreshCw,
  FiUsers,
  FiTarget,
  FiCpu,
  FiGitBranch,
} from "react-icons/fi";

export default function S2({
  chapterLabel = "THE AI ADVANTAGE YOUR BUSINESS NEEDS",
  titlePrefix = "The AI Era Is Moving Fast.",
  titleItalic = "Is Your Business",
  titleSuffix = "Keeping Up?",
  storyParagraph1 = "Businesses that are using AI automation are becoming more efficient at managing their day-to-day operations and workflows in 2026. Some business owners are still stuck trying to keep up with tedious tasks, meeting project deadlines and overcoming operational issues. However, many are now using intelligent automation to focus on growing their business.",
  storyParagraph2 = "At Marketing Potter we can help you get ahead by creating bespoke automation workflows and intelligent agents that will help you grow your business. There are still lots of opportunities to reduce your manual workload, increase efficiencies and create a business ready for the future.",
  overviewContext = "Marketing Potter is different from traditional agencies by providing strategic solutions that bring technology, strategy and innovation together to drive your business forward. We have a unique blend of an engineer's mind-set and growth-driven approach to help you make smarter decisions which create sustainable competitive advantage.",
  capabilities = [
    "Full-Stack AI Solutions",
    "Business Strategy & Growth Experts",
  ],
  useCasesHeader = {
    eyebrow: "AI AUTOMATION ACROSS INDUSTRIES",
    titlePrefix: "Real-World AI Automation Solutions We Build for",
    titleItalic: "Businesses",
    titleSuffix: "",
  },
  useCases = [],
  architectureHeader = {
    eyebrow: "THE ARCHITECTURE BEHIND INTELLIGENT AUTOMATION",
    titlePrefix: "How AI Automation Turns Complex Tasks Into",
    titleItalic: "Seamless Workflows",
    titleSuffix: "",
  },
  architectureSteps = [],
}) {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = architectureSteps[activeStep] || architectureSteps[0];

  return (
    <section className="w-full theme-bg-light py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark border-t border-[#011120]/10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] space-y-24 sm:space-y-32">
        {/* ========================================================================= */}
        {/* STORY HEADER: CHAPTER INTRO & PROBLEM VS SOLUTION */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Chapter Eyebrow & Title */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase theme-text-primary flex items-center gap-2">
                <FiZap className="w-4 h-4 theme-text-primary" /> {chapterLabel}
              </span>
              <div className="w-full h-[1px] bg-[#ad459e]/20 mt-1" />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.10] theme-text-dark">
              {titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                {titleItalic}
              </em>{" "}
              {titleSuffix}
            </h2>

            {/* Problem Statement Card */}
            {storyParagraph1 && (
              <div className="p-6 rounded-2xl bg-[#011120]/5 border border-[#011120]/10 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider theme-text-secondary">
                  <FiHelpCircle className="w-4 h-4" />
                  <span>Overview & Context</span>
                </div>
                <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
                  {storyParagraph1}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Solution Narrative & Architecture Highlight */}
          <div className="lg:col-span-6 space-y-6 lg:pt-8 flex flex-col justify-between h-full">
            <div className="space-y-6">
              {storyParagraph2 && (
                <p className="text-base sm:text-lg leading-relaxed theme-text-muted font-normal">
                  {storyParagraph2}
                </p>
              )}

              {overviewContext && (
                <p className="text-sm sm:text-base leading-relaxed theme-text-muted italic opacity-90 border-l-2 border-[#ad459e] pl-4">
                  "{overviewContext}"
                </p>
              )}

              {/* Dynamic Feature Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {capabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white/60 border border-[#011120]/10 flex items-center gap-3 shadow-xs"
                  >
                    {i === 0 ? (
                      <FiShield className="w-5 h-5 shrink-0 theme-text-primary" />
                    ) : (
                      <FiLock className="w-5 h-5 shrink-0 theme-text-primary" />
                    )}
                    <span className="text-xs sm:text-sm font-semibold theme-text-dark">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SYSTEM ARCHITECTURE INTERACTIVE STEPS (Hidden tabs on mobile, responsive cards) */}
        {/* ========================================================================= */}
        {architectureSteps.length > 0 && (
          <div className="bg-[#011120]/5 rounded-[32px] p-6 sm:p-10 lg:p-12 border border-[#011120]/10 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#011120]/10 pb-6">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase theme-text-primary">
                  {architectureHeader.eyebrow || "SYSTEM ARCHITECTURE"}
                </span>
                <h3 className="text-2xl sm:text-4xl font-light tracking-tight mt-1 theme-text-dark">
                  {architectureHeader.titlePrefix}{" "}
                  <em className="font-instrument-serif italic font-normal theme-gradient-text">
                    {architectureHeader.titleItalic}
                  </em>
                </h3>
              </div>
              <p className="text-xs sm:text-sm theme-text-muted max-w-md">
                Inspect the sequential processing flow below.
              </p>
            </div>

            {/* Desktop Interactive Layout / Mobile Stacked Cards */}
            <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Step Selection Navigation */}
              <div className="lg:col-span-5 space-y-3">
                {architectureSteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 flex items-start gap-4 border ${
                        isActive
                          ? "bg-[#011120] text-white border-[#011120] shadow-lg scale-[1.01]"
                          : "bg-white/60 hover:bg-white/90 border-[#011120]/10 theme-text-dark"
                      }`}
                    >
                      <span
                        className={`text-xs font-mono font-bold px-2 py-1 rounded-md ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#011120]/10 theme-text-dark"
                        }`}
                      >
                        {step.step || `0${idx + 1}`}
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-sm sm:text-base font-semibold leading-snug">
                          {step.title}
                        </h4>
                        {step.subtitle && (
                          <p
                            className={`text-xs ${
                              isActive ? "text-white/80" : "theme-text-muted"
                            }`}
                          >
                            {step.subtitle}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Details Visual Box */}
              {currentStep && (
                <div className="lg:col-span-7 bg-white/80 backdrop-blur-md rounded-[24px] p-6 sm:p-8 border border-[#011120]/10 shadow-xl min-h-[320px] flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#ad459e] text-white flex items-center justify-center shadow-md">
                        {currentStep.icon ? (
                          React.createElement(currentStep.icon, {
                            className: "w-6 h-6",
                          })
                        ) : (
                          <FiZap className="w-6 h-6" />
                        )}
                      </div>
                      <span className="text-xs font-mono font-bold tracking-widest theme-text-secondary uppercase">
                        STAGE {currentStep.step || `0${activeStep + 1}`} OF{" "}
                        {String(architectureSteps.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight theme-text-dark">
                        {currentStep.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed theme-text-muted">
                        {currentStep.details}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#011120]/10 flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-2 text-emerald-600">
                      <FiCheckCircle className="w-4 h-4" /> System Grounded &
                      Verified
                    </span>
                    <span className="theme-text-muted">Status: Active</span>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Architecture Stacked Cards (No Tabs) */}
            <div className="grid grid-cols-1 gap-6 lg:hidden">
              {architectureSteps.map((step, idx) => {
                const StepIcon = step.icon || FiZap;
                return (
                  <div
                    key={idx}
                    className="bg-white/80 backdrop-blur-md rounded-[24px] p-6 border border-[#011120]/10 shadow-md space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#ad459e] text-white flex items-center justify-center shadow-sm">
                        <StepIcon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold tracking-widest theme-text-secondary uppercase">
                        STAGE {step.step || `0${idx + 1}`}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-semibold theme-text-dark">
                        {step.title}
                      </h4>
                      {step.subtitle && (
                        <p className="text-xs theme-text-muted">
                          {step.subtitle}
                        </p>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                      {step.details}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STORY SECTION: HIGH-IMPACT USE CASES (2 Columns Layout) */}
        {/* ========================================================================= */}
        {useCases.length > 0 && (
          <div className="space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase theme-text-primary">
                {useCasesHeader.eyebrow || "AI AUTOMATION ACROSS INDUSTRIES"}
              </span>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight leading-[1.12] theme-text-dark">
                {useCasesHeader.titlePrefix}{" "}
                <em className="font-instrument-serif italic font-normal theme-gradient-text">
                  {useCasesHeader.titleItalic}
                </em>{" "}
                {useCasesHeader.titleSuffix}
              </h2>
            </div>

            {/* Use Cases Grid - Exactly 2 Columns on desktop/tablet for premium sizing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {useCases.map((useCase) => {
                const IconComp = useCase.icon || FiZap;
                return (
                  <div
                    key={useCase.id || useCase.title}
                    className="bg-white/75 backdrop-blur-md rounded-[28px] p-8 border border-[#011120]/10 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        {useCase.tag && (
                          <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#011120]/5 border border-[#011120]/10 theme-text-primary">
                            {useCase.tag}
                          </span>
                        )}

                        <div className="w-10 h-10 rounded-xl bg-[#ad459e]/10 text-[#ad459e] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#ad459e] group-hover:text-white">
                          <IconComp className="w-5 h-5 text-current" />
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug theme-text-dark group-hover:theme-text-primary transition-colors">
                        {useCase.title}
                      </h3>

                      <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
                        {useCase.description}
                      </p>
                    </div>

                    {/* Stat Footnote */}
                    {(useCase.stat || useCase.statLabel) && (
                      <div className="pt-6 mt-6 border-t border-[#011120]/10 flex items-center justify-between">
                        <div>
                          {useCase.stat && (
                            <p className="text-xl font-bold font-inter-tight leading-none theme-text-dark">
                              {useCase.stat}
                            </p>
                          )}
                          {useCase.statLabel && (
                            <p className="text-xs theme-text-muted mt-1">
                              {useCase.statLabel}
                            </p>
                          )}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-[#011120]/5 group-hover:bg-[#ad459e] group-hover:text-white flex items-center justify-center transition-colors">
                          <FiArrowUpRight className="w-5 h-5" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Internal CTA Bar */}
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-md border border-[#011120]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-sm">
              <div className="flex items-center gap-3 text-xs sm:text-sm theme-text-muted">
                <FiTrendingUp className="w-5 h-5 shrink-0 theme-text-primary" />
                <span>Need custom architecture tailored to your business?</span>
              </div>

              <Link
                href="/contact-us"
                className="theme-gradient-btn shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold shadow-md transition-all"
              >
                <span>Get Started</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
