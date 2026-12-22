"use client";

import Link from "next/link";
import React, { useState } from "react";

export default function S5() {
  const [cards] = useState([
    {
      id: "card-1",
      titlePrefix: "Strategic",
      titleSuffix: "Content & SEO",
      desc: "We create strategic, SEO-optimized content tailored to your business, helping search engines understand your brand and connecting your business with the right audience.",
      img: "/home/s5/Content-Strategy-Workspace.jpg",
      alt: "SEO and content strategy services helping businesses improve search visibility and attract qualified organic traffic.",
      title: "Strategic Content & SEO Services | Marketing Potter",
      link: "/digital-marketing/seo-services",
    },
    {
      id: "card-2",
      titlePrefix: "Digital",
      titleSuffix: "Platforms Built for Growth",
      desc: "We build high-performance websites, SaaS platforms, and e-commerce solutions designed around your business goals, customer experience, and long-term growth.",
      img: "/home/s5/Warm-Web-Development-Workspace.jpg",
      alt: "Website, SaaS, and e-commerce development solutions designed for business growth and better customer experiences.",
      title: "Website, SaaS & E-commerce Development | Marketing Potter",
      link: "/website-devlopment",
    },
    {
      id: "card-3",
      titlePrefix: "AI-Powered",
      titleSuffix: "Marketing & Branding",
      desc: "We build distinctive brands and drive qualified leads through SEO, search marketing, social media marketing, and AI-powered digital strategies that help your business reach more customers.",
      img: "/home/s5/AI-Powered-Marketing-Strategy-Workspace.jpg",
      hasOverlayUi: true,
      alt: "AI-powered digital marketing and branding combining SEO, search advertising, and social media strategies to generate leads.",
      title: "AI-Powered Marketing & Branding | Marketing Potter",
      link: "/digital-marketing",
    },
  ]);

  return (
    <section className="relative w-full overflow-hidden theme-bg-dark px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-28 theme-text-light">
      {/* Background Decorative Gradient Light Mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[450px] w-[750px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[var(--color-primary)]/20 blur-[130px]"
      />

      {/* Container wrapper locked to max 1366px */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1366px] flex-col gap-12 sm:gap-16">
        {/* ---------------- Header Section ---------------- */}
        <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
          {/* Badge Pill */}
          <span className="inline-flex items-center gap-2 rounded-full theme-border-accent border theme-bg-dark px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)] shrink-0" />
            <span className="theme-gradient-text inline-block pb-0.5">
              Pillars of Digital Excellence
            </span>
          </span>

          {/* Main Headline */}
          <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4.2rem] font-inter-tight font-bold leading-[1.1] tracking-tight theme-text-light">
            Lead generation strategies that{" "}
            <span className="theme-gradient-text inline-block pb-1">
              <em className="font-instrument-serif font-normal italic pr-1">
                Transform
              </em>{" "}
              Your Business
            </span>{" "}
            Into a Brand.
          </h2>
        </div>

        {/* ---------------- 3 Cards Grid ---------------- */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col h-[480px] sm:h-[520px] w-full overflow-hidden rounded-[20px] theme-border-accent border theme-bg-dark cursor-pointer shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--color-primary)]/50 hover:shadow-[0_12px_30px_-10px_rgba(173,69,158,0.35)]"
            >
              {/* Image Area */}
              <div className="relative flex-1 w-full overflow-hidden theme-bg-alt">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async"
                  src={card.img}
                  alt={card.alt}
                  title={`${card.title} | Marketing Potter`}
                  className="h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Expanding Bottom Panel */}
              <div className="theme-bg-dark theme-border-accent border-t p-6 sm:p-7 flex flex-col transition-all duration-500 ease-in-out">
                {/* Title with Gradient Accent on Prefix */}
                <h3
                  onClick={() => (window.location.href = card.link)}
                  className="text-xl sm:text-2xl font-inter-tight font-bold leading-snug theme-text-light hover:underline"
                >
                  <span className="theme-gradient-text inline-block pr-1.5 py-0.5">
                    {card.titlePrefix}
                  </span>
                  <em>{card.titleSuffix}</em>
                </h3>

                {/* Expandable Paragraph */}
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-in-out group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="pt-3 text-xs sm:text-[16px] leading-relaxed theme-text-muted2">
                      {card.desc}
                    </p>
                    <Link
                      href={card.link}
                      title={`${card.title} | Marketing Potter`}
                      className="hover:underline cursor-pointer italic text-xs sm:text-[16px] theme-gradient-text"
                    >
                      Learn More
                    </Link>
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
