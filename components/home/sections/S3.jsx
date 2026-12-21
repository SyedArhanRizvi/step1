"use client";

import React from "react";
import Link from "next/link";

export default function S3() {
  return (
    <section className="w-full theme-bg-light px-5 pb-16 sm:px-8 sm:pb-20 md:px-12 md:pb-28 theme-text-dark">
      {/* Container wrapper locked to max 1366px */}
      <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-12 lg:grid-cols-2 md:gap-16 lg:gap-24">
        {/* ---------------- Left Content Column ---------------- */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6 sm:gap-8">
          {/* Top Label & Line Divider */}
          <div className="flex flex-col items-center lg:items-start gap-3 w-full">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] theme-text-primary">
              WE ENGINEER DIGITAL GROWTH THAT SCALES{" "}
            </span>
            <div className="h-[1px] w-full theme-border-accent border-b" />
          </div>

          {/* Main Headline */}
          <h2 className="text-[2.2rem] font-inter-tight leading-[1.08] tracking-tight theme-text-dark font-bold sm:text-[3rem] md:text-[3.4rem] lg:text-[4.2rem]">
            SEO, Google Ads &amp; Meta Ads, <br />
            <em className="font-instrument-serif font-normal italic theme-text-primary">
              backed by smart technology
            </em>{" "}
            to grow your business.
          </h2>

          {/* Subheading & Paragraph */}
          <div className="flex flex-col items-center lg:items-start gap-4 max-w-xl">
            <h3 className="text-xl sm:text-xl font-medium font-inter-tight tracking-tight theme-text-dark">
              Smarter Strategies. Stronger Visibility. Sustainable Growth.{" "}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed theme-text-muted">
              We combine technical SEO, strategic content, and practical AI
              solutions to help businesses in Delhi NCR and beyond improve their
              visibility across Google and AI-powered search. From attracting
              qualified organic traffic to creating better digital experiences,
              we help you reach the right audiences, generate more enquiries,
              and build sustainable business growth.
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-2">
            <Link
              title="Connect With Marketing Potter"
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-full theme-gradient-btn px-7 py-3.5 text-[14.5px] font-medium transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* ---------------- Right Image Card Column ---------------- */}
        <div className="relative w-full overflow-hidden rounded-[14px] aspect-[4/3] sm:aspect-[4/3.5] md:aspect-[1/1] shadow-md theme-border-accent border">
          {/* Replace src with your hosted asset or public path */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/home/s3/digital-growth.jpg"
            alt="AI-powered digital marketing strategy with SEO analytics, search visibility, lead generation, and business growth"
            title="Digital Growth and AI Innovation | Marketing Potter"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
