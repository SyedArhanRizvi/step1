"use client";

import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const DUMMY_ARTICLES = [
  {
    id: 1,
    title: "10 Essential Web Design Trends Shaping High-Converting Websites",
    description:
      "Explore modern UI/UX practices, micro-animations, and layout strategies that boost user engagement and modern brand perception.",
    author: "Arhan Sabzwari",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    tags: ["#WebDesign", "#UIUX"],
    slug: "#",
  },
  {
    id: 2,
    title: "How Design Systems Accelerate Web Development & Consistency",
    description:
      "A comprehensive guide on building scalable UI component libraries and maintainable design systems for growing modern businesses.",
    author: "Design Team",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
    tags: ["#DesignSystem", "#Frontend"],
    slug: "#",
  },
  {
    id: 3,
    title: "Optimizing Landing Page Architecture for Maximum Conversion",
    description:
      "Learn how strategic visual hierarchy, seamless performance, and interactive elements drive higher conversion rates.",
    author: "Tech Team",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    tags: ["#Conversion", "#Strategy"],
    slug: "#",
  },
];

export default function S8({ articles = DUMMY_ARTICLES }) {
  return (
    <section className="w-full background-color2 font-inter-tight text-[#091e1c] py-16 sm:py-20 lg:py-24 px-5 sm:px-10 lg:px-14">
      <div className="mx-auto w-full mp-container">
    {/* Section Header */}
<div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
  <span className="text-xs uppercase tracking-widest font-semibold text-[#0a211f]/70 block mb-3">
    Insights for Better Websites
  </span>

  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#091e1c] leading-[1.15]">
    Want a better website? Start with{" "}
    <em className="font-instrument-serif italic font-normal text-[#0a211f]">
      smarter digital insights.
    </em>
  </h2>

  <p className="text-base sm:text-lg text-[#0a211f]/70 leading-relaxed mt-5 max-w-2xl mx-auto">
    Explore practical guides on website design, user experience, web
    performance, and SEO to discover what works, avoid common mistakes,
    and make smarter decisions for your business online.
  </p>
</div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col items-start cursor-pointer transition-all"
            >
              {/* Card Image Wrapper */}
              <div className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden border border-[#0a211f]/10 shadow-xs mb-5 bg-white">
                <img loading="lazy" decoding="async"
                  src={article.image}
                  alt={`${article.title} - website development insights by Marketing Potter`} title={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-2 text-xs text-[#0a211f]/60 mb-2.5 font-medium">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>

              {/* Article Title */}
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#091e1c] group-hover:text-[#0a211f] transition-colors mb-2 leading-snug flex items-baseline gap-1">
                <span>{article.title}</span>
                <FiArrowUpRight className="inline-block h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#0a211f] shrink-0" />
              </h3>

              {/* Article Subtext */}
              <p className="text-sm text-[#0a211f]/70 font-normal leading-relaxed line-clamp-3 mb-4">
                {article.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {article.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-block bg-white border border-[#0a211f]/10 text-[#0a211f]/80 text-[11px] font-semibold px-2.5 py-1 rounded-[14px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}