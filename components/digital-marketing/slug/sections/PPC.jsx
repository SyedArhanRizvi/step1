"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiAlertCircle, FiTarget, FiInfo } from "react-icons/fi";

const DEFAULT_S5_DATA = {
  eyebrow: "Industries we help grow",
  titlePrefix: "Google Ads strategies built around",
  titleHighlight: "your industry and business goals",
  ctaText: "Discuss Your Industry",
  ctaLink: "/contact-us",
  industries: [
    {
      number: "01",
      bg: "#FFF1E6",
      accent: "#fa9756",
      keywords: ["marketplaces", "purchases", "product feed", "Performance Max", "Shopping", "conversion tracking", "return on ad spend", "profitable returns", "product titles", "ratings"],
      tag: "E-commerce & Retail",
      title: "E-commerce & Retail Google Ads Campaigns",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=900",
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
        "Used-car sellers",
      ],
      painPoints: [
        "High competition from established brands and marketplaces.",
        "Product ads receiving clicks without generating enough purchases.",
        "Poor product feed information, outdated prices, missing images or incomplete product details.",
        "Shoppers comparing products, prices, delivery options and reviews before purchasing.",
        "Difficulty understanding which campaigns and products generate profitable returns.",
      ],
      approach:
        "Build product-focused Google Ads campaigns using Search, Shopping and Performance Max. Structure campaigns around product categories, customer search intent and purchasing behaviour. Improve product feed quality, ad messaging, product landing pages and conversion tracking to measure purchases, revenue and return on ad spend.",
      noteLabel: "Research note",
      note: "Google highlights product titles, descriptions, shipping information, ratings and high-quality product imagery as important product-feed elements.",
    },
    {
      number: "02",
      bg: "#F8EAF6",
      accent: "#ad459e",
      keywords: ["serious buyers", "property portals", "high-intent searches", "location-specific", "landing pages", "call tracking", "site-visit conversion tracking", "qualified prospects", "site visits", "builder reputation"],
      tag: "Real Estate & Property",
      title: "Real Estate & Property Lead Generation",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=900",
      businesses: [
        "Real estate developers",
        "Residential builders",
        "Commercial property companies",
        "Property consultants",
        "Brokers",
        "Real estate agents",
        "Rental businesses",
        "Plots & land developers",
      ],
      painPoints: [
        "Generating enquiries from people who cannot afford the property or are not serious buyers.",
        "Competing with property portals and other developers for high-intent searches.",
        "Reaching buyers searching for specific locations, configurations, budgets and property types.",
        "Building trust around the developer, project specifications, pricing and location.",
        "Converting enquiries into qualified prospects and actual site visits.",
      ],
      approach:
        "Create location-specific and project-focused Google Ads campaigns targeting searches around property types, budgets, configurations and localities. Develop dedicated landing pages that communicate relevant property specifications, genuine project information and clear enquiry options. Use lead qualification, call tracking and site-visit conversion tracking to focus on meaningful property enquiries rather than simply increasing form submissions.",
      noteLabel: "Research note",
      note: "KPMG's India CX Report identifies property assessment, location accessibility, accurate specifications, builder reputation and fair pricing as important customer considerations during the property-buying journey.",
    },
    {
      number: "03",
      bg: "#E6F6F2",
      accent: "#0d9488",
      keywords: ["patient searches", "Search campaigns", "location-focused", "landing pages", "appointment", "conversion tracking", "compliant messaging", "policy"],
      tag: "Healthcare & Wellness",
      title: "Healthcare & Clinic Advertising Campaigns",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900",
      businesses: [
        "Hospitals",
        "Private clinics",
        "Dental practices",
        "Eye clinics",
        "Diagnostic laboratories",
        "Physiotherapy centres",
        "Speciality doctors",
        "Wellness clinics",
        "Healthcare service providers",
      ],
      painPoints: [
        "Difficulty attracting patients searching for specific medical services.",
        "Strong competition from nearby hospitals, clinics and established specialists.",
        "Generating appointment enquiries from the right geographical locations.",
        "Building confidence in the clinic's services, expertise and treatment facilities.",
        "Losing potential appointments because of unclear service information or complicated booking processes.",
      ],
      approach:
        "Develop service-specific and location-focused Search campaigns to connect healthcare providers with relevant patient searches. Create informative landing pages highlighting available services, practitioner credentials, clinic locations and appointment options. Implement call and appointment conversion tracking to understand which campaigns generate meaningful enquiries.",
      noteLabel: "Research note",
      note: "Healthcare advertising requires careful policy consideration. Google restricts certain audience-targeting features for sensitive health-related advertising, so campaigns must use appropriate targeting and compliant messaging.",
    },
    {
      number: "04",
      bg: "#E8F0FD",
      accent: "#2563eb",
      keywords: ["genuinely interested", "admissions", "counselling", "confirmed admissions", "location and admission-period targeting", "landing pages", "62%", "digital channels", "student search intent"],
      tag: "Education & Coaching",
      title: "Education & Coaching Lead Generation",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=900",
      businesses: [
        "Schools",
        "Colleges",
        "Universities",
        "Coaching institutes",
        "Exam preparation centres",
        "Online learning platforms",
        "EdTech companies",
        "Skill development centres",
        "Professional training providers",
      ],
      painPoints: [
        "Attracting students who are genuinely interested in a particular course or programme.",
        "Managing seasonal admissions, examination schedules and enrolment periods.",
        "Competing with established institutions and online education platforms.",
        "Receiving enquiries without enough information about the student's course requirements.",
        "Turning enquiries into counselling sessions, applications and confirmed admissions.",
      ],
      approach:
        "Build Google Ads campaigns around specific courses, degrees, competitive exams, training programmes and student search intent. Use location and admission-period targeting, informative course landing pages and compelling ad messaging to attract relevant applicants. Track the complete admission journey, from initial enquiries and counselling requests to applications and confirmed enrolments.",
      noteLabel: "Research note",
      note: "An Indian enrolment report published by IBEF in February 2025 reported that digital channels contributed approximately 62% of student enrolments in the research it covered.",
    },
    {
      number: "05",
      bg: "#F0EBFB",
      accent: "#7c3aed",
      keywords: ["decision-makers", "demo requests", "commercial search intent", "conversion tracking", "qualified leads", "converted customers", "qualified-lead", "converted-lead"],
      tag: "B2B, SaaS & Industrial",
      title: "B2B, SaaS & Industrial Advertising",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=900",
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
      painPoints: [
        "Reaching a specific audience with specialised industry requirements.",
        "Competing for valuable but highly specific commercial search terms.",
        "Generating demo requests and enquiries from decision-makers rather than casual visitors.",
        "Longer purchasing journeys involving multiple stakeholders.",
        "Measuring actual sales opportunities when an enquiry does not immediately become a customer.",
      ],
      approach:
        "Develop keyword strategies around industry-specific problems, products, software solutions and commercial search intent. Create campaigns for product demonstrations, consultations and business enquiries, supported by focused landing pages that communicate technical capabilities and business value. Configure conversion tracking around meaningful lead stages, including qualified leads and converted customers, where the client's systems support it.",
      noteLabel: "Research note",
      note: "Google Ads supports qualified-lead and converted-lead conversion goals, helping advertisers measure more than the initial form submission.",
    },
    {
      number: "06",
      bg: "#FDF3E1",
      accent: "#d97706",
      keywords: ["credibility", "trust", "landing pages", "call and enquiry tracking", "lead quality", "Google verification", "regulatory authorisation"],
      tag: "Professional, Legal & Financial",
      title: "Professional, Legal & Financial Services Ads",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=900",
      businesses: [
        "Law firms",
        "Legal consultants",
        "Chartered accountants",
        "Accounting firms",
        "Tax advisors",
        "Management consultants",
        "Financial advisors",
        "Insurance providers",
        "Eligible financial service businesses",
      ],
      painPoints: [
        "Building credibility in industries where trust heavily influences customer decisions.",
        "Competing for expensive, high-intent service-related keywords.",
        "Attracting enquiries that match the firm's expertise and service offerings.",
        "Communicating professional credentials, service scope, fees and consultation processes.",
        "Navigating advertising restrictions and industry-specific requirements.",
      ],
      approach:
        "Create intent-focused campaigns around individual professional services, practice areas and locations. Develop landing pages that communicate expertise, relevant credentials, service details and consultation options. Use clear messaging and transparent business information, while configuring call and enquiry tracking to evaluate lead quality.",
      noteLabel: "Important consideration",
      note: "Certain financial services advertising in India requires Google verification and evidence of relevant regulatory authorisation or exemption. This needs to be checked before campaigns are launched; it should not be treated as a normal unrestricted advertising category.",
    },
    {
      number: "07",
      bg: "#E9F7EC",
      accent: "#16a34a",
      keywords: ["local search", "service area", "negative keyword", "call-focused ad assets", "qualified calls", "bookings", "52%", "answered by a person"],
      tag: "Home & Local Services",
      title: "Home & Local Service Lead Generation",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=900",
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
      painPoints: [
        "Losing customers to competitors appearing higher in local search results.",
        "Reaching people outside the actual service area.",
        "Generating enquiries for services the business does not offer.",
        "Missing potential customers who are searching for urgent repairs or immediate assistance.",
        "Spending on clicks and calls without knowing how many turn into actual bookings or jobs.",
      ],
      approach:
        "Develop location-based Google Search campaigns targeting specific services and the areas where the business operates. Use relevant service keywords, negative keyword strategies, call-focused ad assets and dedicated service landing pages. Track qualified calls, quotation requests and booking enquiries to understand which locations and services are generating valuable opportunities.",
      noteLabel: "Research note",
      note: "An Invoca 2026 US home-services benchmark found that only 52% of inbound calls in its dataset were answered by a person. Although this is not an India-specific benchmark, it illustrates why tracking calls and evaluating lead handling matter alongside campaign clicks.",
    },
    {
      number: "08",
      bg: "#FDEAEE",
      accent: "#e11d48",
      keywords: ["booking platforms", "direct bookings", "table reservations", "Search campaigns", "YouTube and Display", "booking-focused landing pages", "confirmed reservations", "seasonal"],
      tag: "Hospitality, Travel & Food",
      title: "Hospitality, Travel & Restaurant Advertising",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=900",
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
      painPoints: [
        "Competing with booking platforms and other businesses for customer attention.",
        "Reaching travellers and diners searching for specific destinations, cuisines, experiences and locations.",
        "Managing changing demand during holidays, weekends and seasonal periods.",
        "Converting customer interest into direct bookings, table reservations and enquiries.",
        "Communicating packages, experiences, availability and offers effectively.",
      ],
      approach:
        "Create campaigns around destinations, locations, travel packages, cuisines, dining experiences and booking intent. Use Search campaigns to capture active demand and visual advertising across YouTube and Display to introduce relevant experiences to prospective customers. Build booking-focused landing pages, streamline enquiry journeys and track confirmed reservations, bookings and qualified enquiries. Adjust campaign budgets according to business demand and seasonal opportunities.",
      noteLabel: "",
      note: "",
    },
  ],
};

const VISIBLE_CHIPS = 5;
const MARK_COLORS = ["#ad459e", "#fa9756", "#0ea5e9", "#16a34a", "#e11d48"];

/* Wraps keywords in bold text with a thick coloured underline */
function Highlight({ text, keywords = [] }) {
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
        style={{ textDecorationColor: MARK_COLORS[(i >> 1) % MARK_COLORS.length] }}
      >
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function IndustryCard({ item, index }) {
  const reverse = index % 2 === 1; // even rows: content left, image right
  const [tab, setTab] = useState("challenges");
  const [showAll, setShowAll] = useState(false);

  const bg = item.bg || "#FFF1E6";
  const accent = item.accent || "#ad459e";
  const chips = showAll ? item.businesses : item.businesses.slice(0, VISIBLE_CHIPS);
  const hidden = item.businesses.length - VISIBLE_CHIPS;
  const isImportant = item.noteLabel?.toLowerCase().includes("important");
  const NoteIcon = isImportant ? FiAlertCircle : FiInfo;
  const idBase = `industry-${item.number}`;

  return (
    <article
      style={{ backgroundColor: bg }}
      className={`group relative flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-[#011120]/10 shadow-[0_30px_60px_-35px_rgba(1,17,32,0.35)] sm:rounded-[2rem] lg:min-h-[520px] ${
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Top border strip */}
      <span className="absolute inset-x-0 top-0 z-20 h-[4px] bg-[#011120]/10" />
      <span
        className="absolute left-0 top-0 z-20 h-[4px] w-1/3 transition-all duration-500 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${accent}, #fa9756)` }}
      />

      {/* IMAGE */}
      <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-72 lg:h-auto lg:w-[44%]">
        <img
          src={item.image}
          alt={item.tag}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* mobile fade (bottom) */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{ background: `linear-gradient(to top, ${bg} 0%, transparent 45%)` }}
        />
        {/* desktop fade (toward content side) */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background: `linear-gradient(${reverse ? "to left" : "to right"}, transparent 60%, ${bg} 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-[#011120]/10" />

        <span className="absolute left-5 top-6 font-instrument-serif text-5xl italic leading-none text-white drop-shadow-[0_2px_10px_rgba(1,17,32,0.5)] sm:left-7 sm:top-7 sm:text-6xl lg:text-7xl">
          {item.number}
        </span>
        <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#011120] shadow-md sm:bottom-7 sm:left-7">
          {item.tag}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col justify-center p-5 text-[#011120] sm:p-8 lg:p-10 xl:p-12">
        <h3 className="mb-5 text-xl font-semibold leading-snug tracking-[-0.015em] sm:text-2xl lg:text-[1.65rem]">
          {item.title}
        </h3>

        {/* Businesses covered */}
        <div className="mb-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#011120]/50">
            Businesses covered
          </p>
          <div className="flex flex-wrap gap-1.5">
            {chips.map((b) => (
              <span
                key={b}
                className="rounded-full border border-[#011120]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#011120]/80"
              >
                {b}
              </span>
            ))}
            {hidden > 0 && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                style={{ color: accent, borderColor: accent }}
                className="rounded-full border bg-white/60 px-2.5 py-1 text-[11px] font-bold transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#011120]"
              >
                {showAll ? "Show less" : `+${hidden} more`}
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={`${item.tag} details`}
          className="mb-4 inline-flex w-full rounded-full border border-[#011120]/10 bg-white/70 p-1 sm:w-auto sm:self-start"
        >
          {[
            { key: "challenges", label: "Pain points", Icon: FiAlertCircle },
            { key: "approach", label: "Our approach", Icon: FiTarget },
          ].map(({ key, label, Icon }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                id={`${idBase}-tab-${key}`}
                aria-selected={active}
                aria-controls={`${idBase}-panel`}
                onClick={() => setTab(key)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#011120] sm:flex-none ${
                  active ? "bg-[#011120] text-white shadow-md" : "text-[#011120]/60 hover:text-[#011120]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id={`${idBase}-panel`}
          aria-labelledby={`${idBase}-tab-${tab}`}
          className="flex-1"
        >
          {tab === "challenges" ? (
            <ul className="space-y-2.5">
              {item.painPoints.map((p, i) => (
                <li key={i} className="flex gap-2.5 text-[13px] leading-[1.7] text-[#011120]/75 sm:text-sm">
                  <span
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                  <span>
                    <Highlight text={p} keywords={item.keywords} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] leading-[1.8] text-[#011120]/75 sm:text-sm">
              <Highlight text={item.approach} keywords={item.keywords} />
            </p>
          )}
        </div>

        {/* Research note / important consideration */}
        {item.note && (
          <div
            className={`mt-5 flex gap-3 rounded-2xl border p-3.5 ${
              isImportant
                ? "border-[#fa9756]/50 bg-[#fa9756]/10"
                : "border-[#011120]/10 bg-white/70"
            }`}
          >
            <NoteIcon
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: isImportant ? "#d97706" : accent }}
            />
            <div>
              <p
                className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                style={{ color: isImportant ? "#d97706" : accent }}
              >
                {item.noteLabel}
              </p>
              <p className="text-xs leading-[1.65] text-[#011120]/70">
                <Highlight text={item.note} keywords={item.keywords} />
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function PPC({ industriesData }) {
  const data = {
    ...DEFAULT_S5_DATA,
    ...industriesData,
    industries: industriesData?.industries || DEFAULT_S5_DATA.industries,
  };

  return (
    <section className="background-color2 normal-text font-inter-tight relative w-full overflow-hidden px-5 py-14 text-[#011120] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      {/* Section top strip */}
      <div className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-[#ad459e] via-[#fa9756] to-[#ad459e]" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        {/* HEADING */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#011120]/15 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fa9756]" />
            <span className="text-[11px] font-semibold tracking-wide text-[#011120]/80">
              {data.eyebrow}
            </span>
          </div>
          <h2 className="text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-4xl lg:text-[2.5rem]">
            {data.titlePrefix}{" "}
            <span className="bg-gradient-to-r from-[#fa9756] via-[#f07fa8] to-[#ad459e] bg-clip-text font-instrument-serif font-normal italic tracking-normal text-transparent">
              {data.titleHighlight}
            </span>
          </h2>
        </div>

        {/* ROWS */}
        <div className="flex flex-col gap-8 sm:gap-10 lg:gap-14">
          {data.industries.map((item, index) => (
            <IndustryCard key={item.number} item={item} index={index} />
          ))}
        </div>

        {/* CTA */}
        {data.ctaText && (
          <div className="mt-12 flex justify-center sm:mt-14">
            <Link
              href={data.ctaLink || "/contact-us"}
              className="theme-gradient-btn group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-lg shadow-[#ad459e]/30 transition-all hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#011120] focus-visible:ring-offset-2 sm:w-auto"
            >
              <span>{data.ctaText}</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}