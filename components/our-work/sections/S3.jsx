"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiZap,
  FiCpu,
  FiSmartphone,
  FiGlobe,
  FiShoppingCart,
  FiHeart,
} from "react-icons/fi";

const MEDIA_ASSETS = {
  comfortifyVideo:
    "https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/comfortify-showcase.mp4",
  topMedicalVideo:
    "https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/topmedicalequipments-showcase.mp4",
  sophisticateVideo:
    "https://res.cloudinary.com/dd4magibr/video/upload/v1797148836/sophisticateddecor.mp4",
  lacrafAppImage: "/portfolio/la-craf-mobile.jpg",
  drAazmaVideo:
    "https://res.cloudinary.com/dd4magibr/video/upload/v1797149304/draazma.mp4",
};

export default function S3() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark font-inter-tight border-t border-[#011120]/10">
      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 1: COMFORTIFY (Website Development + SEO, Google Ads & Meta Ads - Delhi NCR)  */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiGlobe className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                Website Development &amp; Growth • Delhi NCR
              </span>
            </div>

            <h3 className="text-[2.1rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3rem] lg:text-[3.5rem] xl:text-[60px]">
              High-performance web &amp; full-funnel growth for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                Comfortify
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              For{" "}
              <strong className="font-semibold theme-text-dark">
                Comfortify
              </strong>{" "}
              - a service-driven furniture brand operating across{" "}
              <strong className="font-semibold theme-text-dark">
                Delhi NCR
              </strong>{" "}
              - we engineered a lightning-fast, conversion-focused website
              paired with end-to-end{" "}
              <Link
                href="/digital-marketing/seo-services"
                className="font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 hover:text-[var(--color-primary)]"
              >
                SEO
              </Link>
              ,{" "}
              <Link
                href="/digital-marketing/google-ads-services"
                className="font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 hover:text-[var(--color-primary)]"
              >
                Google Ads
              </Link>
              , and{" "}
              <Link
                href="/digital-marketing/meta-ads-agency"
                className="font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 hover:text-[var(--color-primary)]"
              >
                Meta Ads
              </Link>{" "}
              campaigns to generate consistent local service enquiries.
            </p>

            <div className="grid grid-cols-1 gap-3 py-1 sm:grid-cols-2">
              {[
                "High-Speed Service Architecture",
                "Local Delhi NCR SEO Dominance",
                "Targeted Google & Meta Ad Funnels",
                "Conversion-Optimized Enquiry Flow",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <FiCheckCircle className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <span className="text-sm font-medium theme-text-dark">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-5">
              <a
                href="https://comfority.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-300"
              >
                <span>Visit comfority.in</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011120]/15 bg-white/80 px-5 py-3 text-sm font-semibold theme-text-dark transition-colors duration-300 hover:border-[#ad459e] hover:text-[var(--color-primary)]"
              >
                <span>Start Similar Project →</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Full-Fit Browser Frame Video */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#011120]/10 theme-bg-dark p-2.5 sm:p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/45">
              {/* Top Browser Chrome */}
              <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-[10px] sm:text-[11px] font-semibold theme-text-secondary">
                  WEB + SEO + PAID ADS
                </span>
              </div>

              {/* Uncropped Video */}
              <div className="relative w-full overflow-hidden rounded-2xl bg-[#011120]">
                <video
                  src={MEDIA_ASSETS.comfortifyVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="block h-auto max-h-[460px] w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 2: TOP MEDICAL EQUIPMENTS (Custom Catalog & Admin Platform - Meerut / India)  */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Full-Fit Video + Bottom Info Bar */}
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border theme-border-accent theme-bg-dark p-2.5 sm:p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/60">
              {/* Top Browser Chrome */}
              <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-white/60">
                  topmedicalequipments.com
                </span>
              </div>

              {/* Uncropped Video */}
              <div className="relative w-full overflow-hidden rounded-2xl bg-[#011120]">
                <video
                  src={MEDIA_ASSETS.topMedicalVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="block h-auto max-h-[440px] w-full object-contain"
                />
              </div>

              {/* Clean Footer Strip Below Video (Zero Overlap) */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white">
                <div>
                  <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider theme-text-secondary">
                    Meerut • Pan-India Reach
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    Custom Catalog &amp; Admin System
                  </p>
                </div>
                <span className="shrink-0 rounded-xl theme-gradient-btn px-3 py-1.5 text-xs font-bold text-white">
                  B2B / B2C Portal
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="order-1 flex flex-col gap-5 sm:gap-6 lg:order-2 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiShoppingCart className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                E-Commerce &amp; Catalog Systems • Pan-India
              </span>
            </div>

            <h3 className="text-[2.1rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3rem] lg:text-[3.5rem] xl:text-[60px]">
              Custom equipment catalog &amp; admin engine for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                Top Medical Equipments
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              Built for a{" "}
              <strong className="font-semibold theme-text-dark">
                Meerut-based supplier serving clients all across India
              </strong>
              , this e-commerce-style platform showcases hospital beds, medical
              machinery, and commercial gym equipment-complete with dedicated
              single product pages, instant enquiry capture, and a powerful
              admin dashboard to manage products and leads effortlessly.
            </p>

            <div className="flex flex-col gap-2.5">
              {[
                "Full Admin Panel for Product & Enquiry Management",
                "Structured Product Listings & Detailed Single Product Pages",
                "Mobile-Friendly & High-Speed Performance Across Devices",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]" />
                  <span className="text-sm font-medium theme-text-dark">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-5">
              <a
                href="https://topmedicalequipments.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-300"
              >
                <span>Visit topmedicalequipments.com</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011120]/15 bg-white/80 px-5 py-3 text-sm font-semibold theme-text-dark transition-colors duration-300 hover:border-[#fa9756] hover:text-[var(--color-primary)]"
              >
                <span>Request Custom Platform →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 3: SOPHISTICATE DECOR (Website + Meta & Google Ads - Gurugram)                */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiZap className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                High-Impact Campaign Pages • Gurugram
              </span>
            </div>

            <h3 className="text-[2.1rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3rem] lg:text-[3.4rem] xl:text-[60px]">
              Interior web &amp; ad funnels for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                Sophisticate Decor
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              For{" "}
              <strong className="font-semibold theme-text-dark">
                Sophisticate Decor
              </strong>{" "}
              in{" "}
              <strong className="font-semibold theme-text-dark">
                Gurugram
              </strong>
              , we crafted an editorial interior-design showcase paired with
              high-converting{" "}
              <Link
                href="/digital-marketing/meta-ads-agency"
                className="font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 hover:text-[var(--color-primary)]"
              >
                Meta Ads
              </Link>{" "}
              and{" "}
              <Link
                href="/digital-marketing/google-ads-services"
                className="font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 hover:text-[var(--color-primary)]"
              >
                Google Ads
              </Link>{" "}
              campaigns that turn residential and commercial design searches
              into qualified consultations.
            </p>

            <div className="rounded-2xl border border-[#ad459e]/20 bg-white/80 p-4 shadow-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider theme-text-primary">
                Full-Stack Lead Engine
              </p>
              <p className="mt-1 text-sm theme-text-muted">
                Bespoke interior portfolio experience integrated directly with
                Meta &amp; Google paid acquisition campaigns.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-5">
              <a
                href="https://www.sophisticatedecor.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-300"
              >
                <span>Visit sophisticatedecor.com</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/contact-us"
                className="text-sm font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Launch Your Campaign →
              </Link>
            </div>
          </div>

          {/* Right Column: Full-Fit Browser Video */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#011120]/10 theme-bg-dark p-2.5 sm:p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/50">
              {/* Top Browser Chrome */}
              <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
              </div>

              {/* Uncropped Video */}
              <div className="relative w-full overflow-hidden rounded-2xl bg-[#011120]">
                <video
                  src={MEDIA_ASSETS.sophisticateVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="block h-auto max-h-[500px] w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

{/* -------------------------------------------------------------------------------- */}
      {/* ROW 4: LACRAF MOBILE APP (Kashmir Artisan B2B & B2C App + Admin - Image Only)     */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Exact 375x811 Smartphone Mockup Frame */}
          <div className="order-2 flex justify-center lg:order-1 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[315px]">
              {/* Subtle Ambient Glow Behind Phone */}
              <div className="pointer-events-none absolute -inset-4 rounded-[56px] bg-gradient-to-tr from-[#ad459e]/20 via-transparent to-[#fa9756]/20 blur-2xl" />

              {/* Left Hardware Buttons (Mute + Volume Up/Down) */}
              <span className="pointer-events-none absolute -left-[4px] top-24 h-7 w-[4px] rounded-l-md bg-[#011120]" />
              <span className="pointer-events-none absolute -left-[4px] top-36 h-12 w-[4px] rounded-l-md bg-[#011120]" />
              <span className="pointer-events-none absolute -left-[4px] top-52 h-12 w-[4px] rounded-l-md bg-[#011120]" />

              {/* Right Hardware Button (Power) */}
              <span className="pointer-events-none absolute -right-[4px] top-40 h-16 w-[4px] rounded-r-md bg-[#011120]" />

              {/* Outer Phone Bezel */}
              <div className="relative rounded-[46px] border-[3px] border-[#011120]/85 bg-[#011120] p-2.5 shadow-[0_28px_70px_-15px_rgba(1,17,32,0.45)] ring-1 ring-white/15">
                {/* Inner Screen Matched to Exact 375x811 Ratio */}
                <div className="relative aspect-[375/811] w-full overflow-hidden rounded-[36px] bg-[#011120]">
                  {/* Floating Dynamic Island Overlay */}
                  <div className="pointer-events-none absolute inset-x-0 top-2.5 z-10 flex justify-center">
                    <div className="flex h-4 w-20 items-center justify-end rounded-full bg-black/95 px-2 ring-1 ring-white/15">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1a2639] ring-1 ring-white/20" />
                    </div>
                  </div>

                  {/* Exact 375x811 App Screenshot */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async"
                    src={MEDIA_ASSETS.lacrafAppImage}
                    alt="LaCraf Kashmir handicrafts mobile app interface — app development work by Marketing Potter" title="LaCraf mobile app — Marketing Potter work"
                    width={375}
                    height={811}
                    decoding="async"
                    className="block h-full w-full object-cover"
                  />

                  {/* Bottom Home Indicator Overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-2 z-10 flex justify-center">
                    <span className="h-1 w-24 rounded-full bg-black/40 backdrop-blur-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="order-1 flex flex-col gap-5 sm:gap-6 lg:order-2 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiSmartphone className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                Mobile Applications • Kashmir Brand
              </span>
            </div>

            <h3 className="text-[2.1rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3rem] lg:text-[3.5rem] xl:text-[60px]">
              B2B &amp; B2C artisan commerce ecosystem for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                LaCraf
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              Built for{" "}
              <strong className="font-semibold theme-text-dark">LaCraf</strong>{" "}
              - a Kashmir-based brand sourcing authentic handicrafts directly
              from local artisans to sell across both{" "}
              <strong className="font-semibold theme-text-dark">
                B2B and B2C
              </strong>{" "}
              channels - we engineered the complete mobile app, full-scale
              e-commerce backend, and centralized admin panel to manage
              inventory, wholesale orders, and retail fulfillment.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#011120]/10 bg-white/80 p-4 shadow-sm">
                <p className="text-lg sm:text-xl font-bold theme-gradient-text">
                  B2B &amp; B2C App
                </p>
                <p className="mt-0.5 text-xs font-medium theme-text-muted">
                  Dual Wholesale &amp; Retail Experience
                </p>
              </div>
              <div className="rounded-2xl border border-[#011120]/10 bg-white/80 p-4 shadow-sm">
                <p className="text-lg sm:text-xl font-bold theme-gradient-text">
                  Full E-Com Admin
                </p>
                <p className="mt-0.5 text-xs font-medium theme-text-muted">
                  Artisan Catalog, Orders &amp; Backend
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-5">
              <Link
                href="/contact-us"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-300"
              >
                <span>Build Your Mobile App</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/app-development"
                className="text-sm font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Explore Mobile App Services →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 5: RAG CHATBOT (Left Content / Right Terminal Console Frame)                 */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiCpu className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                AI Agent &amp; RAG Engineering
              </span>
            </div>

            <h3 className="text-[2.1rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3rem] lg:text-[3.5rem] xl:text-[60px]">
              Turn proprietary data into{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                instant intelligence
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              We deploy custom Retrieval-Augmented Generation (RAG)
              architectures that index your corporate data, PDFs, and
              documentation to provide sourced AI answers, with validation and human review where needed.
            </p>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-xl border border-[#011120]/10 bg-white/80 p-3.5 shadow-sm">
                <span className="text-sm font-medium theme-text-dark">
                  Source Documents
                </span>
                <span className="font-mono text-sm font-bold theme-text-primary">
                  Cited
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#011120]/10 bg-white/80 p-3.5 shadow-sm">
                <span className="text-sm font-medium theme-text-dark">
                  Human Review
                </span>
                <span className="font-mono text-sm font-bold theme-text-primary">
                  When Needed
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-5">
              <Link
                href="/ai-solutions/rag-development"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-300"
              >
                <span>Build RAG System</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/ai-solutions"
                className="text-sm font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                All AI Solutions →
              </Link>
            </div>
          </div>

          {/* Right Column: AI Console Visual */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[340px] w-full flex-col justify-between rounded-3xl border theme-border-accent theme-bg-dark p-6 font-mono text-white shadow-2xl sm:min-h-[380px] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500" />
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-xs text-white/60">
                    rag-node-v2.1
                  </span>
                </div>
                <span className="rounded-full border border-[#fa9756]/30 bg-[#fa9756]/10 px-2.5 py-0.5 text-xs font-semibold theme-text-secondary">
                  AGENT ACTIVE
                </span>
              </div>

              <div className="my-5 flex flex-col gap-3 text-xs text-white/80 sm:text-sm">
                <p className="text-white/45">
                  &gt; Querying internal vector index...
                </p>
                <p className="theme-text-secondary">
                  &gt; Match found in your documents.
                </p>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 font-sans text-sm text-white/90">
                  &ldquo;Answers are generated from your own documents, with sources shown for checking.&rdquo;
                </div>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-3 text-[11px] text-white/45">
                <span>ENCRYPTION: AES-256</span>
                <span>MODEL: CUSTOM LLM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 6: DR. AAZMA CLINIC (Portfolio Website + Social Media - Noida)                */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Full-Fit Browser Video */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border theme-border-accent theme-bg-dark p-2.5 sm:p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/60">
              {/* Top Browser Chrome */}
              <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
            
              </div>

              {/* Uncropped Video */}
              <div className="relative w-full overflow-hidden rounded-2xl bg-[#011120]">
                <video
                  src={MEDIA_ASSETS.drAazmaVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="block h-auto max-h-[460px] w-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="order-1 flex flex-col gap-5 sm:gap-6 lg:order-2 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiHeart className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                Healthcare Portfolio &amp; Social Media • Noida
              </span>
            </div>

            <h3 className="text-[2.1rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3rem] lg:text-[3.5rem] xl:text-[60px]">
              High-trust medical portfolio &amp; social presence for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                Dr. Aazma
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              For{" "}
              <strong className="font-semibold theme-text-dark">
                Dr. Aazma’s clinic in Noida
              </strong>
              , we built a high-performance, patient-friendly portfolio
              website alongside strategic{" "}
              <Link
                href="/digital-marketing/social-media-marketing"
                className="font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 hover:text-[var(--color-primary)]"
              >
                Social Media Management
              </Link>{" "}
              to strengthen local patient trust, simplify appointment bookings,
              and grow clinic visibility.
            </p>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#011120]/10 bg-white/80 p-4 shadow-sm">
              <div>
                <p className="text-sm font-bold theme-text-dark">
                  Portfolio Landing Page + Social Growth
                </p>
                <p className="text-xs theme-text-muted">
                  Fast Mobile Experience &amp; Local Patient Engagement
                </p>
              </div>
              <span className="shrink-0 rounded-full theme-bg-dark px-3.5 py-1 font-mono text-xs font-semibold theme-text-secondary">
                Noida Clinic
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-5">
              <a
                href="https://draazma.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-300"
              >
                <span>Visit draazma.com</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/contact-us"
                className="text-sm font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Build Your Brand Presence →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}