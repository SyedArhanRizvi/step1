"use client";

import React, { useState, useEffect, useRef } from "react";

export default function S5({
  eyebrow,
  titlePrefix,
  titleItalic,
  description,
  benefits = [],
}) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const triggerPoint = window.innerHeight * 0.45;

      // Count the steps that crossed the trigger point (works scrolling up too)
      const reached = stepRefs.current.filter(
        (el) => el && el.getBoundingClientRect().top <= triggerPoint
      ).length;

      setActiveStep(reached);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [benefits.length]);

  return (
    <section className="w-full theme-bg-light font-inter-tight theme-text-dark pb-16 sm:pb-24 lg:pb-32 px-5 sm:px-10 xl:px-16 relative">
      <div className="mx-auto w-full mp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-16 items-start relative">
          {/* LEFT COLUMN: Sticky Storytelling Header */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-28 space-y-4 sm:space-y-5 xl:pr-6">
            {eyebrow && (
              <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase theme-text-primary block">
                {eyebrow}
              </span>
            )}

            <h2 className="text-3xl sm:text-5xl lg:text-[2.75rem] xl:text-6xl break-words font-light tracking-tight leading-[1.12] theme-text-dark">
              {titlePrefix}{" "}
              {titleItalic && (
                <em className="font-instrument-serif italic font-normal theme-gradient-text">
                  {titleItalic}
                </em>
              )}
            </h2>

            {description && (
              <p
                className="text-sm sm:text-base xl:text-lg leading-relaxed theme-text-muted pt-1 font-normal max-w-xl lg:max-w-md"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </div>

          {/* RIGHT COLUMN: Interactive Scroll-Activated Growth Steps */}
          <div className="min-w-0 lg:col-span-7 py-2 lg:py-4">
            {benefits.map((step, index) => {
              const isActive = activeStep >= index + 1;
              const isLast = index === benefits.length - 1;

              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  className="flex items-stretch gap-4 sm:gap-6 xl:gap-8"
                >
                  {/* Badge + line live in their own column, so the line never touches the text */}
                  <div className="flex w-10 shrink-0 flex-col items-center sm:w-12">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-base font-normal transition-all duration-300 sm:h-12 sm:w-12 sm:text-lg ${
                        isActive
                          ? "border-[var(--color-primary)] theme-bg-light text-[var(--color-primary)] scale-105 shadow-md"
                          : "border-[var(--text-dark)]/20 theme-bg-light text-[var(--text-dark)]/40"
                      }`}
                    >
                      {step.number}
                    </div>

                    {!isLast && (
                      <div className="relative my-2 w-[2px] flex-1 overflow-hidden rounded-full bg-[var(--text-dark)]/15">
                        <div
                          className="absolute inset-x-0 top-0 bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)] transition-all duration-500 ease-out"
                          style={{ height: activeStep > index + 1 ? "100%" : "0%" }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Benefit Text Box */}
                  <div
                    className={`min-w-0 flex-1 space-y-2 break-words pt-1 sm:pt-2 xl:max-w-xl ${
                      isLast ? "" : "pb-12 sm:pb-20 xl:pb-24"
                    }`}
                  >
                    <h3
                      className={`text-xl sm:text-2xl xl:text-3xl font-normal tracking-tight theme-text-dark transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-60"
                      }`}
                    >
                      {step.title}
                    </h3>
                    {step.description && (
                      <p
                        className="text-sm sm:text-base leading-relaxed theme-text-muted font-normal"
                        dangerouslySetInnerHTML={{ __html: step.description }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}