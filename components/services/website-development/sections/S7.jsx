"use client";

import React, { useState, useEffect, useRef } from "react";

const STEPS = [
  {
    number: 1,
    title: "Discovery & Requirements",
    description:
      "We learn about your business, target audience, competitors, and project goals. This helps us define the right website features, content priorities, and actions you want visitors to take.",
  },
  {
    number: 2,
    title: "Sitemap & Wireframing",
    description:
      "We organize your pages, navigation, and user journeys into a clear site structure. Wireframes establish the layout and purpose of each page before visual design begins.",
  },
  {
    number: 3,
    title: "Website Design & Prototyping",
    description:
      "We create a visual design that reflects your brand, with responsive layouts, thoughtful typography, and intuitive interactions. You review the proposed experience before we move into development.",
  },
  {
    number: 4,
    title: "Development & Technical SEO",
    description:
      "We turn approved designs into responsive, maintainable code. We also address essential technical SEO elements, including page structure, metadata, internal links, image optimization, and website performance.",
  },
  {
    number: 5,
    title: "Testing, Launch & Handover",
    description:
      "Before launch, we check the website across devices and browsers, test forms and navigation, and review performance and SEO fundamentals. We then deploy the site and provide the agreed project files, access, and documentation.",
  },
];

export default function S7() {
  const [activeStep, setActiveStep] = useState(0);
  const [fillHeight, setFillHeight] = useState(0);
  const stepRefs = useRef([]);
  const trackRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const triggerPoint = window.innerHeight * 0.45;
      let currentActive = 0;

      stepRefs.current.forEach((el, index) => {
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPoint) {
            currentActive = index + 1;
          }
        }
      });

      setActiveStep(currentActive);

      if (trackRef.current && stepRefs.current.length > 0) {
        const firstEl = stepRefs.current[0];
        const lastActiveEl =
          currentActive > 0 ? stepRefs.current[currentActive - 1] : null;

        if (!lastActiveEl || !firstEl) {
          setFillHeight(0);
          return;
        }

        const trackRect = trackRef.current.getBoundingClientRect();
        const firstBadgeCenter =
          firstEl.getBoundingClientRect().top - trackRect.top + 22;
        const activeBadgeCenter =
          lastActiveEl.getBoundingClientRect().top - trackRect.top + 22;

        setFillHeight(Math.max(0, activeBadgeCenter - firstBadgeCenter));
      }
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section className="w-full theme-bg-light font-inter text-[var(--text-dark)] py-14 sm:py-20 lg:py-28 overflow-x-clip relative">
      <div className="mp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start relative">
          {/* LEFT SIDE: Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 lg:pr-4">
            <span className="font-inter text-xs uppercase tracking-[0.14em] font-semibold theme-text-primary block">
              Our Website Development Process
            </span>

            <h2 className="mp-h2 font-montserrat text-[var(--text-dark)] leading-[1.15]">
              From the first idea,{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                to a website built to perform
              </em>
            </h2>

            <p className="mp-body font-inter text-[var(--text-muted)] pt-1 max-w-md">
              At Marketing Potter, we turn your business goals into responsive,
              user-friendly websites built for performance and search visibility.
              Based in Delhi NCR, we work with businesses to create digital
              experiences that communicate their value and make it easier for
              customers to take action.
            </p>
          </div>

          {/* RIGHT SIDE: Scroll-Activated Steps (Grid Track Prevents Overlap) */}
          <div
            ref={trackRef}
            className="lg:col-span-7 relative py-2"
          >
            {/* Inactive Vertical Line (Aligned to center of 44px/52px badge) */}
            <div
              aria-hidden="true"
              className="absolute left-[21px] sm:left-[25px] top-[24px] bottom-[24px] w-[2px] bg-[#011120]/12"
            />

            {/* Active Vertical Progress Line */}
            <div
              aria-hidden="true"
              className="absolute left-[21px] sm:left-[25px] top-[24px] w-[2px] transition-all duration-500 ease-out"
              style={{
                height: `${fillHeight}px`,
                background: "var(--gradient-primary)",
              }}
            />

            <div className="space-y-10 sm:space-y-14 lg:space-y-16">
              {STEPS.map((step, index) => {
                const isActive = activeStep >= step.number;

                return (
                  <div
                    key={step.number}
                    ref={(el) => (stepRefs.current[index] = el)}
                    className="grid grid-cols-[44px_1fr] sm:grid-cols-[52px_1fr] items-start gap-4 sm:gap-6 lg:gap-8"
                  >
                    {/* Step Number Circle Badge */}
                    <div
                      className={`relative z-10 flex items-center justify-center w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-full border-2 text-sm sm:text-base font-semibold transition-all duration-300 shrink-0 ${
                        isActive
                          ? "border-[var(--color-primary)] bg-[var(--bg-light)] text-[var(--color-primary)] shadow-[0_6px_18px_rgba(173,69,158,0.18)] scale-105"
                          : "border-[#011120]/20 bg-[var(--bg-light)] text-[var(--text-dark)]/50"
                      }`}
                    >
                      {step.number}
                    </div>

                    {/* Step Text Details */}
                    <div className="min-w-0 pt-1 sm:pt-1.5 space-y-2">
                      <h3
                        className={`mp-h3 font-montserrat transition-colors duration-300 ${
                          isActive
                            ? "text-[var(--text-dark)]"
                            : "text-[var(--text-dark)]/60"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mp-body font-inter text-[var(--text-muted)] max-w-xl">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}