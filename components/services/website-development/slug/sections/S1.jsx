"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { FiArrowUpRight, FiStar, FiCheckCircle } from "react-icons/fi";

// Default Marquee Items (fallback when no data provided)
const DEFAULT_MARQUEE_ITEMS = [
  {
    text: "Personally Led, Greater Noida, Delhi NCR",
    icon: "star",
  },
  {
    text: "Mobile-First Responsive Design",
    icon: "check",
  },
  {
    text: "SEO-Friendly Page Structure",
    icon: "check",
  },
  {
    text: "Reliable Hosting & Backups",
    icon: "check",
  },
  {
    text: "SEO-First Development Process",
    icon: "check",
  },
  {
    text: "WhatsApp & Enquiry Options",
    icon: "check",
  },
];

export default function S1({
  tagline,
  titlePrefix,
  titleItalic,
  titleSuffix,
  description,
  primaryCtaText,
  primaryCtaHref,
  marqueeItems,
  heroVisualImage,
  floatingBadgeText,
}) {
  const marqueeTrackRef = useRef(null);

  // Handle marquee items - accept array of strings or objects
  const activeItems = React.useMemo(() => {
    if (Array.isArray(marqueeItems) && marqueeItems.length > 0) {
      if (typeof marqueeItems[0] === "string") {
        return marqueeItems.map((text) => ({ text }));
      }
      return marqueeItems;
    }
    return DEFAULT_MARQUEE_ITEMS;
  }, [marqueeItems]);

  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;

    let ctx = gsap.context(() => {
      // Calculate half track width (quadrupled items for seamless looping)
      const singleSetWidth = track.scrollWidth / 4;

      // Pure infinite smooth motion: Left to Right
      gsap.fromTo(
        track,
        { x: -singleSetWidth * 2 },
        {
          x: 0,
          duration: 100,
          ease: "none",
          repeat: -1,
        }
      );
    }, marqueeTrackRef);

    return () => ctx.revert();
  }, [activeItems]);

  // Multiply items 4x to eliminate glitching or whitespace on high-res monitors
  const quadrupledMarquee = [
    ...activeItems,
    ...activeItems,
    ...activeItems,
    ...activeItems,
  ];

  return (
    <section className="relative w-full min-h-screen theme-bg-dark font-inter-tight theme-text-light pt-24 pb-12 sm:pb-16 flex flex-col justify-between overflow-hidden">
      {/* Decorative Radial Overlay & Texture */}
      <div className="absolute inset-0 theme-hero-radial pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* MAIN HERO CONTENT */}
      <div className="mx-auto w-full max-w-[1340px] px-5 sm:px-10 lg:px-14 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Hero Copy & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 sm:space-y-8">
            {tagline && (
              <span className="inline-flex items-center gap-2 rounded-full theme-badge px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest bg-white/5 backdrop-blur-xs">
                <FiStar className="h-3.5 w-3.5 theme-text-secondary" />
                <span>{tagline}</span>
              </span>
            )}

            {(titlePrefix || titleItalic || titleSuffix) && (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.08] theme-text-light">
                {titlePrefix && `${titlePrefix} `}
                {titleItalic && (
                  <em className="font-instrument-serif italic font-normal theme-gradient-text inline-block pr-3">
                    {titleItalic}{" "}
                  </em>
                )}
                {titleSuffix && titleSuffix}
              </h1>
            )}

            {description && (
              <p 
                className="theme-text-light/85 text-base sm:text-lg  font-normal leading-relaxed max-w-xl"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}

            {primaryCtaText && (
              <div className="pt-2">
                <a
                  href={primaryCtaHref || "#"}
                  className="theme-gradient-btn inline-flex items-center gap-2.5 py-3.5 px-8 rounded-full transition-all duration-300 text-sm sm:text-base font-semibold tracking-wide shadow-lg group"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Overlapping Card Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] aspect-[4/3] sm:aspect-[1/1]">
              
              {/* Backing Accent Card */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-white/5 rounded-[18px] shadow-lg transform -rotate-3 border theme-border-accent backdrop-blur-sm" />

              {/* Main Visual Frame */}
              <div className="relative w-full h-full rounded-[18px] overflow-hidden border theme-border-accent shadow-2xl theme-bg-dark transform rotate-2 transition-transform duration-500 hover:rotate-0">
                {heroVisualImage && (
                  <img loading="lazy" decoding="async"
                    src={heroVisualImage}
                    alt={`${titlePrefix || "Website development"} services in Greater Noida, Delhi NCR — Marketing Potter`} title={titlePrefix || "Website development services"}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)]/80 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              {floatingBadgeText && (
                <div className="absolute -bottom-6 -left-6 theme-bg-dark text-white px-5 py-3 rounded-[14px] shadow-xl flex items-center gap-3 border theme-border-accent">
                  <div className="w-3 h-3 rounded-full theme-badge-dot animate-pulse" />
                  <span className="text-xs sm:text-sm font-medium tracking-wide">
                    {floatingBadgeText}
                  </span>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* FULL INFINITE LEFT-TO-RIGHT MARQUEE */}
      <div className="w-full relative z-10 pt-10 sm:pt-14 overflow-hidden">
        
        {/* Left & Right Edge Fade Overlay */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[var(--bg-dark)] to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[var(--bg-dark)] to-transparent z-20" />

        {/* Marquee Track Container */}
        <div className="relative w-full overflow-hidden py-2">
          <div
            ref={marqueeTrackRef}
            className="flex items-center gap-3 sm:gap-4 w-max will-change-transform"
          >
            {quadrupledMarquee.map((item, idx) => (
              <div
                key={idx}
                className="group relative flex items-center gap-3 bg-white/5 hover:bg-white/10 border theme-border-accent hover:border-[var(--color-secondary)]/50 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full shrink-0 cursor-default transition-all"
              >
                {/* Icon */}
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/10 group-hover:bg-[var(--color-secondary)] text-[var(--color-secondary)] group-hover:text-[var(--bg-dark)] flex items-center justify-center transition-colors shrink-0">
                  {item.icon === "star" ? (
                    <FiStar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ) : (
                    <FiCheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  )}
                </div>

                {/* Text Content */}
                <div className="flex flex-col">
                  {item.text && (
                    <span className="text-xs sm:text-sm font-semibold theme-text-light transition-colors whitespace-nowrap">
                      {item.text}
                    </span>
                  )}
                  {item.label && (
                    <span className="text-xs sm:text-sm font-semibold theme-text-light transition-colors whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                  {item.subtitle && (
                    <span className="text-[11px] theme-text-muted font-normal line-clamp-1 max-w-[210px] hidden sm:block">
                      {item.subtitle}
                    </span>
                  )}
                </div>

                {/* Decorative Dot Separator */}
                <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[var(--color-secondary)] shrink-0 ml-1 transition-colors" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}