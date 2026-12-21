"use client";

import React from "react";
import Link from "next/link";

export default function S5() {
  return (
    <section className="w-full theme-bg-light theme-text-dark font-inter-tight py-16 sm:py-24 lg:py-32 px-6 sm:px-10 md:px-12 lg:px-16 overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] flex flex-col gap-20 sm:gap-28 lg:gap-36">
        
        {/* ================= STORY PART 1 ================= */}
        {/* Layout: Image Left, Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Visual Block Left */}
          <div className="lg:col-span-6 w-full order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border theme-border-accent">
              <img loading="lazy" decoding="async"
                src="/website-development/service/high-performance-websites.jpg"
                alt="Conversion-focused website design with intuitive layouts, clear navigation, and responsive design to turn visitors into customers."
                title="Conversion-Focused Website Design & Development | Marketing Potter"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>

          {/* Text Content Right */}
          <div className="lg:col-span-6 flex flex-col items-start order-1 lg:order-2">
            {/* Category Line Header */}
            <div className="w-full border-t theme-border-accent pt-4 mb-6">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] theme-text-primary">
                DESIGN THAT BUILDS TRUST
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight mb-6">
              Website Design That Turns{" "}
              <em className="font-instrument-serif font-normal theme-gradient-text">
                Visitors Into Customers
              </em>
            </h2>

            {/* Lead Story Statement */}
            <p className="text-base sm:text-xl theme-text-dark font-medium leading-relaxed mb-4">
              You can offer the best products or services in your industry, but
              if your website loads slowly, looks outdated, or confuses
              visitors, you're losing customers before they even reach out. A
              weak website doesn't just hurt appearances; it directly costs you
              enquiries and revenue.
            </p>

            {/* Body Paragraph */}
            <p className="text-sm sm:text-base theme-text-muted leading-relaxed max-w-xl mb-8">
              We design and build websites around clarity, speed, and user
              intent, so every page guides visitors toward action instead of
              losing them. Clean navigation, intuitive layouts, and purposeful
              design work together to give your business a digital presence that
              earns trust and drives conversions.
            </p>

            {/* CTA Button: 3-Word Hook */}
            <Link
              href="/our-work"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-medium tracking-wide theme-gradient-btn transition-all duration-300"
            >
           View Our Website Projects
            </Link>
          </div>
        </div>

        {/* ================= STORY PART 2 ================= */}
        {/* Layout: Content Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text Content Left */}
          <div className="lg:col-span-6 flex flex-col items-start order-1">
            {/* Category Line Header */}
            <div className="w-full border-t theme-border-accent pt-4 mb-6">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] theme-text-primary">
                SCALABLE ENGINEERING &amp; PERFORMANCE
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight mb-6">
              Page Speed Is a{" "}
              <span className="font-instrument-serif font-normal theme-gradient-text">
                Ranking Factor, Not an Option
              </span>
            </h2>

            {/* Lead Story Statement */}
            <p className="text-base sm:text-xl theme-text-dark font-medium leading-relaxed mb-4">
              Slow load times, bloated page builders, and poor site structure
              don't just frustrate visitors, they directly hurt your Google
              rankings. Most web projects stall out here, sacrificing
              performance for design or vice versa.
            </p>

            {/* Body Paragraph */}
            <p className="text-sm sm:text-base theme-text-muted leading-relaxed max-w-xl mb-8">
              We build on modern, lightweight frameworks engineered for both
              speed and scale. Whether it's a single landing funnel or a
              full-scale web application, every build is structured for clean
              code, minimal load times, and long-term stability as your traffic
              grows.
            </p>

            {/* CTA Button: 3-Word Hook */}
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-medium tracking-wide theme-gradient-btn transition-all duration-300"
            >
            Discuss Your Project
            </Link>
          </div>

          {/* Visual Block Right */}
          <div className="lg:col-span-6 w-full order-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border theme-border-accent">
              <img loading="lazy" decoding="async"
                src="/website-development/service/Fast-Scalable Web-Performance-Showcase.jpg"
                alt="High-performance website development focused on fast page loading, technical SEO, and scalable web architecture."
                title="High-Performance Website Development for Speed & SEO | Marketing Potter"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}