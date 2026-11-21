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

      stepRefs.current.forEach((el, index) => {
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPoint) {
            setActiveStep(index + 1);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate dynamic scroll fill percentage along vertical line
  const fillProgress =
    activeStep === 0
      ? 0
      : Math.min(((activeStep - 1) / (benefits.length - 1)) * 100, 100);

  return (
    <section className="w-full theme-bg-light font-inter-tight theme-text-dark pb-16 sm:pb-24 lg:pb-32 px-5 sm:px-10 lg:px-16 relative">
      <div className="mx-auto w-full max-w-[1340px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
          {/* LEFT COLUMN: Sticky Storytelling Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 lg:pr-6">
            {eyebrow && (
              <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase theme-text-primary block">
                {eyebrow}
              </span>
            )}

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.12] theme-text-dark">
              {titlePrefix}{" "}
              {titleItalic && (
                <em className="font-instrument-serif italic font-normal theme-gradient-text">
                  {titleItalic}
                </em>
              )}
            </h2>

            {description && (
              <p
                className="text-sm sm:text-base lg:text-lg leading-relaxed theme-text-muted pt-1 font-normal max-w-md"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
          </div>

          {/* RIGHT COLUMN: Interactive Scroll-Activated Growth Steps */}
          <div className="lg:col-span-7 relative pl-10 sm:pl-16 lg:pl-20 space-y-16 sm:space-y-24 py-4">
            {/* Base Vertical Track Line */}
            <div className="absolute left-[20px] sm:left-[27px] lg:left-[31px] top-6 bottom-6 w-[1.5px] bg-[var(--text-dark)]/15" />

            {/* Active Vertical Progress Line */}
            <div
              className="absolute left-[20px] sm:left-[27px] lg:left-[31px] top-6 w-[2px] bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)] transition-all duration-500 ease-out"
              style={{ height: `${fillProgress}%` }}
            />

            {benefits.map((step, index) => {
              const isActive = activeStep >= step.number;

              return (
                <div
                  key={step.number}
                  ref={(el) => (stepRefs.current[index] = el)}
                  className="relative flex items-start group"
                >
                  {/* Circular Step Badge */}
                  <div
                    className={`absolute -left-[40px] sm:-left-[56px] lg:-left-[64px] top-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border text-base sm:text-lg font-normal transition-all duration-300 z-10 ${
                      isActive
                        ? "border-[var(--color-primary)] theme-bg-light text-[var(--color-primary)] scale-105 shadow-md"
                        : "border-[var(--text-dark)]/20 theme-bg-light text-[var(--text-dark)]/40"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Benefit Text Box */}
                  <div className="pt-1 space-y-2 max-w-xl">
                    <h3
                      className={`text-xl sm:text-2xl lg:text-3xl font-normal tracking-tight transition-colors duration-300 ${
                        isActive ? "theme-text-dark" : "theme-text-dark/60"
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