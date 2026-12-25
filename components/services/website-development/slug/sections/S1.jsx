import React from "react";
import { FiArrowUpRight, FiStar } from "react-icons/fi";

export default function S1({
  tagline,
  titlePrefix,
  titleItalic,
  titleSuffix,
  description,
  primaryCtaText,
  primaryCtaHref,
  heroVisualImage,
  floatingBadgeText,
}) {
  const hasVisual = Boolean(heroVisualImage || floatingBadgeText);

  return (
    <section className="relative flex w-full min-h-[100svh] flex-col justify-center overflow-hidden theme-bg-dark theme-text-light font-inter-tight pt-14 pb-10  sm:pb-14  lg:pb-8">
      {/* Decorative Radial Overlay & Texture */}
      <div className="absolute inset-0 theme-hero-radial pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* MAIN HERO CONTENT */}
      <div className="relative z-10 mx-auto w-full mp-container">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN: Hero Copy & CTA */}
          <div
            className={`flex min-w-0 flex-col items-start space-y-5 text-left sm:space-y-6 lg:space-y-[clamp(0.75rem,2.5vh,2rem)] ${
              hasVisual ? "lg:col-span-6 xl:col-span-7" : "lg:col-span-12"
            }`}
          >
            {tagline && (
              <span className="inline-flex max-w-full items-center gap-2 rounded-full theme-badge bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs sm:text-xs sm:tracking-widest">
                <FiStar className="h-3.5 w-3.5 shrink-0 theme-text-secondary" />
                <span>{tagline}</span>
              </span>
            )}

            {(titlePrefix || titleItalic || titleSuffix) && (
              <h1 className="max-w-3xl break-words text-[2rem] font-light leading-[1.12] tracking-tight theme-text-light sm:text-5xl lg:text-[clamp(2rem,min(3.6vw,6.5vh),3.75rem)]">
                {titlePrefix && `${titlePrefix} `}
                {titleItalic && (
                  <>
                    <em className="box-decoration-clone pr-1 font-instrument-serif font-normal italic theme-gradient-text">
                      {titleItalic}
                    </em>{" "}
                  </>
                )}
                {titleSuffix}
              </h1>
            )}

            {description && (
              <p
                className="max-w-xl text-[15px] font-normal leading-relaxed theme-text-light opacity-[0.85] sm:text-lg lg:text-[clamp(0.875rem,2vh,1.125rem)]"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}

            {primaryCtaText && (
              <div className="w-full pt-1 sm:w-auto sm:pt-2">
                <a
                  href={primaryCtaHref || "#"}
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide shadow-lg transition-all duration-300 theme-gradient-btn sm:w-auto sm:text-base"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Image (never cropped) */}
          {hasVisual && (
            <div className="flex min-w-0 justify-center lg:col-span-6 lg:justify-end xl:col-span-5">
              {/* Side padding keeps the tilted cards inside the screen */}
              <div className="w-full max-w-[520px] px-2 sm:px-4 md:max-w-[600px] lg:max-w-full">
                {heroVisualImage && (
                  <div className="relative lg:mx-auto lg:w-fit lg:max-w-full">
                    {/* Backing Accent Card */}
                    <div className="absolute inset-0 -rotate-2 rounded-[18px] border theme-border-accent bg-white/5 shadow-lg backdrop-blur-sm lg:-translate-x-3 lg:-translate-y-3 lg:-rotate-3" />

                    {/* Main Visual Frame: height follows the image's own ratio */}
                    <div className="relative overflow-hidden rounded-[18px] border theme-border-accent theme-bg-dark shadow-2xl transition-transform duration-500 lg:rotate-2 lg:hover:rotate-0">
                      <img
                        src={heroVisualImage}
                        alt={`${titlePrefix || "Website development"} services in Greater Noida, Delhi NCR - Marketing Potter`}
                        title={titlePrefix || "Website development services"}
                        loading="eager"
                        decoding="async"
                        className="block h-auto w-full lg:max-h-[calc(100svh-15rem)] lg:w-auto lg:max-w-full"
                      />
                    </div>
                  </div>
                )}

                {/* Badge sits below the image so it never covers it */}
                {floatingBadgeText && (
                  <div className="relative mt-6 flex justify-start lg:justify-center">
                    <div className="flex max-w-full items-center gap-3 rounded-[14px] border theme-border-accent theme-bg-dark px-4 py-2.5 text-white shadow-xl sm:px-5 sm:py-3">
                      <div className="h-3 w-3 shrink-0 animate-pulse rounded-full theme-badge-dot" />
                      <span className="text-xs font-medium tracking-wide sm:text-sm">
                        {floatingBadgeText}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}