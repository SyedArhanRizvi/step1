"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiClock, FiBookOpen } from "react-icons/fi";

export default function S4() {
  const [blogs] = useState([
    {
      id: "blog-1",
      category: "AI & RAG ARCHITECTURE",
      readTime: "6 MIN READ",
      titlePrefix: "Solving enterprise ",
      titleItalic: "vector latency & drift",
      subheading:
        "Why standard vector databases fail at scale and how hybrid dense-sparse retrieval bridges the gap.",
      description:
        "An in-depth technical analysis on optimizing high-throughput RAG pipelines. Learn how our engineers implement Cohere re-ranking models and BM25 hybrid search to bring vector search latencies under 180ms.",
      href: "/ai-solutions/rag-development",
      bgColor: "theme-bg-dark", // Uses #011120
      textColor: "text-white",
      accentColor: "theme-text-secondary", // Uses #fa9756
      descColor: "theme-text-muted2",
      borderColor: "border-white/10",
      img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      author: "Arhan Sabzwari",
      role: "Lead Systems Architect",
      reverse: false, // Text Left, Image Right
    },
    {
      id: "blog-2",
      category: "ENGINEERING STANDARDS",
      readTime: "4 MIN READ",
      titlePrefix: "Zero-hallucination ",
      titleItalic: "guardrails in production",
      subheading:
        "Building deterministic fallback mechanisms and strict citation loops for enterprise LLM agents.",
      description:
        "How we approach data security: access controls, careful handling of your documents, validation checks and human review where the workflow needs it.",
      href: "/ai-solutions/rag-development",
      bgColor: "bg-[#010c17]", // Slightly offset dark shade
      textColor: "text-white",
      accentColor: "theme-text-secondary", // Uses #fa9756
      descColor: "theme-text-muted2",
      borderColor: "border-white/10",
      img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
      author: "Engineering Team",
      role: "Marketing Potter",
      reverse: true, // Image Left, Text Right
    },
  ]);

  return (
    <section className="w-full flex flex-col font-inter-tight border-t border-[#011120]/20 overflow-hidden">
      {/* BLOG FEATURE CARDS */}
      <div className="w-full flex flex-col">
        {blogs.map((blog) => (
          <article
            key={blog.id}
            className={`w-full flex flex-col lg:flex-row ${
              blog.reverse ? "lg:flex-row-reverse" : ""
            } ${blog.bgColor} transition-colors duration-500`}
          >
            {/* CONTENT SIDE */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-20 lg:py-24 relative z-10">
              <div className="flex flex-col gap-8 max-w-xl">
                
                {/* CATEGORY & METADATA BAR */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={`font-semibold tracking-[0.2em] uppercase ${blog.accentColor}`}>
                      {blog.category}
                    </span>
                    <span className="flex items-center gap-1.5 opacity-60 text-white">
                      <FiClock className="w-3.5 h-3.5 theme-text-secondary" />
                      {blog.readTime}
                    </span>
                  </div>
                  <div className={`w-full border-b ${blog.borderColor}`} />
                </div>

                {/* MAIN EDITORIAL HEADING */}
                <h3 className={`text-3xl sm:text-5xl lg:text-6xl font-light leading-[1.08] tracking-tight ${blog.textColor}`}>
                  {blog.titlePrefix}
                  <em className="font-instrument-serif font-normal italic theme-gradient-text">
                    {blog.titleItalic}
                  </em>
                </h3>

                {/* SUBHEADING HIGHLIGHT */}
                <p className="text-lg sm:text-xl font-normal leading-snug text-white/90 font-light">
                  {blog.subheading}
                </p>

                {/* DESCRIPTION PARAGRAPH */}
                <p className={`text-xs sm:text-sm leading-relaxed font-light ${blog.descColor}`}>
                  {blog.description}
                </p>

                {/* AUTHOR CREDENTIAL BADGE */}
                <div className="pt-2 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#ad459e]/20 border border-[#ad459e]/40 flex items-center justify-center text-xs font-mono font-bold theme-text-secondary">
                    {blog.author.charAt(0)}
                  </div>
                  <div className="flex flex-col text-xs font-mono">
                    <span className="text-white font-medium">{blog.author}</span>
                    <span className="text-white/50">{blog.role}</span>
                  </div>
                </div>

              </div>

              {/* ACTION BUTTON */}
              <div className="pt-10 sm:pt-14">
                <Link
                  href={blog.href}
                  className="theme-gradient-btn inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 hover:scale-[1.02] shadow-xl group"
                >
                  <span>Read Technical Paper</span>
                  <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* IMAGE SIDE WITH INTERACTIVE VISUAL OVERLAY */}
            <div className="w-full lg:w-1/2 min-h-[380px] sm:min-h-[480px] lg:min-h-[680px] relative overflow-hidden group">
              <img loading="lazy" decoding="async"
                src={blog.img}
                alt={`${blog.titlePrefix} - AI insights from Marketing Potter`} title={blog.titlePrefix}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-100"
              />
              
              {/* GRADIENT OVERLAY FOR BETTER CONTRAST */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/90 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />

              {/* CORNER FLOATING BADGE */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#011120]/80 backdrop-blur-md border border-white/10 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span className="text-xs font-mono theme-text-secondary">
                  // {blog.category}
                </span>
                <span className="text-xs font-mono text-white/70">
                  Marketing Potter LABS
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}