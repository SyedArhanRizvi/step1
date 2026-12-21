"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FiHome,
  FiActivity,
  FiTrendingUp,
  FiZap,
  FiShoppingCart,
  FiMapPin,
  FiArrowUpRight,
  FiStar,
  FiGlobe,
} from "react-icons/fi";

const industries = [
  {
    id: "01",
    tag: "01. REAL ESTATE",
    title: "Real Estate",
    tagline: "Attract genuine buyers and high-value investors",
    icon: FiHome,
    themeColor: "from-amber-500/20 to-orange-500/10",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
    accentText: "text-amber-700",
    accentBorder: "border-amber-500",
    bgAccent: "bg-amber-500",
    description:
      "Real estate businesses need more than property listings to generate consistent enquiries. Our <strong>real estate SEO</strong> and web development strategies help builders, property developers, brokers, and agencies rank higher in local search and attract genuine buyers through local SEO and conversion-focused websites, not just website traffic.",
    focus: "High-Intent Buyer Acquisition",
    links: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Website Development", href: "/website-devlopment" },
    ],
    image: "/home/fields/Real-Estate-Digital-Marketing-Desk.jpg",
    alt: "Real estate digital marketing workspace illustrating SEO and website strategies for property developers and real estate agencies in Delhi NCR.",
    image_title: "Real Estate SEO & Digital Marketing in Delhi NCR | Marketing Potter",
    metrics: "High-Intent Buyer Acquisition",
  },
  {
    id: "02",
    tag: "02. HEALTHCARE",
    title: "Healthcare",
    tagline: "Build trust and attract the right patients",
    icon: FiActivity,
    themeColor: "from-emerald-500/20 to-teal-500/10",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-500",
    bgAccent: "bg-emerald-500",
    description:
      "Patients research extensively before choosing a provider, making visibility and credibility critical. Our <strong>healthcare SEO</strong> and website development help clinics, hospitals, and practitioners rank for relevant local searches while building a fast, trustworthy website that converts visitors into booked appointments.",
    focus: "Qualified Patient Enquiries",
    links: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Website Development", href: "/website-devlopment" },
    ],
    image: "/home/fields/Modern-Healthcare-Desk-with-Digital-Booking%20Tools.jpg",
    alt: "Healthcare workspace with digital booking tools representing clinic website development, healthcare SEO, and online patient appointments.",
    image_title: "Healthcare SEO & Clinic Website Development | Marketing Potter",
    metrics: "Qualified Patient Enquiries",
  },
  {
    id: "03",
    tag: "03. FINANCE & INSURANCE",
    title: "Finance & Insurance",
    tagline: "Earn trust and convert high-value leads",
    icon: FiTrendingUp,
    themeColor: "from-blue-500/20 to-indigo-500/10",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
    accentText: "text-blue-700",
    accentBorder: "border-blue-500",
    bgAccent: "bg-blue-500",
    description:
      "Financial and insurance services face intense competition for search visibility and require strong credibility signals to convert visitors. Our <strong>finance SEO</strong> and website development solutions help NBFCs, insurance advisors, and financial consultants rank for commercial-intent searches while building websites that reflect trust, compliance, and clarity, turning enquiries into consultations.",
    focus: "Qualified Consultation Requests",
    links: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Website Development", href: "/website-devlopment" },
    ],
    image: "/home/fields/Trusted-Finance-Marketing-Workspace.jpg",
    alt: "Finance marketing workspace representing SEO and website development for financial consultants, insurance advisors, and finance businesses.",
    image_title: "Finance & Insurance SEO and Website Development | Marketing Potter",
    metrics: "Qualified Consultation Requests",
  },
  {
    id: "04",
    tag: "04. STARTUPS",
    title: "Startups",
    tagline: "Build visibility from day one",
    icon: FiZap,
    themeColor: "from-purple-500/20 to-pink-500/10",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
    accentText: "text-purple-700",
    accentBorder: "border-purple-500",
    bgAccent: "bg-purple-500",
    description:
      "Startups need to establish search presence fast, without the budget for long-term brand-building alone. Our <strong>startup SEO</strong> and web development services help early-stage businesses launch fast, SEO-ready websites and build organic visibility that compounds, so growth doesn't depend entirely on paid acquisition.",
    focus: "Organic Traffic Growth & CAC Reduction",
    links: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Website Development", href: "/website-devlopment" },
    ],
    image: "/home/fields/Build-Launch-Grow-Startup-Growth-Dashboard.jpg",
    alt: "Startup growth dashboard representing digital product development, startup SEO, and scalable online business growth.",
    image_title: "Startup SEO & Website Development for Growing Businesses | Marketing Potter",
    metrics: "Organic Traffic Growth & CAC Reduction",
  },
  {
    id: "05",
    tag: "05. E-COMMERCE",
    title: "E-Commerce",
    tagline: "Turn browsers into repeat buyers",
    icon: FiShoppingCart,
    themeColor: "from-[#8dfdba]/30 to-teal-500/10",
    badgeColor: "bg-teal-100 text-teal-900 border-teal-300",
    accentText: "text-teal-800",
    accentBorder: "border-teal-600",
    bgAccent: "bg-teal-600",
    description:
      "E-commerce brands lose sales to slow websites and poor product visibility, not just competition. Our <strong>e-commerce SEO</strong> and website development services improve product page rankings, site speed, and checkout experience, helping you convert search traffic into actual orders, not abandoned carts.",
    focus: "Conversion Rate & Repeat Purchases",
    links: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      {
        label: "E-Commerce Website",
        href: "/website-devlopment/ecommerce-website",
      },
    ],
    image: "/home/fields/Modern-E-commerce-Growth-Showcase.jpg",
    alt: "E-commerce growth showcase representing online store development, product visibility, e-commerce SEO, and online sales growth.",
    image_title: "E-commerce SEO & Online Store Development | Marketing Potter",
    metrics: "Conversion Rate & Repeat Purchases",
  },
  {
    id: "06",
    tag: "06. LOCAL BUSINESSES",
    title: "Local Businesses",
    tagline: "Win customers searching nearby, right now",
    icon: FiMapPin,
    themeColor: "from-rose-500/20 to-red-500/10",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-300",
    accentText: "text-rose-700",
    accentBorder: "border-rose-500",
    bgAccent: "bg-rose-500",
    description:
      "Local businesses depend on being visible the exact moment someone nearby is searching. Our local SEO and Google Business Profile optimization help shops, service providers, and local brands rank in map results and local search, turning nearby searches into walk-ins, calls, and bookings.",
    focus: "Local Search Visibility & Footfall",
    links: [
      { label: "SEO", href: "/digital-marketing/seo-services" },
      { label: "Lead Generation", href: "/digital-marketing/lead-generation" },
    ],
    image: "/home/fields/Local-SEO-Cafe-Visibility-Boost.jpg",
    alt: "Cafe local SEO and digital visibility concept illustrating Google Business Profile optimization and attracting nearby customers.",
    image_title: "Local SEO & Google Business Profile Optimization | Marketing Potter",
    metrics: "Local Search Visibility & Footfall",
  },
];

/* Stacking runs only on large screens that are tall enough to show a full
   card, and only when the visitor hasn't asked for reduced motion.
   Phones, tablets and short laptop windows get a normal layout. */
function useStackEnabled() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return enabled;
}

function CardContent({ item, isEven, stacked }) {
  const IconComponent = item.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
      {/* IMAGE / VISUAL CARD */}
      <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        <div
          className={`relative rounded-3xl overflow-hidden border border-current/10 bg-white shadow-xl group w-full
            h-[280px] sm:h-[380px] md:h-[440px]
            ${stacked ? "lg:h-[min(460px,calc(100svh-14rem))]" : "lg:h-[460px]"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.alt}
            title={item.image_title}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

          {/* Top Floating Badge */}
          {/* <div className="absolute top-4 left-4 sm:top-5 sm:left-5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/5 shadow-md flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${item.bgAccent} animate-ping`}
            />
            <span className="text-[10px] sm:text-xs font-mono font-bold text-[#0a211f]">
              {item.tag}
            </span>
          </div> */}

          {/* Bottom Metrics Pill */}
          {/* <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg flex items-center gap-3">
            <div
              className={`p-2 sm:p-2.5 rounded-xl ${item.bgAccent} text-white shrink-0`}
            >
              <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] sm:text-[11px] font-mono tracking-wider text-[#0a211f]/60 uppercase block font-semibold">
                Core Metric Focus
              </span>
              <span className="text-xs font-bold text-[#0a211f]">
                {item.metrics}
              </span>
            </div>
          </div> */}
        </div>
      </div>

      {/* CONTENT CARD */}
      <div
        className={`lg:col-span-7 space-y-4 sm:space-y-6 ${
          isEven ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-xs font-mono font-bold tracking-wider uppercase ${item.badgeColor}`}
          >
            <IconComponent className="w-4 h-4" />
            <span>{item.tag}</span>
          </div>
        </div>

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light theme-text-dark leading-snug">
          {item.title}{" "}
          <span
            className={`block font-instrument-serif italic font-normal ${item.accentText}`}
          >
            {item.tagline}
          </span>
        </h3>

        {/* DANGEROUSLY SET HTML DESCRIPTION */}
        <p
          className="theme-text-dark opacity-80 text-sm sm:text-base lg:text-lg leading-relaxed font-normal"
          dangerouslySetInnerHTML={{ __html: item.description }}
        />

        {/* EXPLORE INTERLINKS */}
        <div className="pt-4 border-t border-current/10 space-y-3">
          <span className="text-xs font-mono font-bold theme-text-dark opacity-60 uppercase tracking-wider block">
            {item.focus}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {item.links.map((link, lIdx) => (
              <Link
                key={lIdx}
                href={link.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-current/5 border border-current/15 text-xs font-medium theme-text-dark hover:bg-[#184d43] hover:border-[#184d43] hover:text-white transition-all duration-300 shadow-sm group"
              >
                <FiGlobe className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-white" />
                <span className="group-hover:text-white">{link.label}</span>
                <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StackCard({ item, index, total, progress, enabled }) {
  const isEven = index % 2 === 0;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  /* Mobile / tablet: normal flow with a soft reveal */
  if (!enabled) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-16 sm:mb-20 last:mb-0"
      >
        <CardContent item={item} isEven={isEven} stacked={false} />
      </motion.article>
    );
  }

  /* Desktop: sticky stacking */
  return (
    <div
      className="sticky h-[100svh] flex items-start"
      style={{ top: index * 14, paddingTop: "var(--stack-top, 88px)" }}
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="background-color2 w-full rounded-[2rem] border border-current/10 shadow-[0_-12px_40px_rgba(0,0,0,0.12)] p-8 xl:p-12 flex items-center
                   h-[calc(100svh-var(--stack-top,88px)-2rem)] will-change-transform"
      >
        <CardContent item={item} isEven={isEven} stacked />
      </motion.article>
    </div>
  );
}

export default function FieldsWeServe() {
  const enabled = useStackEnabled();
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  return (
    // NOTE: overflow-x-clip (NOT overflow-hidden) so position: sticky keeps working
    <div className="w-full background-color2 theme-text-dark font-inter-tight overflow-x-clip pb-16 lg:pb-24">
      {/* SECTION HEADER */}
      <div className="mx-auto w-full max-w-[1366px] px-5 sm:px-10 lg:px-16 text-center space-y-5 mb-12 lg:mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-current/5 border border-current/10 theme-text-dark text-xs font-mono font-bold uppercase tracking-widest shadow-sm">
          <FiStar className="w-3.5 h-3.5 theme-text-dark animate-pulse" />
          <span>FIELDS WE SERVE</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.12] theme-text-dark max-w-4xl mx-auto">
          Industries our digital marketing agency{" "}
          <span className="font-instrument-serif italic font-normal theme-text-primary relative inline-block">
            Marketing Potter
            <span className="absolute bottom-1 left-0 w-full h-[2px] bg-[#ad459e]/30 rounded-full" />
          </span>{" "}
          helps grow
        </h2>

        <p className="theme-text-dark opacity-75 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
          From ranking higher on Google to building websites that convert, we
          provide industry-focused <strong>SEO, web development,</strong> AI,
          and digital marketing solutions designed around the unique needs of
          each business.
        </p>
      </div>

      {/* STACKING CARDS */}
      <div
        ref={trackRef}
        className="mx-auto w-full max-w-[1366px] px-5 sm:px-10 lg:px-16"
        style={{ "--stack-top": "88px" }} // set this to your navbar height
      >
        {industries.map((item, i) => (
          <StackCard
            key={item.id}
            item={item}
            index={i}
            total={industries.length}
            progress={scrollYProgress}
            enabled={enabled}
          />
        ))}
      </div>
    </div>
  );
}