"use client";

import PopupButton from "@/components/modal/PopupButton";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import Image from "next/image";

const SERVICE_CATEGORIES = [
  {
    id: "website",
    title: "Website Development",
    link: "/website-devlopment",
    items: [
      { label: "Business Website", href: "/website-devlopment/business-website" },
      { label: "Portfolio Website", href: "/website-devlopment/portfolio-website" },
      { label: "E-Commerce Website", href: "/website-devlopment/ecommerce-website" },
      { label: "Landing Pages", href: "/website-devlopment/landing-pages" },
      {
        label: "Custom Web Applications",
        href: "/website-devlopment/custom-web-applications",
      },
      { label: "SaaS Platforms", href: "/website-devlopment/saas-platforms" },
    ],
  },
  {
    id: "mobile",
    title: "App Development",
    link: "/app-development",
    items: [
      { label: "Android Apps", href: "/app-development/android-apps" },
      { label: "iOS Apps", href: "/app-development/ios-apps" },
      {
        label: "Cross Platform Apps",
        href: "/app-development/cross-platform-apps",
      },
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
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    link: "/digital-marketing",
    items: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Google Ads", href: "/digital-marketing/google-ads-services" },
      { label: "Meta Ads", href: "/digital-marketing/meta-ads-agency" },
      {
        label: "Social Media Marketing",
        href: "/digital-marketing/social-media-marketing",
      },
      { label: "Lead Generation", href: "/digital-marketing/lead-generation" },
    ],
  },
  {
    id: "creatives",
    title: "Creative Services",
    link: "/creative-services",
    items: [
      {
        label: "Branding & Identity",
        href: "/creative-services#branding-identity",
      },
      { label: "Graphic Design", href: "/creative-services#graphic-design" },
      { label: "Logo Design", href: "/creative-services#logo-design" },
      {
        label: "Print Advertising Design",
        href: "/creative-services#print-advertising-design",
      },
      {
        label: "Packaging Design",
        href: "/creative-services#packaging-design",
      },
    ],
  },
];

const RESOURCE_LINKS = [
  { id: "blog", label: "Blog", href: "/blogs" },
  { id: "events", label: "Events & Summits", href: "/events-and-summits" },
  { id: "customer-stories", label: "Customer Stories", href: "/customer-stories" },
  { id: "guides", label: "Guides", href: "/tech-guides" },
  { id: "reports", label: "Reports", href: "/blogs" },
];

const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Careers", href: "/career" },
];

export default function Footer({
  backgroundImage = "/creative-services/Purple-Lit Creative Studio Workspace.jpg",
  backgroundImageAlt = "",
  backgroundImageTitle = undefined,
}) {
  const safeBgUrl = encodeURI(backgroundImage);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await submitEnquiry({
        source: "footer-subscribe",
        name: "",
        email: email.trim(),
        message: "Footer subscribe for updates",
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <footer className="relative w-full theme-text-light overflow-hidden bg-[#011120]">
      {/* Background Image Layer */}
      <Image
        src={safeBgUrl}
        alt={backgroundImageAlt}
        aria-hidden="true"
        fill
        sizes="100vw"
        className="pointer-events-none absolute inset-0 z-0 object-cover object-center"
      />

      {/* Theme Blue Overlay Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#011120]/80 via-[#011120]/88 to-[#011120]/95"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1366px] flex-col px-6 pt-12 pb-8 sm:px-10 lg:px-14">
        {/* Top Hero Section */}
        <div className="flex flex-col items-center justify-center text-center ">
          <p className="text-[2.25rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[4.4rem] font-inter-tight leading-[1.05] tracking-tight text-white max-w-4xl">
            Your{" "}
            <em className="font-instrument-serif font-normal italic theme-gradient-text">
              digital growth
            </em>{" "}
            <br />
            partner™
          </p>

          <div className="mt-5">
            <PopupButton className="theme-gradient-btn inline-block rounded-full px-7 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
              Get Started
            </PopupButton>
          </div>
        </div>

        {/* Link Columns Layout */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-white/15">
          {/* Services Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] theme-text-secondary border-b border-white/15 pb-2">
              Services
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICE_CATEGORIES.map((category) => (
                <div key={category.id} className="flex flex-col gap-2">
                  <Link
                    href={category.link}
                    className="group flex items-center gap-1 text-sm font-semibold text-white hover:theme-text-secondary transition-colors"
                  >
                    <span>{category.title}</span>
                    <GoArrowUpRight className="h-3.5 w-3.5 text-white/70 group-hover:theme-text-secondary transition-colors" />
                  </Link>

                  <ul className="flex flex-col gap-1.5">
                    {category.items.map((item) => (
                      <li key={`${category.id}-${item.label}`}>
                        <Link
                          href={item.href}
                          className="text-xs text-white/80 hover:theme-text-secondary transition-colors block py-0.5"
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

          {/* Navigation, Resources & Subscribe Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] theme-text-secondary border-b border-white/15 pb-2">
              Navigation
            </span>

            <div className="grid grid-cols-2 gap-6">
              {/* Main Navigation Links */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-white">Main</span>
                <ul className="flex flex-col gap-1.5">
                  {MAIN_NAV.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-white/80 hover:theme-text-secondary transition-colors block py-0.5"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resource Links */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-white">Learn</span>
                <ul className="flex flex-col gap-1.5">
                  {RESOURCE_LINKS.map((res) => (
                    <li key={res.id}>
                      <Link
                        href={res.href}
                        className="text-xs text-white/80 hover:theme-text-secondary transition-colors block py-0.5"
                      >
                        {res.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Small Subscribe Notification Form */}
            <div className="mt-2 pt-4 border-t border-white/15 flex flex-col gap-2">
              <label
                htmlFor="footer-subscribe-email"
                className="text-xs font-semibold text-white"
              >
                Subscribe for updates
              </label>
              <form
                onSubmit={handleSubscribe}
                className="flex items-center gap-2 max-w-sm"
              >
                <input
                  id="footer-subscribe-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  className="h-9 flex-1 rounded-md border border-white/20 bg-[#011120]/80 px-3 text-xs text-white placeholder:text-white/50 focus:border-[#fa9756] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-9 shrink-0 rounded-[50px] cursor-pointer theme-gradient-btn px-3.5 text-xs font-semibold"
                >
                  Notify Me
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] text-[#fa9756]">
                  Subscribed for notifications.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          {/* Logo & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <Image
              src="/logo/marketing-potter.jpg"
              alt="Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" title="Marketing Potter — Digital Tech Agency"
              width={140}
              height={40}
              className="h-11 w-auto object-contain"
              priority
            />
            <span className="text-[11px] text-white/60">
              © {new Date().getFullYear()} Marketing Potter. Greater Noida, Delhi NCR, India.
            </span>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[11px]">
            <Link
              href="/privacy-policy"
              className="hover:theme-text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              className="hover:theme-text-secondary transition-colors"
            >
              Terms of Use
            </Link>
            <a
              href="https://www.linkedin.com/in/the-marketing-potter"
              target="_blank"
              rel="noreferrer"
              className="hover:theme-text-secondary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/marketingpotter/"
              target="_blank"
              rel="noreferrer"
              className="hover:theme-text-secondary transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/marketingpotter.in"
              target="_blank"
              rel="noreferrer"
              className="hover:theme-text-secondary transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://wa.me/917668362967"
              target="_blank"
              rel="noreferrer"
              className="hover:theme-text-secondary transition-colors"
            >
              WhatsApp Us
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}