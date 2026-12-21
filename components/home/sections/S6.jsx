"use client";

import React from "react";

export default function S6() {
  const stats = [
    {
      id: "stat-1",
      title: "Top 10",
      subtitle: "Search Rankings",
      description:
        "We target high-value, high-volume keywords and optimize your website, blogs, articles, and other content to improve your visibility and compete for top search rankings.",
      value: "01",
    },
    {
      id: "stat-2",
      title: "Qualified",
      subtitle: "Organic Leads",
      description:
        "We don't just bring traffic to your business. We focus on attracting the right audience and turning organic visibility into qualified leads with real business potential.",
      value: "02",
    },
    {
      id: "stat-3",
      title: "24/7",
      subtitle: "Digital Presence",
      description:
        "Your business stays visible beyond working hours. We strengthen your presence across search engines, social media, and digital platforms so your audience can find and connect with you anytime, anywhere.",
      value: "03",
    },
    {
      id: "stat-4",
      title: "Long-Term",
      subtitle: "Platform Growth",
      description:
        "Your investment should keep creating value over time. We continuously maintain, optimize, and upgrade your digital platforms to keep them relevant, high-performing, and ready to scale with your business.",
      value: "04",
    },
  ];

  return (
    <section className="w-full bg-[#F7F9F2] px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-28 theme-text-dark">
      {/* Container wrapper locked to max 1366px */}
      <div className="mx-auto flex w-full max-w-[1366px] flex-col items-center gap-12 sm:gap-16">
        
        {/* ---------------- Header Section ---------------- */}
        <div className="flex flex-col items-center text-center gap-3 max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] theme-text-primary">
            SUCCESS IN NUMBERS
          </span>
          <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4.2rem] font-inter-tight font-bold leading-[1.06] tracking-tight theme-text-dark">
            Transparent pricing, measured by <br />
            <em className="font-instrument-serif font-normal italic theme-text-primary">
              cost per enquiry
            </em>
          </h2>
        </div>

        {/* ---------------- 2x2 Metrics Grid ---------------- */}
        <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-y-10 md:gap-y-12 gap-x-12 lg:gap-x-20">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col theme-border-accent border-b pb-8 md:pb-10"
            >
              <div className="flex flex-col-reverse md:flex-row items-center md:items-baseline justify-between gap-6 md:gap-8">
                
                {/* Text Content Block */}
                <div className="flex flex-col gap-2 text-center md:text-left max-w-xs sm:max-w-sm">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight theme-text-dark uppercase font-inter-tight">
                    {stat.title} <span className="font-normal theme-text-muted block sm:inline">{stat.subtitle}</span>
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed theme-text-muted font-inter-tight mt-1">
                    {stat.description}
                  </p>
                </div>

                {/* Big Stat Value (01, 02, 03, 04) */}
                <div className="font-instrument-serif font-normal text-[4.5rem] sm:text-[5.5rem] lg:text-[6.5rem] leading-none theme-text-dark tracking-tight whitespace-nowrap">
                  {stat.value}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}