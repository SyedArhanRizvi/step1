"use client";

import PopupButton from "@/components/modal/PopupButton";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiChevronDown,
  FiMic,
  FiCreditCard,
  FiBookOpen,
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiGlobe,
  FiBriefcase,
  FiUser,
  FiShoppingCart,
  FiLayout,
  FiGrid,
  FiLayers,
  FiSmartphone,
  FiRepeat,
  FiSettings,
  FiZap,
  FiMessageSquare,
  FiSearch,
  FiTarget,
  FiTrendingUp,
  FiUsers,
  FiTablet,
  FiAward,
  FiPenTool,
  FiPrinter,
  FiPackage,
  FiChevronRight,
  FiRss,
  FiCpu,
} from "react-icons/fi";

// ---------------------------------------------------------------------------
// Navigation Data & Routing Structure
// ---------------------------------------------------------------------------

const SERVICE_CATEGORIES = [
  {
    id: "website",
    title: "Website Development",
    subtitle:
      "Scalable, fast, and high-converting web solutions built for growth.",
    link: "/website-devlopment",
    icon: FiGlobe,
    items: [
      {
        label: "Business Website",
        subtitle: "Establish a strong professional online presence",
        href: "/website-devlopment/business-website",
        icon: FiBriefcase,
      },
      {
        label: "Portfolio Website",
        subtitle: "Showcase your work with stunning creative design",
        href: "/website-devlopment/portfolio-website",
        icon: FiUser,
      },
      {
        label: "E-Commerce Website",
        subtitle: "Drive online sales with robust storefronts",
        href: "/website-devlopment/ecommerce-website",
        icon: FiShoppingCart,
      },
      {
        label: "Landing Pages",
        subtitle: "High-converting single pages for campaigns",
        href: "/website-devlopment/landing-pages",
        icon: FiLayout,
      },
      {
        label: "Custom Web Applications",
        subtitle: "Tailored web platforms built around your workflow",
        href: "/website-devlopment/custom-web-applications",
        icon: FiGrid,
      },
      {
        label: "SaaS Platforms",
        subtitle: "Scalable software products built to subscription scale",
        href: "/website-devlopment/saas-platforms",
        icon: FiLayers,
        badge: "Popular",
      },
    ],
  },
  {
    id: "mobile",
    title: "App Development",
    subtitle: "Intuitive native and cross-platform apps for iOS and Android.",
    link: "/app-development",
    icon: FiSmartphone,
    items: [
      {
        label: "Android Apps",
        subtitle: "Native Android applications engineered for performance",
        href: "/app-development/android-apps",
        icon: FiSmartphone,
      },
      {
        label: "iOS Apps",
        subtitle: "Sleek iOS applications built for Apple ecosystems",
        href: "/app-development/ios-apps",
        icon: FiSmartphone,
      },
      {
        label: "Cross Platform Apps",
        subtitle: "Single codebase solutions for maximum efficiency",
        href: "/app-development/cross-platform-apps",
        icon: FiRepeat,
      },
    ],
  },
  {
    id: "ai",
    title: "AI Solutions",
    subtitle:
      "Integrate generative AI, smart agents, and workflow automations.",
    link: "/ai-solutions",
    icon: FiCpu,
    items: [
      {
        label: "AI Automation",
        subtitle: "Automate complex business processes seamlessly",
        href: "/ai-solutions/ai-automation",
        icon: FiZap,
        badge: "New",
      },
      {
        label: "AI Agents",
        subtitle: "Autonomous intelligent agents to handle tasks",
        href: "/ai-solutions/ai-agents",
        icon: FiSettings,
        badge: "Hot",
      },
      {
        label: "RAG Development",
        subtitle: "Supercharge insights using your internal data",
        href: "/ai-solutions/rag-development",
        icon: FiCpu,
      },
      {
        label: "Chatbots",
        subtitle: "Conversational AI assistants available 24/7",
        href: "/ai-solutions/chatbots",
        icon: FiMessageSquare,
      },
      {
        label: "LLM Integration",
        subtitle: "Embed OpenAI, Claude, or custom LLMs into apps",
        href: "/ai-solutions/llm-integration",
        icon: FiCpu,
      },
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    subtitle: "Data-driven marketing programs designed for reliable ROI.",
    link: "/digital-marketing",
    icon: FiTrendingUp,
    items: [
      {
        label: "SEO",
        subtitle: "Optimize content and meta-tags for high intent keywords",
        href: "/digital-marketing/seo-services",
        icon: FiSearch,
      },
      {
        label: "Google Ads",
        subtitle: "Target active buyers with paid search marketing",
        href: "/digital-marketing/google-ads-services",
        icon: FiTarget,
      },
      {
        label: "Meta Ads",
        subtitle: "Scalable Facebook & Instagram advertising campaigns",
        href: "/digital-marketing/meta-ads-agency",
        icon: FiTrendingUp,
      },
      {
        label: "Social Media Marketing",
        subtitle: "Grow and engage your community daily",
        href: "/digital-marketing/social-media-marketing",
        icon: FiUsers,
      },
      {
        label: "Lead Generation",
        subtitle: "High-quality sales funnel campaigns",
        href: "/digital-marketing/lead-generation",
        icon: FiTrendingUp,
        badge: "High ROI",
      },
    ],
  },
  {
    id: "creatives",
    title: "Creative Services",
    subtitle: "Memorable branding, logos, graphics, and visual design assets.",
    link: "/creative-services",
    icon: FiTablet,
    items: [
      {
        label: "Branding & Identity",
        subtitle: "Complete brand guidelines, voice, and assets",
        href: "/creative-services#branding-identity",
        icon: FiAward,
      },
      {
        label: "Graphic Design",
        subtitle: "Eye-catching graphic production across all mediums",
        href: "/creative-services#graphic-design",
        icon: FiTablet,
      },
      {
        label: "Logo Design",
        subtitle: "Distinctive, iconic vector logo designs",
        href: "/creative-services#logo-design",
        icon: FiPenTool,
      },
      {
        label: "Print Advertising Design",
        subtitle: "High-impact visual collateral for print publications",
        href: "/creative-services#print-advertising-design",
        icon: FiPrinter,
      },
      {
        label: "Packaging Design",
        subtitle: "Unforgettable physical product packaging systems",
        href: "/creative-services#packaging-design",
        icon: FiPackage,
      },
    ],
  },
];

const WHY_US_ITEMS = [
  {
    id: "mp-digital-tech-agency",
    title: "Marketing Potter: Digital Tech Agency in Greater Noida",
    subtitle:
      "Who we are, what we do, and how we turn impressions into enquiries",
    image: "/blogs/banners/marketing-potter-digital-tech-agency.svg",
    link: "/marketing-potter-digital-tech-agency-greater-noida",
  },
  {
    id: "what-agency-does",
    title: "What Does a Digital Tech Agency Actually Do?",
    subtitle:
      "SEO, ads, websites and AI explained simply - plus questions to ask",
    image: "/blogs/banners/what-does-digital-tech-agency-do.svg",
    link: "/what-does-a-digital-tech-agency-do",
  },
  {
    id: "marketing-technology-one-roof",
    title: "From Impressions to Enquiries",
    subtitle: "Why visits do not become enquiries, and how we fix the chain",
    image: "/blogs/banners/marketing-technology-under-one-roof.svg",
    link: "/marketing-and-technology-under-one-roof",
  },
];

const RESOURCE_LINKS = [
  {
    id: "blogs",
    label: "Blogs & Articles",
    subtitle: "Explore our latest tech & strategy insights",
    href: "/blogs",
    icon: FiRss,
    badge: "Featured",
  },
  {
    id: "events",
    label: "Events & Summits",
    subtitle: "Upcoming technical summits & recordings",
    href: "/events-and-summits",
    icon: FiMic,
  },
  {
    id: "customer-stories",
    label: "Customer Stories",
    subtitle: "Behind our successful client partnerships",
    href: "/customer-stories",
    icon: FiCreditCard,
  },
  {
    id: "guides",
    label: "In-Depth Guides",
    subtitle: "Technical whitepapers & operational ebooks",
    href: "/tech-guides",
    icon: FiBookOpen,
  },
];

const LATEST_MEDIA = [
  {
    id: "frictionless-future",
    title: "The Next-Gen SaaS Architecture Report",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=700&auto=format&fit=crop",
    link: "/next-gen-saas-architecture-report",
  },
  {
    id: "shift-summit",
    title: "Building Autonomous AI Agents",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=700&auto=format&fit=crop",
    link: "/building-autonomous-ai-agents",
  },
];

const SIMPLE_LINKS = [
  { label: "Our work", href: "/our-work" },
  // { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about-us" },
];

// ---------------------------------------------------------------------------
// Sub-Components
// ---------------------------------------------------------------------------

function NewBadge({ text = "New" }) {
  return (
    <span className="ml-2 inline-flex items-center rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow-sm pointer-events-none">
      {text}
    </span>
  );
}

function ServicesMegaMenu({ onClose }) {
  const [activeTab, setActiveTab] = useState(SERVICE_CATEGORIES[0].id);

  const handleTabHover = useCallback((id) => {
    setActiveTab(id);
  }, []);

  const selectedCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeTab) ||
    SERVICE_CATEGORIES[0];

  return (
    <div className="grid grid-cols-1 divide-y divide-white/10 px-6 py-8 md:grid-cols-[300px_1fr] md:divide-x md:divide-y-0 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-1 pb-6 pr-0 md:pb-0 md:pr-6">
        <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
          Service Categories
        </span>
        {SERVICE_CATEGORIES.map((category) => {
          const CategoryIcon = category.icon;
          const isActive = activeTab === category.id;
          return (
            <Link
              key={category.id}
              href={category.link}
              title={category.title}
              onMouseEnter={() => handleTabHover(category.id)}
              onClick={() => {
                handleTabHover(category.id);
                if (onClose) onClose();
              }}
              className={`group flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 text-left duration-150 ease-out select-none ${
                isActive
                  ? "bg-gradient-to-r from-[#ad459e]/30 to-[#fa9756]/20 border border-white/10 text-white shadow-md backdrop-blur-sm"
                  : "text-white/70 border border-transparent hover:bg-white/5 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <CategoryIcon
                  className={`h-4 w-4 transition-colors duration-150 ${
                    isActive
                      ? "text-[#fa9756]"
                      : "text-white/40 group-hover:text-white"
                  }`}
                />
                <span className="text-sm font-medium">{category.title}</span>
              </div>
              <FiChevronRight
                className={`h-4 w-4 transition-transform duration-150 ${
                  isActive
                    ? "translate-x-0.5 text-[#fa9756] opacity-100"
                    : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              />
            </Link>
          );
        })}
      </div>

      <div className="flex flex-col pl-0 pt-6 md:pl-8 md:pt-0">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <Link
              href={selectedCategory.link}
              onClick={onClose}
              className="group inline-flex items-center gap-1.5 text-base font-semibold text-white hover:text-[#fa9756] transition-colors cursor-pointer"
            >
              <span>{selectedCategory.title}</span>
              <FiArrowUpRight className="h-4 w-4 text-white/60 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fa9756]" />
            </Link>
            <p className="mt-0.5 text-xs text-white/50">
              {selectedCategory.subtitle}
            </p>
          </div>
          <Link
            href={selectedCategory.link}
            onClick={onClose}
            className="hidden text-xs font-medium text-[#fa9756] underline-offset-4 hover:underline sm:block cursor-pointer"
          >
            Explore Overview
          </Link>
        </div>

        <div className="grid max-h-[420px] grid-cols-1 gap-x-6 gap-y-2 overflow-y-auto pr-2 sm:grid-cols-2">
          {selectedCategory.items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-150 hover:bg-white/[0.06] border border-transparent hover:border-white/10 cursor-pointer"
              >
                <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-150 group-hover:bg-gradient-to-r group-hover:from-[#ad459e] group-hover:to-[#fa9756] group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center text-sm font-semibold text-white/90 group-hover:text-white transition-colors duration-150">
                    {item.label}
                    {item.badge && <NewBadge text={item.badge} />}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs leading-snug text-white/50 group-hover:text-white/70 transition-colors duration-150">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WhyUsMegaMenu({ onClose }) {
  return (
    <div className="grid grid-cols-1 gap-6 px-6 py-10 sm:grid-cols-3 sm:px-8 lg:px-10">
      {WHY_US_ITEMS.map((item) => (
        <Link
          key={item.id}
          href={item.link}
          onClick={onClose}
          className="group flex flex-col gap-3 cursor-pointer"
        >
          <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              src={item.image}
              alt={`${item.title} services in Greater Noida - Marketing Potter`}
              title={item.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="flex flex-col">
            <span className="text-[15px] font-semibold leading-snug text-white group-hover:text-[#fa9756] transition-colors duration-150">
              {item.title}
            </span>
            <span className="mt-1 text-[13px] leading-relaxed text-white/50">
              {item.subtitle}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

function ResourcesMegaMenu({ onClose }) {
  return (
    <div className="grid grid-cols-1 gap-10 px-6 py-10 sm:px-8 md:grid-cols-[340px_1fr] lg:px-10">
      <div className="flex flex-col">
        <span className="mb-3 text-[13px] font-medium text-white/40">
          Knowledge Base
        </span>
        {RESOURCE_LINKS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onClose}
              className={`group flex items-center justify-between gap-4 py-3.5 cursor-pointer transition-colors duration-150 ${
                idx !== RESOURCE_LINKS.length - 1
                  ? "border-b border-white/10"
                  : ""
              }`}
            >
              <span className="flex flex-col">
                <span className="flex items-center text-[15px] font-semibold text-white/90 group-hover:text-[#fa9756] transition-colors duration-150">
                  {item.label}
                  {item.badge && <NewBadge text={item.badge} />}
                </span>
                <span className="text-[13px] text-white/40">
                  {item.subtitle}
                </span>
              </span>
              <Icon className="h-5 w-5 flex-shrink-0 text-white/35 transition-colors duration-150 group-hover:text-[#fa9756]" />
            </Link>
          );
        })}
      </div>

      <div className="flex flex-col">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-medium text-white/40">
            Featured Content
          </span>
          <Link
            href="/blogs"
            onClick={onClose}
            className="text-xs font-semibold text-[#fa9756] hover:underline cursor-pointer"
          >
            View All Blogs →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {LATEST_MEDIA.map((item) => (
            <Link
              key={item.id}
              href={item.link}
              onClick={onClose}
              className="group flex flex-col gap-3 cursor-pointer"
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  loading="lazy"
                  decoding="async"
                  src={item.image}
                  alt={`${item.title} services in Greater Noida - Marketing Potter`}
                  title={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="text-[15px] font-medium text-white group-hover:text-[#fa9756] transition-colors duration-150">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

const MENUS = {
  services: { label: "Services", Panel: ServicesMegaMenu },
  whyus: { label: "Why us", Panel: WhyUsMegaMenu },
  // resources: { label: "Resources", Panel: ResourcesMegaMenu },
};

// ---------------------------------------------------------------------------
// Main Navbar Component
// ---------------------------------------------------------------------------

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [isHidden, setIsHidden] = useState(false);

  const closeTimer = useRef(null);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const openNow = (key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 100);
  };

  const handleCloseMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(null);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateNavbarVisibility = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY.current;

      if (mobileOpen) {
        setIsHidden(false);
      } else if (currentScrollY <= 16) {
        setIsHidden(false);
      } else if (scrollDelta > 6) {
        setOpenMenu(null);
        setIsHidden(true);
      } else if (scrollDelta < -6) {
        setIsHidden(false);
      }

      lastScrollY.current = Math.max(0, currentScrollY);
      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateNavbarVisibility);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full bg-[#011120] border-b border-white/10 transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
          isHidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex w-full mp-container items-center justify-between py-3 lg:py-4">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center cursor-pointer">
            <Image
              src="/logo/marketing-potter-transparent.svg"
              alt="Marketing Potter - Digital Tech Agency in Greater Noida, Delhi NCR"
              title="Marketing Potter - Digital Tech Agency"
              width={200}
              height={46}
              className="h-auto w-[160px] max-w-[200px] object-contain sm:w-[200px]"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {Object.entries(MENUS).map(([key, menu]) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => openNow(key)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[15px] text-white/85 transition-colors duration-150 hover:text-white cursor-pointer"
                  aria-expanded={openMenu === key}
                >
                  {menu.label}
                  <FiChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      openMenu === key ? "rotate-180 text-[#fa9756]" : ""
                    }`}
                  />
                </button>

                <div
                  className={`fixed inset-x-0 top-[88px] z-40 w-full bg-[#011120]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-all duration-150 ease-out ${
                    openMenu === key && !isHidden
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="mx-auto w-full mp-container">
                    <menu.Panel onClose={handleCloseMenu} />
                  </div>
                </div>
              </div>
            ))}

            {SIMPLE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] text-white/85 transition-colors duration-150 hover:text-white cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={"/contact-us"}
              title="Contact Marketing Potter"
              className="rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-150 hover:opacity-95 hover:shadow-lg hover:scale-105 cursor-pointer"
            >
              Contact Us
            </Link>
            <Link
              href="/blogs"
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white cursor-pointer"
            >
              Blogs
            </Link>
          </div>

          {/* Mobile/Tablet Hamburger Icon */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white lg:hidden cursor-pointer"
            aria-label="Open menu"
          >
            <FiMenu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div aria-hidden="true" className="h-[65px] lg:h-[73px]" />

      {/* Mobile & Tablet Drawer */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col overflow-x-hidden bg-[#011120] transition-transform duration-300 lg:hidden ${
          mobileOpen
            ? "visible translate-x-0 pointer-events-auto"
            : "invisible translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between px-4 py-3.5 sm:px-6 border-b border-white/10">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center cursor-pointer"
          >
            <Image
              src="/logo/marketing-potter-transparent.svg"
              alt="Marketing Potter - Digital Tech Agency in Greater Noida, Delhi NCR"
              title="Marketing Potter - Digital Tech Agency"
              width={200}
              height={46}
              className="h-auto w-[160px] max-w-[200px] object-contain sm:w-[200px]"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white cursor-pointer"
            aria-label="Close menu"
          >
            <FiX className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-1 min-h-0 flex-col gap-1 overflow-y-auto px-4 pb-8 sm:px-6">
          {Object.entries(MENUS).map(([key, menu]) => (
            <div key={key} className="border-b border-white/10">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === key ? null : key)
                }
                className="flex w-full items-center justify-between py-4 text-left text-base font-medium text-white cursor-pointer"
              >
                {menu.label}
                <FiChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                    mobileSection === key ? "rotate-180 text-[#fa9756]" : ""
                  }`}
                />
              </button>

              {mobileSection === key && (
                <div className="mb-3 rounded-2xl bg-white/[0.04] p-2 pb-4">
                  <MobileMenuBody
                    menuKey={key}
                    onNavigate={() => setMobileOpen(false)}
                  />
                </div>
              )}
            </div>
          ))}

          {SIMPLE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-white/10 py-4 text-base font-medium text-white cursor-pointer"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href={"/contact-us"}
              title="Contact Marketing Potter"
              className="w-full rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] px-5 py-3 text-center text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 cursor-pointer"
            >
              Contact Us
            </Link>
            <Link
              href="/blogs"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full border border-white/30 px-5 py-3 text-center text-sm font-semibold text-white cursor-pointer"
            >
              Explore Blogs
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

// Mobile Accordion Body
function MobileMenuBody({ menuKey, onNavigate }) {
  if (menuKey === "services") {
    return (
      <div className="flex flex-col gap-5 px-2 pt-2">
        {SERVICE_CATEGORIES.map((category) => {
          const CategoryIcon = category.icon;
          return (
            <div key={category.id} className="flex flex-col gap-2">
              <Link
                href={category.link}
                onClick={onNavigate}
                className="flex items-center cursor-pointer gap-2 border-b border-white/10 pb-1.5"
              >
                <CategoryIcon className="h-4 w-4 shrink-0 text-[#fa9756]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#fa9756]">
                  {category.title}
                </span>
              </Link>
              {category.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className="flex flex-col py-1.5 text-sm text-white/90 hover:text-white cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 font-medium">
                      <Icon className="h-4 w-4 flex-shrink-0 text-white/50" />
                      <span>{item.label}</span>
                      {item.badge && <NewBadge text={item.badge} />}
                    </div>
                    <span className="pl-6 text-xs text-white/50">
                      {item.subtitle}
                    </span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  }

  if (menuKey === "whyus") {
    return (
      <div className="flex flex-col gap-2 px-2 pt-2">
        {WHY_US_ITEMS.map((item) => (
          <Link
            key={item.id}
            href={item.link}
            onClick={onNavigate}
            className="flex items-center gap-3 py-2 text-sm text-white/85 cursor-pointer"
          >
            <span className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                src={item.image}
                alt={`${item.title} services in Greater Noida - Marketing Potter`}
                title={item.title}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex flex-col">
              <span className="line-clamp-1 font-medium text-white">
                {item.title}
              </span>
              <span className="line-clamp-1 text-xs text-white/50">
                {item.subtitle}
              </span>
            </span>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 px-2 pt-2">
      {RESOURCE_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={onNavigate}
            className="flex items-center gap-3 py-2 text-sm text-white/85 cursor-pointer"
          >
            <Icon className="h-4 w-4 flex-shrink-0 text-white/40" />
            <span className="font-medium">{item.label}</span>
            {item.badge && <NewBadge text={item.badge} />}
          </Link>
        );
      })}
      <span className="mt-2 text-xs font-medium text-white/45">
        Featured Blogs
      </span>
      {LATEST_MEDIA.map((item) => (
        <Link
          key={item.id}
          href={item.link}
          onClick={onNavigate}
          className="flex items-center gap-3 py-2 text-sm text-white/85 cursor-pointer"
        >
          <span className="relative h-10 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              src={item.image}
              alt={`${item.title} services in Greater Noida - Marketing Potter`}
              title={item.title}
              className="h-full w-full object-cover"
            />
          </span>
          {item.title}
        </Link>
      ))}
    </div>
  );
}
