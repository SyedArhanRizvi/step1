"use client";

import React from "react";
import Link from "next/link";

const labelWrap = "mb-5 w-full border-t theme-border-accent pt-4 sm:mb-6";
const label =
  "block text-[11px] font-semibold uppercase leading-relaxed tracking-[0.14em] theme-text-primary sm:text-sm sm:tracking-[0.2em]";
const heading =
  "mb-5 text-[clamp(1.875rem,6.5vw,3rem)] font-normal leading-[1.15] tracking-tight text-balance sm:mb-6 lg:text-6xl lg:leading-[1.1]";
const lead =
  "mb-4 text-base font-medium leading-relaxed theme-text-dark sm:text-lg lg:text-xl";
const body =
  "mb-7 max-w-xl text-[15px] leading-relaxed theme-text-muted sm:text-base lg:mb-8";
const button =
  "inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium tracking-wide theme-gradient-btn transition-all duration-300 sm:w-auto";
const frame =
  "relative w-full overflow-hidden rounded-2xl border theme-border-accent lg:aspect-[4/3]";
const image =
  "block h-auto! w-full transition-transform duration-700 ease-out lg:h-full! lg:object-cover lg:hover:scale-105";

export default function S5() {
  return (
    <section className="w-full overflow-hidden border-t border-t-[#c1c1c16e] theme-bg-light theme-text-dark font-inter-tight px-4 py-12 sm:px-8 sm:py-16 md:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto flex w-full mp-container flex-col gap-14 sm:gap-20 lg:gap-36">
        {/* ================= STORY PART 1 ================= */}
        {/* Desktop: Image Left, Content Right */}
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Visual Block */}
          <div className="order-2 w-full min-w-0 lg:order-1 lg:col-span-6">
            <div className={frame}>
              <img
                loading="lazy"
                decoding="async"
                src="/website-development/service/high-performance-websites.jpg"
                alt="Conversion-focused website design with intuitive layouts, clear navigation, and responsive design to turn visitors into customers."
                title="Conversion-Focused Website Design & Development | Marketing Potter"
                className={image}
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 flex min-w-0 flex-col items-start lg:order-2 lg:col-span-6">
            <div className={labelWrap}>
              <span className={label}>DESIGN THAT BUILDS TRUST</span>
            </div>

            <h2 className={heading}>
              Website Design That Turns{" "}
              <em className="font-instrument-serif font-normal theme-gradient-text">
                Visitors Into Customers
              </em>
            </h2>

            <p className={lead}>
              You can offer the best products or services in your industry, but
              if your website loads slowly, looks outdated, or confuses
              visitors, you're losing customers before they even reach out. A
              weak website doesn't just hurt appearances; it directly costs you
              enquiries and revenue.
            </p>

            <p className={body}>
              We design and build websites around clarity, speed, and user
              intent, so every page guides visitors toward action instead of
              losing them. Clean navigation, intuitive layouts, and purposeful
              design work together to give your business a digital presence that
              earns trust and drives conversions.
            </p>

            <Link href="/our-work" className={button}>
              View Our Website Projects
            </Link>
          </div>
        </div>

        {/* ================= STORY PART 2 ================= */}
        {/* Desktop: Content Left, Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Text Content */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-6">
            <div className={labelWrap}>
              <span className={label}>SCALABLE ENGINEERING &amp; PERFORMANCE</span>
            </div>

            <h2 className={heading}>
              Page Speed Is a{" "}
              <span className="font-instrument-serif font-normal theme-gradient-text">
                Ranking Factor, Not an Option
              </span>
            </h2>

            <p className={lead}>
              Slow load times, bloated page builders, and poor site structure
              don't just frustrate visitors, they directly hurt your Google
              rankings. Most web projects stall out here, sacrificing
              performance for design or vice versa.
            </p>

            <p className={body}>
              We build on modern, lightweight frameworks engineered for both
              speed and scale. Whether it's a single landing funnel or a
              full-scale web application, every build is structured for clean
              code, minimal load times, and long-term stability as your traffic
              grows.
            </p>

            <Link href="/contact-us" className={button}>
              Discuss Your Project
            </Link>
          </div>

          {/* Visual Block */}
          <div className="w-full min-w-0 lg:col-span-6">
            <div className={frame}>
              <img
                loading="lazy"
                decoding="async"
                src="/website-development/service/Fast-Scalable Web-Performance-Showcase.jpg"
                alt="High-performance website development focused on fast page loading, technical SEO, and scalable web architecture."
                title="High-Performance Website Development for Speed & SEO | Marketing Potter"
                className={image}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}