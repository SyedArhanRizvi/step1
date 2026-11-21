"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  FiSmartphone, 
  FiRepeat, 
  FiPhone, 
  FiArrowUpRight, 
  FiCheckCircle,
  FiZap,
  FiLayers
} from "react-icons/fi";

const MOBILE_SERVICES = [
  { 
    label: "Android Apps", 
    subtitle: "Native Android applications engineered for performance", 
    href: "/services/mobile/android-apps", 
    icon: FiSmartphone 
  },
  { 
    label: "iOS Apps", 
    subtitle: "Sleek iOS applications built for Apple ecosystems", 
    href: "/services/mobile/ios-apps", 
    icon: FiSmartphone 
  },
  { 
    label: "Cross Platform Apps", 
    subtitle: "Single codebase solutions for maximum efficiency", 
    href: "/services/mobile/cross-platform-apps", 
    icon: FiRepeat 
  },
  { 
    label: "React Native Apps", 
    subtitle: "Fast, reliable hybrid apps with native quality", 
    href: "/services/mobile/react-native-apps", 
    icon: FiPhone, 
    badge: "Top Pick" 
  },
];

export default function S1() {
  // Infinite marquee loop array
  const marqueeItems = [...MOBILE_SERVICES, ...MOBILE_SERVICES, ...MOBILE_SERVICES];

  // State to track which card is currently active/on top
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section className="relative w-full min-h-screen bg-[#07090e] text-white font-inter-tight overflow-hidden pt-18 pb-12 lg:pb-16 flex flex-col justify-between">
      
      {/* Background Aesthetic Gradient Glow (Marketing Potter Vibe) */}
      <div className="absolute top-0 right-0 w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] bg-gradient-to-br from-purple-600/30 via-pink-500/20 to-amber-400/20 blur-[120px] rounded-full pointer-events-none -z-0 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none -z-0 -translate-x-1/2" />

      {/* Main Hero Container */}
      <div className="w-full max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Top Pill Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest uppercase text-white/90">
                MOBILE APP DEVELOPMENT COMPANY IN DELHI NCR
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tight text-white leading-[1.05]">
              Best Mobile App Development Company for{" "}
              <em className="font-instrument-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-200 to-amber-200">
                Scale & Growth
              </em>
            </h1>

            {/* Subtitle Body */}
            <div className="space-y-4 text-base sm:text-lg text-white/70 font-light leading-relaxed max-w-2xl">
              <p>
                Looking for a mobile app development company to turn your idea into a real-world product or scale your existing application? Marketing Potter is a technology-driven digital growth agency based in Delhi NCR, India, providing mobile app development services for startups, growing businesses, and established companies worldwide.
              </p>
              <p>
                From creating your first MVP to developing feature-rich Android and iOS applications, Marketing Potter combines intuitive UI/UX design, reliable backend engineering, and scalable architecture to build mobile applications around your business goals. Every application is planned around its target users, core functionality, performance requirements, and long-term growth.
              </p>
            </div>

            {/* CTA Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#initiation"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-lime-400 to-emerald-400 text-black font-semibold py-4 px-8 rounded-full text-sm uppercase tracking-wider hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(163,230,53,0.3)]"
              >
                <span>Discuss Your Project</span>
                <FiArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Trust Micro Metrics / Key Highlights */}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-3 text-xs sm:text-sm font-mono text-white/70">
              <div className="flex items-center gap-2">
                <FiCheckCircle className="text-emerald-400 w-4 h-4 shrink-0" />
                <span>High-Performance Cross-Platform, iOS & Android App Development</span>
              </div>
              <div className="flex items-center gap-2">
                <FiZap className="text-amber-300 w-4 h-4 shrink-0" />
                <span>Scalable Backend Architecture Designed for Growing User Demand</span>
              </div>
              <div className="flex items-center gap-2">
                <FiLayers className="text-purple-400 w-4 h-4 shrink-0" />
                <span>Secure Application Development with Flexible Architecture and Custom Integrations</span>
              </div>
            </div>

          </div>

          {/* Right Side Cards Layout: 3 rows, 1 card per row */}
          <div className="lg:col-span-5 w-full flex flex-col gap-5 mt-8 lg:mt-0">
            
            {/* Card 1: React Native (Row 1) */}
            <div 
              onMouseEnter={() => setActiveCard(1)}
              onClick={() => setActiveCard(1)}
              className={`w-full p-5 rounded-3xl bg-gradient-to-br from-amber-300 to-yellow-400 text-black shadow-2xl border border-white/20 cursor-pointer transition-all duration-500 ease-out flex flex-col justify-between
                ${activeCard === 1 ? "z-50 scale-[1.03] shadow-[0_20px_50px_rgba(0,0,0,0.5)]" : "z-10 hover:scale-[1.02]"}
              `}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-black/10 px-2 py-1 rounded">
                    REACT NATIVE DEVELOPMENT
                  </span>
                  <FiArrowUpRight className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-2">One App, Multiple Platforms</h3>
                <p className="text-xs text-black/80 font-sans leading-relaxed mb-4">
                  Build mobile applications for iOS and Android using a shared codebase where cross-platform development suits your requirements. Marketing Potter develops React Native applications with reusable components, intuitive interfaces, and backend integrations to support a consistent user experience across devices.
                </p>
              </div>
              <Link href="/services/react-native" className="text-xs font-mono font-bold underline hover:opacity-80 pt-2">
                Explore React Native Development →
              </Link>
            </div>

            {/* Card 2: iOS & Android (Row 2) */}
            <div 
              onMouseEnter={() => setActiveCard(2)}
              onClick={() => setActiveCard(2)}
              className={`w-full p-5 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/20 text-white shadow-2xl cursor-pointer transition-all duration-500 ease-out flex flex-col justify-between
                ${activeCard === 2 ? "z-50 scale-[1.03] shadow-[0_20px_50px_rgba(0,0,0,0.8)]" : "z-10 hover:scale-[1.02]"}
              `}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                    NATIVE MOBILE APP DEVELOPMENT
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-white mb-2">
                  Purpose-Built for iOS & Android
                </h3>
                <p className="text-xs text-white/70 font-sans leading-relaxed mb-4">
                  Create mobile experiences tailored to Apple and Android devices. From platform-specific interfaces and device features to secure API integrations and performance optimization, Marketing Potter builds mobile applications around your product requirements and target audience.
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono">
                <Link href="/services/ios" className="text-emerald-400 hover:underline">
                  iOS App Development →
                </Link>
                <Link href="/services/android" className="text-emerald-400 hover:underline">
                  Android App Development →
                </Link>
              </div>
            </div>

            {/* Card 3: AI Integration (Row 3) */}
            <div 
              onMouseEnter={() => setActiveCard(3)}
              onClick={() => setActiveCard(3)}
              className={`w-full p-5 rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-2xl border border-white/20 cursor-pointer transition-all duration-500 ease-out flex flex-col justify-between
                ${activeCard === 3 ? "z-50 scale-[1.03] shadow-[0_20px_50px_rgba(0,0,0,0.8)]" : "z-10 hover:scale-[1.02]"}
              `}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-mono uppercase text-purple-200 tracking-wider">
                    AI-POWERED APPLICATION DEVELOPMENT
                  </span>
                  <span className="text-[10px] font-mono bg-white/20 px-2 py-0.5 rounded">AI Native</span>
                </div>
                <h3 className="text-lg font-bold tracking-tight mb-2">
                  Build Smarter Mobile Apps with AI
                </h3>
                <p className="text-xs text-white/80 font-sans leading-relaxed mb-4">
                  Enhance mobile applications with practical AI capabilities, including intelligent search, personalized recommendations, AI assistants, document processing, and automated workflows. Marketing Potter integrates suitable AI models and APIs to support useful features within your application.
                </p>
              </div>
              <Link href="#ai-integration" className="text-xs font-mono text-amber-300 font-bold underline hover:opacity-80 pt-2">
                Explore AI Integration →
              </Link>
            </div>

          </div>

        </div>
      </div>

      {/* Infinite Marquee Slider (Bottom of Hero) */}
      <div className="w-full border-y border-white/10 bg-white/[0.02] backdrop-blur-md py-4 overflow-hidden mt-12">
        <div className="flex w-max animate-marquee space-x-4">
          {marqueeItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={index}
                href={item.href}
                className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/15 px-5 py-2.5 rounded-full text-white transition-all shrink-0 group"
              >
                <div className="p-1.5 rounded-full bg-white/10 text-white group-hover:bg-white group-hover:text-black transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium tracking-tight text-white">{item.label}</span>
                    {item.badge && (
                      <span className="text-[9px] font-mono font-bold bg-lime-400 text-black px-1.5 py-0.2 rounded-full uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-white/50 font-mono">{item.subtitle}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* CSS Keyframe for Marquee */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

    </section>
  );
}