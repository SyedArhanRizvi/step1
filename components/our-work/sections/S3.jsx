"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiZap,
  FiTerminal,
  FiLayers,
  FiActivity,
  FiCpu,
  FiSmartphone,
  FiGrid,
  FiGlobe,
  FiShoppingCart,
} from "react-icons/fi";

export default function S3() {
  return (
    <section className="relative w-full background-color2 font-inter-tight border-t border-[#0a211f]/10 overflow-hidden">
      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 1: CORPORATE WEBSITE (Left Content / Right Mockup) */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="w-full min-h-screen border-b border-[#0a211f]/10 flex items-center py-16 lg:py-0 px-5 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-[1366px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0a211f] text-white">
                <FiGlobe className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                Website Development
              </span>
            </div>

            <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] normal-text leading-[1.05] font-inter-tight">
              Sub-second digital platforms for{" "}
              <em className="font-instrument-serif italic font-normal">
                market leaders
              </em>
            </h2>

            <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 leading-relaxed">
              At <strong className="font-semibold">Marketing Potter</strong>, we build high-converting corporate portals powered by Next.js 15, edge rendering, and bespoke content management workflows designed to crush competitors in search speed and conversion.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2">
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#0a211f] w-5 h-5 shrink-0" />
                <span className="text-sm font-medium normal-text">Sub-800ms Load Times</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#0a211f] w-5 h-5 shrink-0" />
                <span className="text-sm font-medium normal-text">Multi-Region Edge CDN</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#0a211f] w-5 h-5 shrink-0" />
                <span className="text-sm font-medium normal-text">Headless Content Studio</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#0a211f] w-5 h-5 shrink-0" />
                <span className="text-sm font-medium normal-text">Automated SEO Auditing</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/website/corporate"
                className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Explore Corporate Web
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/website"
                className="text-[14.5px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75"
              >
                All Web Solutions →
              </Link>
            </div>
          </div>

          {/* Right Column: Custom Interactive Frame */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full rounded-3xl border border-[#0a211f]/15 bg-[#0a211f]/5 p-3 shadow-2xl overflow-hidden group">
              <div className="h-full w-full rounded-2xl overflow-hidden relative">
                <img
                  src="https://picsum.photos/seed/corporate-enterprise/1200/900"
                  alt="Corporate Platform Showcase"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-[#0a211f]/90 text-[#c9f06a] text-xs font-mono px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                  LIGHTHOUSE SCORE: 99/100
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 2: E-COMMERCE (Right Content / Left Mockup with Floating Stat Badge) */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="w-full min-h-screen border-b border-[#0a211f]/10 flex items-center py-16 lg:py-0 px-5 sm:px-8 md:px-12 bg-[#0a211f]/[0.02]">
        <div className="mx-auto w-full max-w-[1366px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-6 lg:order-1 order-2 relative">
            <div className="relative aspect-[16/11] w-full rounded-3xl border border-[#0a211f]/15 bg-[#0a211f] p-4 shadow-2xl overflow-hidden group">
              <img
                src="https://picsum.photos/seed/luxury-storefront/1200/900"
                alt="E-Commerce Storefront"
                className="h-full w-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-[#0a211f]/10 flex items-center justify-between shadow-xl">
                <div>
                  <p className="text-xs uppercase font-bold text-[#0a211f]/60 tracking-wider">
                    Conversion Boost
                  </p>
                  <p className="text-lg font-bold normal-text">+44% Sales Lift</p>
                </div>
                <span className="p-3 bg-[#c9f06a] rounded-xl text-[#183319] font-bold">
                  Shopify Headless
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 lg:order-2 order-1 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0a211f] text-white">
                <FiShoppingCart className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                E-Commerce Systems
              </span>
            </div>

            <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] normal-text leading-[1.05] font-inter-tight">
              Headless storefronts engineered for{" "}
              <em className="font-instrument-serif italic font-normal">
                maximum conversion
              </em>
            </h2>

            <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 leading-relaxed">
              We replace sluggish standard themes with lightning-fast GraphQL-powered storefronts. Every click is instant, cart abandonment is minimized, and your customer journey is tailored down to the pixel.
            </p>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#0a211f]" />
                <span className="text-sm font-medium normal-text">Instant Optimistic Checkout UI</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#0a211f]" />
                <span className="text-sm font-medium normal-text">Custom 3D Product Customizers</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#0a211f]" />
                <span className="text-sm font-medium normal-text">Global Multi-Currency Localization</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/website/ecommerce"
                className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Build Headless Store
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact-us"
                className="text-[14.5px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75"
              >
                Request Custom Demo →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 3: LANDING PAGES (Left Content / Right Wide Campaign Canvas) */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="w-full min-h-screen border-b border-[#0a211f]/10 flex items-center py-16 lg:py-0 px-5 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-[1366px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0a211f] text-white">
                <FiZap className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                High-Impact Campaign Pages
              </span>
            </div>

            <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[3.6rem] normal-text leading-[1.05] font-inter-tight">
              Single-page portals that turn traffic into{" "}
              <em className="font-instrument-serif italic font-normal">
                qualified leads
              </em>
            </h2>

            <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 leading-relaxed">
              Don’t waste ad spend on generic pages. Our high-converting landing pages combine smooth animations (Lenis & GSAP), direct marketing psychology, and instant lead capture forms built for paid media campaigns.
            </p>

            <div className="p-4 rounded-2xl bg-[#0a211f]/5 border border-[#0a211f]/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0a211f]">
                Campaign Integration
              </p>
              <p className="text-sm opacity-80 mt-1">
                Deep interlinkings with Meta Ads, Google Ads, and CRM automation funnels.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/services/website/landing-pages"
                className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Explore Landing Pages
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/marketing"
                className="text-[14.5px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75"
              >
                Pair with Digital Marketing →
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-3xl border border-[#0a211f]/15 bg-[#0a211f]/5 shadow-2xl overflow-hidden group">
              <img
                src="https://picsum.photos/seed/fintech-landing-page/1200/800"
                alt="Campaign Landing Page"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 4: MOBILE APP (Right Content / Left Mobile Phone Frame) */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="w-full min-h-screen border-b border-[#0a211f]/10 flex items-center py-16 lg:py-0 px-5 sm:px-8 md:px-12 bg-[#0a211f]/[0.02]">
        <div className="mx-auto w-full max-w-[1366px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Phone Visuals */}
          <div className="lg:col-span-6 lg:order-1 order-2 flex justify-center">
            <div className="relative aspect-[9/16] w-full max-w-[340px] rounded-[40px] border-[8px] border-[#0a211f] bg-[#0a211f] shadow-2xl overflow-hidden group">
              <img
                src="https://picsum.photos/seed/mobile-app-ui/800/1400"
                alt="Mobile App Interface"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#0a211f] rounded-full" />
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 lg:order-2 order-1 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0a211f] text-white">
                <FiSmartphone className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                Mobile Applications
              </span>
            </div>

            <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] normal-text leading-[1.05] font-inter-tight">
              Native iOS & Android apps built for{" "}
              <em className="font-instrument-serif italic font-normal">
                seamless utility
              </em>
            </h2>

            <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 leading-relaxed">
              We design and develop cross-platform React Native and native applications with fluid 60fps animations, biometric authentication, offline synchronization, and real-time backend telemetry.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/60 border border-[#0a211f]/10">
                <p className="text-xl font-bold normal-text">React Native</p>
                <p className="text-xs opacity-75 mt-0.5">Cross-Platform Efficiency</p>
              </div>
              <div className="p-4 rounded-xl bg-white/60 border border-[#0a211f]/10">
                <p className="text-xl font-bold normal-text">iOS & Android</p>
                <p className="text-xs opacity-75 mt-0.5">Native Performance Quality</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/mobile"
                className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Explore Mobile Engineering
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/mobile/react-native-apps"
                className="text-[14.5px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75"
              >
                React Native Solutions →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 5: RAG CHATBOT (Left Content / Right Terminal Console Frame) */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="w-full min-h-screen border-b border-[#0a211f]/10 flex items-center py-16 lg:py-0 px-5 sm:px-8 md:px-12">
        <div className="mx-auto w-full max-w-[1366px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0a211f] text-white">
                <FiCpu className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                AI Agent & RAG Engineering
              </span>
            </div>

            <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] normal-text leading-[1.05] font-inter-tight">
              Turn proprietary data into{" "}
              <em className="font-instrument-serif italic font-normal">
                instant intelligence
              </em>
            </h2>

            <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 leading-relaxed">
              We deploy custom Retrieval-Augmented Generation (RAG) architectures that index your corporate data, PDFs, and documentation lakes to provide hallucination-free AI answers with strict security standards.
            </p>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0a211f]/5 border border-[#0a211f]/10">
                <span className="text-sm font-medium normal-text">Vector Database Retrieval Latency</span>
                <span className="text-sm font-mono font-bold text-[#0a211f]">&lt; 250ms</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0a211f]/5 border border-[#0a211f]/10">
                <span className="text-sm font-medium normal-text">Context Bound Accuracy</span>
                <span className="text-sm font-mono font-bold text-[#0a211f]">99.8%</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/ai/rag-development"
                className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Build RAG System
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/ai"
                className="text-[14.5px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75"
              >
                All AI Solutions →
              </Link>
            </div>
          </div>

          {/* Right Column: AI Console Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full rounded-3xl border border-[#0a211f] bg-[#0a211f] p-6 shadow-2xl flex flex-col justify-between text-white font-mono">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500" />
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-xs text-white/60 ml-2">rag-node-v2.1</span>
                </div>
                <span className="text-xs text-[#c9f06a]">AGENT ACTIVE</span>
              </div>

              <div className="flex flex-col gap-3 text-xs sm:text-sm text-white/80 my-4">
                <p className="text-white/40">&gt; Querying internal vector index...</p>
                <p className="text-[#c9f06a]">&gt; Match found: 98.4% relevance score.</p>
                <div className="p-3 bg-white/5 rounded-lg border border-white/10 font-sans text-sm text-white/90">
                  "Marketing Potter RAG engine securely synthesized 142 policy documents in 180ms."
                </div>
              </div>

              <div className="flex justify-between text-[11px] text-white/40 pt-2 border-t border-white/10">
                <span>ENCRYPTION: AES-256</span>
                <span>MODEL: CUSTOM LLM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      {/* ROW 6: ADAIN AI TRANSFORMER (Right Content / Left Visual Art Engine) */}
      {/* -------------------------------------------------------------------------------- */}
      <div className="w-full min-h-screen flex items-center py-16 lg:py-0 px-5 sm:px-8 md:px-12 bg-[#0a211f]/[0.02]">
        <div className="mx-auto w-full max-w-[1366px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Visual Before/After Transformation */}
          <div className="lg:col-span-6 lg:order-1 order-2">
            <div className="relative aspect-[16/11] w-full rounded-3xl border border-[#0a211f]/15 bg-[#0a211f] p-3 shadow-2xl overflow-hidden group">
              <img
                src="https://picsum.photos/seed/adain-visual-transform/1200/900"
                alt="AdaIN AI Image Transformer"
                className="h-full w-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 bg-[#0a211f]/80 backdrop-blur-md text-[#c9f06a] text-xs font-mono px-3 py-1.5 rounded-full border border-white/20">
                AdaIN Neural Transfer Active
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 lg:order-2 order-1 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0a211f] text-white">
                <FiLayers className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] normal-text">
                GenAI & Computer Vision
              </span>
            </div>

            <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] normal-text leading-[1.05] font-inter-tight">
              Real-time image & theme transformation via{" "}
              <em className="font-instrument-serif italic font-normal">
                AdaIN neural networks
              </em>
            </h2>

            <p className="normal-text font-inter-tight text-base sm:text-lg opacity-80 leading-relaxed">
              Our custom computer vision pipelines utilize Adaptive Instance Normalization (AdaIN) to instantly adapt visual themes, art styles, lighting, and textures across brand creative assets without manual retouching.
            </p>

            <div className="p-4 rounded-2xl bg-white/70 border border-[#0a211f]/10 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold normal-text">Computer Vision Pipeline</p>
                <p className="text-xs opacity-75">Bespoke Deep Learning Models</p>
              </div>
              <span className="px-3 py-1 bg-[#0a211f] text-white text-xs rounded-full font-mono">
                PyTorch / Fast API
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <Link
                href="/services/ai/genai-applications"
                className="highlight-button-styling inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-medium transition-all duration-300 shadow-sm group"
              >
                Explore GenAI Applications
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services/creatives"
                className="text-[14.5px] font-semibold normal-text underline decoration-[#c9f06a] decoration-2 underline-offset-4 hover:opacity-75"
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