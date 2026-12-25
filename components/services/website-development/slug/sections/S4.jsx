"use client";

import React from "react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

export default function S4({
  eyebrow,
  titlePrefix,
  titleItalic,
  titleSuffix,
  description,
  primaryCtaText,
  primaryCtaHref,
  cards = [],
}) {
  return (
    <section className="relative w-full theme-bg-light theme-text-dark border-t border-t-[#9a9a9a31] pt-16 sm:pt-24 lg:pt-32 pb-8 px-5 sm:px-10 lg:px-14 overflow-hidden font-inter-tight">
      <div className="mx-auto w-full mp-container">

        {/* TOP SECTION HEADER */}
        {(eyebrow || titlePrefix || titleItalic || titleSuffix || description || primaryCtaText) && (
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-5 mb-10 sm:mb-16 md:mb-24">
            {eyebrow && (
              <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase theme-text-primary">
                {eyebrow}
              </span>
            )}

            {(titlePrefix || titleItalic || titleSuffix) && (
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] theme-text-dark max-w-3xl">
                {titlePrefix && `${titlePrefix} `}
                {titleItalic && (
                  <em className="font-instrument-serif italic font-normal theme-gradient-text">
                    {titleItalic}{" "}
                  </em>
                )}
                {titleSuffix && titleSuffix}
              </h2>
            )}

            {description && (
              <p
                className="text-base sm:text-lg font-normal leading-relaxed theme-text-muted max-w-4xl"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}

            {primaryCtaText && (
              <div className="pt-3">
                <a
                  href={primaryCtaHref || "#"}
                  title="Contact Marketing Potter"
                  className="theme-gradient-btn inline-flex items-center gap-2.5 px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wide rounded-full shadow-md transition-all duration-300"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* ALTERNATING SERVICE ROWS */}
        {cards && cards.length > 0 && (
          <div className="flex flex-col">
            {cards.map((card, index) => {
              const cardHref = (card && card.href) || "#";
              const cardImage = card && card.bgImage;
              const cardTag = card && card.tag;
              const cardTitle = card && card.title;
              const cardDescription = card && card.description;
              const cardFeatures = (card && card.features) || [];
              const cardStat = card && card.stat;
              const cardCtaText = (card && card.ctaText) || "Explore this service";
              const cardId = (card && card.id) || index;
              const isReversed = index % 2 === 1;
              const orderNumber = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={cardId}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-14 items-center py-10 sm:py-16 md:py-20 border-t border-gray-200 first:border-t-0"
                >
                  {/* Image Column */}
                  <div
                    className={
                      "md:col-span-5 relative w-full self-center md:self-auto md:aspect-[4/5] overflow-hidden rounded-[20px] bg-gray-100 shadow-sm border border-gray-200/80 " +
                      (isReversed ? "md:order-2" : "md:order-1")
                    }
                  >
                    {cardImage && (
                      <img loading="lazy" decoding="async"
                        src={cardImage}
                        alt={`${cardTitle || "Website development"} services in Delhi NCR - Marketing Potter`}
                        title={cardTitle || "Service visual"}
                        className="block w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover transition-transform duration-700 md:hover:scale-105"
                      />
                    )}

                   
                  </div>

                  {/* Text Column */}
                  <div
                    className={
                      "md:col-span-7 flex flex-col gap-4 sm:gap-5 " +
                      (isReversed ? "md:order-1" : "md:order-2")
                    }
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-instrument-serif italic text-xl theme-text-primary opacity-60 leading-none">
                        {orderNumber}
                      </span>
                      {cardTag && (
                        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase px-3 py-1 rounded-full border border-[var(--color-primary)]/20 theme-text-primary theme-bg-alt">
                          {cardTag}
                        </span>
                      )}
                    </div>

                    {cardTitle && (
                      <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-normal theme-text-dark tracking-tight leading-snug">
                        {cardTitle}
                      </h3>
                    )}

                    {cardDescription && (
                      <p
                        className="text-sm sm:text-base theme-text-muted font-normal leading-relaxed max-w-lg"
                        dangerouslySetInnerHTML={{ __html: cardDescription }}
                      />
                    )}

                    {cardFeatures.length > 0 && (
                      <ul className="flex flex-col gap-2.5 pt-1 mb-2">
                        {cardFeatures.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-start gap-2.5 text-sm sm:text-base theme-text-dark font-normal"
                          >
                            <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                              <FiCheck className="w-2.5 h-2.5" />
                            </span>
                            <span
                              dangerouslySetInnerHTML={{ __html: feature }}
                            />
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* CTA Button Hook */}
                    <div className="pt-2">
                      <a
                        href={cardHref}
                        className="theme-gradient-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300"
                      >
                        <span>{cardCtaText}</span>
                        <FiArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}