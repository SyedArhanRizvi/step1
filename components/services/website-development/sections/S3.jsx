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
    <section className="w-full overflow-hidden border-t border-t-[#c1c1c16e] theme-bg-light theme-text-dark px-4 py-12 sm:px-8 sm:py-16 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto w-full mp-container">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative Content */}
          <div className="flex w-full min-w-0 flex-col items-start lg:col-span-6">
            {content.categoryLabel && (
              <div className="mb-5 w-full border-t theme-border-accent pt-4 sm:mb-6 lg:mb-8">
                <span className="block text-[11px] font-semibold uppercase leading-relaxed tracking-[0.14em] theme-text-primary sm:text-sm sm:tracking-[0.2em]">
                  {content.categoryLabel}
                </span>
              </div>
            )}

            <h2 className="mb-5 text-[clamp(1.875rem,6.5vw,3rem)] font-normal leading-[1.15] text-balance sm:mb-6 lg:mb-8 lg:text-6xl">
              {content.titlePrefix}{" "}
              {content.titleItalicWord && (
                <em className="font-light theme-gradient-text">
                  {content.titleItalicWord}{" "}
                </em>
              )}
              {content.titleSuffix}
            </h2>

            {content.primaryParagraph && (
              <p
                className="mb-5 text-base font-normal leading-relaxed font-inter-tight theme-text-dark sm:text-lg lg:mb-8 lg:text-xl [&_a]:underline [&_a]:theme-text-primary"
                dangerouslySetInnerHTML={{ __html: content.primaryParagraph }}
              />
            )}

            {content.secondaryParagraph && (
              <p
                className="mb-7 text-[15px] leading-relaxed font-inter-tight theme-text-muted sm:text-base lg:mb-10 max-w-xl [&_strong]:theme-text-dark"
                dangerouslySetInnerHTML={{ __html: content.secondaryParagraph }}
              />
            )}

            {content.ctaText && (
              <Link
                href={content.ctaLink || "#"}
                className="inline-flex w-full items-center justify-center rounded-full theme-gradient-btn px-7 py-3.5 text-sm font-semibold transition-all duration-300 sm:w-auto sm:text-base"
              >
                {content.ctaText}
              </Link>
            )}
          </div>

          {/* Right Column: mobile/tablet par image poori dikhegi */}
          {content.imageSrc && (
            <div className="w-full min-w-0 lg:col-span-6">
              <div className="group relative w-full overflow-hidden rounded-2xl border shadow-xl theme-border-accent lg:aspect-[4/3]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={content.imageSrc}
                  alt={content.imageAlt}
                  title={content.imageTitle}
                  className="block h-auto! w-full transition-transform duration-700 ease-out lg:h-full! lg:object-cover lg:group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#011120]/40 via-transparent to-transparent" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}