"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiChevronDown, FiHelpCircle, FiArrowUpRight } from "react-icons/fi";

const DEFAULT_FAQS = [
  {
    id: "faq-1",
    question: "Why build custom software over off-the-shelf SaaS?",
    answer:
      "Off-the-shelf SaaS forces your operational workflows to adapt to rigid software limitations and charges recurring monthly per-seat licensing fees. Custom software is 100% tailored to your business operations, scales without per-user penalties, and gives you total ownership of your source code.",
    category: "Architecture & ROI",
  },
  {
    id: "faq-2",
    question: "Who owns the source code and intellectual property?",
    answer:
      "You do. Upon project completion and final sign-off, 100% of the proprietary source code, database architectures, and intellectual property rights are fully transferred to your company with zero ongoing royalty fees.",
    category: "Ownership & Security",
  },
  {
    id: "faq-3",
    question: "How long does a typical software project take?",
    answer:
      "Timelines vary depending on system scope. Modular MVPs and automated workflow engines typically launch in 6 to 10 weeks. Comprehensive ERP and CRM platforms generally take 3 to 6 months across phased agile sprints with continuous delivery.",
    category: "Timelines & Delivery",
  },
  {
    id: "faq-4",
    question: "Can custom software integrate with legacy systems?",
    answer:
      "Yes. We specialize in building secure API adapters, middleware, and database pipelines that seamlessly connect your new custom software with existing platforms such as SAP, Salesforce, QuickBooks, or proprietary legacy databases.",
    category: "Integrations",
  },
  {
    id: "faq-5",
    question: "What post-launch support and SLAs do you offer?",
    answer:
      "We provide comprehensive post-deployment support, including 24/7 server monitoring, performance optimization, security updates, and dedicated technical SLAs ensuring 99.9% system uptime and rapid incident response.",
    category: "Support & SLA",
  },
  {
    id: "faq-6",
    question: "How do you handle data security and compliance?",
    answer:
      "We implement enterprise-grade encryption (AES-256), strict role-based access control (RBAC), and automated vulnerability auditing to ensure full compliance with global standards like GDPR and SOC 2.",
    category: "Security & Compliance",
  },
];

export default function S7({ faqs = DEFAULT_FAQS, title, subtitle }) {
  const [openIndex, setOpenIndex] = useState(null);

  const activeFaqs = faqs && faqs.length > 0 ? faqs : DEFAULT_FAQS;

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full background-color2 normal-text font-inter-tight pb-20 lg:pb-32 overflow-hidden border-b border-[#0a211f]/10">
      
      {/* AMBIENT GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] lg:w-[900px] h-[600px] lg:h-[900px] bg-gradient-to-tr from-[#d8ff85]/15 via-[#EEE2CA]/30 to-transparent blur-[160px] rounded-[14px] pointer-events-none -z-0" />

      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-16 relative z-10 space-y-12 sm:space-y-16">
        
        {/* HEADER SECTION */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0a211f]/5 border border-[#0a211f]/10 text-[#0a211f] font-mono text-xs font-bold rounded-[14px]">
            <FiHelpCircle className="w-3.5 h-3.5" />
            <span>GOT QUESTIONS? WE HAVE ANSWERS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#0a211f] leading-[1.08]">
            {title || "Frequently Asked "}{" "}
            <em className="font-instrument-serif italic font-normal text-[#184d43]">
              Questions
            </em>
          </h2>

          <p className="text-sm sm:text-base text-[#0a211f]/80 font-medium max-w-2xl mx-auto">
            {subtitle ||
              "Everything you need to know about our custom software engineering, code ownership, development timelines, and integration capabilities."}
          </p>
        </div>

        {/* 2-COLUMN FAQ GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {activeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.id || idx}
                className={`bg-white border transition-all duration-300 rounded-[14px] overflow-hidden shadow-sm ${
                  isOpen
                    ? "border-[#0a211f] ring-1 ring-[#0a211f]"
                    : "border-[#0a211f]/15 hover:border-[#0a211f]/40"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 font-semibold text-[#0a211f] focus:outline-none"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono text-xs font-extrabold text-[#184d43] bg-[#EEE2CA]/60 px-2.5 py-1 rounded-[14px] shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#0a211f] leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`p-2 rounded-[14px] shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "bg-[#0a211f] text-white rotate-180"
                        : "bg-[#0a211f]/5 text-[#0a211f]"
                    }`}
                  >
                    <FiChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-[#0a211f]/85 font-medium leading-relaxed border-t border-[#0a211f]/10 space-y-3">
                    <p>{faq.answer}</p>
                    {faq.category && (
                      <div className="pt-2">
                        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#184d43] bg-[#d8ff85]/30 px-3 py-1 rounded-[14px]">
                          Category: {faq.category}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* BOTTOM CTA BANNER */}
        <div className="bg-[#0a211f] text-white p-8 sm:p-10 rounded-[14px] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#0a211f]">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">Have a specific custom requirement?</h3>
            <p className="text-xs sm:text-sm text-white/80 font-medium">
              Our engineering team is ready to evaluate your architectural blueprint.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="highlight-button-styling inline-flex items-center gap-2 font-bold py-3.5 px-6 text-xs uppercase tracking-wider rounded-[14px] shrink-0"
          >
            <span>Ask Our Engineers</span>
            <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}