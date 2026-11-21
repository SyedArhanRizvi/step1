"use client";

import React from "react";
import Link from "next/link";
import {
  FiCheckCircle,
  FiArrowUpRight,
  FiShield,
  FiTrendingUp,
  FiTool,
} from "react-icons/fi";

export default function AndroidAppDevelopmentHero({
  serviceData,
  eyebrow: propEyebrow,
  h1Title: propH1Title,
  descriptionLead: propDescriptionLead,
  descriptionBody: propDescriptionBody,
  companyInfo: propCompanyInfo,
  primaryCtaText: propPrimaryCtaText,
  primaryCtaHref: propPrimaryCtaHref,
  secondaryCtaText: propSecondaryCtaText,
  secondaryCtaHref: propSecondaryCtaHref,
  technologies: propTechnologies,
  heroImageSrc: propHeroImageSrc,
  heroSummaryTitle: propHeroSummaryTitle,
  summaryCtaText: propSummaryCtaText,
  summaryCtaHref: propSummaryCtaHref,
  benefits: propBenefits,
}) {
  // Extract values from serviceData object or individual props dynamically
  const eyebrow = propEyebrow || serviceData?.chapterNumber || serviceData?.eyebrow;
  const h1Title = propH1Title || serviceData?.titlePrefix || serviceData?.h1Title;
  const h1Highlight = serviceData?.highlightedTitle || "Tailored for Scale";
  const descriptionLead = propDescriptionLead || serviceData?.descriptionLead;
  const descriptionBody = propDescriptionBody || serviceData?.tagline || serviceData?.descriptionBody;
  const companyInfo = propCompanyInfo || serviceData?.companyInfo;

  const primaryCtaText = propPrimaryCtaText || serviceData?.primaryCtaText;
  const primaryCtaHref = propPrimaryCtaHref || serviceData?.primaryCtaHref || "/contact-us";

  const secondaryCtaText = propSecondaryCtaText || serviceData?.secondaryCtaText;
  const secondaryCtaHref = propSecondaryCtaHref || serviceData?.secondaryCtaHref || "#process";

  const technologies = propTechnologies || serviceData?.techBadges || [];
  const heroImageSrc = propHeroImageSrc || serviceData?.heroImage;

  const heroSummaryTitle = propHeroSummaryTitle || serviceData?.heroSummary?.title;
  const summaryCtaText = propSummaryCtaText || serviceData?.heroSummary?.ctaText;
  const summaryCtaHref = propSummaryCtaHref || serviceData?.heroSummary?.ctaHref || "/contact-us";

  const benefitsList = propBenefits || serviceData?.benefits || [
    {
      title: "Validation & Quality Testing",
      description: "Ensure your app works as intended through robust QA testing, debugging, and preparation for release.",
      icon: FiShield,
    },
    {
      title: "Launch Visibility & ASO",
      description: "SEO/AEO/GEO and app-store optimization included as part of your comprehensive product launch package.",
      icon: FiTrendingUp,
    },
    {
      title: "Ongoing Maintenance",
      description: "Continuous bug fixing, dependency updates, OS compatibility checks, and performance improvements post-launch.",
      icon: FiTool,
    },
  ];

  return (
    <section className="relative w-full theme-bg-light py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] space-y-16 lg:space-y-24">
        
        {/* TOP HERO GRID SECTION WITH IMAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Eyebrow, H1 & Description */}
          <div className="lg:col-span-7 space-y-6">
            {eyebrow && (
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.2em] uppercase theme-text-primary">
                  {eyebrow}
                </span>
                <span className="h-[1px] w-12 theme-border-accent border-t inline-block" />
              </div>
            )}

            {h1Title && (
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.08] theme-text-dark">
                {h1Title}{" "}
                <em className="font-instrument-serif italic font-normal theme-gradient-text">
                  {h1Highlight}
                </em>
              </h1>
            )}

            <div className="space-y-4 text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted">
              {descriptionLead && <p className="font-medium theme-text-dark">{descriptionLead}</p>}
              {descriptionBody && <p>{descriptionBody}</p>}
              {companyInfo && <p className="text-xs sm:text-sm theme-text-muted/90 italic">{companyInfo}</p>}
            </div>

            {/* CTAs with Hover Effects */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              {primaryCtaText && (
                <Link
                  href={primaryCtaHref}
                  className="group/btn inline-flex items-center justify-center gap-2 theme-gradient-btn px-7 py-3.5 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-300"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                </Link>
              )}

              {secondaryCtaText && (
                <Link
                  href={secondaryCtaHref}
                  className="group/sec inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border theme-border-accent bg-white/70 hover:bg-white hover:border-[var(--color-primary)] text-xs sm:text-sm font-mono font-medium theme-text-dark transition-all duration-300 hover:shadow-sm"
                >
                  <span>{secondaryCtaText}</span>
                  <FiArrowUpRight className="w-4 h-4 group-hover/sec:translate-x-0.5 group-hover/sec:-translate-y-0.5 transition-transform duration-200" />
                </Link>
              )}
            </div>

            {/* Technologies Pills */}
            {technologies && technologies.length > 0 && (
              <div className="pt-6 border-t theme-border-accent space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider theme-text-muted block">
                  CORE ANDROID TECHNOLOGIES USED:
                </span>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white border theme-border-accent theme-text-dark font-medium shadow-sm hover:border-[var(--color-primary)] transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: HERO IMAGE SHOWCASE */}
          {heroImageSrc && (
            <div className="lg:col-span-5 relative w-full aspect-[4/5] max-h-[560px] rounded-[24px] overflow-hidden shadow-xl border theme-border-accent group mx-auto">
              <img
                src={heroImageSrc}
                alt="Native Android App Development Showcase"
                className="w-full h-full object-cover object-center filter brightness-[0.96] contrast-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)]/80 via-transparent to-transparent pointer-events-none" />

              {/* Top Floating Tag */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/50 text-[10px] font-mono font-semibold theme-text-dark flex items-center gap-1.5 shadow-sm">
                <FiCheckCircle className="theme-text-primary w-3.5 h-3.5" />
                <span>TESTED ON 500+ ANDROID DEVICES</span>
              </div>

              {/* Bottom Floating Card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 theme-text-dark shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider theme-text-primary">
                    NATIVE PERFORMANCE
                  </p>
                  <p className="text-xs sm:text-sm font-semibold theme-text-dark leading-tight">
                    Kotlin & Jetpack Compose Architecture
                  </p>
                </div>

                {primaryCtaHref && (
                  <Link
                    href={primaryCtaHref}
                    className="group/cardbtn inline-flex items-center justify-center gap-1.5 theme-bg-dark hover:bg-[var(--color-primary)] text-white text-[11px] font-mono font-medium py-2 px-3.5 rounded-lg transition-all duration-300 shrink-0"
                  >
                    <span>Talk to Us</span>
                    <FiArrowUpRight className="w-3 h-3 group-hover/cardbtn:translate-x-0.5 group-hover/cardbtn:-translate-y-0.5 transition-transform duration-200" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* MIDDLE ARCHITECTURE & BENEFITS GRID */}
        {benefitsList && benefitsList.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t theme-border-accent">
            {benefitsList.map((benefit, bIdx) => {
              const IconComponent = benefit.icon || (bIdx === 0 ? FiShield : bIdx === 1 ? FiTrendingUp : FiTool);
              return (
                <div
                  key={bIdx}
                  className="p-7 rounded-2xl bg-white/70 border theme-border-accent space-y-3 shadow-sm hover:border-[var(--color-primary)] transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-secondary)]/15 flex items-center justify-center theme-text-secondary">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-semibold theme-text-dark">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* BOTTOM HERO SUMMARY CTA BANNER */}
        {heroSummaryTitle && (
          <div className="p-8 sm:p-12 rounded-[32px] bg-white border theme-border-accent flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.2em] theme-text-primary font-semibold">
                READY TO LAUNCH?
              </span>
              <h3 className="text-2xl sm:text-3xl font-light tracking-tight theme-text-dark">
                {heroSummaryTitle}
              </h3>
            </div>

            {summaryCtaText && (
              <Link
                href={summaryCtaHref}
                className="group/botbtn inline-flex items-center justify-center gap-3 theme-gradient-btn py-4 px-8 rounded-full text-xs sm:text-sm uppercase tracking-wider font-bold transition-all duration-300 shadow-md shrink-0"
              >
                <span>{summaryCtaText}</span>
                <FiArrowUpRight className="w-4 h-4 group-hover/botbtn:translate-x-0.5 group-hover/botbtn:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}