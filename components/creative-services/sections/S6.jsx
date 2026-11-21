"use client";

import React from "react";
import Link from "next/link";
import {
  FiAward,
  FiTablet,
  FiPenTool,
  FiPrinter,
  FiPackage,
  FiArrowUpRight,
  FiCheckCircle,
  FiStar,
  FiFileText,
  FiFolder,
} from "react-icons/fi";

export default function S6() {
  return (
    <div className="w-full normal-text font-inter-tight overflow-hidden">
      {/* SECTION MAIN HEADER - Soft Warm Cream Canvas */}
      <section className="w-full py-20 lg:py-28 px-5 sm:px-10 lg:px-16 border-b border-[#011120]/10 bg-[#F7F9F2] relative">
        <div className="mx-auto w-full max-w-[1366px] text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ad459e]/10 border border-[#ad459e]/20 text-[#ad459e] text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <FiStar className="w-3.5 h-3.5" />
            <span>CREATIVE DESIGN SERVICES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight theme-text-dark leading-[1.12] max-w-4xl mx-auto">
            Deep-Dive Into Our{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              Specialized Creative Capabilities
            </em>
          </h2>

          <p className="theme-text-muted text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-3xl mx-auto">
            We don't just design visuals; we build strategic creative design
            that supports your brand's growth. Every asset is built to command
            attention and turn casual visitors into loyal customers.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: BRANDING & IDENTITY DESIGN
          Target ID: #branding-identity
         ========================================================================= */}
      <section
        id="branding-identity"
        className="scroll-mt-24 w-full min-h-screen py-16 lg:py-24 px-5 sm:px-10 lg:px-16 flex items-center border-b border-white/10 relative bg-[#011120] text-white"
      >
        <div className="mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#FF6B6B]/15 text-[#FF6B6B] text-xs font-mono font-bold tracking-wider uppercase border border-[#FF6B6B]/30">
              <FiAward className="w-4 h-4" />
              <span>01. BRANDING & IDENTITY DESIGN</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light leading-tight text-white">
              Crafting Visual Identities That{" "}
              <span className="font-instrument-serif italic text-[#FF6B6B] underline decoration-[#FF6B6B]/40 underline-offset-8">
                Build Real Brand Trust
              </span>
            </h2>

            <p className="text-white/80 text-base sm:text-lg leading-relaxed font-normal">
              A brand is far more than a logo-it's how your business is
              perceived at every touchpoint. Our brand identity design process
              covers brand guidelines, messaging, color systems, and typography,
              built to create instant trust with your audience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#FF6B6B] shrink-0 mt-0.5" />
                <span className="text-sm text-white/90">
                  Comprehensive Brand Guidelines & Typography Rules
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#FF6B6B] shrink-0 mt-0.5" />
                <span className="text-sm text-white/90">
                  Messaging Framework & Brand Voice
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/blog/building-scalable-design-systems"
                className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF6B6B]/50 transition-all"
              >
                <div className="flex items-center gap-2 text-xs text-[#FF6B6B] font-mono mb-1">
                  <FiFileText className="w-3.5 h-3.5" />
                  <span>INSIGHTS BLOG</span>
                </div>
                <p className="text-xs text-white/90 font-medium group-hover:text-[#FF6B6B] transition-colors">
                  The anatomy of an iconic enterprise design system →
                </p>
              </Link>
            </div>

            <div className="pt-4">
              <Link
                href="/contact-us?service=branding-identity"
                className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-xl transition-all duration-300 group shadow-lg"
              >
                <span>Explore Branding Strategy</span>
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group w-full h-[400px] sm:h-[520px]">
              <img
                src="/creative-services/Modern Brand Identity Workspace.jpg"
                alt="BRANDING & IDENTITY DESIGN Service In Delhi NCR - India"
                title="BRANDING & IDENTITY DESIGN Service In Delhi NCR - India"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: GRAPHIC DESIGN SERVICES
          Target ID: #graphic-design
         ========================================================================= */}
      <section
        id="graphic-design"
        className="scroll-mt-24 w-full min-h-screen py-16 lg:py-24 px-5 sm:px-10 lg:px-16 flex items-center border-b border-[#011120]/10 relative bg-[#FFF5EF]"
      >
        <div className="mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-[#fa9756]/30 shadow-2xl group w-full h-[400px] sm:h-[520px]">
              <img
                src="/creative-services/Vibrant Graphic Design Workspace Illustration.jpg"
                alt="BEST GRAPHIC DESIGN SERVICES IN DELHI NCR - INDIA"
                title="BEST GRAPHIC DESIGN SERVICES IN DELHI NCR - INDIA"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#fa9756]/15 text-[#D97706] text-xs font-mono font-bold tracking-wider uppercase border border-[#fa9756]/30">
              <FiTablet className="w-4 h-4" />
              <span>02. GRAPHIC DESIGN SERVICES</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#2A1810] leading-tight">
              High-Impact Graphic Design{" "}
              <span className="font-instrument-serif italic text-[#D97706] bg-[#fa9756]/10 px-2 py-0.5 rounded border-b-2 border-[#D97706]">
                Built for Conversion
              </span>
            </h2>

            <p className="text-[#5C4235] text-base sm:text-lg leading-relaxed font-normal">
              In a fast-moving digital landscape, your visuals need to stop the
              scroll instantly. Our graphic design services cover social media
              graphics, digital ad creatives, and marketing collateral designed
              to convert attention into real engagement.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <span className="text-sm text-[#2A1810] font-medium">
                  Social Media & Editorial Graphics
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <span className="text-sm text-[#2A1810] font-medium">
                  Digital Ad Creatives & Marketing Banners
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A1810]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/work/case-study-performance-ads"
                className="group p-3 rounded-xl bg-white border border-[#fa9756]/20 hover:border-[#fa9756]/60 transition-all shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs text-[#D97706] font-mono mb-1">
                  <FiFolder className="w-3.5 h-3.5" />
                  <span>CASE STUDY</span>
                </div>
                <p className="text-xs text-[#2A1810] font-medium group-hover:text-[#ad459e] transition-colors">
                  Scaling paid ad CTR by 3.2x through custom graphic suites →
                </p>
              </Link>

              <Link
                href="/blog/psychology-of-high-converting-graphics"
                className="group p-3 rounded-xl bg-white border border-[#fa9756]/20 hover:border-[#fa9756]/60 transition-all shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs text-[#D97706] font-mono mb-1">
                  <FiFileText className="w-3.5 h-3.5" />
                  <span>INSIGHTS BLOG</span>
                </div>
                <p className="text-xs text-[#2A1810] font-medium group-hover:text-[#ad459e] transition-colors">
                  The visual hierarchy framework behind high-converting ads →
                </p>
              </Link>
            </div>

            <div className="pt-4">
              <Link
                href="/contact-us?service=graphic-design"
                className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-xl shadow-md transition-all duration-300 group"
              >
                <span>View Graphic Capabilities</span>
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: LOGO & BRAND MARK DESIGN
          Target ID: #logo-design
         ========================================================================= */}
      <section
        id="logo-design"
        className="scroll-mt-24 w-full min-h-screen py-16 lg:py-24 px-5 sm:px-10 lg:px-16 flex items-center border-b border-white/10 relative bg-[#0D1117] text-white"
      >
        <div className="mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#C084FC]/15 text-[#C084FC] text-xs font-mono font-bold tracking-wider uppercase border border-[#C084FC]/30">
              <FiPenTool className="w-4 h-4" />
              <span>03. LOGO & BRAND MARK DESIGN</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
              Custom Logo Design That{" "}
              <span className="font-instrument-serif italic text-[#C084FC] underline decoration-[#C084FC]/40 underline-offset-8">
                Builds a Lasting Brand
              </span>
            </h2>

            <p className="text-white/80 text-base sm:text-lg leading-relaxed font-normal">
              Your logo is the visual anchor of your entire brand identity. Our
              logo design services turn your core concept into a clean,
              versatile mark that looks flawless across every touchpoint, from
              digital screens to print collateral.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#C084FC] shrink-0 mt-0.5" />
                <span className="text-sm text-white/90 font-medium">
                  Primary Logo, Secondary Marks & Variations
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#C084FC] shrink-0 mt-0.5" />
                <span className="text-sm text-white/90 font-medium">
                  Full Vector Files (SVG, EPS, AI, PDF)
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/work/case-study-fintech-mark"
                className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#C084FC]/50 transition-all"
              >
                <div className="flex items-center gap-2 text-xs text-[#C084FC] font-mono mb-1">
                  <FiFolder className="w-3.5 h-3.5" />
                  <span>CASE STUDY</span>
                </div>
                <p className="text-xs text-white/90 font-medium group-hover:text-[#C084FC] transition-colors">
                  Crafting a minimalist icon for a global fintech pioneer →
                </p>
              </Link>

              <Link
                href="/blog/logo-design-grid-systems"
                className="group p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#C084FC]/50 transition-all"
              >
                <div className="flex items-center gap-2 text-xs text-[#C084FC] font-mono mb-1">
                  <FiFileText className="w-3.5 h-3.5" />
                  <span>INSIGHTS BLOG</span>
                </div>
                <p className="text-xs text-white/90 font-medium group-hover:text-[#C084FC] transition-colors">
                  Golden ratio & grid geometry in timeless logo creation →
                </p>
              </Link>
            </div>

            <div className="pt-4">
              <Link
                href="/contact-us?service=logo-design"
                className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-xl shadow-md transition-all duration-300 group"
              >
                <span>Explore Logo Process</span>
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group w-full h-[400px] sm:h-[520px]">
              <img
                src="/creative-services/Modern Logo Branding Workspace.jpg"
                alt="BEST LOGO & BRAND MARK DESIGN SERVICES IN DELHI NCR - INDIA"
                title="BEST LOGO & BRAND MARK DESIGN SERVICES IN DELHI NCR - INDIA"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: PRINT ADVERTISING DESIGN
          Target ID: #print-advertising-design
         ========================================================================= */}
      <section
        id="print-advertising-design"
        className="scroll-mt-24 w-full min-h-screen py-16 lg:py-24 px-5 sm:px-10 lg:px-16 flex items-center border-b border-[#011120]/10 relative bg-[#F5F7FA]"
      >
        <div className="mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-[#1E3A8A]/20 shadow-2xl group w-full h-[400px] sm:h-[520px]">
              <img
                src="/creative-services/Vibrant Print Advertising Studio Mockup.jpg"
                alt="BEST PRINT ADVERTISING DESIGN SERVICES IN DELHI NCR - INDIA"
                title="BEST PRINT ADVERTISING DESIGN SERVICES IN DELHI NCR - INDIA"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-mono font-bold tracking-wider uppercase border border-[#1E3A8A]/25">
              <FiPrinter className="w-4 h-4" />
              <span>04. PRINT ADVERTISING DESIGN</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#0F172A] leading-tight">
              High-Impact Print Collateral That{" "}
              <span className="font-instrument-serif italic text-[#1E3A8A] bg-[#1E3A8A]/10 px-2 py-0.5 rounded border-b-2 border-[#1E3A8A]">
                Leaves a Tangible Mark
              </span>
            </h2>

            <p className="text-[#334155] text-base sm:text-lg leading-relaxed font-normal">
              From executive brochures and trade show displays to magazine
              spreads and direct mailers, our print advertising design blends
              editorial precision with press-ready color calibration to make
              your brand unforgettable offline.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
                <span className="text-sm text-[#0F172A] font-medium">
                  Brochures, Flyers & Corporate Catalogs
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
                <span className="text-sm text-[#0F172A] font-medium">
                  CMYK Press-Ready Layouts & Event Signage
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E3A8A]/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/work/case-study-print-campaigns"
                className="group p-3 rounded-xl bg-white border border-[#1E3A8A]/20 hover:border-[#1E3A8A]/60 transition-all shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs text-[#1E3A8A] font-mono mb-1">
                  <FiFolder className="w-3.5 h-3.5" />
                  <span>CASE STUDY</span>
                </div>
                <p className="text-xs text-[#0F172A] font-medium group-hover:text-[#1E3A8A] transition-colors">
                  Designing flagship exhibition collateral for B2B enterprises →
                </p>
              </Link>

              <Link
                href="/blog/print-vs-digital-brand-consistency"
                className="group p-3 rounded-xl bg-white border border-[#1E3A8A]/20 hover:border-[#1E3A8A]/60 transition-all shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs text-[#1E3A8A] font-mono mb-1">
                  <FiFileText className="w-3.5 h-3.5" />
                  <span>INSIGHTS BLOG</span>
                </div>
                <p className="text-xs text-[#0F172A] font-medium group-hover:text-[#1E3A8A] transition-colors">
                  Why tactile print media still drives high-trust conversions →
                </p>
              </Link>
            </div>

            <div className="pt-4">
              <Link
                href="/contact-us?service=print-advertising-design"
                className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-xl shadow-md transition-all duration-300 group"
              >
                <span>Explore Print Capabilities</span>
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: PACKAGING & PRODUCT SYSTEM DESIGN
          Target ID: #packaging-design
         ========================================================================= */}
      <section
        id="packaging-design"
        className="scroll-mt-24 w-full min-h-screen py-16 lg:py-24 px-5 sm:px-10 lg:px-16 flex items-center border-b border-[#011120]/10 relative bg-[#F2F7F4]"
      >
        <div className="mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#0D5C3A]/20 shadow-2xl group w-full h-[400px] sm:h-[520px]">
              <img
                src="/creative-services/Eco-Friendly Packaging Design Studio.jpg"
                alt="BEST PACKAGING & SYSTEM DESIGN SERVICES IN DELHI NCR - INDIA"
                title="BEST PACKAGING & SYSTEM DESIGN SERVICES IN DELHI NCR - INDIA"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#0D5C3A]/10 text-[#0D5C3A] text-xs font-mono font-bold tracking-wider uppercase border border-[#0D5C3A]/25">
              <FiPackage className="w-4 h-4" />
              <span>05. PACKAGING & SYSTEM DESIGN</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#0A2E1D] leading-tight">
              Premium Packaging Design That{" "}
              <span className="font-instrument-serif italic text-[#0D5C3A] bg-[#0D5C3A]/10 px-2 py-0.5 rounded border-b-2 border-[#0D5C3A]">
                Commands Shelf Presence
              </span>
            </h2>

            <p className="text-[#2C4F3E] text-base sm:text-lg leading-relaxed font-normal">
              Packaging is your product’s physical handshake with the customer.
              We craft tactile, unboxing experiences and retail-ready packaging
              design systems that reflect premium quality and drive customer
              loyalty.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#0D5C3A] shrink-0 mt-0.5" />
                <span className="text-sm text-[#0A2E1D] font-medium">
                  Structural Package Design & Dielines
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 text-[#0D5C3A] shrink-0 mt-0.5" />
                <span className="text-sm text-[#0A2E1D] font-medium">
                  Unboxing Experience & Eco-Labeling
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#0D5C3A]/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/work/case-study-d2c-packaging"
                className="group p-3 rounded-xl bg-white border border-[#0D5C3A]/20 hover:border-[#0D5C3A]/60 transition-all shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs text-[#0D5C3A] font-mono mb-1">
                  <FiFolder className="w-3.5 h-3.5" />
                  <span>CASE STUDY</span>
                </div>
                <p className="text-xs text-[#0A2E1D] font-medium group-hover:text-[#0D5C3A] transition-colors">
                  Engineering sustainable unboxing for a premier D2C brand →
                </p>
              </Link>

              <Link
                href="/blog/psychology-of-product-unboxing"
                className="group p-3 rounded-xl bg-white border border-[#0D5C3A]/20 hover:border-[#0D5C3A]/60 transition-all shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs text-[#0D5C3A] font-mono mb-1">
                  <FiFileText className="w-3.5 h-3.5" />
                  <span>INSIGHTS BLOG</span>
                </div>
                <p className="text-xs text-[#0A2E1D] font-medium group-hover:text-[#0D5C3A] transition-colors">
                  How packaging design influences customer retention →
                </p>
              </Link>
            </div>

            <div className="pt-4">
              <Link
                href="/contact-us?service=packaging-design"
                className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-2 rounded-xl shadow-md transition-all duration-300 group"
              >
                <span>Explore Packaging Process</span>
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL SECTION: CALL TO ACTION BANNER
         ========================================================================= */}
      <section className="w-full py-24 px-5 sm:px-10 lg:px-16 bg-[#011120] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ad459e]/20 blur-[130px] pointer-events-none rounded-full" />

        <div className="mx-auto w-full max-w-[1366px] text-center flex flex-col items-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ad459e]/15 border border-[#ad459e]/30 text-[#fa9756] text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <FiStar className="w-3.5 h-3.5" />
            <span>LET'S BUILD SOMETHING EXTRAORDINARY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight max-w-4xl">
            Ready to transform your brand into a{" "}
            <em className="font-instrument-serif italic theme-gradient-text underline decoration-[#fa9756]/40 underline-offset-8">
              visual powerhouse?
            </em>
          </h2>

          <p className="text-white/75 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Let’s discuss your upcoming creative requirements and map out a
            bespoke visual solution tailored to your growth objectives.
          </p>

          <div className="pt-4">
            <Link
              href="/contact-us?service=creative-services"
              className="theme-gradient-btn font-bold text-xs sm:text-sm py-4 px-9 inline-flex items-center gap-2 rounded-xl transition-all duration-300 group shadow-xl"
            >
              <span>Start Your Creative Project</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
