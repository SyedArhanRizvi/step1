"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiZap,
  FiLayers,
  FiCpu,
  FiSmartphone,
  FiGlobe,
  FiShoppingCart,
} from "react-icons/fi";

export default function S3() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark font-inter-tight border-t border-[#011120]/10">
      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 1: CORPORATE WEBSITE (Left Content / Right Mockup)                           */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiGlobe className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                Website Development
              </span>
            </div>

            <h2 className="text-[2.2rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3.1rem] lg:text-[3.6rem] xl:text-[60px]">
              Sub-second digital platforms for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                market leaders
              </em>
            </h2>

            <p className="text-base leading-relaxed theme-text-muted sm:text-lg">
              At{" "}
              <strong className="font-semibold theme-text-dark">
                Marketing Potter
              </strong>
              , we build high-converting corporate portals powered by Next.js
              15, edge rendering, and bespoke content management workflows
              designed to crush competitors in search speed and conversion.
            </p>

            <div className="grid grid-cols-1 gap-3 py-2 sm:grid-cols-2">
              {[
                "Sub-800ms Load Times",
                "Multi-Region Edge CDN",
                "Headless Content Studio",
                "Automated SEO Auditing",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <FiCheckCircle className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <span className="text-sm font-medium theme-text-dark">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/website/corporate"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Explore Corporate Web</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/website"
                className="text-[14.5px] font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                All Web Solutions →
              </Link>
            </div>
          </div>

          {/* Right Column: Custom Interactive Frame */}
          <div className="lg:col-span-6">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-[#011120]/10 bg-white/80 p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/45">
              <div className="relative h-full w-full overflow-hidden rounded-2xl theme-bg-dark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://picsum.photos/seed/corporate-enterprise/1200/900"
                  alt="Corporate Platform Showcase"
                  decoding="async"
                  className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/15 bg-[#011120]/85 px-3.5 py-1.5 font-mono text-xs font-semibold theme-text-secondary backdrop-blur-md">
                  LIGHTHOUSE SCORE: 99/100
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 2: E-COMMERCE (Right Content / Left Mockup with Floating Stat Badge)         */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visual Showcase */}
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-3xl border theme-border-accent theme-bg-dark p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/60">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://picsum.photos/seed/luxury-storefront/1200/900"
                  alt="E-Commerce Storefront"
                  decoding="async"
                  className="h-full w-full object-cover opacity-90 transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute -inset-x-px -bottom-px top-0 bg-gradient-to-t from-[#011120]/80 via-transparent to-transparent transform-gpu" />
              </div>

              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#011120]/85 p-4 text-white shadow-xl backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider theme-text-secondary">
                    Conversion Boost
                  </p>
                  <p className="text-lg font-bold text-white">+44% Sales Lift</p>
                </div>
                <span className="rounded-xl theme-gradient-btn px-3.5 py-2 text-xs sm:text-sm font-bold text-white">
                  Shopify Headless
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiShoppingCart className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                E-Commerce Systems
              </span>
            </div>

            <h2 className="text-[2.2rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3.1rem] lg:text-[3.6rem] xl:text-[60px]">
              Headless storefronts engineered for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                maximum conversion
              </em>
            </h2>

            <p className="text-base leading-relaxed theme-text-muted sm:text-lg">
              We replace sluggish standard themes with lightning-fast
              GraphQL-powered storefronts. Every click is instant, cart
              abandonment is minimized, and your customer journey is tailored
              down to the pixel.
            </p>

            <div className="flex flex-col gap-2.5">
              {[
                "Instant Optimistic Checkout UI",
                "Custom 3D Product Customizers",
                "Global Multi-Currency Localization",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                  <span className="text-sm font-medium theme-text-dark">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/website/ecommerce"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Build Headless Store</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact-us"
                className="text-[14.5px] font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Request Custom Demo →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 3: LANDING PAGES (Left Content / Right Wide Campaign Canvas)                 */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiZap className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                High-Impact Campaign Pages
              </span>
            </div>

            <h2 className="text-[2.2rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3.1rem] lg:text-[3.5rem] xl:text-[60px]">
              Single-page portals that turn traffic into{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                qualified leads
              </em>
            </h2>

            <p className="text-base leading-relaxed theme-text-muted sm:text-lg">
              Don’t waste ad spend on generic pages. Our high-converting landing
              pages combine smooth animations (Lenis &amp; GSAP), direct
              marketing psychology, and instant lead capture forms built for
              paid media campaigns.
            </p>

            <div className="rounded-2xl border border-[#ad459e]/20 bg-white/80 p-4 shadow-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider theme-text-primary">
                Campaign Integration
              </p>
              <p className="mt-1 text-sm theme-text-muted">
                Deep interlinkings with Meta Ads, Google Ads, and CRM automation
                funnels.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/services/website/landing-pages"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Explore Landing Pages</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/marketing"
                className="text-[14.5px] font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Pair with Digital Marketing →
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#011120]/10 theme-bg-dark shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/fintech-landing-page/1200/800"
                alt="Campaign Landing Page"
                decoding="async"
                className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 4: MOBILE APP (Right Content / Left Mobile Phone Frame)                      */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Phone Visuals */}
          <div className="order-2 flex justify-center lg:order-1 lg:col-span-6">
            <div className="group relative aspect-[9/16] w-full max-w-[330px] overflow-hidden rounded-[40px] border-[8px] border-[#011120] theme-bg-dark shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/mobile-app-ui/800/1400"
                alt="Mobile App Interface"
                decoding="async"
                className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute left-1/2 top-3 h-4 w-28 -translate-x-1/2 rounded-full bg-[#011120]" />
            </div>
          </div>

          {/* Right Column */}
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiSmartphone className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                Mobile Applications
              </span>
            </div>

            <h2 className="text-[2.2rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3.1rem] lg:text-[3.6rem] xl:text-[60px]">
              Native iOS &amp; Android apps built for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                seamless utility
              </em>
            </h2>

            <p className="text-base leading-relaxed theme-text-muted sm:text-lg">
              We design and develop cross-platform React Native and native
              applications with fluid 60fps animations, biometric
              authentication, offline synchronization, and real-time backend
              telemetry.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#011120]/10 bg-white/80 p-4 shadow-sm">
                <p className="text-xl font-bold theme-gradient-text">
                  React Native
                </p>
                <p className="mt-0.5 text-xs font-medium theme-text-muted">
                  Cross-Platform Efficiency
                </p>
              </div>
              <div className="rounded-2xl border border-[#011120]/10 bg-white/80 p-4 shadow-sm">
                <p className="text-xl font-bold theme-gradient-text">
                  iOS &amp; Android
                </p>
                <p className="mt-0.5 text-xs font-medium theme-text-muted">
                  Native Performance Quality
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/mobile"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Explore Mobile Engineering</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/mobile/react-native-apps"
                className="text-[14.5px] font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                React Native Solutions →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 5: RAG CHATBOT (Left Content / Right Terminal Console Frame)                 */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center border-b border-[#011120]/10 px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiCpu className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                AI Agent &amp; RAG Engineering
              </span>
            </div>

            <h2 className="text-[2.2rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3.1rem] lg:text-[3.6rem] xl:text-[60px]">
              Turn proprietary data into{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                instant intelligence
              </em>
            </h2>

            <p className="text-base leading-relaxed theme-text-muted sm:text-lg">
              We deploy custom Retrieval-Augmented Generation (RAG)
              architectures that index your corporate data, PDFs, and
              documentation lakes to provide hallucination-free AI answers with
              strict security standards.
            </p>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-xl border border-[#011120]/10 bg-white/80 p-3.5 shadow-sm">
                <span className="text-sm font-medium theme-text-dark">
                  Vector Database Retrieval Latency
                </span>
                <span className="font-mono text-sm font-bold theme-text-primary">
                  &lt; 250ms
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#011120]/10 bg-white/80 p-3.5 shadow-sm">
                <span className="text-sm font-medium theme-text-dark">
                  Context Bound Accuracy
                </span>
                <span className="font-mono text-sm font-bold theme-text-primary">
                  99.8%
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/ai/rag-development"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Build RAG System</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/ai"
                className="text-[14.5px] font-semibold theme-text-dark underline decoration-[#ad459e] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                All AI Solutions →
              </Link>
            </div>
          </div>

          {/* Right Column: AI Console Visual */}
          <div className="lg:col-span-6">
            <div className="relative flex aspect-[16/11] w-full flex-col justify-between rounded-3xl border theme-border-accent theme-bg-dark p-6 font-mono text-white shadow-2xl">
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

              <div className="my-4 flex flex-col gap-3 text-xs text-white/80 sm:text-sm">
                <p className="text-white/45">
                  &gt; Querying internal vector index...
                </p>
                <p className="theme-text-secondary">
                  &gt; Match found: 98.4% relevance score.
                </p>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 font-sans text-sm text-white/90">
                  &ldquo;Marketing Potter RAG engine securely synthesized 142
                  policy documents in 180ms.&rdquo;
                </div>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-2 text-[11px] text-white/45">
                <span>ENCRYPTION: AES-256</span>
                <span>MODEL: CUSTOM LLM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 6: ADAIN AI TRANSFORMER (Right Content / Left Visual Art Engine)             */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="relative flex min-h-screen w-full items-center bg-[#011120]/[0.02] px-5 py-16 sm:px-8 md:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visual Before/After Transformation */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-3xl border theme-border-accent theme-bg-dark p-3 shadow-2xl transition-[border-color,box-shadow] duration-500 hover:border-[#ad459e]/60">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://picsum.photos/seed/adain-visual-transform/1200/900"
                  alt="AdaIN AI Image Transformer"
                  decoding="async"
                  className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-[#011120]/85 px-3.5 py-1.5 font-mono text-xs font-semibold theme-text-secondary backdrop-blur-md">
                  AdaIN Neural Transfer Active
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full theme-bg-dark theme-text-secondary">
                <FiLayers className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
                GenAI &amp; Computer Vision
              </span>
            </div>

            <h2 className="text-[2.2rem] font-semibold leading-[1.06] tracking-tight theme-text-dark sm:text-[3.1rem] lg:text-[3.6rem] xl:text-[60px]">
              Real-time image &amp; theme transformation via{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                AdaIN neural networks
              </em>
            </h2>

            <p className="text-base leading-relaxed theme-text-muted sm:text-lg">
              Our custom computer vision pipelines utilize Adaptive Instance
              Normalization (AdaIN) to instantly adapt visual themes, art
              styles, lighting, and textures across brand creative assets
              without manual retouching.
            </p>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#011120]/10 bg-white/80 p-4 shadow-sm">
              <div>
                <p className="text-sm font-bold theme-text-dark">
                  Computer Vision Pipeline
                </p>
                <p className="text-xs theme-text-muted">
                  Bespoke Deep Learning Models
                </p>
              </div>
              <span className="rounded-full theme-bg-dark px-3.5 py-1 font-mono text-xs font-semibold theme-text-secondary">
                PyTorch / Fast API
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/ai/genai-applications"
                className="group theme-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-300"
              >
                <span>Explore GenAI Applications</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/creatives"
                className="text-[14.5px] font-semibold theme-text-dark underline decoration-[#fa9756] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                View Creative Services →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}