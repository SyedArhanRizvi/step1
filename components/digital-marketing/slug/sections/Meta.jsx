"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiPhoneCall,
  FiFacebook,
  FiInstagram,
  FiShoppingBag,
  FiHome,
  FiActivity,
  FiBookOpen,
  FiBriefcase,
  FiShield,
  FiTool,
  FiCompass,
  FiTarget,
} from "react-icons/fi";

const INDUSTRY_ICONS = {
  "01": FiShoppingBag,
  "02": FiHome,
  "03": FiActivity,
  "04": FiBookOpen,
  "05": FiBriefcase,
  "06": FiShield,
  "07": FiTool,
  "08": FiCompass,
};

const DEFAULT_META_DATA = {
  eyebrow: "Industries we help grow",
  titlePrefix: "Meta Ads strategies tailored to",
  titleHighlight: "your industry and business goals",
  ctaLabel: "Get Your Meta Ads Plan",
  industries: [
    {
      number: "01",
      slug: "ecommerce-retail",
      tag: "E-commerce & Retail",
      title: "E-commerce & Retail Meta Ads Campaigns",
      bg: "#F7F7EF",
      accent: "#fa9756",
      businesses: [
        "Online stores",
        "D2C brands",
        "Fashion & apparel",
        "Electronics",
        "Furniture",
        "Beauty products",
        "Jewellery",
        "Consumer goods",
        "Retail chains",
        "Automobile dealerships",
      ],
      description:
        "E-commerce brands often struggle to stand out in crowded social feeds, attract genuine buyers and convert product interest into purchases. We create product-focused Facebook and Instagram ad campaigns using engaging Reels, carousel ads, catalogue advertising and retargeting to showcase products and reconnect with interested shoppers. Through strategic audience targeting, compelling creatives and conversion tracking, we help turn product discovery into sales opportunities.",
      keywords: [
        "crowded social feeds",
        "genuine buyers",
        "Facebook and Instagram",
        "Reels",
        "carousel ads",
        "catalogue advertising",
        "retargeting",
        "conversion tracking",
        "sales opportunities",
      ],
    },
    {
      number: "02",
      slug: "real-estate",
      tag: "Real Estate & Property",
      title: "Real Estate & Property Lead Generation",
      bg: "#F8EAF6",
      accent: "#ad459e",
      businesses: [
        "Real estate developers",
        "Residential builders",
        "Commercial property companies",
        "Property consultants",
        "Brokers",
        "Real estate agents",
        "Rental businesses",
        "Land developers",
      ],
      description:
        "Real estate businesses need more than advertising reach; they need enquiries from people genuinely interested in their projects and properties. We create visually engaging Facebook and Instagram campaigns featuring project walkthroughs, property highlights, location advantages and lifestyle-focused creatives. With lead generation campaigns, WhatsApp conversations and relevant audience strategies, we help attract prospective buyers and generate enquiries for property consultations and site visits.",
      keywords: [
        "genuinely interested",
        "project walkthroughs",
        "location advantages",
        "lead generation campaigns",
        "WhatsApp conversations",
        "prospective buyers",
        "property consultations",
        "site visits",
      ],
    },
    {
      number: "03",
      slug: "healthcare",
      tag: "Healthcare & Clinics",
      title: "Healthcare & Clinic Meta Advertising",
      bg: "#E6F6F2",
      accent: "#0d9488",
      businesses: [
        "Hospitals",
        "Private clinics",
        "Dental practices",
        "Eye clinics",
        "Diagnostic laboratories",
        "Physiotherapy centres",
        "Speciality doctors",
        "Wellness clinics",
        "Healthcare providers",
      ],
      description:
        "Healthcare providers often find it challenging to communicate their expertise, build trust and attract relevant appointment enquiries in competitive local markets. We develop informative Facebook and Instagram campaigns featuring healthcare services, facilities, practitioner introductions and educational content. Through location-relevant advertising, lead forms and messaging campaigns, we help healthcare businesses improve visibility and encourage potential patients to explore their services and request appointments.",
      keywords: [
        "build trust",
        "appointment enquiries",
        "educational content",
        "location-relevant advertising",
        "lead forms",
        "messaging campaigns",
        "improve visibility",
        "request appointments",
      ],
    },
    {
      number: "04",
      slug: "education",
      tag: "Education & Coaching",
      title: "Education & Coaching Meta Lead Generation",
      bg: "#E8F0FD",
      accent: "#2563eb",
      businesses: [
        "Schools",
        "Colleges",
        "Universities",
        "Coaching institutes",
        "Competitive exam preparation centres",
        "Online learning platforms",
        "EdTech companies",
        "Professional training providers",
      ],
      description:
        "Education providers face increasing competition when promoting courses, admissions and training programmes, making it difficult to attract genuinely interested students. We build Facebook and Instagram advertising campaigns around course highlights, faculty expertise, learning experiences, campus content and admission opportunities. Using engaging video creatives, lead generation forms and WhatsApp enquiries, we help institutions connect with prospective students, encourage counselling requests and generate admission enquiries.",
      keywords: [
        "genuinely interested students",
        "course highlights",
        "faculty expertise",
        "video creatives",
        "lead generation forms",
        "WhatsApp enquiries",
        "counselling requests",
        "admission enquiries",
      ],
    },
    {
      number: "05",
      slug: "b2b-saas",
      tag: "B2B, SaaS & Industrial",
      title: "B2B, SaaS & Industrial Meta Advertising",
      bg: "#F0EBFB",
      accent: "#7c3aed",
      businesses: [
        "SaaS companies",
        "Software businesses",
        "IT service providers",
        "Technology companies",
        "Manufacturers",
        "Industrial equipment suppliers",
        "Wholesale distributors",
        "B2B service providers",
      ],
      description:
        "B2B and technology businesses often struggle to communicate complex offerings, reach relevant business audiences and generate enquiries throughout longer sales cycles. We create educational and product-focused Facebook and Instagram campaigns using explainer videos, product demonstrations, industry insights and case studies. With lead forms, strategic retargeting and conversion tracking, we help businesses build awareness, nurture potential buyers and generate enquiries for consultations and product demonstrations.",
      keywords: [
        "longer sales cycles",
        "explainer videos",
        "product demonstrations",
        "case studies",
        "lead forms",
        "strategic retargeting",
        "conversion tracking",
        "nurture potential buyers",
      ],
    },
    {
      number: "06",
      slug: "professional-services",
      tag: "Professional, Legal & Financial",
      title: "Professional, Legal & Financial Services Advertising",
      bg: "#FDF3E1",
      accent: "#d97706",
      businesses: [
        "Law firms",
        "Legal consultants",
        "Chartered accountants",
        "Accounting firms",
        "Tax advisors",
        "Management consultants",
        "Financial advisors",
        "Eligible insurance & financial service providers",
      ],
      description:
        "Professional service providers often face the challenge of building credibility, communicating specialised expertise and attracting clients who need their specific services. We develop targeted Meta advertising campaigns featuring informative content, professional insights, service highlights and consultation-focused creatives. Through strategic audience approaches, lead forms, messaging campaigns and retargeting, we help eligible businesses build awareness and generate relevant consultation enquiries using compliant advertising practices.",
      keywords: [
        "building credibility",
        "specialised expertise",
        "consultation-focused creatives",
        "lead forms",
        "messaging campaigns",
        "retargeting",
        "consultation enquiries",
        "compliant advertising practices",
      ],
    },
    {
      number: "07",
      slug: "home-local-services",
      tag: "Home & Local Services",
      title: "Home & Local Service Meta Ads",
      bg: "#E9F7EC",
      accent: "#16a34a",
      businesses: [
        "Plumbing",
        "Electrical services",
        "HVAC",
        "Cleaning",
        "Pest control",
        "Appliance repair",
        "Locksmiths",
        "Moving companies",
        "Home renovation",
        "Solar installation",
        "Landscaping",
        "Roofing",
        "Automobile repair centres",
        "Salons",
        "Fitness studios",
      ],
      description:
        "Local service businesses often depend on word-of-mouth referrals and struggle to maintain a consistent flow of new customer enquiries. We create location-focused Facebook and Instagram campaigns featuring service demonstrations, completed projects, customer experiences and engaging promotional creatives. With local audience strategies, lead generation forms and Click-to-WhatsApp campaigns, we help service providers attract nearby prospects, generate quotation requests and encourage bookings.",
      keywords: [
        "word-of-mouth referrals",
        "location-focused",
        "local audience strategies",
        "lead generation forms",
        "Click-to-WhatsApp",
        "nearby prospects",
        "quotation requests",
        "bookings",
      ],
    },
    {
      number: "08",
      slug: "hospitality-travel-food",
      tag: "Hospitality, Travel & Food",
      title: "Hospitality, Travel & Food Meta Ads",
      bg: "#FDEAEE",
      accent: "#e11d48",
      businesses: [
        "Hotels",
        "Resorts",
        "Homestays",
        "Restaurants",
        "Cafes",
        "Cloud kitchens",
        "Travel agencies",
        "Tour operators",
        "Holiday planners",
        "Catering companies",
        "Event venues",
      ],
      description:
        "Hospitality and travel businesses compete for customer attention in highly visual markets where experiences, offers and reviews influence purchasing decisions. We create engaging Facebook and Instagram campaigns using destination videos, food photography, Reels, Stories, carousel ads and seasonal promotions. Through strategic audience targeting, retargeting and WhatsApp messaging campaigns, we help businesses showcase their experiences, attract potential guests and generate enquiries for bookings, reservations and travel packages.",
      keywords: [
        "highly visual markets",
        "destination videos",
        "food photography",
        "Reels",
        "Stories",
        "carousel ads",
        "seasonal promotions",
        "WhatsApp messaging campaigns",
        "bookings, reservations and travel packages",
      ],
    },
  ],
};

const VISIBLE_CHIPS = 5;
const MARK_COLORS = ["#ad459e", "#fa9756", "#0ea5e9", "#16a34a", "#e11d48"];

function Highlight({ text, keywords = [], color }) {
  if (!text) return null;
  if (!keywords.length) return text;

  const escaped = [...keywords]
    .sort((a, b) => b.length - a.length)
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "gi");

  return text.split(re).map((part, i) =>
    i % 2 === 1 ? (
      <strong
        key={i}
        className="font-bold text-[#011120] underline decoration-[3px] underline-offset-[5px]"
        style={{
          textDecorationColor:
            color && i % 4 === 1
              ? color
              : MARK_COLORS[(i >> 1) % MARK_COLORS.length],
        }}
      >
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function IndustryCard({ item, ctaLabel }) {
  const [showAll, setShowAll] = useState(false);

  const bg = item.bg || "#F7F7EF";
  const accent = item.accent || "#ad459e";
  const Icon = INDUSTRY_ICONS[item.number] || FiTarget;
  const chips = showAll
    ? item.businesses
    : item.businesses.slice(0, VISIBLE_CHIPS);
  const hidden = item.businesses.length - VISIBLE_CHIPS;

  return (
    <article
      style={{ backgroundColor: bg }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#011120]/10 p-5 text-[#011120] shadow-[0_24px_48px_-32px_rgba(1,17,32,0.3)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[2rem] sm:p-7 lg:p-8"
    >
      {/* Top animated border strip */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-[#011120]/10"
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-1 w-1/3 transition-all duration-500 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${accent}, #fa9756)` }}
      />

      {/* Card Header: Icon + Tag + Meta Badge + Number */}
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-xs sm:h-12 sm:w-12"
            style={{ color: accent }}
          >
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#011120] shadow-xs">
            {item.tag}
          </span>
          <span
            aria-hidden="true"
            className="hidden items-center gap-1.5 rounded-full border border-[#011120]/10 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-[#011120]/70 sm:inline-flex"
          >
            <FiFacebook className="h-3 w-3" />
            <FiInstagram className="h-3 w-3" />
            <span>Meta Ads</span>
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-instrument-serif text-3xl italic leading-none text-[#011120]/25 sm:text-4xl"
        >
          {item.number}
        </span>
      </header>

      {/* Title */}
      <h3 className="mb-5 text-lg font-semibold leading-snug tracking-[-0.015em] sm:text-xl lg:text-[1.35rem]">
        {item.title}
      </h3>

      {/* Businesses Covered */}
      <div className="mb-5">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#011120]/55">
          Businesses covered
        </p>
        <div className="flex flex-wrap gap-1.5">
          {chips.map((business) => (
            <span
              key={business}
              className="rounded-full border border-[#011120]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#011120]/80"
            >
              {business}
            </span>
          ))}
          {hidden > 0 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              style={{ color: accent, borderColor: accent }}
              className="rounded-full border bg-white/70 px-2.5 py-1 text-[11px] font-bold transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#011120]"
            >
              {showAll ? "Show less" : `+${hidden} more`}
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="mb-6 flex-1 text-[13px] leading-[1.8] text-[#011120]/80 sm:text-sm">
        <Highlight
          text={item.description}
          keywords={item.keywords}
          color={accent}
        />
      </p>

      {/* CTAs */}
      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
     

        <Link
          href="/contact-us"
          aria-label={`Contact us about ${item.tag} Meta Ads`}
          style={{ borderColor: accent }}
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 bg-white/70 px-4 py-2 text-xs font-bold text-[#011120] transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#011120] focus-visible:ring-offset-2 sm:py-2.5 sm:text-sm"
        >
          <FiPhoneCall
            aria-hidden="true"
            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
            style={{ color: accent }}
          />
          <span>Contact Us</span>
        </Link>
      </div>
    </article>
  );
}

export default function Meta({ metaData }) {
  const data = {
    ...DEFAULT_META_DATA,
    ...metaData,
    industries: metaData?.industries || DEFAULT_META_DATA.industries,
  };

  return (
    <section
      aria-labelledby="meta-industries-heading"
      className="normal-text font-inter-tight relative w-full border-b border-b-[#9c9a9a6f] overflow-hidden bg-[#F7F7EF] px-4 py-14 text-[#011120] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
     

      {/* Ambient decorative blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-[22rem] w-[22rem] rounded-full bg-[#ad459e]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[22rem] w-[22rem] rounded-full bg-[#fa9756]/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#011120]/15 bg-white/90 px-3.5 py-1.5 shadow-xs backdrop-blur">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#fa9756]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#011120]/80">
              {data.eyebrow}
            </span>
          </div>

          <h2
            id="meta-industries-heading"
            className="text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-4xl lg:text-[2.5rem]"
          >
            {data.titlePrefix}{" "}
            <span className="bg-gradient-to-r from-[#fa9756] via-[#f07fa8] to-[#ad459e] bg-clip-text font-instrument-serif font-normal italic tracking-normal text-transparent">
              {data.titleHighlight}
            </span>
          </h2>
        </div>

        {/* Responsive 2-Column Industry Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {data.industries.map((item) => (
            <IndustryCard
              key={item.number}
              item={item}
              ctaLabel={data.ctaLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}