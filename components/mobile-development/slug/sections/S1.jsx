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
    <section className="relative w-full theme-bg-light pt-16 sm:pt-24 lg:pt-32 px-5 sm:px-10 lg:px-16 theme-text-dark overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] space-y-16 lg:space-y-24">
        
        {/* TOP HERO GRID SECTION WITH IMAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Eyebrow, H1 & Description */}
          <div className="lg:col-span-7 space-y-6">
            {eyebrow && (
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm  font-semibold tracking-[0.2em] uppercase theme-text-primary">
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
                  className="group/btn inline-flex items-center justify-center gap-2 theme-gradient-btn px-7 py-3.5 rounded-full text-xs sm:text-sm  font-bold uppercase tracking-wider transition-all duration-300"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                </Link>
              )}

           
            </div>

            {/* Technologies Pills */}
            {technologies && technologies.length > 0 && (
              <div className="pt-6 border-t theme-border-accent space-y-2">
                <span className="text-[10px]  font-bold uppercase tracking-wider theme-text-muted block">
                  CORE TECHNOLOGIES USED:
                </span>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs  bg-white border theme-border-accent theme-text-dark font-medium shadow-sm hover:border-[var(--color-primary)] transition-colors duration-200"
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
              <img loading="lazy" decoding="async"
                src={heroImageSrc}
                alt={`${h1Title || "Mobile app development"} ${h1Highlight || ""} services in Greater Noida, Delhi NCR — Marketing Potter`} title={`${h1Title || "Mobile app development"} ${h1Highlight || ""} services | Marketing Potter`}
                className="w-full h-full object-cover object-center filter brightness-[0.96] contrast-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}