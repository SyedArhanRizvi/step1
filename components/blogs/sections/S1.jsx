"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import blogsData from "@/blogs-json/single-blogs";

export default function S1({
  categoryTag = "OUR BLOG",
  mainTitle = "Creative",
  italicTitle = "Performance",
  description = "Creative ideas, practical tips and insider info-our blog helps your team get great design and AI solutions done at scale.",
}) {
  // Target slugs requested
  const targetSlugs = [
    "real-butchers-of-the-market-organic-enquiries",
    "boost-your-business-reach",
  ];

  // Filter imported blogs to ONLY include the 2 matching target slugs
  const filteredBlogs = (Array.isArray(blogsData) ? blogsData : []).filter(
    (blog) => targetSlugs.includes(blog.slug)
  );

  // Map filtered JSON schema to component's expected render structure
  const formattedBlogs = filteredBlogs.map((blog, idx) => ({
    id: blog.id || blog.slug || `blog-${idx}`,
    category: blog.category || "INSIGHTS",
    readTime: blog.readTime ? `${blog.readTime} min read` : "5 min read",
    titlePrefix: blog.shortTitle || blog.longTitle || "",
    titleItalic: "",
    excerpt: blog.highlight || blog.metaDescription || "",
    tags: Array.isArray(blog.tags) ? blog.tags.slice(0, 3) : [],
    image: blog.highlightImage || blog.image || "",
    slug: blog.slug ? `/${blog.slug}` : "#",
    author: blog.author
      ? {
          name: blog.author,
          role: blog.category || "Contributor",
          avatar:
            blog.authorAvatar ||
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
        }
      : null,
    brandLogoText: blog.brandLogoText || null,
  }));

  return (
    <section className="w-full background-color2 normal-text font-inter-tight py-16 sm:py-20 lg:py-24 px-5 sm:px-10 lg:px-16 relative">
      <div className="mx-auto w-full max-w-[1366px] space-y-12 lg:space-y-16">
        
        {/* HERO SECTION HEADER */}
        <div className="flex flex-col items-center text-center space-y-3 max-w-2xl mx-auto">
          {/* Top Tag */}
          <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.25em] text-[#0a211f]/60 uppercase">
            {categoryTag}
          </span>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal text-[#0a211f] tracking-tight leading-none">
            {mainTitle}{" "}
            <em className="font-instrument-serif italic font-normal">
              {italicTitle}
            </em>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-[#0a211f]/70 text-sm sm:text-base leading-relaxed font-normal pt-1 max-w-lg">
            {description}
          </p>
        </div>

        {/* BLOG GRID (RENDERS EXACTLY 2 BLOGS) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
          {formattedBlogs.map((blog) => (
            <article key={blog.id} className="group flex flex-col space-y-5">
              
              {/* IMAGE CONTAINER */}
              <Link href={blog.slug} className="block overflow-hidden rounded-2xl relative w-full aspect-[16/10] bg-[#0a211f]/5">
                <img loading="lazy" decoding="async"
                  src={blog.image}
                  alt={`${blog.titlePrefix || "Digital marketing insights"} — Marketing Potter blog`} title={blog.titlePrefix || "Marketing Potter blog"}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
                
                {/* Optional Overlay Brand Logo Badge */}
                {blog.brandLogoText && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
                    <span className="text-white text-3xl sm:text-5xl font-bold tracking-tight drop-shadow-md">
                      {blog.brandLogoText}
                    </span>
                  </div>
                )}
              </Link>

              {/* CARD CONTENT */}
              <div className="flex flex-col space-y-3 px-1">
                
                {/* Meta Tag Line */}
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-wider text-[#0a211f]/60 uppercase">
                  <span>{blog.category}</span>
                  <span>•</span>
                  <span>{blog.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#0a211f] leading-[1.2] tracking-tight group-hover:opacity-80 transition-opacity">
                  <Link href={blog.slug}>
                    {blog.titlePrefix}
                    {blog.titleItalic && (
                      <em className="font-instrument-serif italic font-normal">
                        {" "}{blog.titleItalic}
                      </em>
                    )}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-[#0a211f]/75 text-sm sm:text-base leading-relaxed font-normal line-clamp-3">
                  {blog.excerpt}
                </p>

                {/* Tags if present */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="pt-1 flex flex-wrap gap-2">
                    {blog.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-1 rounded bg-[#EEE2CA]/60 text-[#0a211f] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Author Block if present */}
                {blog.author && (
                  <div className="flex items-center gap-3 pt-3">
                    <img loading="lazy" decoding="async"
                      src={blog.author.avatar}
                      alt={`${blog.author.name}, Marketing Potter blog author`} title={blog.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#0a211f]/10"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#0a211f]">
                        {blog.author.name}
                      </span>
                      <span className="text-[11px] text-[#0a211f]/60">
                        {blog.author.role}
                      </span>
                    </div>
                  </div>
                )}

                {/* Optional Footer Brand Text */}
                {blog.brandLogoText && !blog.author && (
                  <div className="pt-4 text-lg font-bold text-[#0a211f] tracking-tight">
                    {blog.brandLogoText}
                  </div>
                )}

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}