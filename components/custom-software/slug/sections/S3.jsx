"use client";

import React from "react";
import Link from "next/link";
import { FiPlay, FiArrowUpRight, FiCheckCircle, FiCpu } from "react-icons/fi";

const DEFAULT_S3_DATA = {
  row1: {
    tag: "03 // OUR ENGINEERING DNA",
    titlePrefix: "The custom software partner your enterprise",
    titleItalic: "has been asking for",
    titleSuffix: "",
    description:
      "Most businesses struggle with rigid off-the-shelf platforms that limit scalability. Our senior full-stack architects solve real-world operational bottlenecks by engineering bespoke, high-performance systems tailored precisely to your workflows.",
    subText: "See us as an extension of your core team, freeing your internal resources to focus on high-impact business growth and strategic execution.",
    ctaText: "Book a Demo",
    ctaLink: "/contact-us",
    videoThumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
  },
  row2: {
    tag: "EXPERT PROBLEM-SOLVING",
    titlePrefix: "Beyond standard code.",
    titleItalic: "AI-first architecture,",
    titleSuffix: "built to eliminate operational friction.",
    description: "What happens when you redesign how business software is built? By merging rigorous agile engineering with cutting-edge automation, your team experiences fewer deployment bugs, razor-sharp pipeline visibility, and stronger data integrity.",
    bulletPoints: [
      "Zero vendor lock-in with 100% IP & source code ownership",
      "Sub-second query response times under high concurrency",
      "Automated deployment pipelines with backups and monitoring"
    ],
    ctaText: "Explore Our Methodology",
    ctaLink: "/methodology",
    showcaseImage: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
  }
};

export default function S3({ data }) {
  const content = { ...DEFAULT_S3_DATA, ...data };

  return (
    <section className="w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 px-4 sm:px-8 lg:px-16 border-b border-[#0a211f]/10 overflow-hidden">
      <div className="max-w-[1500px] mx-auto space-y-24 lg:space-y-36">
        
        {/* ROW 1: Media/Video Card Left, Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Video / Interactive Media Card */}
          <div className="lg:col-span-6 relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#0a211f] shadow-2xl border border-[#0a211f] group min-h-[380px] sm:min-h-[460px] flex items-center justify-center">
            <div className="absolute inset-0 z-0">
              <img loading="lazy" decoding="async"
                src={content.row1.videoThumbnail}
                alt="Engineering Team Collaboration"
                className="w-full h-full object-cover object-center opacity-50 scale-105 group-hover:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f] via-[#0a211f]/40 to-transparent" />
            </div>

            {/* Play Button Overlay */}
            <div className="relative z-10 flex flex-col items-center gap-4 text-center p-6">
              <button className="w-16 h-16 rounded-full bg-[#d8ff85] text-[#0a211f] flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300">
                <FiPlay className="w-6 h-6 fill-current ml-1" />
              </button>
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-white/90 bg-black/40 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                Watch Our Culture & Process
              </span>
            </div>
          </div>

          {/* RIGHT: Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#0a211f]/60 uppercase">
              <span>{content.row1.tag}</span>
              <span className="w-12 h-[1px] bg-[#0a211f]/20" />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0a211f] leading-[1.15]">
              {content.row1.titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal text-[#184d43]">
                {content.row1.titleItalic}
              </em>{" "}
              {content.row1.suffix}
            </h2>

            <p className="text-base sm:text-lg text-[#0a211f]/85 font-medium leading-relaxed">
              {content.row1.description}
            </p>

            <p className="text-xs sm:text-sm text-[#0a211f]/70 font-medium leading-relaxed border-l-2 border-[#184d43] pl-4">
              {content.row1.subText}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={content.row1.ctaLink}
                className="normal-button font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center justify-center transition-all duration-300 shadow-md"
              >
                {content.row1.ctaText}
              </Link>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0a211f] hover:text-[#184d43] transition-colors underline underline-offset-4"
              >
                <span>Learn more about our experts</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* ROW 2: Content Left, Image/Showcase Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Typography & Problem Solving Bullets */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 order-2 lg:order-1">
            <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#0a211f]/60 uppercase">
              <span>{content.row2.tag}</span>
              <span className="w-12 h-[1px] bg-[#0a211f]/20" />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0a211f] leading-[1.15]">
              {content.row2.titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal text-[#184d43]">
                {content.row2.titleItalic}
              </em>{" "}
              {content.row2.titleSuffix}
            </h2>

            <p className="text-base sm:text-lg text-[#0a211f]/85 font-medium leading-relaxed">
              {content.row2.description}
            </p>

            {/* Feature Bullets */}
            <div className="space-y-3 pt-2">
              {content.row2.bulletPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#184d43]/10 text-[#184d43] flex items-center justify-center shrink-0 mt-0.5">
                    <FiCheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#0a211f]/80 font-bold">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={content.row2.ctaLink}
                className="highlight-button-styling font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center justify-center transition-all duration-300 shadow-md"
              >
                <span>{content.row2.ctaText}</span>
                <FiArrowUpRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Visual Showcase Card */}
          <div className="lg:col-span-6 relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#0a211f] shadow-2xl border border-[#0a211f] min-h-[380px] sm:min-h-[480px] order-1 lg:order-2">
            <div className="absolute inset-0 z-0">
              <img loading="lazy" decoding="async"
                src={content.row2.showcaseImage}
                alt="Expert Software Development Team"
                className="w-full h-full object-cover object-center opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0a211f]/80 via-transparent to-transparent" />
            </div>

            {/* Floating Badge Card inside Image */}
            <div className="absolute bottom-6 left-6 right-6 z-10 bg-white/95 backdrop-blur-md p-5 sm:p-6 rounded-[20px] shadow-2xl flex items-center justify-between gap-4 border border-white/40">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0a211f]/60">
                  Verified Engineering Standard
                </span>
                <p className="text-sm sm:text-base font-bold text-[#0a211f]">
                  100% In-House Senior Developers & Architects
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#0a211f] text-[#d8ff85] flex items-center justify-center shrink-0">
                <FiCpu className="w-5 h-5" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}