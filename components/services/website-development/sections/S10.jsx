"use client";

import React, { useState } from "react";

const FAQ_ITEMS = [
  {
    id: 1,
    question: "What pages should a professional business website include?",
    answer:
      "A professional business website typically includes a homepage, about page, services page, contact page, and relevant privacy or legal pages. Depending on your business, you may also need individual service pages, testimonials, case studies, project galleries, or a blog. Marketing Potter helps organize these pages around your customers' needs and your business goals.",
  },
  {
    id: 2,
    question:
      "Can a business website help me generate more leads and enquiries?",
    answer:
      "Yes, a well-planned business website can make it easier for potential customers to understand your services and contact you. Clear messaging, prominent calls to action, enquiry forms, trust signals, and intuitive navigation help visitors take the next step. We design business websites around your target audience and the actions you want customers to take.",
  },
  {
    id: 3,
    question: "Can you build a website for my specific type of business?",
    answer:
      "Yes, we tailor business website development to your industry, target audience, and services. Whether you run a consultancy, professional service, local business, clinic, startup, or B2B company, we plan the website structure, content, and features around your business requirements rather than relying on a one-size-fits-all approach.",
  },
  {
    id: 4,
    question:
      "Can you add WhatsApp, contact forms, and appointment booking to my website?",
    answer:
      "Yes, we integrate WhatsApp buttons, click-to-call mobile numbers, business email links, Google Forms, and website contact forms to make it easy for customers to reach your business and submit enquiries. Depending on your requirements, we also add appointment booking, Google Maps, and other relevant integrations to simplify customer communication and lead generation.",
  },
  {
    id: 5,
    question: "Do you provide website content for my business?",
    answer:
      "Yes, we provide website content writing and visual assets for business websites. Our content services include homepage copy, service descriptions, headings, calls to action, and SEO titles and meta descriptions. We also help prepare relevant visual assets, including images and graphics, to present your services clearly, strengthen your brand identity, and create a consistent website experience.",
  },
  {
    id: 6,
    question:
      "Can you create a business website that helps customers find me on Google?",
    answer:
      "We build websites with search visibility in mind by considering page structure, relevant headings, descriptive metadata, internal links, mobile usability, and technical SEO fundamentals. Local businesses may also benefit from a well-maintained Google Business Profile and consistent business information. Rankings depend on several factors, so no website developer can guarantee a specific Google position.",
  },
  {
    id: 7,
    question: "Can I update my business website after it goes live?",
    answer:
      "Yes, we can plan your business website around the level of control you need. Depending on the selected platform and project scope, you may be able to update text, images, service information, blog posts, and other content through a content management system. We clarify available editing features and any training or documentation during project planning.",
  },
  {
    id: 8,
    question: "What information do you need to build my business website?",
    answer:
      "To plan your website, we typically need to understand your business, services, target audience, goals, brand identity, and preferred features. Existing logos, photographs, service details, contact information, testimonials, and examples of websites you like can also help. If some materials are not ready, we can identify what needs to be prepared during the discovery stage.",
  },
];

export default function S10({ faqs = FAQ_ITEMS }) {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Split FAQs into two balanced columns for desktop view
  const midIndex = Math.ceil(faqs.length / 2);
  const leftColFaqs = faqs.slice(0, midIndex);
  const rightColFaqs = faqs.slice(midIndex);

  const renderFaqItem = (faq) => {
    const isOpen = openId === faq.id;

    return (
      <div
        key={faq.id}
        className="border-b border-white/15 py-5 sm:py-6 transition-colors"
      >
        <button
          onClick={() => toggleFAQ(faq.id)}
          className="w-full flex items-center justify-between text-left gap-4 group focus:outline-none"
          aria-expanded={isOpen}
        >
          <h3 className="text-base sm:text-lg lg:text-xl font-medium text-[var(--text-light)] group-hover:text-[var(--color-secondary)] transition-colors leading-snug text-left">
            {faq.question}
          </h3>
          <span
            className={`text-2xl font-light text-[var(--text-light)]/80 transition-transform duration-300 shrink-0 ${
              isOpen
                ? "rotate-45 text-[var(--color-secondary)]"
                : "rotate-0 text-[var(--text-light)]/60"
            }`}
          >
            +
          </span>
        </button>

        {/* Animated Accordion Content */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen
              ? "grid-rows-[1fr] opacity-100 pt-3"
              : "grid-rows-[0fr] opacity-0 pt-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="text-sm sm:text-base text-[var(--text-light)]/70 font-normal leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="w-full bg-[var(--bg-dark)] font-inter-tight text-[var(--text-light)] py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 overflow-hidden relative">
      {/* Background Radial Accent Glow */}
      <div className="absolute inset-0 theme-hero-radial pointer-events-none" />

      <div className="mx-auto w-full max-w-[1340px] relative z-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-widest font-semibold text-[var(--color-secondary)] block mb-3">
            FAQS
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tight text-[var(--text-light)] leading-[1.1]">
            Frequently asked{" "}
            <em className="font-instrument-serif italic font-normal text-[var(--color-secondary)]">
              questions
            </em>
          </h2>
        </div>

        {/* 2-Column Responsive FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 items-start">
          <div className="flex flex-col">{leftColFaqs.map(renderFaqItem)}</div>
          <div className="flex flex-col">{rightColFaqs.map(renderFaqItem)}</div>
        </div>
      </div>
    </section>
  );
}
