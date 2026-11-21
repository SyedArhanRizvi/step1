"use client";

import React, { useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  FiGlobe,
  FiBriefcase,
  FiUser,
  FiShoppingCart,
  FiLayout,
  FiGrid,
  FiLayers,
  FiSmartphone,
  FiRepeat,
  FiPhone,
  FiCpu,
  FiZap,
  FiSettings,
  FiMessageSquare,
  FiTrendingUp,
  FiSearch,
  FiTarget,
  FiMapPin,
  FiCheckSquare,
  FiUsers,
  FiBarChart2,
  FiDatabase,
  FiTrello,
  FiActivity,
  FiTablet,
  FiAward,
  FiPenTool,
  FiPrinter,
  FiPackage,
} from "react-icons/fi";

const SERVICE_CATEGORIES = [
  {
    id: "website",
    title: "Website Development",
    subtitle:
      "Scalable, fast, and high-converting web solutions built for growth.",
    link: "/services/website",
    icon: FiGlobe,
    badgeBg: "bg-[#c9f06a]",
    badgeText: "text-[#183319]",
    items: [
      {
        label: "Business Website",
        subtitle: "Establish a strong professional online presence",
        href: "/services/website/business",
        icon: FiBriefcase,
      },
      {
        label: "Corporate Website",
        subtitle: "about-grade web presence for large organizations",
        href: "/services/website/corporate",
        icon: FiBriefcase,
      },
      {
        label: "Portfolio Website",
        subtitle: "Showcase your work with stunning creative design",
        href: "/services/website/portfolio",
        icon: FiUser,
      },
      {
        label: "E-Commerce Website",
        subtitle: "Drive online sales with robust storefronts",
        href: "/services/website/ecommerce",
        icon: FiShoppingCart,
      },
      {
        label: "Landing Pages",
        subtitle: "High-converting single pages for campaigns",
        href: "/services/website/landing-pages",
        icon: FiLayout,
      },
      {
        label: "Custom Web Applications",
        subtitle: "Tailored web platforms built around your workflow",
        href: "/services/website/custom-web-applications",
        icon: FiGrid,
      },
      {
        label: "SaaS Platforms",
        subtitle: "Scalable software products built to subscription scale",
        href: "/services/website/saas-platforms",
        icon: FiLayers,
        badge: "Popular",
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    subtitle: "Intuitive native and cross-platform apps for iOS and Android.",
    link: "/services/mobile",
    icon: FiSmartphone,
    badgeBg: "bg-[#0b2b22]",
    badgeText: "text-[#c9f06a]",
    items: [
      {
        label: "Android Apps",
        subtitle: "Native Android applications engineered for performance",
        href: "/services/mobile/android-apps",
        icon: FiSmartphone,
      },
      {
        label: "iOS Apps",
        subtitle: "Sleek iOS applications built for Apple ecosystems",
        href: "/services/mobile/ios-apps",
        icon: FiSmartphone,
      },
      {
        label: "Cross Platform Apps",
        subtitle: "Single codebase solutions for maximum efficiency",
        href: "/services/mobile/cross-platform-apps",
        icon: FiRepeat,
      },
      {
        label: "React Native Apps",
        subtitle: "Fast, reliable hybrid apps with native quality",
        href: "/services/mobile/react-native-apps",
        icon: FiPhone,
        badge: "Top Pick",
      },
    ],
  },
  {
    id: "ai",
    title: "AI Solutions",
    subtitle:
      "Integrate generative AI, smart agents, and workflow automations.",
    link: "/services/ai",
    icon: FiCpu,
    badgeBg: "bg-[#123852]",
    badgeText: "text-white",
    items: [
      {
        label: "AI Automation",
        subtitle: "Automate complex business processes seamlessly",
        href: "/services/ai/ai-automation",
        icon: FiZap,
        badge: "New",
      },
      {
        label: "AI Agents",
        subtitle: "Autonomous intelligent agents to handle tasks",
        href: "/services/ai/ai-agents",
        icon: FiSettings,
        badge: "Hot",
      },
      {
        label: "RAG Development",
        subtitle: "Supercharge insights using your internal data",
        href: "/services/ai/rag-development",
        icon: FiCpu,
      },
      {
        label: "Chatbots",
        subtitle: "Conversational AI assistants available 24/7",
        href: "/services/ai/chatbots",
        icon: FiMessageSquare,
      },
      {
        label: "LLM Integration",
        subtitle: "Embed OpenAI, Claude, or custom LLMs into apps",
        href: "/services/ai/llm-integration",
        icon: FiCpu,
      },
      {
        label: "GenAI Applications",
        subtitle: "Custom generative text, image, and data tools",
        href: "/services/ai/genai-applications",
        icon: FiZap,
      },
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    subtitle: "Data-driven marketing programs designed for reliable ROI.",
    link: "/services/marketing",
    icon: FiTrendingUp,
    badgeBg: "bg-[#e8d5fc]",
    badgeText: "text-[#3f1661]",
    items: [
      {
        label: "On Page SEO",
        subtitle: "Optimize content and meta-tags for high intent keywords",
        href: "/digital-marketing/seo-services",
        icon: FiSearch,
      },
      {
        label: "Off Page SEO",
        subtitle: "Build authority through premium backlink strategies",
        href: "/digital-marketing/seo-services",
        icon: FiTarget,
      },
      {
        label: "Technical SEO",
        subtitle: "Enhance site architecture, speed, and indexing",
        href: "/digital-marketing/seo-services",
        icon: FiSettings,
      },
      {
        label: "Local SEO",
        subtitle: "Capture near-me search queries and Google Maps traffic",
        href: "/digital-marketing/seo-services",
        icon: FiMapPin,
      },
      {
        label: "SEO Audit",
        subtitle: "Comprehensive performance and error audit reports",
        href: "/digital-marketing/seo-services",
        icon: FiCheckSquare,
      },
      {
        label: "Google Ads",
        subtitle: "Target active buyers with paid search marketing",
        href: "/services/marketing/google-ads",
        icon: FiTarget,
      },
      {
        label: "Meta Ads",
        subtitle: "Scalable Facebook & Instagram advertising campaigns",
        href: "/services/marketing/meta-ads",
        icon: FiTrendingUp,
      },
      {
        label: "Social Media Marketing",
        subtitle: "Grow and engage your community daily",
        href: "/services/marketing/social-media-marketing",
        icon: FiUsers,
      },
      {
        label: "Lead Generation",
        subtitle: "High-quality sales funnel campaigns",
        href: "/services/marketing/lead-generation",
        icon: FiTrendingUp,
        badge: "High ROI",
      },
      {
        label: "Conversion Optimisation",
        subtitle: "Turn standard visitors into buying customers",
        href: "/services/marketing/conversion-optimisation",
        icon: FiBarChart2,
      },
    ],
  },
  {
    id: "software",
    title: "Custom Software",
    subtitle: "Tailored business software applications built for scale.",
    link: "/services/software",
    icon: FiDatabase,
    badgeBg: "bg-[#dbeafe]",
    badgeText: "text-[#1e40af]",
    items: [
      {
        label: "CRM Development",
        subtitle: "Customized customer relationship management tools",
        href: "/services/software/crm-development",
        icon: FiTrello,
      },
      {
        label: "ERP Development",
        subtitle: "Unified about resource planning systems",
        href: "/services/software/erp-development",
        icon: FiDatabase,
      },
      {
        label: "Business Automation",
        subtitle: "Connect systems and eliminate repetitive manual entry",
        href: "/services/software/business-automation",
        icon: FiZap,
      },
      {
        label: "Dashboard Development",
        subtitle: "Real-time interactive data dashboards & analytics",
        href: "/services/software/dashboard-development",
        icon: FiActivity,
      },
    ],
  },
  {
    id: "creatives",
    title: "Creative Services",
    subtitle: "Memorable branding, logos, graphics, and visual design assets.",
    link: "/services/creatives",
    icon: FiTablet,
    badgeBg: "bg-[#fce7f3]",
    badgeText: "text-[#831843]",
    items: [
      {
        label: "Branding & Identity Development",
        subtitle: "Complete brand guidelines, voice, and assets",
        href: "/services/creatives/branding-identity-development",
        icon: FiAward,
      },
      {
        label: "Graphic Design",
        subtitle: "Eye-catching graphic production across all mediums",
        href: "/services/creatives/graphic-design",
        icon: FiTablet,
      },
      {
        label: "Logo Design",
        subtitle: "Distinctive, iconic vector logo designs",
        href: "/services/creatives/logo-design",
        icon: FiPenTool,
      },
      {
        label: "Print Advertising Design",
        subtitle: "High-impact visual collateral for print publications",
        href: "/services/creatives/print-advertising-design",
        icon: FiPrinter,
      },
      {
        label: "Packaging Design",
        subtitle: "Unforgettable physical product packaging systems",
        href: "/services/creatives/packaging-design",
        icon: FiPackage,
      },
    ],
  },
];

const DIRECTION_MULTIPLIER = { down: 1, up: -1 };

export default function S1() {
  const trackRefs = useRef([]);
  const tweensRef = useRef([]);

  // Flatten & distribute services across 3 columns with increased durations (slower speed)
  const columnsData = useMemo(() => {
    const allServices = [];
    SERVICE_CATEGORIES.forEach((cat) => {
      cat.items.forEach((item) => {
        allServices.push({
          ...item,
          categoryTitle: cat.title,
          img: `https://picsum.photos/seed/${item.label.replace(/\s+/g, "").toLowerCase()}/600/800`,
        });
      });
    });

    const col1 = [];
    const col2 = [];
    const col3 = [];

    allServices.forEach((service, i) => {
      if (i % 3 === 0) col1.push(service);
      else if (i % 3 === 1) col2.push(service);
      else col3.push(service);
    });

    return [
      { id: "col-1", direction: "down", duration: 65, offset: false, cards: col1 },
      { id: "col-2", direction: "up", duration: 55, offset: true, cards: col2 },
      { id: "col-3", direction: "down", duration: 75, offset: false, cards: col3 },
    ];
  }, []);

  useEffect(() => {
    let mm = gsap.matchMedia();

    const timer = setTimeout(() => {
      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        (context) => {
          const { isMobile } = context.conditions;
          tweensRef.current = [];

          columnsData.forEach((column, i) => {
            const track = trackRefs.current[i];
            if (!track) return;

            const baseDirection = DIRECTION_MULTIPLIER[column.direction];

            if (isMobile) {
              const totalWidth = track.scrollWidth / 2;
              if (totalWidth <= 0) return;

              if (baseDirection === 1) {
                gsap.set(track, { x: -totalWidth, y: 0 });
              } else {
                gsap.set(track, { x: 0, y: 0 });
              }

              const tween = gsap.to(track, {
                x: baseDirection === 1 ? 0 : -totalWidth,
                duration: column.duration,
                ease: "none",
                repeat: -1,
                modifiers: {
                  x: gsap.utils.unitize((x) => {
                    const val = parseFloat(x);
                    return ((val % totalWidth) - totalWidth) % totalWidth;
                  }),
                },
              });

              tweensRef.current[i] = tween;
            } else {
              const totalHeight = track.scrollHeight / 2;
              if (totalHeight <= 0) return;

              if (baseDirection === 1) {
                gsap.set(track, { y: -totalHeight, x: 0 });
              } else {
                gsap.set(track, { y: 0, x: 0 });
              }

              const tween = gsap.to(track, {
                y: baseDirection === 1 ? 0 : -totalHeight,
                duration: column.duration,
                ease: "none",
                repeat: -1,
                modifiers: {
                  y: gsap.utils.unitize((y) => {
                    const val = parseFloat(y);
                    return ((val % totalHeight) - totalHeight) % totalHeight;
                  }),
                },
              });

              tweensRef.current[i] = tween;
            }
          });
        }
      );
    }, 150);

    let lastY = window.scrollY;
    let lastDir = 0;

    const handleScroll = () => {
      const y = window.scrollY;
      const dir = y > lastY ? 1 : y < lastY ? -1 : lastDir;

      if (dir !== 0 && dir !== lastDir) {
        tweensRef.current.forEach((tween) => {
          if (tween) {
            gsap.to(tween, {
              timeScale: dir === 1 ? 1 : -1,
              duration: 0.4,
              overwrite: "auto",
            });
          }
        });
        lastDir = dir;
      }
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      mm.revert();
    };
  }, [columnsData]);

  const handleMouseEnterTrack = (index) => {
    const tween = tweensRef.current[index];
    if (tween) {
      gsap.to(tween, { timeScale: 0, duration: 0.3, overwrite: "auto" });
    }
  };

  const handleMouseLeaveTrack = (index) => {
    const tween = tweensRef.current[index];
    if (tween) {
      gsap.to(tween, { timeScale: 1, duration: 0.4, overwrite: "auto" });
    }
  };

  return (
    <section
      className="relative background-color2 w-full overflow-hidden px-5 py-7 sm:px-8 sm:py-10 md:px-12 md:py-16 font-inter-tight"
      style={{
        backgroundImage:
          "radial-gradient(60% 50% at 15% 15%, rgba(10,33,31,0.05), transparent 60%)",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-12 lg:gap-16">
        {/* Left Content Column */}
        <div className="flex max-w-2xl flex-col gap-7 z-10">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0a211f]/20 px-3.5 py-1.5 text-[12.5px] uppercase tracking-[0.14em] normal-text font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0a211f]" />
            End-to-End Solutions
          </span>

          <h1 className="text-[2.4rem] normal-text leading-[1.04] font-inter-tight sm:text-[3.2rem] lg:text-[4.4rem]">
            Custom solutions for{" "}
            <em className="font-instrument-serif italic font-normal">
              unmatched
            </em>
            <br />
            digital growth
            <sup className="text-[0.34em] font-semibold tracking-normal">TM</sup>
          </h1>

          <p className="max-w-lg normal-text font-inter-tight leading-relaxed opacity-80 sm:text-lg">
            Explore our comprehensive offerings spanning website engineering, mobile app development, artificial intelligence, and result-focused marketing campaigns.
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-5">
            <Link
              href="#services"
              className="highlight-button-styling px-7 py-3.5 text-[15px] font-inter-tight font-medium transition-all duration-300 shadow-sm"
            >
              Explore All Services
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-inter-tight font-semibold normal-text transition-colors hover:opacity-75"
            >
              Get a custom quote →
            </Link>
          </div>
        </div>

        {/* Dynamic Column Marquee Container */}
        <div
          className="relative flex flex-col gap-3 w-full md:grid md:grid-cols-3 md:gap-4 md:h-[min(78vh,760px)]
            before:pointer-events-none before:absolute before:-inset-y-4 before:-left-6 before:z-10 before:w-12
            before:bg-gradient-to-r before:from-[#f7f9f2] before:to-transparent
            after:pointer-events-none after:absolute after:-inset-y-4 after:-right-6 after:z-10 after:w-12
            after:bg-gradient-to-l after:from-[#f7f9f2] after:to-transparent
            md:before:-inset-x-4 md:before:-top-16 md:before:inset-y-auto md:before:w-auto md:before:h-32
            md:before:bg-gradient-to-b md:before:from-[#f7f9f2] md:before:to-transparent
            md:after:-inset-x-4 md:after:-bottom-16 md:after:inset-y-auto md:after:w-auto md:after:h-32
            md:after:bg-gradient-to-t md:after:from-[#f7f9f2] md:after:to-transparent"
        >
          {columnsData.map((column, i) => (
            <div
              key={column.id}
              className={`relative w-full overflow-hidden md:h-full md:overflow-visible ${
                column.offset ? "md:-translate-y-[4%]" : ""
              }`}
              onMouseEnter={() => handleMouseEnterTrack(i)}
              onMouseLeave={() => handleMouseLeaveTrack(i)}
            >
              <div
                className="flex flex-row gap-3 will-change-transform md:flex-col md:gap-4"
                ref={(el) => (trackRefs.current[i] = el)}
              >
                {[...column.cards, ...column.cards].map((service, dupIndex) => {
                  const Icon = service.icon;
                  return (
                    <Link
                      key={`${service.href}-${dupIndex}`}
                      href={service.href}
                      className="group relative block aspect-[3/4] w-48 sm:w-64 md:w-full flex-shrink-0 overflow-hidden rounded-2xl bg-[#0a211f]/5 text-left border border-[#0a211f]/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                    >
                      <img
                        src={service.img}
                        alt={service.label}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Top Overlay Badge */}
                      <div className="absolute top-3 inset-x-3 flex justify-between items-center z-10 pointer-events-none">
                        <span className="p-2 rounded-full bg-[#0a211f]/70 text-white backdrop-blur-md">
                          {Icon && <Icon className="w-3.5 h-3.5" />}
                        </span>
                        {service.badge && (
                          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#c9f06a] text-[#183319] shadow-sm">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      {/* Bottom Details Overlay */}
                      <span className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-[#0a211f]/95 via-[#0a211f]/65 to-transparent px-4 py-4 text-white tracking-tight">
                        <span className="text-[11px] font-medium text-[#c9f06a] uppercase tracking-wider opacity-90">
                          {service.categoryTitle}
                        </span>
                        <span className="text-[14px] font-semibold leading-snug mt-0.5 group-hover:underline">
                          {service.label}
                        </span>
                        <span className="mt-1 text-[11px] font-normal text-white/70 line-clamp-2">
                          {service.subtitle}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}