"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiLayers,
  FiShield,
  FiZap,
  FiUsers,
  FiDatabase,
  FiTrendingUp,
  FiCpu,
} from "react-icons/fi";

const DEFAULT_S2_DATA = {
  sectionTag: "02 // WHY CUSTOM CRM SOLUTIONS",
  titlePrefix: "Transforming complex customer data into",
  titleItalic: "high-converting",
  titleSuffix: "revenue pipelines",
  description:
    "Off-the-shelf CRM solutions fail due to rigid operational constraints, bloated per-seat pricing, and fragmented lead tracking. We solve this by engineering bespoke, enterprise-grade CRM architectures that streamline sales workflows and scale seamlessly with your operations. ",
  mainLinkText: "Explore custom software architectures",
  mainLinkHref: "/custom-software-services",
  featureCard1: {
    icon: FiZap,
    title: "Real-Time Pipeline & Lead Scoring Guarantee",
    text: "Eliminate manual data entry with automated workflow triggers, multi-channel lead capture, and predictive deal scoring in Next.js and Node.js.",
    linkText: "Explore CRM Tech Stack",
    linkHref: "/tech-stack",
  },
  featureCard2: {
    icon: FiShield,
    title: "Omnichannel Data Sync & Enterprise Security",
    text: "Built-in bi-directional ERP integration, granular role-based access control (RBAC), and automated audit logs ensure 100% data integrity.",
    linkText: "See Security Standards",
    linkHref: "/security",
  },
  capabilitiesTitle: "EXPLORE CRM CAPABILITIES",
  viewAllLinkText: "View All Capabilities",
  viewAllLinkHref: "/capabilities",
  capabilities: [
    { label: "Sales Automation", badge: "TOP PICK", icon: FiTrendingUp, href: "/custom-software-services/sales-automation" },
    { label: "Lead Scoring Engines", badge: "PROPRIETARY", icon: FiCpu, href: "/custom-software-services/lead-scoring" },
    { label: "Customer Portals", badge: "", icon: FiUsers, href: "/custom-software-services/customer-portals" },
    { label: "ERP Integration", badge: "", icon: FiDatabase, href: "/custom-software-services/erp-integration" },
    { label: "Custom Analytics & Reports", badge: "", icon: FiLayers, href: "/custom-software-services/analytics" },
  ],
  showcaseImage:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400",
  topBadgeText: "TESTED ON 100K+ CONCURRENT LEADS",
  metricSubtitle: "CRM REVENUE IMPACT",
  metricTitle: "+46% average boost in quarterly deal velocity",
  caseStudyButtonText: "Read Case Study",
  caseStudyLink: "/case-studies/crm-transformation",
};

export default function S2({ data }) {
  const content = { ...DEFAULT_S2_DATA, ...data };
  const FeatureIcon1 = content.featureCard1.icon || FiZap;
  const FeatureIcon2 = content.featureCard2.icon || FiShield;

  return (
    <section className="w-full background-color2 normal-text font-inter-tight py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 border-b border-[#0a211f]/10">
      <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* LEFT COLUMN: Main Information & Links */}
        <div className="lg:col-span-7 space-y-8 sm:space-y-10">
          
          {/* Section Tag */}
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-[#0a211f]/60 uppercase">
            <span>{content.sectionTag}</span>
            <span className="w-12 h-[1px] bg-[#0a211f]/20" />
          </div>

          {/* Heading with Instrument Serif Highlight */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0a211f] leading-[1.15]">
            {content.titlePrefix}{" "}
            <em className="font-instrument-serif italic font-normal text-[#184d43]">
              {content.titleItalic}
            </em>{" "}
            {content.titleSuffix}
          </h2>

          {/* Description Paragraph with Interlink */}
          <p className="text-base sm:text-lg text-[#0a211f]/80 font-medium leading-relaxed max-w-2xl">
            {content.description}
            <Link
              href={content.mainLinkHref}
              className="inline-flex items-center gap-1 font-semibold text-[#0a211f] underline underline-offset-4 decoration-[#184d43] hover:text-[#184d43] transition-colors ml-1"
            >
              <span>{content.mainLinkText}</span>
              <FiArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
          </p>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-[#0a211f]/10" />

          {/* 2-Column Feature Sub-Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
            
            {/* Feature 1 */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0a211f]/5 border border-[#0a211f]/10 flex items-center justify-center text-[#0a211f]">
                <FeatureIcon1 className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0a211f] leading-snug">
                {content.featureCard1.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#0a211f]/75 font-medium leading-relaxed">
                {content.featureCard1.text}
              </p>
              {content.featureCard1.linkText && (
                <Link
                  href={content.featureCard1.linkHref}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0a211f] hover:text-[#184d43] transition-colors pt-1"
                >
                  <span>{content.featureCard1.linkText}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            {/* Feature 2 */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0a211f]/5 border border-[#0a211f]/10 flex items-center justify-center text-[#0a211f]">
                <FeatureIcon2 className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0a211f] leading-snug">
                {content.featureCard2.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#0a211f]/75 font-medium leading-relaxed">
                {content.featureCard2.text}
              </p>
              {content.featureCard2.linkText && (
                <Link
                  href={content.featureCard2.linkHref}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0a211f] hover:text-[#184d43] transition-colors pt-1"
                >
                  <span>{content.featureCard2.linkText}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

          </div>

          {/* Capabilities Section */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#0a211f]/60 tracking-wider">
              <span>{content.capabilitiesTitle}</span>
              {content.viewAllLinkHref && (
                <Link
                  href={content.viewAllLinkHref}
                  className="underline underline-offset-4 hover:text-[#0a211f] transition-colors"
                >
                  {content.viewAllLinkText}
                </Link>
              )}
            </div>

            {/* Capability Pill Tags */}
            <div className="flex flex-wrap gap-2.5">
              {content.capabilities.map((cap, idx) => {
                const Icon = cap.icon || FiLayers;
                return (
                  <Link
                    key={idx}
                    href={cap.href || "#"}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#0a211f]/15 hover:border-[#0a211f] text-[#0a211f] rounded-full text-xs font-bold transition-all shadow-sm"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#0a211f]/70" />
                    <span>{cap.label}</span>
                    {cap.badge && (
                      <span className="text-[9px] font-mono uppercase bg-[#0a211f] text-white px-2 py-0.5 rounded-full font-extrabold tracking-wider">
                        {cap.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Rounded Visual Showcase Card */}
        <div className="lg:col-span-5 relative w-full h-full min-h-[480px] sm:min-h-[580px] lg:min-h-[640px] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-[#0a211f]/15 shadow-xl flex flex-col justify-between p-6 sm:p-8">
          
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src={content.showcaseImage}
              alt="Custom CRM Engineering Platform"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f]/90 via-black/20 to-black/30" />
          </div>

          {/* Top Status Pill Tag */}
          <div className="relative z-10 self-start">
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[#0a211f] text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase border border-white/40 shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#184d43] animate-pulse" />
              <span>{content.topBadgeText}</span>
            </div>
          </div>

          {/* Bottom Metric Card */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md border border-white/60 p-5 sm:p-6 rounded-[20px] shadow-2xl space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#0a211f]/60 uppercase">
                {content.metricSubtitle}
              </span>
              <p className="text-base sm:text-lg font-bold text-[#0a211f] leading-tight">
                {content.metricTitle}
              </p>
            </div>

            <Link
              href={content.caseStudyLink}
              className="normal-button font-bold text-xs py-3 px-5 inline-flex items-center justify-center gap-2 w-full sm:w-auto transition-all duration-300"
            >
              <span>{content.caseStudyButtonText}</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}