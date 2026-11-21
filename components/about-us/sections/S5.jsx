"use client";

import React, { useState } from "react";
import {
  FiLayers,
  FiZap,
  FiBarChart2,
  FiMapPin,
  FiTrendingUp,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

const FEATURES = [
  {
    id: "01",
    icon: FiLayers,
    title: "One Integrated Team",
    description:
      "As a full-service Digital Marketing Agency in Noida and Delhi NCR, we handle SEO, ads, web, content, and branding all under one roof. No finger-pointing between agencies.",
    highlight: "Zero Friction Execution",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "02",
    icon: FiZap,
    title: "No Recycled Strategies",
    description:
      "Unlike other Advertising Agencies in Noida, every plan we build is scratch-made around your specific business goals, never copy-pasted.",
    highlight: "100% Custom Tailored",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "03",
    icon: FiBarChart2,
    title: "Transparent Reporting",
    description:
      "As an honest Online Advertising Agency, you get clear monthly reports with numbers that actually mean something. No jargon. No inflated vanity metrics.",
    highlight: "Real Revenue Metrics",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "04",
    icon: FiMapPin,
    title: "Local Expertise",
    description:
      "Being a trusted SEO Agency in Noida, we have deep knowledge of the Noida, Delhi, and NCR market with scalable thinking for national growth.",
    highlight: "Deep NCR Market Insights",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "05",
    icon: FiTrendingUp,
    title: "Results First",
    description:
      "The reason businesses across Delhi NCR keep choosing Marketing Potter is simple, we earn trust by delivering real results, not by locking you into long contracts.",
    highlight: "No Locked Contracts",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1000",
  },
];

export default function S5() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#0a211f]/10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1400px]">
        
        {/* EDITORIAL HEADER */}
        <div className="flex flex-col items-start max-w-3xl mb-16 lg:mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] opacity-60">
              WHY CHOOSE US
            </span>
            <div className="h-[1px] w-12 bg-[#0a211f]/20" />
          </div>

          <h2 className="text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.04] tracking-[-0.03em] font-medium text-[#0a211f]">
            Why Businesses Across Noida & Delhi NCR Choose{" "}
            <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
              Marketing Potter
            </em>
          </h2>
        </div>

        {/* 2-COLUMN STICKY INTERACTIVE LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: DYNAMIC STICKY PREVIEW IMAGE */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-[#0a211f]/15 shadow-2xl">
              
              {/* ACCORDION/ACTIVE IMAGE DISPLAY */}
              {FEATURES.map((item, index) => (
                <img
                  key={index}
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    activeIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                />
              ))}

              {/* OVERLAY GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f]/90 via-[#0a211f]/20 to-transparent" />

              {/* DYNAMIC ACTIVE BADGE */}
              <div className="absolute bottom-8 left-8 right-8 text-white z-10 transition-all duration-500">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#c9f06a]">
                    FEATURE {FEATURES[activeIndex].id} / 05
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-mono font-bold text-white">
                    {FEATURES[activeIndex].highlight}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-1">
                  {FEATURES[activeIndex].title}
                </h3>

                <p className="text-xs sm:text-sm opacity-80 line-clamp-2">
                  {FEATURES[activeIndex].description}
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: ELEGANT LIST WITH DISTINCT BOTTOM BORDERS */}
          <div className="lg:col-span-7 flex flex-col">
            {FEATURES.map((item, index) => {
              const IconComponent = item.icon;
              const isActive = activeIndex === index;

              return (
                <div
                  key={index}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group relative py-8 border-b transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-[#e3a92b] bg-[#0a211f]/[0.02]"
                      : "border-[#0a211f]/15 hover:border-[#0a211f]/40"
                  }`}
                >
                  {/* BOTTOM ACTIVE ACCENT LINE */}
                  <div
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#e3a92b] transition-all duration-500 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />

                  <div className="flex items-start gap-6 sm:gap-8 px-2 sm:px-4">
                    {/* INDEX NUMBER */}
                    <span
                      className={`font-mono text-base sm:text-lg font-bold transition-colors duration-300 ${
                        isActive ? "text-[#e3a92b]" : "opacity-40 text-[#0a211f]"
                      }`}
                    >
                      {item.id}
                    </span>

                    {/* CONTENT CONTAINER */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <IconComponent
                            className={`w-5 h-5 transition-colors duration-300 ${
                              isActive ? "text-[#e3a92b]" : "text-[#0a211f]/70"
                            }`}
                          />
                          <h3
                            className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                              isActive ? "text-[#0a211f]" : "text-[#0a211f]/80"
                            }`}
                          >
                            {item.title}
                          </h3>
                        </div>

                        <FiArrowUpRight
                          className={`w-5 h-5 transition-all duration-300 ${
                            isActive
                              ? "text-[#e3a92b] translate-x-1 -translate-y-1 opacity-100"
                              : "opacity-0 -translate-x-2 translate-y-2"
                          }`}
                        />
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed opacity-75 max-w-xl font-normal">
                        {item.description}
                      </p>
                    </div>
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