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

        <div className="relative z-10 mx-auto grid w-full mp-container grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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

            <h3 className=" font-semibold leading-[1.06] tracking-tight theme-text-dark">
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
        <div className="mx-auto grid w-full mp-container grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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
                  Top Medical Equipments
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
                <span className="shrink-0 rounded-full theme-gradient-btn px-3 py-1.5 text-xs font-bold text-white">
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

            <h3 className=" font-semibold leading-[1.06] tracking-tight theme-text-dark">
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
        <div className="mx-auto grid w-full mp-container grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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

            <h3 className=" font-semibold leading-[1.06] tracking-tight theme-text-dark">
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
      {/* ROW 6: DR AZMAA CLINIC (Portfolio Website + Social Media - Noida)                */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full mp-container grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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

            <h3 className=" font-semibold leading-[1.06] tracking-tight theme-text-dark">
              High-trust medical portfolio &amp; social presence for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                Dr Azmaa
              </em>
            </h3>

            <p className="text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
              For{" "}
              <strong className="font-semibold theme-text-dark">
                Dr Azmaa’s clinic in Noida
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