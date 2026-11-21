"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiCheckCircle,
  FiTrendingUp,
  FiTarget,
  FiZap,
  FiGlobe,
  FiArrowUpRight,
  FiPhoneCall,
  FiBarChart2,
} from "react-icons/fi";

const GROWTH_PILLARS = [
  {
    id: "seo-visibility",
    tag: "SEARCH VISIBILITY #1",
    title: "1. Search Engine Optimization (SEO)",
    subtitle: "Get discovered by customers actively searching for your products and services.",
    description:
      "When potential customers are searching Google for products, services or solutions, having your business rank highly is key. Search Engine Optimization (SEO) increases your website visibility by performing keyword research, search intent research, technical SEO, on page optimization and high quality content. Businesses use targeted search queries to gain quality organic traffic, increase their search credibility and create regular opportunities to gain new leads.",
    icon: FiTarget,
    stat: "SEARCH INTENT",
    statLabel: "QUALIFIED ORGANIC TRAFFIC",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "conversion-webdev",
    tag: "CONVERSION-FOCUSED WEB DESIGN #2",
    title: "2. Conversion-Focused Website Development",
    subtitle: "Turn website visitors into enquiries, customers, and paying clients.",
    description:
      "Ensuring people actually visit your website will help you generate new business opportunities. With our conversion-led web development we develop fast loading, mobile friendly and highly structured websites with a focus on providing an excellent user experience. We design easy to navigate menus, engaging landing pages, and strategically placed calls to action and enquiry forms to help your customers understand what you offer and make the next move. This, combined with search engine optimisation friendly website structure, ensure you get great results from your website.",
    icon: FiZap,
    stat: "UX & SPEED",
    statLabel: "HIGHER CONVERSION POTENTIAL",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "performance-marketing",
    tag: "DATA-DRIVEN PERFORMANCE #3",
    title: "3. Performance Marketing & Measurable ROI",
    subtitle: "Understand what drives clicks, qualified leads, and business results.",
    description:
      "In order to run a successful digital marketing strategy you need to know what activities are actually contributing to your business. Using tools such as Google Analytics, Conversion Tracking, Google Ads, Meta Ads and analysing your campaign we track engagement on your website, leads, sources of leads and how your advertising is performing. This allows us to understand which keywords, landing pages, audience segments and marketing channels are working best for you and also where we need to improve. Then we make data driven changes to improve your marketing and provide clear reports on the performance.",
    icon: FiBarChart2,
    stat: "ATTRIBUTION",
    statLabel: "DATA-DRIVEN DECISIONS",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "market-expansion",
    tag: "MARKET EXPANSION #4",
    title: "4. Scalable Digital Growth & Market Expansion",
    subtitle: "Reach new audiences across India and connect with customers beyond borders.",
    description:
      "Digital Marketing allows your business to grow beyond its local area. Having a solid SEO strategy, a good content marketing strategy, social media and targeted paid ads will help your brand reach a wider audience. Improving your search visibility and optimising your marketing campaigns will help you reach new audience segments and gain access to relevant markets. Using the right mix of organic and paid strategies will allow your business to grow within your desired goals, audience requirements and resources.",
    icon: FiGlobe,
    stat: "ORGANIC & PAID",
    statLabel: "MARKET EXPANSION POTENTIAL",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  },
];

export default function S3() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section className="background-color2 relative w-full overflow-hidden border-t border-[#011120]/10 py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 font-inter-tight theme-text-dark">
      {/* 1400px CONTAINER WRAPPER */}
      <div className="mx-auto w-full max-w-[1400px]">
        {/* HEADER SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#011120]/10 shadow-2xs">
            <FiTrendingUp className="theme-text-secondary h-3.5 w-3.5" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider font-mono theme-text-dark">
              THE FOUNDATION OF MODERN BUSINESS GROWTH
            </span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight font-bold theme-text-dark">
            What Is Digital Marketing?{" "}
            <span className="font-instrument-serif italic font-normal theme-gradient-text block xs:inline">
              Explore the Strategies That Help Businesses Reach, Engage, and Convert Customers.
            </span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted font-normal">
            Digital marketing is a strategic tool utilised to promote your business, build brand awareness and engage with potential customers. This can be done by using various online platforms such as search engines (i.e. Google), websites, social media sites (i.e. Facebook, Instagram and LinkedIn) and paid ads. Digital marketing requires you to implement various strategies such as Search Engine Optimisation (SEO), Google Ads, Meta Ads, Social Media Marketing and Lead Generation. By using digital marketing effectively, you can increase the amount of traffic going to your site. It can create a good amount of trust with your customers by attracting the right people to your site. Using data driven strategies, effective websites and optimising your campaigns can provide you with measurable results, increasing your marketing and creating long term opportunities for growth.
          </p>
        </div>

        {/* ---------------- MOBILE & TABLET LAYOUT (< lg) ---------------- */}
        <div className="flex flex-col gap-5 lg:hidden mb-12">
          {GROWTH_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white/80 backdrop-blur-md border border-[#011120]/10 p-5 rounded-2xl shadow-2xs flex flex-col gap-4"
              >
                {/* Header Badge & Title */}
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="p-2 rounded-lg theme-bg-dark theme-text-secondary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#011120]/5 border border-[#011120]/10 font-mono text-[10px] uppercase font-bold theme-text-primary">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold theme-text-dark">
                    {pillar.title.split(". ")[1]}
                  </h3>
                  <p className="text-[11px] sm:text-xs theme-text-muted font-medium mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm theme-text-muted leading-relaxed font-normal">
                  {pillar.description}
                </p>

                {/* Image */}
                <div className="h-[180px] w-full rounded-xl overflow-hidden border border-[#011120]/10">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Footer Stat */}
                <div className="p-3 rounded-xl bg-[#011120]/5 border border-[#011120]/10 flex items-center justify-between gap-3">
                  <span className="font-instrument-serif text-lg font-bold theme-text-primary">
                    {pillar.stat}
                  </span>
                  <span className="text-[10px] font-semibold theme-text-muted uppercase font-mono text-right">
                    {pillar.statLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------------- DESKTOP LAYOUT (lg+) ---------------- */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center mb-16">
          {/* LEFT: PILLAR SELECTOR TABS (COL 5) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {GROWTH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = activePillar === idx;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(idx)}
                  className={`p-4 sm:p-5 rounded-2xl text-left transition-all duration-300 border cursor-pointer ${
                    isActive
                      ? "bg-white border-[#011120]/15 shadow-md border-l-4 border-l-[#ad459e]"
                      : "bg-white/40 border-transparent hover:bg-white/70"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-xl transition-colors ${
                          isActive
                            ? "theme-bg-dark theme-text-secondary"
                            : "bg-[#011120]/5 theme-text-muted"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-bold text-sm sm:text-base theme-text-dark">
                        {pillar.title.split(". ")[1]}
                      </h3>
                    </div>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#ad459e]" />
                    )}
                  </div>
                  <p className="text-xs theme-text-muted font-normal pl-9">
                    {pillar.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* RIGHT: ACTIVE PILLAR DISPLAY SHOWCASE (COL 7) */}
          <div className="lg:col-span-7 bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#011120]/10 shadow-lg relative overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* DESCRIPTION & STATS (COL 7) */}
              <div className="sm:col-span-7 flex flex-col justify-between h-full space-y-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#011120]/5 border border-[#011120]/10 font-mono text-[10px] uppercase font-bold theme-text-primary mb-3">
                    {GROWTH_PILLARS[activePillar].tag}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold mb-2 theme-text-dark">
                    {GROWTH_PILLARS[activePillar].title.split(". ")[1]}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed theme-text-muted font-normal">
                    {GROWTH_PILLARS[activePillar].description}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#011120]/5 border border-[#011120]/10 flex items-center gap-3">
                  <div className="font-instrument-serif text-lg sm:text-xl font-bold theme-text-primary shrink-0">
                    {GROWTH_PILLARS[activePillar].stat}
                  </div>
                  <div className="text-[10px] font-semibold theme-text-muted uppercase font-mono">
                    {GROWTH_PILLARS[activePillar].statLabel}
                  </div>
                </div>
              </div>

              {/* IMAGE PREVIEW (COL 5) */}
              <div className="sm:col-span-5 h-[220px] sm:h-[260px] rounded-xl overflow-hidden border border-[#011120]/10 shadow-sm">
                <img
                  src={GROWTH_PILLARS[activePillar].image}
                  alt={GROWTH_PILLARS[activePillar].title}
                  className="w-full h-full object-cover object-center transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* HIGH-CONVERTING CTA BANNER */}
        <div className="relative rounded-2xl theme-bg-dark text-white p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl">
          {/* BACKGROUND DECORATIVE GLOWS */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#ad459e]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#fa9756]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* TEXT CONTENT */}
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#fa9756] font-mono text-[10px] uppercase font-semibold border border-white/10">
                <FiZap className="h-3 w-3" />
                <span>YOUR NEXT STAGE OF DIGITAL GROWTH STARTS HERE</span>
              </div>

              <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                Stop Missing Out on{" "}
                <span className="theme-gradient-accent-text">Growth Opportunities</span>
              </h3>

              <p className="text-white/80 text-xs sm:text-sm max-w-2xl font-normal leading-relaxed">
                Take your marketing to the next level. We offer 30-min free growth consultations with our digital marketing experts. During this session we will help you understand where your current marketing is falling short. We will look at your website and campaign in detail and provide you with tangible opportunities to increase your visibility, attract quality leads and boost your conversion rates.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-white/90">
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="text-[#fa9756] h-3.5 w-3.5 shrink-0" /> Complimentary Growth Consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="text-[#fa9756] h-3.5 w-3.5 shrink-0" /> No Commitment. No Sales Pressure.
                </span>
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="text-[#fa9756] h-3.5 w-3.5 shrink-0" /> Practical Insights & Growth Opportunities
                </span>
              </div>
            </div>

            {/* CALL TO ACTION BUTTON GROUP */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <Link
                href="/contact-us"
                title="Book My Free Growth Audit with Marketing Potter"
                className="theme-gradient-btn py-3.5 px-6 rounded-full font-semibold text-center text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 group"
              >
                <FiPhoneCall className="h-4 w-4" />
                <span>Book My Free Growth Audit</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#services"
                className="py-3.5 px-6 font-semibold text-center text-xs sm:text-sm rounded-full border border-white/20 text-white hover:bg-white hover:text-[#011120] transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Our Growth Solutions</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}