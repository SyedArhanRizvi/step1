"use client";

import React, { useState } from "react";
import { FiPlay, FiArrowUpRight } from "react-icons/fi";

export default function S3({
  eyebrow = "THE SOLUTION FOR MODERN TEAMS",
  titleItalic = "Build fast",
  titleSuffix = "without compromising architecture",
  leadParagraph = "Engineering and product teams face constant pressure to ship high-performing features under tight deadlines. Without the right technical foundation, technical debt accumulates and scalability suffers.",
  description = "We bring enterprise-grade clarity to custom web projects. By pairing modern React/Next.js frameworks with robust backend architectures, we engineer web platforms that scale seamlessly, maintain peak performance, and empower your team to focus on growth instead of constant bug fixes.",
  primaryCtaText = "Book a demo",
  primaryCtaHref = "#contact",
  onCtaClick = null,
  // Media props
  mediaType = "video", // 'video' | 'image'
  videoSrc = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  posterImage = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section className="relative w-full background-color2 py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-14 overflow-hidden font-inter-tight">
      <div className="mx-auto w-full max-w-[1340px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Content Hierarchy */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6 sm:space-y-8">
            
            {/* Top Eyebrow with Full-Width Line Divider */}
            <div className="w-full flex flex-col gap-3">
              <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase normal-text opacity-70">
                {eyebrow}
              </span>
              <div className="w-full h-[1px] bg-[#0a211f]/15" />
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] normal-text">
              <em className="font-instrument-serif italic font-normal pr-2">
                {titleItalic} 
              </em>
             {" "} { titleSuffix}
            </h2>

            {/* Lead Highlight Text */}
            <p className="text-lg sm:text-xl font-medium leading-relaxed normal-text">
              {leadParagraph}
            </p>

            {/* Secondary Body Text */}
            <p className="text-sm sm:text-base font-normal leading-relaxed normal-text opacity-80 max-w-xl">
              {description}
            </p>

            {/* CTA Button */}
            <div className="pt-2">
              {onCtaClick ? (
                <button
                  onClick={onCtaClick}
                  className="normal-button inline-flex items-center gap-2.5 px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide transition-all duration-300 shadow-sm"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </button>
              ) : (
                <a
                  href={primaryCtaHref}
                  className="normal-button inline-flex items-center gap-2.5 px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide transition-all duration-300 shadow-sm"
                >
                  <span>{primaryCtaText}</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Video / Image Showcase Frame */}
          <div className="lg:col-span-6 w-full flex items-center justify-center">
            <div className="relative w-full aspect-[16/10] rounded-[20px] overflow-hidden border border-[#0a211f]/10 shadow-xl bg-slate-900 group">
              {mediaType === "video" && isPlaying ? (
                <video
                  src={videoSrc}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  {/* Poster Thumbnail */}
                  <img loading="lazy" decoding="async"
                    src={posterImage}
                    alt="Website design showcase — responsive business websites built in Greater Noida, Delhi NCR" title="Website design showcase | Marketing Potter"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0a211f]/15 transition-opacity group-hover:opacity-10" />

                  {/* Play Button Overlay */}
                  {mediaType === "video" && (
                    <button
                      onClick={handlePlay}
                      aria-label="Play Video"
                      className="absolute inset-0 m-auto w-16 h-12 sm:w-20 sm:h-14 bg-[#0a211f]/90 hover:bg-[#0a211f] text-white rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-2xl border border-white/20"
                    >
                      <FiPlay className="h-6 w-6 fill-current text-white ml-0.5" />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}