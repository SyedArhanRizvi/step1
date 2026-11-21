"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiArrowUpRight,
  FiPhoneCall,
  FiFacebook,
  FiInstagram,
} from "react-icons/fi";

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
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000",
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
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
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

const MARK_COLORS = ["#ad459e", "#fa9756", "#0ea5e9", "#16a34a", "#e11d48"];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011120]";

/* Bold keywords with a thick, colourful underline */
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
          textDecorationColor: color && i % 4 === 1 ? color : MARK_COLORS[(i >> 1) % MARK_COLORS.length],
        }}
      >
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function IndustryPanel({ item, index, total, ctaLabel }) {
  const reverse = index % 2 === 1; // even: content left, image right
  const progress = ((index + 1) / total) * 100;

  return (
    <div
      className="meta-panel relative w-full"
      style={{ zIndex: index + 1 }}
    >
      <div
        className="relative flex w-full items-center "
        style={{ backgroundColor: item.bg, minHeight: "100svh" }}
      >
        {/* top strip */}
        <span className="absolute inset-x-0 top-0 h-[0px] overflow-hidden">
          <span
            className="block h-full"
            style={{
              width: `${progress}%`,
            }}
          />
        </span>

        {/* depth shade (animated by GSAP when next panel covers this one) */}
        <div className="meta-shade pointer-events-none absolute inset-0 z-20 bg-[#011120] opacity-0" />

        <div className="meta-inner mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            {/* IMAGE */}
            <div
              className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
              data-reveal
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-[#011120]/10 shadow-[0_30px_60px_-30px_rgba(1,17,32,0.5)] sm:aspect-[16/10] sm:rounded-[2rem] lg:aspect-auto lg:h-[min(68svh,580px)]">
                <img
                  src={item.image}
                  alt={item.tag}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="meta-img absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/70 via-[#011120]/10 to-transparent" />

                <span className="absolute left-5 top-4 font-instrument-serif text-5xl italic leading-none text-white drop-shadow-[0_2px_10px_rgba(1,17,32,0.5)] sm:left-7 sm:top-6 sm:text-6xl">
                  {item.number}
                </span>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
                  <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#011120] shadow-md">
                    {item.tag}
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-white backdrop-blur-md">
                    <FiFacebook className="h-3.5 w-3.5" />
                    <FiInstagram className="h-3.5 w-3.5" />
                    <span className="text-[11px] font-semibold">Meta Ads</span>
                  </span>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div
              className={`flex flex-col text-[#011120] lg:col-span-7 ${
                reverse ? "lg:order-1" : "lg:order-2"
              }`}
            >
              {/* counter */}
              <div className="mb-5 flex items-center gap-3" data-reveal>
                <span
                  className="text-[11px] font-bold tracking-[0.14em]"
                  style={{ color: item.accent }}
                >
                  INDUSTRY {item.number} / {String(total).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-[#011120]/15" />
              </div>

              <h3
                className="mb-6 text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-3xl lg:text-[2.1rem]"
                data-reveal
              >
                {item.title}
              </h3>

              {/* Businesses covered */}
              <div className="mb-6" data-reveal>
                <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#011120]/50">
                  Businesses covered
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.businesses.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-[#011120]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#011120]/80 sm:text-xs"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <p
                className="mb-8 max-w-3xl text-[0.92rem] leading-[1.85] text-[#011120]/75 sm:text-base"
                data-reveal
              >
                <Highlight text={item.description} keywords={item.keywords} color={item.accent} />
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3" data-reveal>
                <Link
                  href={`/contact-us?service=meta-ads&industry=${item.slug}`}
                  className={`group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-[#011120] py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-lg transition-all hover:gap-4 ${focusRing}`}
                >
                  <span>{ctaLabel}</span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:rotate-45"
                    style={{ backgroundColor: item.accent }}
                  >
                    <FiArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>

                <Link
                  href="/contact-us"
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 bg-white/60 px-5 py-2.5 text-sm font-bold text-[#011120] transition-colors hover:bg-white ${focusRing}`}
                  style={{ borderColor: item.accent }}
                >
                  <FiPhoneCall className="h-4 w-4" style={{ color: item.accent }} />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Meta({ metaData }) {
  const data = {
    ...DEFAULT_META_DATA,
    ...metaData,
    industries: metaData?.industries || DEFAULT_META_DATA.industries,
  };
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const panels = gsap.utils.toArray(".meta-panel", rootRef.current);

        panels.forEach((panel, i) => {
          const next = panels[i + 1];
          const inner = panel.querySelector(".meta-inner");
          const shade = panel.querySelector(".meta-shade");
          const img = panel.querySelector(".meta-img");
          const reveals = panel.querySelectorAll("[data-reveal]");

          // Entrance: content rises in, image settles
          gsap.from(reveals, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: panel, start: "top 75%", once: true },
          });
          gsap.fromTo(
            img,
            { scale: 1.2 },
            {
              scale: 1,
              duration: 1.6,
              ease: "power3.out",
              scrollTrigger: { trigger: panel, start: "top 80%", once: true },
            }
          );

          if (!next) return;

          // Stack: pin this panel; the next one slides over it.
          // Panels taller than the screen (phones) pin when their bottom is reached.
          ScrollTrigger.create({
            trigger: panel,
            start: () => (panel.offsetHeight > window.innerHeight + 2 ? "bottom bottom" : "top top"),
            endTrigger: next,
            end: "top top",
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          // Depth: previous panel recedes while the next covers it
          const depth = {
            trigger: next,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          };
          gsap.to(inner, {
            scale: 0.94,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: depth,
          });
          gsap.to(shade, { opacity: 0.4, ease: "none", scrollTrigger: depth });
        });

        // Layout settles after web fonts load
        if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
      },
      rootRef.current
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="normal-text font-inter-tight relative w-full overflow-x-clip bg-[#F7F7EF] text-[#011120]"
    >
      {/* HEADER */}
      <div className="relative px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pb-20 lg:pt-24">
        <div className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-[#ad459e] via-[#fa9756] to-[#ad459e]" />
        <div className="pointer-events-none absolute -left-24 top-10 h-[22rem] w-[22rem] rounded-full bg-[#ad459e]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 top-20 h-[22rem] w-[22rem] rounded-full bg-[#fa9756]/15 blur-[120px]" />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#011120]/15 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fa9756]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#011120]/80">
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
      </div>

      {/* STACKING PANELS */}
      <div className="relative">
        {data.industries.map((item, index) => (
          <IndustryPanel
            key={item.number}
            item={item}
            index={index}
            total={data.industries.length}
            ctaLabel={data.ctaLabel}
          />
        ))}
      </div>
    </section>
  );
}