"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCode,
  FiSmartphone,
  FiCpu,
  FiTrendingUp,
  FiLayers,
  FiFeather,
} from "react-icons/fi";

const SERVICES = [
  {
    id: "website-development",
    title: "Website Development",
    category: "Websites & Landing Pages",
    description:
      "Fast, mobile-first business websites and landing pages in Greater Noida and Delhi NCR, built to turn visitors into calls and WhatsApp enquiries.",
    link: "/website-devlopment",
    subLinks: [
      { label: "Business Website", href: "/website-devlopment/business-website" },
      { label: "E-Commerce", href: "/website-devlopment/ecommerce-website" },
      { label: "SaaS Platforms", href: "/website-devlopment/saas-platforms" },
    ],
    icon: FiCode,
    bgClass: "theme-bg-dark text-white",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    badgeColor: "theme-gradient-btn text-white",
    gridSpan: "lg:col-span-8",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    category: "SEO, Google Ads & Meta Ads",
    description:
      "SEO services, Google Ads management and Meta Ads campaigns for lead generation — planned, tracked and reported around real enquiries.",
    link: "/digital-marketing",
    subLinks: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Google Ads", href: "/digital-marketing/google-ads-services" },
      { label: "Meta Ads", href: "/digital-marketing/meta-ads-agency" },
    ],
    icon: FiTrendingUp,
    bgClass: "bg-white/95 border border-[#011120]/15 theme-text-dark",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    badgeColor: "theme-bg-dark theme-text-secondary",
    gridSpan: "lg:col-span-4 lg:row-span-2",
  },
  {
    id: "mobile-development",
    title: "App Development",
    category: "iOS & Android",
    description:
      "Android and iOS app development for businesses that need bookings, orders or customer accounts on mobile.",
    link: "/app-development",
    subLinks: [
      { label: "Android", href: "/app-development/android-apps" },
      { label: "iOS", href: "/app-development/ios-apps" },
      { label: "Cross Platform", href: "/app-development/cross-platform-apps" },
    ],
    icon: FiSmartphone,
    bgClass: "bg-white/85 border border-[#011120]/15 theme-text-dark",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600",
    badgeColor: "bg-[#ad459e]/12 theme-text-primary",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    category: "Next-Gen Tech",
    description:
      "AI chatbots and automation that answer common questions, capture enquiries and reduce manual follow-up work.",
    link: "/ai-solutions",
    subLinks: [
      { label: "AI Agents", href: "/ai-solutions/ai-agents" },
      { label: "RAG", href: "/ai-solutions/rag-development" },
      { label: "AI Automation", href: "/ai-solutions/ai-automation" },
    ],
    icon: FiCpu,
    bgClass: "bg-white/85 border border-[#011120]/15 theme-text-dark",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=600",
    badgeColor: "theme-bg-dark theme-text-secondary",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "custom-software",
    title: "Custom Web & SaaS Systems",
    category: "Scalable Platforms",
    description:
      "Custom web applications, dashboards and CRM tools built around how your business actually works.",
    link: "/website-devlopment/custom-web-applications",
    subLinks: [
      { label: "Custom Web Apps", href: "/website-devlopment/custom-web-applications" },
      { label: "SaaS Platforms", href: "/website-devlopment/saas-platforms" },
    ],
    icon: FiLayers,
    bgClass: "theme-bg-dark text-white",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    badgeColor: "bg-white/15 theme-text-secondary",
    gridSpan: "lg:col-span-6",
  },
  {
    id: "creative-services",
    title: "Creative Services",
    category: "Branding & Design",
    description:
      "Memorable branding, logo design, graphic design, print ads, and packaging systems that make your brand unmistakable.",
    link: "/creative-services",
    subLinks: [
      { label: "Branding", href: "/creative-services#branding-identity" },
      { label: "Logo Design", href: "/creative-services#logo-design" },
      { label: "Packaging", href: "/creative-services#packaging-design" },
    ],
    icon: FiFeather,
    bgClass: "bg-white/95 border border-[#011120]/15 theme-text-dark",
    image:
      "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800",
    badgeColor: "theme-bg-dark theme-text-secondary",
    gridSpan: "lg:col-span-6",
  },
];

export default function S4() {
  const Icon0 = SERVICES[0].icon;
  const Icon1 = SERVICES[1].icon;
  const Icon2 = SERVICES[2].icon;
  const Icon3 = SERVICES[3].icon;
  const Icon4 = SERVICES[4].icon;
  const Icon5 = SERVICES[5].icon;

  return (
    <section className="relative w-full background-color2 theme-text-dark font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#011120]/10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1400px]">
        {/* CENTERED HEADER */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] theme-text-muted font-mono mb-3">
            WHAT WE OFFER
          </span>

          <h2 className="text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.04] tracking-[-0.03em] font-semibold theme-text-dark mb-4">
            Digital marketing and website services for{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              every growth stage of your business
            </em>
          </h2>

          <p className="text-base sm:text-lg theme-text-muted max-w-xl leading-relaxed">
            From custom web and app engineering to performance marketing and AI
            solutions, we build every digital touchpoint to drive measurable
            growth.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {/* CARD 1: WEBSITE DEVELOPMENT */}
          <div
            className={`${SERVICES[0].gridSpan} ${SERVICES[0].bgClass} group relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 min-h-[360px] sm:min-h-[400px]`}
          >
            <div className="relative z-10 flex flex-col items-start gap-4 max-w-md">
              <span
                className={`px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${SERVICES[0].badgeColor}`}
              >
                {SERVICES[0].category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                <Link href={SERVICES[0].link} className="hover:underline">
                  {SERVICES[0].title}
                </Link>
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {SERVICES[0].description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {SERVICES[0].subLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 hover:border-[#fa9756] hover:text-white transition-colors"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6 mt-auto">
              <Link
                href={SERVICES[0].link}
                className="text-sm font-semibold text-white underline decoration-[#ad459e] decoration-2 underline-offset-4 hover:text-[#fa9756] flex items-center gap-1.5"
              >
                Explore Web Engineering
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <span className="p-3 rounded-2xl bg-white/10 theme-text-secondary backdrop-blur-md">
                <Icon0 className="w-5 h-5" />
              </span>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              src={SERVICES[0].image}
              alt="Website development services in Greater Noida — fast, mobile-first business websites by Marketing Potter" title="Website development services in Greater Noida"
              className="absolute right-0 bottom-0 w-1/2 h-full object-cover opacity-25 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700 pointer-events-none"
            />
          </div>

          {/* CARD 2: DIGITAL MARKETING */}
          <div
            className={`${SERVICES[1].gridSpan} ${SERVICES[1].bgClass} group relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 min-h-[480px] lg:min-h-full`}
          >
            <div className="relative z-10 flex flex-col items-start gap-4">
              <span
                className={`px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${SERVICES[1].badgeColor}`}
              >
                {SERVICES[1].category}
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight theme-text-dark">
                <Link href={SERVICES[1].link} className="hover:underline">
                  {SERVICES[1].title}
                </Link>
              </h3>
              <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
                {SERVICES[1].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICES[1].subLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-full border border-[#011120]/15 bg-[#011120]/[0.04] px-3 py-1 text-xs font-semibold theme-text-dark hover:border-[#ad459e] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 my-6 rounded-2xl overflow-hidden aspect-[4/3] w-full border border-[#011120]/15 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async"
                src={SERVICES[1].image}
                alt="Digital marketing services in Delhi NCR — SEO, Google Ads and Meta Ads for more enquiries" title="Digital marketing services in Delhi NCR"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between pt-2">
              <Link
                href={SERVICES[1].link}
                className="text-sm font-bold theme-text-dark hover:text-[var(--color-primary)] flex items-center gap-1.5 group-hover:underline"
              >
                View Marketing Funnels
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <span className="p-3 rounded-2xl theme-gradient-btn text-white">
                <Icon1 className="w-5 h-5" />
              </span>
            </div>
          </div>

          {/* CARD 3: APP DEVELOPMENT */}
          <div
            className={`${SERVICES[2].gridSpan} ${SERVICES[2].bgClass} group relative rounded-3xl p-8 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 min-h-[300px]`}
          >
            <div className="relative z-10 flex flex-col items-start gap-3">
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${SERVICES[2].badgeColor}`}
              >
                {SERVICES[2].category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight theme-text-dark">
                <Link href={SERVICES[2].link} className="hover:underline">
                  {SERVICES[2].title}
                </Link>
              </h3>
              <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                {SERVICES[2].description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SERVICES[2].subLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-full border border-[#011120]/10 bg-white px-2.5 py-0.5 text-[11px] font-semibold theme-text-dark hover:border-[#ad459e]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6">
              <Link
                href={SERVICES[2].link}
                className="text-xs font-bold uppercase tracking-wider theme-text-primary flex items-center gap-1 group-hover:underline"
              >
                Explore Apps
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Icon2 className="w-5 h-5 text-[var(--color-primary)]" />
            </div>
          </div>

          {/* CARD 4: AI SOLUTIONS */}
          <div
            className={`${SERVICES[3].gridSpan} ${SERVICES[3].bgClass} group relative rounded-3xl p-8 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 min-h-[300px]`}
          >
            <div className="relative z-10 flex flex-col items-start gap-3">
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${SERVICES[3].badgeColor}`}
              >
                {SERVICES[3].category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight theme-text-dark">
                <Link href={SERVICES[3].link} className="hover:underline">
                  {SERVICES[3].title}
                </Link>
              </h3>
              <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                {SERVICES[3].description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SERVICES[3].subLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-full border border-[#011120]/10 bg-white px-2.5 py-0.5 text-[11px] font-semibold theme-text-dark hover:border-[#ad459e]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6">
              <Link
                href={SERVICES[3].link}
                className="text-xs font-bold uppercase tracking-wider theme-text-primary flex items-center gap-1 group-hover:underline"
              >
                Deploy AI Models
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Icon3 className="w-5 h-5 text-[var(--color-primary)]" />
            </div>
          </div>

          {/* CARD 5: CUSTOM WEB & SAAS SYSTEMS */}
          <div
            className={`${SERVICES[4].gridSpan} ${SERVICES[4].bgClass} group relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 min-h-[320px]`}
          >
            <div className="relative z-10 flex flex-col items-start gap-4">
              <span
                className={`px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${SERVICES[4].badgeColor}`}
              >
                {SERVICES[4].category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                <Link href={SERVICES[4].link} className="hover:underline">
                  {SERVICES[4].title}
                </Link>
              </h3>
              <p className="text-sm text-white/80 leading-relaxed max-w-md">
                {SERVICES[4].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICES[4].subLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 hover:border-[#fa9756]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6">
              <Link
                href={SERVICES[4].link}
                className="text-xs sm:text-sm font-semibold flex items-center gap-1.5 group-hover:underline theme-text-secondary"
              >
                Build Custom Systems
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Icon4 className="w-5 h-5 theme-text-secondary" />
            </div>
          </div>

          {/* CARD 6: CREATIVE SERVICES */}
          <div
            className={`${SERVICES[5].gridSpan} ${SERVICES[5].bgClass} group relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 min-h-[320px]`}
          >
            <div className="relative z-10 flex flex-col items-start gap-4">
              <span
                className={`px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${SERVICES[5].badgeColor}`}
              >
                {SERVICES[5].category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight theme-text-dark">
                <Link href={SERVICES[5].link} className="hover:underline">
                  {SERVICES[5].title}
                </Link>
              </h3>
              <p className="text-sm theme-text-muted leading-relaxed max-w-md">
                {SERVICES[5].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICES[5].subLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-full border border-[#011120]/15 bg-[#011120]/[0.04] px-3 py-1 text-xs font-semibold theme-text-dark hover:border-[#ad459e] hover:text-[var(--color-primary)]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6">
              <Link
                href={SERVICES[5].link}
                className="text-xs sm:text-sm font-semibold flex items-center gap-1.5 group-hover:underline theme-text-primary"
              >
                View Creative Portfolio
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Icon5 className="w-5 h-5 text-[var(--color-primary)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}