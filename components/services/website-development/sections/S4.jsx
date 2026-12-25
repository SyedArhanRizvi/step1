"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const SERVICES_DATA = [
  // 1. Business Website Development
  {
    id: "business-website",
    label: "Business Website Development",
    subtitle:
      "Establish a strong, SEO-ready online presence built to drive credibility and attract qualified clients, designed to rank locally and convert visitors into enquiries.",
    href: "/website-devlopment/business-website",
    image:
      "/website-development/service/best-web-development.jpg",
    imageAlt:
      "Business website development services for responsive, SEO-friendly websites that help Delhi NCR businesses attract qualified clients.",
    imageTitle:
      "Business Website Development in Delhi NCR | Marketing Potter",
    type: "image-card",
    gridClass: "lg:col-span-4 lg:row-span-2 min-h-[540px] lg:min-h-[660px]",
  },

  // 2. Portfolio Website Design
  {
    id: "portfolio-website",
    label: "Portfolio Website Design",
    subtitle:
      "Showcase your work with creative layouts, smooth interactions, and premium digital storytelling, built fast and SEO-friendly so the right clients actually find you.",
    href: "/website-devlopment/portfolio-website",
    image:
      "/website-development/service/portfolio-development.jpg",
    imageAlt:
      "Portfolio website design and development showcasing creative layouts, professional projects, and SEO-friendly web experiences.",
    imageTitle:
      "Portfolio Website Design & Development | Marketing Potter",
    type: "image-card",
    gridClass: "lg:col-span-4 min-h-[300px] lg:min-h-[320px]",
  },

  // 3. E-Commerce Website Development
  {
    id: "ecommerce-website",
    label: "E-Commerce Website Development",
    subtitle:
      "Fast, SEO-ready storefronts with smooth checkout and inventory sync, built to convert.",
    href: "/website-devlopment/ecommerce-website",
    image:
      "/website-development/service/E-commerce-Growth.jpg",
    imageAlt:
      "E-commerce website development for online stores with SEO-friendly product pages and conversion-focused shopping experiences.",
    imageTitle:
      "E-Commerce Website Development Services | Marketing Potter",
    type: "image-card",
    gridClass: "lg:col-span-4 min-h-[300px] lg:min-h-[320px]",
  },

  // 4. Custom Web Application Development
  {
    id: "custom-web-applications",
    label: "Custom Web Application Development",
    subtitle:
      "Tailored web platforms built around your complex business workflows, custom API integrations, and data systems, engineered for performance and long-term scalability.",
    href: "/website-devlopment/custom-web-applications",
    type: "dark-grid-card",
    gridClass: "lg:col-span-8 min-h-[320px] lg:min-h-[320px]",
    visualAssets: [
      {
        type: "image",
        url: "/website-development/service/ai-web-applications.jpg",
        alt:
          "AI web application development for intelligent business workflows and AI-powered digital products.",
        title:
          "AI Web Application Development | Marketing Potter",
        class: "w-32 h-32 rounded-[14px] object-cover shadow-lg",
      },
      {
        type: "card",
        title: "How Web Apps Drive Business Growth",
        class:
          "w-40 p-3.5 rounded-[14px] bg-[#06090d] border border-white/10 text-white shadow-xl",
      },
      {
        type: "image",
        url: "/website-development/service/custom-web-development.jpg",
        alt:
          "Custom web development for tailored business applications, API integrations, and scalable digital platforms.",
        title:
          "Custom Web Development Services | Marketing Potter",
        class: "w-28 h-24 rounded-[14px] object-cover shadow-lg",
      },
      {
        type: "image",
        url: "/website-development/service/protect-website-from-cyber-attacks.jpg",
        alt:
          "Website security and protection illustrating secure web development and protection against cyber attacks.",
        title:
          "Secure Web Development & Website Protection | Marketing Potter",
        class: "w-32 h-24 rounded-[14px] object-cover shadow-lg",
      },
    ],
  },

  // 5. Landing Page Development
  {
    id: "landing-pages",
    label: "Landing Page Development",
    subtitle:
      "High-converting pages built for ad campaigns, SEO, and rapid lead generation.",
    href: "/website-devlopment/landing-pages",
    image:
      "/website-development/service/landing-page-development-agency.jpg",
    imageAlt:
      "Landing page design and development focused on lead generation, campaign conversions, and SEO-friendly website experiences.",
    imageTitle:
      "Landing Page Design & Development for Lead Generation | Marketing Potter",
    type: "image-card",
    gridClass: "lg:col-span-6 min-h-[280px] lg:min-h-[300px]",
  },

  // 6. SaaS Platform Development
  {
    id: "saas-platforms",
    label: "SaaS Platform Development",
    subtitle:
      "Scalable software engineered for subscriptions, user tiers, and high-throughput performance.",
    href: "/website-devlopment/saas-platforms",
    image:
      "/website-development/service/saas-platform-development.jpg",
    imageAlt:
      "SaaS platform development for scalable subscription-based software, user management, and growing digital businesses.",
    imageTitle:
      "SaaS Platform Development Services | Marketing Potter",
    badge: "POPULAR",
    type: "image-card",
    gridClass: "lg:col-span-6 min-h-[280px] lg:min-h-[300px]",
  },
];
// Apni file mein "export default function S4()" se end tak is code se replace karein.
// Imports aur SERVICES_DATA same rahenge.

export default function S4() {
  return (
    <section className="w-full overflow-hidden background-color font-inter-tight px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto w-full mp-container">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-3 border-b theme-border-accent pb-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-4xl font-light tracking-tight theme-text-dark sm:text-6xl lg:text-7xl">
            Website{" "}
            <em className="font-instrument-serif font-normal italic theme-text-primary highlight-text">
              services
            </em>
          </h2>
          <p className="max-w-sm text-sm theme-text-dark sm:text-base">
            Scalable, fast, and high-converting web solutions built for growth.
          </p>
        </div>

        {/* Cards: mobile 1, tablet/lg 2, xl 3 columns */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES_DATA.map((service, index) => {
            // Web Application card ke liye uski pehli visual image
            const asset = service.visualAssets?.find((a) => a.type === "image");

            return (
              <Link
                key={service.id}
                href={service.href}
                className="group relative isolate flex aspect-[4/3] min-h-[270px] w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl bg-[#070b0e] p-3 sm:p-4"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={service.image || asset?.url}
                  alt={service.imageAlt || asset?.alt}
                  title={service.imageTitle || asset?.title}
                  className="absolute inset-0 -z-20 h-full! w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

                {/* Top row: number, badge, arrow */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service.badge && (
                      <span className="rounded-full bg-[#c9f06a] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#183319]">
                        {service.badge}
                      </span>
                    )}
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                    <FiArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                {/* Bottom glass panel */}
                <div className="rounded-2xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
                  <h3 className="text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">
                    {service.label}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {service.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}