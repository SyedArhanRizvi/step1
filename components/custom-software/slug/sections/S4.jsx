"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiClock, FiCode, FiCpu, FiLayout, FiZap } from "react-icons/fi";

const DEFAULT_WHY_CHOOSE_US = {
  sectionTag: "04 // WHY CHOOSE US",
  titlePrefix: "Engineered for clarity,",
  titleItalic: "built for scale",
  subtitle:
    "We replace rigid SaaS templates with bespoke, high-performance software. From 24/7 technical consulting to rapid modular development, here is how our working methodology powers your growth.",
  steps: [
    {
      number: 1,
      title: "24/7 Strategic Consulting & Discovery",
      description:
        "Round-the-clock advisory to align on business requirements, architecture blueprints, data schemas, and pipeline objectives before writing a single line of code.",
      icon: FiClock,
    },
    {
      number: 2,
      title: "Modular UX/UI & System Architecture",
      description:
        "Designing intuitive enterprise dashboards, dynamic customer portals, and low-friction sales workflows tailored specifically to your internal team operations.",
      icon: FiLayout,
    },
    {
      number: 3,
      title: "Agile Development & High-Velocity Sprints",
      description:
        "Building clean, production-grade CRM solutions in Next.js, Node.js, and scalable cloud databases with continuous integration and rapid delivery cycles.",
      icon: FiCode,
    },
    {
      number: 4,
      title: "Dynamic AI & Automation Integration",
      description:
        "Embedding predictive lead scoring algorithms, automated workflow triggers, and real-time bi-directional ERP data synchronization.",
      icon: FiCpu,
    },
    {
      number: 5,
      title: "Seamless Deployment & Dedicated SLAs",
      description:
        "Full server optimization, zero-downtime database migrations, 100% IP code transfer, and continuous 24/7 post-launch SLA monitoring.",
      icon: FiZap,
    },
  ],
};

export default function S4({ data }) {
  const content = {  ...data };
  const stepsList = content.steps;

  const [activeStep, setActiveStep] = useState(1);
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

  // Active vertical progress line fill percentage
  const fillProgress =
    activeStep <= 1
      ? 0
      : Math.min(((activeStep - 1) / (stepsList.length - 1)) * 100, 100);

  return (
    <section className="w-full background-color2 font-inter-tight normal-text py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 border-b border-[#0a211f]/10 relative">
      <div className="mx-auto w-full max-w-[1500px]">
        {/* Parent container establishing the boundary for sticky behavior */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
          
          {/* LEFT SIDE: Sticky Header (Pins until right side finishes scrolling) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-6 lg:pr-6">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#0a211f]/60 uppercase">
              <span>{content.sectionTag}</span>
              <span className="w-12 h-[1px] bg-[#0a211f]/20" />
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-[#0a211f]">
              {content.titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal text-[#184d43]">
                {content.titleItalic}
              </em>
            </h2>

            <p className="text-[#0a211f]/80 text-base sm:text-lg leading-relaxed font-medium max-w-md">
              {content.subtitle}
            </p>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="normal-button font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center justify-center gap-2 shadow-md transition-all duration-300"
              >
                <span>Start Your Project</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: Scrollable Interactive Steps */}
          <div className="lg:col-span-7 relative pl-10 sm:pl-16 lg:pl-20 space-y-12 sm:space-y-20 py-4">
            
            {/* Background Line (Inactive Track) */}
            <div className="absolute left-[20px] sm:left-[30px] lg:left-[38px] top-6 bottom-6 w-[2px] bg-[#0a211f]/15" />

            {/* Active Progress Line */}
            <div
              className="absolute left-[20px] sm:left-[30px] lg:left-[38px] top-6 w-[2px] bg-[#0a211f] transition-all duration-500 ease-out"
              style={{ height: `${fillProgress}%` }}
            />

            {stepsList.map((step, index) => {
              const isActive = activeStep >= step.number;
              const StepIcon = step.icon || FiZap;

              return (
                <div
                  key={step.number || index}
                  ref={(el) => (stepRefs.current[index] = el)}
                  className="relative flex items-start gap-6 sm:gap-8 group"
                >
                  {/* Step Circle Badge */}
                  <div
                    className={`absolute -left-[40px] sm:-left-[56px] lg:-left-[64px] top-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 text-xs sm:text-sm font-bold transition-all duration-300 z-10 ${
                      isActive
                        ? "border-[#0a211f] bg-[#0a211f] text-white shadow-lg scale-105"
                        : "border-[#0a211f]/20 bg-white text-[#0a211f]/50"
                    }`}
                  >
                    0{step.number}
                  </div>

                  {/* Step Content Card */}
                  <div
                    className={`w-full p-6 sm:p-8 rounded-[20px] border transition-all duration-300 space-y-3 ${
                      isActive
                        ? "bg-white border-[#0a211f]/30 shadow-xl"
                        : "bg-white/50 border-[#0a211f]/10 opacity-70"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-lg sm:text-2xl font-bold transition-colors duration-300 ${
                          isActive ? "text-[#0a211f]" : "text-[#0a211f]/60"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <div
                        className={`p-2 rounded-full ${
                          isActive
                            ? "bg-[#d8ff85] text-[#0a211f]"
                            : "bg-[#0a211f]/5 text-[#0a211f]/40"
                        }`}
                      >
                        <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </div>

                    <p className="text-[#0a211f]/80 text-xs sm:text-sm leading-relaxed font-medium">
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