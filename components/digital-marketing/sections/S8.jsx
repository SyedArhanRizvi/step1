"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { FiPlus, FiMinus, FiHelpCircle, FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

const FAQS = [
  {
    id: "faq-01",
    category: "Agency Role",
    question: "What does a digital marketing agency in Delhi NCR actually do?",
    answer:
      "A digital marketing agency in Delhi NCR helps businesses grow online visibility and revenue through services like SEO, web development, content, and lead generation. At Marketing Potter, we focus on SEO, Google Ads and Meta Ads supported by landing pages and tracking, because traffic only matters when it turns into enquiries.",
  },
  {
    id: "faq-02",
    category: "Organic vs Paid",
    question: "How is SEO different from paid advertising?",
    answer:
      "SEO builds organic visibility that compounds over time - you rank for searches without paying per click. Paid ads deliver instant traffic but stop the moment you stop paying. Most businesses need both, but SEO typically offers stronger long-term ROI since the traffic keeps coming without ongoing ad spend.",
  },
  {
    id: "faq-03",
    category: "Web & Technical SEO",
    question: "Why does website development matter for SEO?",
    answer:
      "Search engines rank websites based on speed, structure, and user experience, not just content. A poorly built website can undo good SEO work through slow load times or bad mobile experience. That's why we treat SEO and web development as one connected process, not two separate services.",
  },
  {
    id: "faq-04",
    category: "Timeline & Expectations",
    question: "How long does SEO take to show results?",
    answer:
      "SEO is a medium-to-long-term strategy. Most businesses start seeing meaningful ranking movement within 3 to 6 months, with stronger compounding results after 6 to 12 months. Timelines vary based on competition, current site health, and content quality, so be cautious of anyone promising rankings in weeks.",
  },
  {
    id: "faq-05",
    category: "Conversion & Leads",
    question: "Do you build websites for lead generation, not just design?",
    answer:
      "Yes, every website we build is structured around lead generation, not just visual appeal. That means clear calls-to-action, fast load times, and conversion-focused layouts, so traffic from SEO or ads actually turns into inquiries and sales, not just page views.",
  },
  {
    id: "faq-06",
    category: "Creative Services",
    question: "What's included in your creative services?",
    answer:
      "Our creative services support SEO and lead generation rather than functioning as a standalone offering. This includes content design, visual assets, and brand-aligned creative built to strengthen conversion rates and reinforce the messaging across your website and campaigns.",
  },
  {
    id: "faq-07",
    category: "Local SEO",
    question: "Can small or local businesses benefit from SEO?",
    answer:
      "Yes, local SEO helps businesses in Delhi, Gurugram, Noida, and Ghaziabad show up when nearby customers search for their services. It's often more cost-effective than broad paid campaigns since it targets people already looking to buy, not just browsing.",
  },
  {
    id: "faq-08",
    category: "Performance Metrics",
    question: "How do you measure the success of a digital marketing campaign?",
    answer:
      "We track it through measurable outcomes: organic traffic growth, keyword rankings, lead volume, and conversion rate - not vanity metrics like impressions alone. Every SEO and web development engagement is tied back to actual business impact you can see in your numbers.",
  },
];

function FaqItem({ faq, isOpen, onToggle }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (isOpen) {
      gsap.to(el, {
        height: "auto",
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  return (
    <div
      className={`rounded-xl border transition-all duration-300 overflow-hidden bg-white/80 backdrop-blur-md ${
        isOpen
          ? "border-[#ad459e]/30 shadow-xs ring-1 ring-[#ad459e]/15"
          : "border-[#011120]/10 hover:border-[#011120]/20 shadow-2xs"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3.5 group focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="space-y-0.5 min-w-0 pr-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fa9756] block">
            {faq.category}
          </span>
          <h3 className="text-sm sm:text-base font-bold text-[#011120] group-hover:text-[#ad459e] transition-colors leading-snug">
            {faq.question}
          </h3>
        </div>

        <div
          className={`p-1.5 rounded-full shrink-0 transition-colors duration-300 ${
            isOpen
              ? "bg-[#011120] text-white"
              : "bg-[#011120]/5 text-[#011120] group-hover:bg-[#011120] group-hover:text-white"
          }`}
        >
          {isOpen ? (
            <FiMinus className="h-3.5 w-3.5" />
          ) : (
            <FiPlus className="h-3.5 w-3.5" />
          )}
        </div>
      </button>

      <div ref={contentRef} className="h-0 opacity-0 overflow-hidden">
        <div className="px-4 sm:px-5 pb-4 pt-0 border-t border-[#011120]/10">
          <p className="text-xs sm:text-sm text-[#495464] font-normal leading-relaxed pt-3">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function S8({
  faqs = FAQS,
  para = "Everything you need to know about our growth architecture, SEO foundations, and conversion strategy.",
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F7F9F2] text-[#011120] relative w-full overflow-hidden py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 font-inter-tight border-b border-[#011120]/10">
      <div className="relative z-10 mx-auto w-full max-w-[1400px] space-y-10 sm:space-y-12">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#011120]/10 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 border border-[#011120]/10 bg-white/80 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#fa9756] shadow-2xs">
              <FiHelpCircle className="h-3.5 w-3.5 text-[#ad459e]" />
              Got Questions?
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight text-[#011120] leading-tight">
              Frequently Asked{" "}
              <span className="font-instrument-serif italic font-normal theme-gradient-text">
                Questions
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm lg:text-base text-[#495464] max-w-md font-normal leading-relaxed">
            {para}
          </p>
        </div>

        {/* FAQ GRID (2 COLUMNS) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.id}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => toggleFaq(index)}
            />
          ))}
        </div>

        {/* BOTTOM SUPPORT BANNER */}
        <div className="p-5 sm:p-7 rounded-2xl bg-white/80 backdrop-blur-md border border-[#011120]/10 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-[#011120]">
              Have a specific question not listed here?
            </h4>
            <p className="text-xs sm:text-sm text-[#495464] font-normal">
              Our growth strategists are available to review your current setup.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="px-5 py-3 rounded-full theme-gradient-btn text-white text-xs font-bold font-mono tracking-wider uppercase inline-flex items-center gap-2 transition-all duration-300 shrink-0 shadow-md group"
          >
            <span>Ask A Strategist</span>
            <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}