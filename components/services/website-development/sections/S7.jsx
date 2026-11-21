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
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate active vertical line fill percentage
  const fillProgress =
    activeStep === 0
      ? 0
      : Math.min(((activeStep - 1) / (STEPS.length - 1)) * 100, 100);

  return (
    <section className="w-full bg-[var(--bg-dark)] font-inter-tight text-[var(--text-light)] py-16 sm:py-20 lg:py-28 px-5 sm:px-10 lg:px-16 relative">
      <div className="mx-auto w-full max-w-[1340px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
      {/* LEFT SIDE: Sticky Header */}
<div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 lg:pr-6">
  <span className="text-xs uppercase tracking-widest font-semibold text-[var(--color-secondary)]">
    Our Website Development Process
  </span>

  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] text-[var(--text-light)]">
    From the first idea,{" "}
    <em className="font-instrument-serif italic font-normal text-[var(--color-secondary)]">
      to a website built to perform
    </em>
  </h2>

  <p className="text-[var(--text-light)]/70 text-base sm:text-lg leading-relaxed pt-2 font-normal max-w-md">
    At Marketing Potter, we turn your business goals into responsive,
    user-friendly websites built for performance and search visibility.
    Based in Delhi NCR, we work with businesses to create digital
    experiences that communicate their value and make it easier for
    customers to take action.
  </p>
</div>

          {/* RIGHT SIDE: Scroll-Activated Interactive Steps */}
          <div className="lg:col-span-7 relative pl-8 sm:pl-12 lg:pl-16 space-y-16 sm:space-y-24 py-4">
            
            {/* Background Line (Inactive Track) */}
            <div className="absolute left-[19px] sm:left-[27px] lg:left-[35px] top-6 bottom-6 w-[2px] bg-white/10" />

            {/* Active Progress Line (Fills using your theme's secondary accent) */}
            <div
              className="absolute left-[19px] sm:left-[27px] lg:left-[35px] top-6 w-[2px] bg-[var(--color-secondary)] transition-all duration-500 ease-out"
              style={{ height: `${fillProgress}%` }}
            />

            {STEPS.map((step, index) => {
              const isActive = activeStep >= step.number;

              return (
                <div
                  key={step.number}
                  ref={(el) => (stepRefs.current[index] = el)}
                  className="relative flex items-start gap-6 sm:gap-8 group"
                >
                  {/* Step Number Circle Badge */}
                  <div
                    className={`absolute -left-[32px] sm:-left-[48px] lg:-left-[56px] top-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 text-sm sm:text-base font-semibold transition-all duration-300 z-10 ${
                      isActive
                        ? "border-[var(--color-secondary)] bg-[var(--bg-dark)] text-[var(--color-secondary)] shadow-[0_0_15px_rgba(250,151,86,0.3)] scale-105"
                        : "border-white/20 bg-[var(--bg-dark)] text-white/50"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Step Text Details */}
                  <div className="pt-0.5 space-y-2">
                    <h3
                      className={`text-xl sm:text-2xl font-normal transition-colors duration-300 ${
                        isActive ? "text-[var(--text-light)]" : "text-[var(--text-light)]/60"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[var(--text-light)]/65 text-sm sm:text-base leading-relaxed font-normal max-w-lg">
                      {step.description}
                    </p>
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