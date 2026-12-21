"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiCpu,
  FiTerminal,
  FiPlay,
} from "react-icons/fi";

export default function S2() {
  return (
    <section className="relative w-full background-color2 text-[#0a211f] font-inter-tight py-20 lg:py-28 overflow-hidden border-b border-[#0a211f]/10">
      
      {/* BACKGROUND AMBIENT GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] lg:w-[1000px] h-[600px] lg:h-[1000px] bg-gradient-to-tr from-[#d8ff85]/20 via-[#EEE2CA]/30 to-transparent blur-[140px] rounded-full pointer-events-none -z-0" />

      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-16 relative z-10 space-y-24 lg:space-y-36">
        
        {/* ROW 1: ABOUT US & THE PROBLEM (Left Content | Right Visual Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Category Header with Divider Line */}
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest uppercase text-[#0a211f]/70 font-semibold">
                ABOUT OUR SOFTWARE ARCHITECTURE
              </span>
              <div className="w-full h-[1px] bg-[#0a211f]/15" />
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0a211f] leading-[1.1]">
              Off-the-shelf software <br />
              <em className="font-instrument-serif italic font-normal text-[#184d43]">
                holds your growth back.
              </em>
            </h2>

            {/* Paragraph Text */}
            <div className="space-y-4 text-base sm:text-lg text-[#0a211f]/80 font-light leading-relaxed">
              <p>
                Generic SaaS platforms force your team to adapt to rigid workflows, charge expensive recurring license fees per user, and lock your critical operational data inside third-party silos.
              </p>
              <p className="text-sm sm:text-base text-[#0a211f]/70">
                We design custom enterprise software engineered strictly around your business processes-delivering total operational ownership, zero monthly licensing fees, and infinite scalability.
              </p>
            </div>

            {/* Row 1 Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white/60 border border-[#0a211f]/10 backdrop-blur-sm">
                <span className="text-2xl sm:text-3xl font-bold text-[#0a211f]">100%</span>
                <p className="text-xs text-[#0a211f]/70 font-mono mt-1">IP & Code Ownership</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/60 border border-[#0a211f]/10 backdrop-blur-sm">
                <span className="text-2xl sm:text-3xl font-bold text-[#0a211f]">0₹ / $0</span>
                <p className="text-xs text-[#0a211f]/70 font-mono mt-1">Per-User License Rent</p>
              </div>
            </div>

          </div>

          {/* RIGHT VISUAL: BENTO GRID DISPLAY (Inspired by Reddit showcase reference) */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 p-3 bg-[#0a211f] rounded-[2.5rem] shadow-2xl border-4 border-white">
              
              {/* Tile 1: System Status */}
              <div className="bg-[#11332f] p-5 rounded-2xl text-white space-y-3 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-[#d8ff85] bg-[#d8ff85]/10 px-2 py-0.5 rounded-full border border-[#d8ff85]/20">
                    Live Engine
                  </span>
                  <FiCpu className="text-[#d8ff85] w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-mono">Custom API Latency</p>
                  <p className="text-2xl font-bold text-white mt-1">&lt; 18ms</p>
                </div>
              </div>

              {/* Tile 2: Image Mockup */}
              <div className="relative rounded-2xl overflow-hidden h-36 sm:h-44 group">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600"
                  alt="Custom Dashboard Analytics"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-mono text-white font-medium">
                  Real-time ERP Data
                </span>
              </div>

              {/* Tile 3: Software Showcase Image */}
              <div className="relative rounded-2xl overflow-hidden h-40 sm:h-48 group col-span-2 sm:col-span-1">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600"
                  alt="Custom CRM Automation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#0a211f] text-[10px] font-mono font-bold px-2.5 py-1 rounded-full">
                  Automated Pipeline
                </div>
              </div>

              {/* Tile 4: Custom Architecture Highlight */}
              <div className="background-color p-5 rounded-2xl text-white space-y-2 flex flex-col justify-between col-span-2 sm:col-span-1 border border-white/10">
                <div className="flex items-center gap-2 text-[#d8ff85]">
                  <FiTerminal className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold">Clean Code</span>
                </div>
                <p className="text-xs text-white/80 leading-snug">
                  Built on modern Next.js, Node.js, and scalable cloud infrastructure.
                </p>
                <div className="text-[10px] font-mono text-[#d8ff85] pt-2">
                  ✓ Enterprise Modular Stack
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ROW 2: HOW WE BUILD & CASE STUDIES (Left Video Showcase | Right Content) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT VISUAL: VIDEO SHOWCASE CARD WITH PLAY OVERLAY */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[440px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white group">
              <img loading="lazy" decoding="async"
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                alt="Engineering Process Video Preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#0a211f]/30 group-hover:bg-[#0a211f]/20 transition-colors duration-300" />
              
              {/* Play Button Overlay (Inspired by reference image 2) */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  aria-label="Play software demo video"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl background-color text-[#d8ff85] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 border border-white/20"
                >
                  <FiPlay className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                </button>
              </div>

              {/* Floating Case Study Overlay Pill */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#0a211f]/10 flex items-center justify-between shadow-xl">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-[#184d43]">
                    Featured Case Study
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#0a211f]">
                    Enterprise Logistics Automation Portal
                  </p>
                </div>
                <Link
                  href="/customer-stories"
                  className="p-2.5 rounded-xl background-color text-white hover:bg-[#d8ff85] hover:text-[#0a211f] transition-colors"
                >
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-6 space-y-6 text-left order-1 lg:order-2">
            
            {/* Category Header with Divider Line */}
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest uppercase text-[#0a211f]/70 font-semibold">
                OUR DEVELOPMENT METHODOLOGY
              </span>
              <div className="w-full h-[1px] bg-[#0a211f]/15" />
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0a211f] leading-[1.1]">
              How we construct <br />
              <em className="font-instrument-serif italic font-normal text-[#184d43]">
                high-impact software.
              </em>
            </h2>

            {/* Paragraph Text */}
            <p className="text-base sm:text-lg text-[#0a211f]/80 font-light leading-relaxed">
              We bridge the gap between complex software engineering and seamless user experience. Every system is custom-architected through deep workflow mapping, rapid prototyping, and automated CI/CD deployment pipelines.
            </p>

            {/* Interlinking Bullet Features */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#d8ff85] text-[#0a211f] mt-1">
                  <FiCode className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0a211f]">Workflow Discovery & Mapping</h3>
                  <p className="text-xs text-[#0a211f]/70">We document your team's exact daily tasks to eliminate all redundant steps.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#d8ff85] text-[#0a211f] mt-1">
                  <FiLayers className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0a211f]">Modular System Architecture</h3>
                  <p className="text-xs text-[#0a211f]/70">Built with microservices and API-first design to plug directly into your current tech ecosystem.</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons & Case Studies Interlinking */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/customer-stories"
                className="highlight-button-styling inline-flex items-center gap-2.5 font-semibold py-3.5 px-6 text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl"
              >
                <span>Explore Case Studies</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about-us"
                className="normal-button inline-flex items-center gap-2 py-3.5 px-6 text-xs sm:text-sm font-medium transition-all duration-300 shadow-sm"
              >
                <span>Our Process</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}