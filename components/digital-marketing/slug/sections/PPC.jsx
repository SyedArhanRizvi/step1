"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiAlertCircle,
  FiTarget,
  FiInfo,
  FiShoppingBag,
  FiHome,
  FiActivity,
  FiBookOpen,
  FiBriefcase,
  FiShield,
  FiTool,
  FiCompass,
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
      keywords: [
        "marketplaces",
        "purchases",
        "product feed",
        "Performance Max",
        "Shopping",
        "conversion tracking",
        "return on ad spend",
        "profitable returns",
        "product titles",
        "ratings",
      ],
      tag: "E-commerce & Retail",
      title: "E-commerce & Retail Google Ads Campaigns",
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
      keywords: [
        "serious buyers",
        "property portals",
        "high-intent searches",
        "location-specific",
        "landing pages",
        "call tracking",
        "site-visit conversion tracking",
        "qualified prospects",
        "site visits",
        "builder reputation",
      ],
      tag: "Real Estate & Property",
      title: "Real Estate & Property Lead Generation",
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
      keywords: [
        "patient searches",
        "Search campaigns",
        "location-focused",
        "landing pages",
        "appointment",
        "conversion tracking",
        "compliant messaging",
        "policy",
      ],
      tag: "Healthcare & Wellness",
      title: "Healthcare & Clinic Advertising Campaigns",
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
      keywords: [
        "genuinely interested",
        "admissions",
        "counselling",
        "confirmed admissions",
        "location and admission-period targeting",
        "landing pages",
        "62%",
        "digital channels",
        "student search intent",
      ],
      tag: "Education & Coaching",
      title: "Education & Coaching Lead Generation",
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
      keywords: [
        "decision-makers",
        "demo requests",
        "commercial search intent",
        "conversion tracking",
        "qualified leads",
        "converted customers",
        "qualified-lead",
        "converted-lead",
      ],
      tag: "B2B, SaaS & Industrial",
      title: "B2B, SaaS & Industrial Advertising",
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
      keywords: [
        "credibility",
        "trust",
        "landing pages",
        "call and enquiry tracking",
        "lead quality",
        "Google verification",
        "regulatory authorisation",
      ],
      tag: "Professional, Legal & Financial",
      title: "Professional, Legal & Financial Services Ads",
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
      keywords: [
        "local search",
        "service area",
        "negative keyword",
        "call-focused ad assets",
        "qualified calls",
        "bookings",
        "52%",
        "answered by a person",
      ],
      tag: "Home & Local Services",
      title: "Home & Local Service Lead Generation",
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
      keywords: [
        "booking platforms",
        "direct bookings",
        "table reservations",
        "Search campaigns",
        "YouTube and Display",
        "booking-focused landing pages",
        "confirmed reservations",
        "seasonal",
      ],
      tag: "Hospitality, Travel & Food",
      title: "Hospitality, Travel & Restaurant Advertising",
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
        style={{
          textDecorationColor: MARK_COLORS[(i >> 1) % MARK_COLORS.length],
        }}
      >
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function IndustryCard({ item }) {
  const [tab, setTab] = useState("challenges");
  const [showAll, setShowAll] = useState(false);

  const bg = item.bg || "#FFF1E6";
  const accent = item.accent || "#ad459e";
  const Icon = INDUSTRY_ICONS[item.number] || FiTarget;
  const chips = showAll
    ? item.businesses
    : item.businesses.slice(0, VISIBLE_CHIPS);
  const hidden = item.businesses.length - VISIBLE_CHIPS;
  const isImportant = item.noteLabel?.toLowerCase().includes("important");
  const NoteIcon = isImportant ? FiAlertCircle : FiInfo;
  const idBase = `industry-${item.number}`;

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

      {/* Card Header: Icon + Tag + Number */}
      <header className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm sm:h-12 sm:w-12"
            style={{ color: accent }}
          >
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#011120] shadow-xs">
            {item.tag}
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

      {/* Tabs */}
      <div
        role="tablist"
        aria-label={`${item.tag} strategy details`}
        className="mb-4 inline-flex w-full rounded-full border border-[#011120]/10 bg-white/75 p-1 sm:w-auto sm:self-start"
      >
        {[
          { key: "challenges", label: "Pain points", TabIcon: FiAlertCircle },
          { key: "approach", label: "Our approach", TabIcon: FiTarget },
        ].map(({ key, label, TabIcon }) => {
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
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#011120] sm:flex-none ${
                active
                  ? "bg-[#011120] text-white shadow-sm"
                  : "text-[#011120]/65 hover:text-[#011120]"
              }`}
            >
              <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div
        role="tabpanel"
        id={`${idBase}-panel`}
        aria-labelledby={`${idBase}-tab-${tab}`}
        className="flex-1"
      >
        {tab === "challenges" ? (
          <ul className="space-y-2.5">
            {item.painPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex gap-2.5 text-[13px] leading-[1.7] text-[#011120]/80 sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                <span>
                  <Highlight text={point} keywords={item.keywords} />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[13px] leading-[1.8] text-[#011120]/80 sm:text-sm">
            <Highlight text={item.approach} keywords={item.keywords} />
          </p>
        )}
      </div>

      {/* Research Note / Important Consideration */}
      {item.note && (
        <aside
          aria-label={item.noteLabel || "Note"}
          className={`mt-5 flex gap-3 rounded-2xl border p-3.5 ${
            isImportant
              ? "border-[#fa9756]/50 bg-[#fa9756]/10"
              : "border-[#011120]/10 bg-white/75"
          }`}
        >
          <NoteIcon
            aria-hidden="true"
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
            <p className="text-xs leading-[1.65] text-[#011120]/75">
              <Highlight text={item.note} keywords={item.keywords} />
            </p>
          </div>
        </aside>
      )}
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
    <section
      aria-labelledby="industries-section-heading"
      className="background-color2 border-t border-b border-b-[#9c9a9a6f]  border-t-[#9c9a9a6f] normal-text font-inter-tight relative w-full overflow-hidden px-4 py-14 text-[#011120] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
    

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#011120]/15 bg-white/90 px-3.5 py-1.5 shadow-xs backdrop-blur">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#fa9756]"
            />
            <span className="text-[11px] font-semibold tracking-wide text-[#011120]/80">
              {data.eyebrow}
            </span>
          </div>
          <h2
            id="industries-section-heading"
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
            <IndustryCard key={item.number} item={item} />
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
              <FiArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}