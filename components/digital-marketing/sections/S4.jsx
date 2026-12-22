"use client";

import React from "react";
import Link from "next/link";
import {
  FiSearch,
  FiGlobe,
  FiSettings,
  FiMapPin,
  FiCheckCircle,
  FiArrowUpRight,
  FiShield,
  FiZap,
} from "react-icons/fi";

// Base SEO page: each item below links to a section on it via #id
const SEO_PAGE = "/digital-marketing/seo-services";

const SERVICE_PILLARS = [
  {
    pillarId: "seo-pillar",
    pillarTitle: "Search Visibility & Authority Engine",
    pillarTagline:
      "ORGANIC GROWTH · SUSTAINABLE, ZERO-AD-SPEND CUSTOMER ACQUISITION",
    description:
      "Improve your Google rankings and capture ready-to-buy prospects at the exact moment they search for your solutions. Our SEO services turn your website into a long-term organic growth asset.",
    isEven: false,
    pillarBadge: "THE SEO BLUEPRINT",
    mainImage: "/digital-marketing/Marketing Potter SEO Success Dashboard.png",
    imageAlt:
      "Marketing Potter SEO blueprint showing on-page, off-page, technical and local SEO strategy for higher Google rankings",
    imageTitle: "The SEO Blueprint by Marketing Potter",
    items: [
      {
        label: "On-Page SEO",
        subtitle: "Optimize content and meta tags for high-intent keywords.",
        href: `${SEO_PAGE}#on-page-seo`,
        icon: FiSearch,
        effect: "Improves click-through rates and search relevance.",
        highlightKeyword: "high-intent keywords",
        keywordLink: `${SEO_PAGE}#on-page-seo`,
      },
      {
        label: "Off-Page SEO",
        subtitle: "Build domain authority through premium backlink strategies.",
        href: `${SEO_PAGE}#off-page-seo`,
        icon: FiGlobe,
        effect: "Strengthens authority over competitor domains.",
        highlightKeyword: "premium backlink strategies",
        keywordLink: `${SEO_PAGE}#off-page-seo`,
      },
      {
        label: "Technical SEO",
        subtitle: "Enhance site architecture, speed, and indexation.",
        href: `${SEO_PAGE}#technical-seo`,
        icon: FiSettings,
        effect: "Ensures fast loading speeds and clean indexing.",
        highlightKeyword: "site architecture, speed, and indexation",
        keywordLink: `${SEO_PAGE}#technical-seo`,
      },
      {
        label: "Local SEO",
        subtitle: "Capture near-me search queries and Google Maps visibility.",
        href: `${SEO_PAGE}#local-seo`,
        icon: FiMapPin,
        effect: "Drives qualified local traffic and calls.",
        highlightKeyword: "near-me search queries and Google Maps visibility",
        keywordLink: `${SEO_PAGE}#local-seo`,
      },
      {
        label: "SEO Audit",
        subtitle: "Comprehensive performance and technical audit reports.",
        href: `${SEO_PAGE}#seo-audit`,
        icon: FiCheckCircle,
        effect: "Uncovers hidden issues holding back rankings.",
        highlightKeyword: "performance and technical audit reports",
        keywordLink: `${SEO_PAGE}#seo-audit`,
      },
    ],
  },
];

export default function S4() {
  return (
    <section className="background-color2 relative w-full overflow-hidden py-16 sm:py-24 px-4 sm:px-8 lg:px-12 font-inter-tight">
      {/* 1400px MAX CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px]">
        {/* HEADER SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#011120]/10 shadow-2xs">
            <FiZap className="theme-text-secondary h-3.5 w-3.5" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider font-mono theme-text-dark">
              THE SEO BLUEPRINT{" "}
            </span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight font-bold theme-text-dark">
            Components of Our{" "}
            <span className="font-instrument-serif italic font-normal theme-gradient-text block xs:inline">
              SEO Services
            </span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted font-normal">
            Everything in our SEO services is designed to drive organic growth.
            We’ll show you how our SEO strategy can help improve your search
            presence and get you real results.
          </p>
        </div>

        {/* SERVICE PILLARS STACK */}
        <div className="space-y-24 lg:space-y-32">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.pillarId}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* CONTENT COLUMN (COL 7) */}
              <div
                className={`lg:col-span-7 min-w-0 ${
                  pillar.isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                {/* PILLAR BADGE & TITLE */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono uppercase theme-badge w-fit">
                    {pillar.pillarBadge}
                  </span>
                  <span className="text-xs font-mono font-semibold theme-text-muted uppercase tracking-wider">
                    {pillar.pillarTagline}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold theme-text-dark mb-4">
                  {pillar.pillarTitle}
                </h3>

                <p className="text-base theme-text-muted mb-8 leading-relaxed font-normal">
                  {pillar.description}
                </p>

                {/* ITEMIZED SERVICES LIST */}
                <div className="space-y-4 mb-8">
                  {pillar.items.map((item) => {
                    const Icon = item.icon;
                    const parts = item.subtitle.split(item.highlightKeyword);

                    return (
                      <div
                        key={item.label}
                        className="p-4 sm:p-5 rounded-2xl bg-white border theme-border-accent shadow-sm hover:shadow-md transition-all group"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2.5 rounded-xl theme-bg-dark theme-text-secondary transition-colors shrink-0">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-bold text-base theme-text-dark">
                                {item.label}
                              </h4>

                              {/* SUBTITLE WITH KEYWORD HIGHLIGHT */}
                              <p className="text-xs sm:text-sm theme-text-muted mt-0.5 font-normal">
                                {parts[0]}
                                {parts.length > 1 ? (
                                  <>
                                    <Link
                                      href={item.keywordLink}
                                      title={`${item.label}: ${item.highlightKeyword}`}
                                      className="font-semibold theme-text-dark underline decoration-[var(--color-secondary)] decoration-2 underline-offset-2 hover:opacity-80 transition-opacity"
                                    >
                                      {item.highlightKeyword}
                                    </Link>
                                    {parts[1]}
                                  </>
                                ) : (
                                  item.subtitle
                                )}
                              </p>
                            </div>
                          </div>

                          {/* DUAL LINK BUTTONS */}
                          <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 theme-border-accent">
                            {/* LINK 1: CHOOSE US */}
                            <Link
                              href="/contact-us"
                              title={`Choose Marketing Potter for ${item.label}`}
                              className="theme-gradient-btn px-3.5 py-1.5 text-xs font-bold transition-all inline-flex items-center gap-1 rounded-full shadow-sm"
                            >
                              <span>Choose Us</span>
                              <FiArrowUpRight className="h-3 w-3" />
                            </Link>

                            {/* LINK 2: READ FULL SERVICE (jumps to the section) */}
                            <Link
                              href={item.href}
                              title={`Read the full ${item.label} service details`}
                              className="px-3.5 py-1.5 rounded-full border theme-border-accent hover:theme-bg-dark hover:theme-text-light theme-text-dark text-xs font-bold transition-all"
                            >
                              Read Full Service
                            </Link>
                          </div>
                        </div>

                        {/* BENEFIT / EFFECT TAG */}
                        <div className="mt-2 pt-2 border-t theme-border-accent flex items-center gap-1.5 text-[11px] font-medium theme-text-muted">
                          <FiShield className="theme-text-secondary h-3.5 w-3.5 shrink-0" />
                          <span>
                            <strong className="theme-text-dark">
                              Direct Impact:
                            </strong>{" "}
                            {item.effect}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* PILLAR CTAs */}
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={SEO_PAGE}
                    title="Explore Marketing Potter's SEO services"
                    className="theme-gradient-btn px-8 py-3.5 text-sm font-bold shadow-md transition-all inline-flex items-center gap-2 rounded-xl"
                  >
                    <span>Explore Our SEO Services</span>
                    <FiArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about-us"
                    title="View how Marketing Potter approaches SEO"
                    className="px-6 py-3.5 text-sm font-bold transition-all rounded-xl border theme-border-accent theme-text-dark hover:theme-bg-dark hover:theme-text-light"
                  >
                    View Our Approach
                  </Link>
                </div>
              </div>

              {/* GRAPHICS / IMAGE COLUMN (COL 5) */}
              <div
                className={`lg:col-span-5 min-w-0 w-full max-w-xl mx-auto lg:max-w-none ${
                  pillar.isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex flex-col rounded-3xl overflow-hidden border-4 border-white bg-white shadow-xl">
                  {/* IMAGE AREA: fixed 400px height, picture is never cropped or stretched */}
                  <div className="relative h-[400px] w-full overflow-hidden bg-[#011120]">
                    {/* Decorative blurred backdrop fills any side space */}
                    <img loading="lazy" decoding="async"
                      src={pillar.mainImage}
                      alt="" aria-hidden="true"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover scale-125 blur-2xl opacity-60 pointer-events-none select-none"
                    />
                    {/* Real image: always fully visible at its natural ratio */}
                    <img
                      src={pillar.mainImage}
                      alt={pillar.imageAlt}
                      title={pillar.imageTitle}
                      width={543}
                      height={310}
                      loading="lazy"
                      decoding="async"
                      className="relative z-10 h-full w-full object-contain object-center"
                    />
                  </div>

                  {/* FEATURE TEXT: sits below the image */}
                  <div className="p-5 sm:p-6 theme-text-dark">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold uppercase theme-text-muted">
                        OUR APPROACH
                      </span>
                      <span className="h-2 w-2 rounded-full theme-badge-dot animate-ping" />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold leading-relaxed theme-text-dark italic">
                      “Marketing Potter helps you improve search visibility and
                      capture ready-to-buy prospects at the exact moment they
                      search, not through guesswork, but through structured,
                      data-backed SEO.”
                    </p>
                    <div className="mt-3 pt-3 border-t theme-border-accent flex flex-col xs:flex-row xs:items-center justify-between gap-1 text-[11px] font-bold theme-text-dark">
                      <span>Transparent Process</span>
                      <span className="underline decoration-[var(--color-secondary)]">
                        Fully Trackable Reporting
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
