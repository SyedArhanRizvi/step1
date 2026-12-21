"use client";

import React from "react";
import Link from "next/link";

const DEFAULT_S3_DATA = {
  categoryLabel: "A FULL-STACK APPROACH TO SEO-DRIVEN WEB DEVELOPMENT",
  titlePrefix: "Get pixel perfection,",
  titleItalicWord: "speed",
  titleSuffix: "and search rankings.",
  primaryParagraph:
    "Building a high-performing website shouldn't mean choosing between great design and real business results. At <strong><a href=\"/\">Marketing Potter</a></strong>, we combine modern architecture, fast-loading pages, and clean code to deliver <strong>website development</strong> that doesn't just look good, it's built to rank, load instantly, and convert visitors into customers.",
  secondaryParagraph:
    "Unlike traditional bloated WordPress builds, our engineering approach is optimized for <strong>technical SEO</strong> from day one, lightning-fast page speeds, clean site structure, and high-converting landing pages that scale alongside your business growth.",
  ctaText: "Schedule A Callback",
  ctaLink: "/contact-us",
  imageSrc: "/website-development/service/seo-friendly-website-development.jpg",
  imageAlt:
    "SEO-friendly website development showcasing modern design, fast-loading pages, clean architecture, and search engine optimization.",
  imageTitle: "SEO-Friendly Website Development Services | Marketing Potter",
};

export default function S3({ data }) {
  // Fallback to default mock data if dynamic data isn't supplied
  const content = { ...DEFAULT_S3_DATA, ...data };

  return (
    <section className="w-full theme-bg-light theme-text-dark py-16 sm:py-20 lg:py-28 px-6 sm:px-10 md:px-12 lg:px-16 overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Top Border Line & Category Label */}
            {content.categoryLabel && (
              <div className="w-full border-t theme-border-accent pt-4 mb-6 sm:mb-8">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] theme-text-primary">
                  {content.categoryLabel}
                </span>
              </div>
            )}

            {/* Main Heading with Editorial Font Styling */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl  font-normal  mb-6 sm:mb-8">
              {content.titlePrefix}{" "}
              {content.titleItalicWord && (
                <em className=" font-light theme-gradient-text">
                  {content.titleItalicWord}{" "}
                </em>
              )}
              {content.titleSuffix}
            </h2>

            {/* Primary Story Paragraph */}
            {content.primaryParagraph && (
              <p
                className="text-base sm:text-xl font-inter-tight theme-text-dark font-normal leading-relaxed mb-6 sm:mb-8 [&_a]:theme-text-primary [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: content.primaryParagraph }}
              />
            )}

            {/* Secondary Paragraph */}
            {content.secondaryParagraph && (
              <p
                className="text-sm sm:text-base font-inter-tight theme-text-muted leading-relaxed mb-8 sm:mb-10 max-w-xl [&_strong]:theme-text-dark"
                dangerouslySetInnerHTML={{ __html: content.secondaryParagraph }}
              />
            )}

            {/* CTA Button */}
            {content.ctaText && (
              <Link
                href={content.ctaLink || "#"}
                className="inline-flex items-center justify-center rounded-full theme-gradient-btn px-7 py-3.5 text-sm sm:text-base font-semibold transition-all duration-300"
              >
                {content.ctaText}
              </Link>
            )}
          </div>

          {/* Right Column: Visual Showcase Media */}
          <div className="lg:col-span-6 w-full">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl group border theme-border-accent">
              {content.imageSrc && (
                <img loading="lazy" decoding="async"
                  src={content.imageSrc}
                  alt={content.imageAlt}
                  title={content.imageTitle}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
