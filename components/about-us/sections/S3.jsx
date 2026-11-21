"use client";

import React from "react";

export default function S3() {
  const metrics = [
    {
      value: "100%",
      label: "Performance Focus",
      description: "Data-driven creative concepts designed strictly to convert traffic into direct revenue.",
    },
    {
      value: "500K+",
      label: "Qualified Leads",
      description: "Scalable customer acquisition engineered across high-converting Meta and Google ad pipelines.",
    },
    {
      value: "4.9/5",
      label: "Client Satisfaction",
      description: "The average rating awarded by scaling brands across Noida, Delhi NCR, and beyond.",
    },
  ];

  return (
    <section className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#0a211f]/10">
      <div className="mx-auto w-full max-w-[1280px]">
        
        {/* CENTERED HEADER SECTION (Matches Reference Image Layout) */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 sm:mb-24">
          
          {/* UPPERCASE SUB-TAG */}
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] opacity-60 font-mono mb-4">
            OUR MISSION
          </span>

          {/* MAIN HEADLINE WITH ELEGANT ITALICS */}
          <h2 className="text-[2.6rem] sm:text-[3.8rem] lg:text-[4.6rem] leading-[1.05] tracking-[-0.03em] font-medium mb-6 text-[#0a211f]">
            To make your brand{" "}
            <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
              impossible to ignore.
            </em>
          </h2>

          {/* SUBTITLE COPY */}
          <p className="text-base sm:text-lg lg:text-xl font-normal leading-relaxed opacity-80 max-w-2xl">
            As a performance-focused Online Advertising Agency and SEO Agency in Noida, we combine bold creativity with hard data to deliver campaigns that generate traffic, high-intent leads, and real revenue-never just vanity impressions.
          </p>
        </div>

        {/* 3-COLUMN METRICS GRID (Matches Reference Image Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {metrics.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between border-b items-center text-center border-[#0a211f]/20 pb-8 transition-colors duration-300 hover:border-[#e3a92b]"
            >
              <div>
                {/* LARGE DISPLAY STAT */}
                <span className="font-instrument-serif text-[4.2rem] sm:text-[5rem] lg:text-[5.8rem] leading-none font-normal text-[#0a211f] block mb-3">
                  {item.value}
                </span>

                {/* METRIC LABEL */}
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0a211f]/90 mb-2 font-mono">
                  {item.label}
                </h3>
              </div>

              {/* DESCRIPTION TEXT */}
              <p className="text-xs sm:text-sm leading-relaxed opacity-70">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}