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
      "/website-development/service/application-development-agency.jpg",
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

export default function S4() {
  return (
    <section className="w-full background-color font-inter-tight py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl theme-text-dark font-light tracking-tight mb-4">
            Website{" "}
            <em className="font-instrument-serif italic font-normal theme-text-primary highlight-text">
              services
            </em>
          </h2>
          <p className="theme-text-dark text-sm sm:text-base max-w-xl mx-auto font-normal">
            Scalable, fast, and high-converting web solutions built for growth.
          </p>
        </div>

        {/* Bento Grid Layout holding all 6 items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {SERVICES_DATA.map((service) => {
            if (service.type === "image-card") {
              return (
                <Link
                  key={service.id}
                  href={service.href}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[14px] p-6 sm:p-8 ${service.gridClass}`}
                >
                  {/* Background Image Overlay */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img loading="lazy" decoding="async"
                      src={service.image}
                      alt={service.imageAlt}
                      title={service.imageTitle}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
                  </div>

                  {/* Header Text Overlay */}
                  <div className="relative z-10 max-w-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                        {service.label}
                      </h3>
                      {service.badge && (
                        <span className="rounded-full bg-[#c9f06a] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#183319]">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-white/90 font-normal leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Link CTA */}
                  <div className="relative z-10 mt-8 flex items-center gap-1 text-xs sm:text-sm font-normal text-white group-hover:underline">
                    <span>Learn More</span>
                    <FiArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            }

            // Custom Web Applications Card
            return (
              <Link
                key={service.id}
                href={service.href}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[14px] bg-[#070b0e] p-6 sm:p-8 border border-white/10 ${service.gridClass}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 h-full gap-6 items-between">
                  {/* Left Column: Text Content */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full z-10">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-2">
                        {service.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/70 font-normal leading-relaxed max-w-xs">
                        {service.subtitle}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-1 text-xs sm:text-sm font-normal text-white group-hover:underline">
                      <span>Learn More</span>
                      <FiArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Right Column: Floating Graphic Assets Grid */}
                  <div className="lg:col-span-7 relative flex flex-wrap gap-3 items-center justify-end overflow-hidden opacity-95">
                    {service.visualAssets?.map((asset, index) => {
                      if (asset.type === "image") {
                        return (
                          <img loading="lazy" decoding="async"
                            key={index}
                            src={asset.url}
                            alt={asset.alt}
                            title={asset.title}
                            className={asset.class}
                          />
                        );
                      }
                      return (
                        <div key={index} className={asset.class}>
                          <p className="text-xs font-semibold leading-snug">
                            {asset.title}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}