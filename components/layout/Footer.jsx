"use client";

import React from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";
import Image from "next/image";

const SERVICE_CATEGORIES = [
  {
    id: "website",
    title: "Website Development",
    link: "/website-development",
    items: [
      { label: "Business Website", href: "/website-development/business-website" },
      { label: "Corporate Website", href: "/website-development/corporate-website" },
      { label: "Portfolio Website", href: "/website-development/portfolio-website" },
      { label: "E-Commerce Website", href: "/website-development/ecommerce-website" },
      { label: "Landing Pages", href: "/website-development/landing-pages" },
      { label: "Custom Web Applications", href: "/website-development/custom-web-applications" },
      { label: "SaaS Platforms", href: "/website-development/saas-platforms" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    link: "/mobile-development",
    items: [
      { label: "Android Apps", href: "/mobile-development/android-apps" },
      { label: "iOS Apps", href: "/mobile-development/ios-apps" },
      { label: "Cross Platform Apps", href: "/mobile-development/cross-platform-apps" },
      { label: "React Native Apps", href: "/mobile-development/react-native-apps" },
    ],
  },
  {
    id: "ai",
    title: "AI Solutions",
    link: "/ai-solutions",
    items: [
      { label: "AI Automation", href: "/ai-solutions/ai-automation" },
      { label: "AI Agents", href: "/ai-solutions/ai-agents" },
      { label: "RAG Development", href: "/ai-solutions/rag-development" },
      { label: "Chatbots", href: "/ai-solutions/chatbots" },
      { label: "LLM Integration", href: "/ai-solutions/llm-integration" },
      { label: "GenAI Applications", href: "/ai-solutions/genai-applications" },
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    link: "/digital-marketing",
    items: [
      { label: "On Page SEO", href: "/digital-marketing/seo-services" },
      { label: "Off Page SEO", href: "/digital-marketing/seo-services" },
      { label: "Technical SEO", href: "/digital-marketing/seo-services" },
      { label: "Local SEO", href: "/digital-marketing/seo-services" },
      { label: "SEO Audit", href: "/digital-marketing/seo-services" },
      { label: "Google Ads", href: "/digital-marketing/google-ads-services" },
      { label: "Meta Ads", href: "/digital-marketing/meta-ads-agency" },
      { label: "Social Media Marketing", href: "/digital-marketing/social-media-marketing" },
      { label: "Lead Generation", href: "/digital-marketing/lead-generation" },
      { label: "Conversion Optimisation", href: "/digital-marketing/conversion-optimisation" },
    ],
  },
  {
    id: "software",
    title: "Custom Software",
    link: "/custom-software",
    items: [
      { label: "CRM Development", href: "/custom-software/crm-development" },
      { label: "ERP Development", href: "/custom-software/erp-development" },
      { label: "Business Automation", href: "/custom-software/business-automation" },
      { label: "Dashboard Development", href: "/custom-software/dashboard-development" },
    ],
  },
  {
    id: "creatives",
    title: "Creative Services",
    link: "/creative-services",
    items: [
      { label: "Branding & Identity", href: "/creative-services/branding-identity" },
      { label: "Graphic Design", href: "/creative-services/graphic-design" },
      { label: "Logo Design", href: "/creative-services/logo-design" },
      { label: "Print Advertising Design", href: "/creative-services/print-advertising-design" },
      { label: "Packaging Design", href: "/creative-services/packaging-design" },
    ],
  },
];

const RESOURCE_LINKS = [
  { id: "blog", label: "Blog", href: "/blogs" },
  { id: "events", label: "Events & Summits", href: "/contact-us" },
  { id: "customer-stories", label: "Customer Stories", href: "/contact-us" },
  { id: "guides", label: "Guides", href: "/contact-us" },
  { id: "reports", label: "Reports", href: "/contact-us" },
];

const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers" },
];

export default function Footer({
  backgroundImage = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
}) {
  return (
    <footer className="relative w-full theme-text-light overflow-hidden theme-bg-dark">
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Theme Blue Overlay Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#011120]/90 via-[#011120]/95 to-[#011120]/98" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1366px] flex-col px-6 pt-20 pb-10 sm:px-10 lg:px-14">
        {/* Top Hero Section */}
        <div className="flex flex-col items-center justify-center text-center pb-20 border-b border-white/10">
          <h2 className="text-[2.5rem] sm:text-[3.8rem] md:text-[4.5rem] lg:text-[5.2rem] font-inter-tight leading-[1.05] tracking-tight text-white max-w-4xl">
            Your{" "}
            <em className="font-instrument-serif font-normal italic theme-gradient-text">
              digital growth
            </em>{" "}
            <br />
            partner™
          </h2>

          <div className="mt-8">
            <Link
              href="/contact-us"
              className="theme-gradient-btn inline-block rounded-full px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Link Columns Layout */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-white/10">
          {/* Services Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] theme-text-secondary border-b border-white/10 pb-2">
              Services
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICE_CATEGORIES.map((category) => (
                <div key={category.id} className="flex flex-col gap-3">
                  <Link
                    href={category.link}
                    className="group flex items-center gap-1 text-sm font-semibold text-white hover:theme-text-secondary transition-colors"
                  >
                    <span>{category.title}</span>
                    <GoArrowUpRight className="h-3.5 w-3.5 text-white/60 group-hover:theme-text-secondary transition-colors" />
                  </Link>

                  <ul className="flex flex-col gap-2">
                    {category.items.map((item, idx) => (
                      <li key={idx}>
                        <Link
                          href={item.href}
                          className="text-xs text-white/70 hover:theme-text-secondary transition-colors block py-0.5"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation & Resources Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] theme-text-secondary border-b border-white/10 pb-2">
              Navigation
            </span>

            <div className="grid grid-cols-2 gap-8">
              {/* Main Navigation Links */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold text-white">Main</span>
                <ul className="flex flex-col gap-2">
                  {MAIN_NAV.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        className="text-xs text-white/70 hover:theme-text-secondary transition-colors block py-0.5"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resource Links */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold text-white">Learn</span>
                <ul className="flex flex-col gap-2">
                  {RESOURCE_LINKS.map((res) => (
                    <li key={res.id}>
                      <Link
                        href={res.href}
                        className="text-xs text-white/70 hover:theme-text-secondary transition-colors block py-0.5"
                      >
                        {res.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/60">
          {/* Logo & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
               <Image
                       src="/logo/marketing-potter.jpg"
                       alt="Logo"
                       width={140}
                       height={40}
                       className="h-14 w-auto object-contain"
                       priority
                     />
            <span className="text-[11px] text-white/50">
              © {new Date().getFullYear()} TMB. All rights reserved.
            </span>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[11px]">
            <Link href="/contact-us" className="hover:theme-text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact-us" className="hover:theme-text-secondary transition-colors">
              Terms of Use
            </Link>
            <Link href="/contact-us" className="hover:theme-text-secondary transition-colors">
              Status Page
            </Link>
            <Link href="/contact-us" className="hover:theme-text-secondary transition-colors">
              DMCA
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            {[
              { Icon: FaLinkedinIn, href: "https://linkedin.com" },
              { Icon: FaFacebookF, href: "https://facebook.com" },
              { Icon: FaInstagram, href: "https://instagram.com" },
              { Icon: FaYoutube, href: "https://youtube.com" },
              { Icon: FaTwitter, href: "https://twitter.com" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-[#fa9756] hover:theme-text-secondary hover:bg-white/10 transition-all"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}