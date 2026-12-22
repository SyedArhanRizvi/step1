"use client";

import { memo, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  FiGlobe,
  FiBriefcase,
  FiLayers,
  FiFolder,
  FiShoppingCart,
  FiLayout,
  FiCode,
  FiServer,
  FiTrendingUp,
  FiSearch,
  FiTarget,
  FiShare2,
  FiFilter,
  FiActivity,
  FiSmartphone,
  FiTablet,
  FiCpu,
  FiZap,
  FiUsers,
  FiMessageCircle,
  FiDatabase,
  FiAperture,
  FiSettings,
  FiGrid,
  FiRepeat,
  FiBarChart2,
  FiPenTool,
  FiImage,
  FiPrinter,
  FiPackage,
  FiMonitor,
  FiHexagon,
  FiStar,
} from "react-icons/fi";

/* ------------------------------------------------------------------ */
/* Static data lives outside the component: no state, no re-creation   */
/* ------------------------------------------------------------------ */

// Row 1 - Website Development & Digital Marketing
const ROW_1_ITEMS = [
  // Website Development
  {
    title: "Website Development",
    link: "/website-devlopment",
    alt: "Website development services in Delhi NCR for responsive, SEO-friendly business websites.",
  },
  {
    title: "Business Website",
    link: "/website-devlopment/business-website",
    alt: "Professional business website design and development for small businesses in Delhi NCR.",
  },
  {
    title: "Portfolio Website",
    link: "/website-devlopment/portfolio-website",
    alt: "Creative portfolio website design to showcase projects, skills, and professional work.",
  },
  {
    title: "E-Commerce Website",
    link: "/website-devlopment/ecommerce-website",
    alt: "E-commerce website development for online stores, retailers, and growing brands in India.",
  },
  {
    title: "Landing Pages",
    link: "/website-devlopment/landing-pages",
    alt: "Conversion-focused landing page design for lead generation and digital marketing campaigns.",
  },
  {
    title: "Custom Web Applications",
    link: "/website-devlopment/custom-web-applications",
    alt: "Custom web application development for business operations, workflows, and digital products.",
  },
  {
    title: "SaaS Platforms",
    link: "/website-devlopment/saas-platforms",
    alt: "SaaS product development for scalable, subscription-based software platforms.",
  },

  // Digital Marketing
  {
    title: "Digital Marketing",
    link: "/digital-marketing",
    alt: "Digital marketing agency in Delhi NCR offering SEO, Google Ads, Meta Ads, and lead generation.",
  },
  {
    title: "SEO",
    link: "/digital-marketing/seo-services",
    alt: "SEO services in Delhi NCR for organic search rankings, website visibility, and qualified traffic.",
  },
  {
    title: "Google Ads",
    link: "/digital-marketing/google-ads-services",
    alt: "Google Ads management in Delhi NCR for search advertising, customer acquisition, and qualified leads.",
  },
  {
    title: "Meta Ads",
    link: "/digital-marketing/meta-ads-agency",
    alt: "Meta Ads management for Facebook and Instagram advertising, lead generation, and sales.",
  },
  {
    title: "Social Media Marketing",
    link: "/digital-marketing/social-media-marketing",
    alt: "Social media marketing services for brand awareness, audience engagement, and business growth.",
  },
  {
    title: "Lead Generation",
    link: "/digital-marketing/lead-generation",
    alt: "Lead generation services in Delhi NCR using targeted advertising, landing pages, and digital marketing.",
  },
];

// Row 2 - Mobile, AI & Creative Services
const ROW_2_ITEMS = [
  // Mobile Development
  {
    title: "Mobile Development",
    link: "/app-development",
    alt: "Mobile app development services in Delhi NCR for modern Android and iOS applications.",
  },
  {
    title: "Android Apps",
    link: "/app-development/android-app",
    alt: "Android app development for responsive, user-friendly mobile applications.",
  },
  {
    title: "iOS Apps",
    link: "/app-development/ios-apps",
    alt: "iOS app development for iPhone applications and Apple device experiences.",
  },
  {
    title: "Cross Platform Apps",
    link: "/app-development/cross-platform-apps",
    alt: "Cross-platform mobile app development for Android and iOS using a shared codebase.",
  },

  // AI Solutions
  {
    title: "AI Solutions",
    link: "/ai-solutions",
    alt: "AI development services in Delhi NCR for business automation and intelligent applications.",
  },
  {
    title: "AI Automation",
    link: "/ai-solutions/ai-automation",
    alt: "AI automation solutions for streamlining business processes and reducing repetitive tasks.",
  },
  {
    title: "AI Agents",
    link: "/ai-solutions/ai-agents",
    alt: "AI agent development for autonomous task execution and intelligent business workflows.",
  },
  {
    title: "RAG Development",
    link: "/ai-solutions/rag-development",
    alt: "RAG development for AI applications that retrieve answers from business documents and data.",
  },
  {
    title: "Chatbots",
    link: "/ai-solutions/chatbots",
    alt: "AI chatbot development for automated customer support and business communication.",
  },
  {
    title: "LLM Integration",
    link: "/ai-solutions/llm-integration",
    alt: "Large language model integration for AI-powered software and business applications.",
  },

  // Creative Services
  {
    title: "Creative Services",
    link: "/creative-services",
    alt: "Creative design services for branding, graphic design, advertising, and digital campaigns.",
  },
  {
    title: "Branding & Identity",
    link: "/creative-services#branding-identity",
    alt: "Brand identity design including visual guidelines, typography, colors, and brand assets.",
  },
  {
    title: "Graphic Design",
    link: "/creative-services#graphic-design",
    alt: "Graphic design services for digital marketing creatives, business graphics, and promotional content.",
  },
  {
    title: "Logo Design",
    link: "/creative-services#logo-design",
    alt: "Custom logo design for distinctive brand identities and professional business branding.",
  },
  {
    title: "Print Advertising Design",
    link: "/creative-services#print-advertising-design",
    alt: "Print advertising design for brochures, flyers, business promotions, and marketing campaigns.",
  },
  {
    title: "Packaging Design",
    link: "/creative-services#packaging-design",
    alt: "Product packaging design for branded packaging, retail presentation, and product differentiation.",
  },
];
// Icon per item (falls back to FiStar)
const ICON_MAP = {
  // Row 1
  "Website Development": FiGlobe,
  "Business Website": FiBriefcase,
  "Corporate Website": FiLayers,
  "Portfolio Website": FiFolder,
  "E-Commerce Website": FiShoppingCart,
  "Landing Pages": FiLayout,
  "Custom Web Applications": FiCode,
  "SaaS Platforms": FiServer,
  "Digital Marketing": FiTrendingUp,
  "SEO Services": FiSearch,
  "Google Ads": FiTarget,
  "Meta Ads": FiShare2,
  "Social Media Marketing": FiUsers,
  "Lead Generation": FiFilter,
  "Conversion Optimisation": FiActivity,

  // Row 2
  "Mobile Development": FiSmartphone,
  "Android Apps": FiSmartphone,
  "iOS Apps": FiTablet,
  "Cross Platform Apps": FiRepeat,
  "React Native Apps": FiHexagon,
  "AI Solutions": FiCpu,
  "AI Automation": FiZap,
  "AI Agents": FiCpu,
  "RAG Development": FiDatabase,
  Chatbots: FiMessageCircle,
  "LLM Integration": FiAperture,
  "GenAI Applications": FiStar,
  "Custom Software": FiCode,
  "CRM Development": FiUsers,
  "ERP Development": FiGrid,
  "Business Automation": FiSettings,
  "Dashboard Development": FiBarChart2,
  "Creative Services": FiPenTool,
  "Branding & Identity": FiAperture,
  "Graphic Design": FiImage,
  "Logo Design": FiPenTool,
  "Print Advertising Design": FiPrinter,
  "Packaging Design": FiPackage,
};

// base: -1 = right -> left, 1 = left -> right | speed: px per second
const ROWS = [
  { id: "row-1", items: ROW_1_ITEMS, base: -1, speed: 45 },
  { id: "row-2", items: ROW_2_ITEMS, base: 1, speed: 40 },
];

const SECTION_HEADER_BADGE_ICON = FiStar;

/* ------------------------------------------------------------------ */
/* Single pill link (memoized, never re-renders)                       */
/* ------------------------------------------------------------------ */
const Pill = memo(function Pill({ item, isClone }) {
  const Icon = ICON_MAP[item.title] ?? FiStar;

  return (
    <Link
      href={item.link}
      title={item.alt}
      target="_blank"
      rel="noopener"
      draggable={false}
      aria-hidden={isClone || undefined}
      tabIndex={isClone ? -1 : undefined}
      className="group relative flex items-center gap-3 rounded-full theme-border-accent border theme-bg-alt px-5 py-3 sm:px-6 sm:py-3.5 transition-all duration-300 hover:border-[var(--color-primary)]/50 hover:theme-bg-light hover:shadow-[0_8px_24px_-8px_rgba(173,69,158,0.25)]"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 transition-colors duration-300 group-hover:bg-[var(--color-primary)]">
        <Icon
          aria-hidden="true"
          className="h-4 w-4 transition-colors duration-300 theme-text-primary group-hover:!text-white"
        />
      </span>
      <span className="whitespace-nowrap font-inter-tight text-sm sm:text-base font-medium tracking-tight theme-text-dark">
        {item.title}
      </span>
    </Link>
  );
});

/* ------------------------------------------------------------------ */
/* Sliders: no state, driven entirely by one GSAP ticker               */
/* ------------------------------------------------------------------ */
const Sliders = memo(function Sliders() {
  const wrapRef = useRef(null);
  const trackRefs = useRef([]);

  useEffect(() => {
    const rows = ROWS.map((row, i) => {
      const el = trackRefs.current[i];
      return el
        ? {
            el,
            count: row.items.length,
            base: row.base,
            speed: row.speed,
            pos: 0,
            size: 0,
            set: gsap.quickSetter(el, "x", "px"),
          }
        : null;
    }).filter(Boolean);

    // Exact length of one set of items (includes the gaps), so the loop is seamless
    const measure = () => {
      rows.forEach((r) => {
        const first = r.el.children[0];
        const clone = r.el.children[r.count];
        if (first && clone) r.size = clone.offsetLeft - first.offsetLeft;
      });
    };
    measure();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    rows.forEach((r) => ro && ro.observe(r.el));

    // Direction multiplier (1 / -1), eased when scroll direction changes
    const state = { dir: 1 };

    // Skip work while the section is off-screen (resumes instantly, no visible stop)
    let visible = true;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;
            },
            { rootMargin: "200px 0px" },
          )
        : null;
    if (io && wrapRef.current) io.observe(wrapRef.current);

    // Infinite loop: position wraps with modulo, so it runs in BOTH
    // directions forever and can never reach an end and stop.
    const tick = (_time, deltaTime) => {
      if (!visible) return;
      const dt = Math.min(deltaTime, 100) / 1000; // clamp big frame gaps
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        if (!r.size) continue;
        const next = (r.pos + r.base * state.dir * r.speed * dt) % r.size;
        r.pos = next < 0 ? next + r.size : next; // keep in [0, size)
        r.set(r.pos - r.size); // range [-size, 0) -> seamless with duplicated items
      }
    };
    gsap.ticker.add(tick);

    // Scroll direction -> reverses the rows smoothly
    let lastY = window.scrollY;
    let currentDirection = 1;
    let scrollTimeout;

    const handleScroll = () => {
      const y = window.scrollY;
      const diff = y - lastY;

      if (Math.abs(diff) > 5) {
        const newDirection = diff > 0 ? 1 : -1;
        if (newDirection !== currentDirection) {
          currentDirection = newDirection;
          gsap.to(state, {
            dir: currentDirection,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
        lastY = y;
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        lastY = window.scrollY;
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(state);
      ro && ro.disconnect();
      io && io.disconnect();
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative flex flex-col gap-4 sm:gap-6 w-full py-4 before:pointer-events-none before:absolute before:-inset-y-4 before:-left-6 before:z-10 before:w-16 before:sm:w-28 before:bg-gradient-to-r before:from-[var(--bg-light)] before:to-transparent after:pointer-events-none after:absolute after:-inset-y-4 after:-right-6 after:z-10 after:w-16 after:sm:w-28 after:bg-gradient-to-l after:from-[var(--bg-light)] after:to-transparent"
    >
      {/* Left & right edge bleed gradients use the theme light background */}
      {ROWS.map((row, i) => (
        <div key={row.id} className="relative w-full overflow-hidden">
          <div
            className="flex flex-nowrap gap-3 sm:gap-4 will-change-transform w-max"
            ref={(el) => (trackRefs.current[i] = el)}
          >
            {[...row.items, ...row.items].map((item, index) => (
              <Pill
                key={`${row.id}-${index}`}
                item={item}
                isClone={index >= row.items.length}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
});

/* ------------------------------------------------------------------ */
export default function S2() {
  const BadgeIcon = SECTION_HEADER_BADGE_ICON;

  return (
    <section className="relative w-full overflow-hidden theme-bg-light px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-28 theme-text-dark">
      {/* Background radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[var(--color-primary)]/10 blur-[120px]"
      />

      {/* Locked Container Wrapper */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1366px] flex-col gap-12 md:gap-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full theme-badge bg-[var(--color-primary)]/5 px-3.5 py-1.5 text-[12px] uppercase tracking-[0.14em] font-semibold">
            <BadgeIcon className="h-3.5 w-3.5 theme-text-secondary" />
            ENDLESS CAPABILITIES
          </span>
          <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] font-inter-tight leading-[1.08] theme-text-dark font-bold">
            Digital marketing services for <br />
            <em className="font-instrument-serif theme-text-primary not-italic font-normal">
              every stage of business growth.
            </em>
          </h2>
        </div>

        {/* Sliders Area */}
        <Sliders />
      </div>
    </section>
  );
}
