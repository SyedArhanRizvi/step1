"use client";

import React from "react";
import Link from "next/link";
import blogsData from "@/blogs-json/single-blogs";

export default function S2({
  categoryTag = "TRENDING",
  mainTitle = "AI-Powered",
  italicTitle = "Creative",
}) {
  // Extract articles dynamically from imported JSON data
  const articles = Array.isArray(blogsData) ? blogsData : [];
  const featuredBlog = articles[0] || null;
  const gridBlogs = articles.slice(1, 5);

  if (!featuredBlog) {
    return null;
  }

  // Format featured blog data mapping to UI expectations
  const featuredArticle = {
    id: featuredBlog.id || featuredBlog.slug,
    image: featuredBlog.highlightImage || featuredBlog.image || "",
    titlePrefix: featuredBlog.shortTitle || featuredBlog.longTitle || "",
    titleItalic: "",
    excerpt: featuredBlog.highlight || featuredBlog.metaDescription || "",
    author: {
      name: featuredBlog.author || "Editorial Team",
      role: featuredBlog.category || "Contributor",
      avatar:
        featuredBlog.authorAvatar ||
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    },
    slug: featuredBlog.slug ? `/${featuredBlog.slug}` : "#",
  };

  // Format grid articles
  const gridArticles = gridBlogs.map((blog, idx) => ({
    id: blog.id || blog.slug || `grid-${idx}`,
    image: blog.highlightImage || blog.image || "",
    title: blog.shortTitle || blog.longTitle || "",
    excerpt: blog.highlight || blog.metaDescription || "",
    slug: blog.slug ? `/${blog.slug}` : "#",
  }));

  return (
    <section className="w-full background-color text-white font-inter-tight py-16 sm:py-20 lg:py-24 px-5 sm:px-10 lg:px-16 relative">
      <div className="mx-auto w-full max-w-[1366px] space-y-12 lg:space-y-16">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.25em] text-white/60 uppercase">
            {categoryTag}
          </span>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-normal text-white tracking-tight leading-none">
            {mainTitle}{" "}
            <em className="font-instrument-serif italic font-normal text-white">
              {italicTitle}
            </em>
          </h2>
        </div>

        {/* MAIN ASYMMETRIC GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* LEFT FEATURED ARTICLE (5/12 Columns on Large Screens) */}
          <article className="lg:col-span-5 group flex flex-col space-y-5">
            {/* Image Container */}
            <Link
              href={featuredArticle.slug}
              className="block overflow-hidden rounded-2xl relative w-full aspect-[16/10] bg-white/5 border border-white/10"
            >
              <img loading="lazy" decoding="async"
                src={featuredArticle.image}
                alt={`${featuredArticle.titlePrefix || "Featured AI article"} — Marketing Potter blog`} title={featuredArticle.titlePrefix || "Featured article"}
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </Link>

            {/* Featured Article Details */}
            <div className="flex flex-col space-y-3.5 px-1">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-[1.2] tracking-tight group-hover:text-white/80 transition-colors">
                <Link href={featuredArticle.slug}>
                  {featuredArticle.titlePrefix}
                  {featuredArticle.titleItalic && (
                    <em className="font-instrument-serif italic font-normal text-white">
                      {" "}{featuredArticle.titleItalic}
                    </em>
                  )}
                </Link>
              </h3>

              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-normal line-clamp-3">
                {featuredArticle.excerpt}
              </p>

              {featuredArticle.author && (
                <div className="flex items-center gap-3 pt-3">
                  <img loading="lazy" decoding="async"
                    src={featuredArticle.author.avatar}
                    alt={`${featuredArticle.author.name}, Marketing Potter blog author`} title={featuredArticle.author.name}
                    className="w-9 h-9 rounded-full object-cover border border-white/20"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">
                      {featuredArticle.author.name}
                    </span>
                    <span className="text-[11px] text-white/60">
                      {featuredArticle.author.role}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* RIGHT 2x2 GRID ARTICLES (7/12 Columns on Large Screens) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {gridArticles.map((article) => (
              <article key={article.id} className="group flex flex-col space-y-4">
                {/* Small Card Image */}
                <Link
                  href={article.slug}
                  className="block overflow-hidden rounded-2xl relative w-full aspect-[16/10] bg-white/5 border border-white/10"
                >
                  <img loading="lazy" decoding="async"
                    src={article.image}
                    alt={`${article.title} — digital marketing article by Marketing Potter`} title={article.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </Link>

                {/* Small Card Content */}
                <div className="flex flex-col space-y-2 px-1">
                  <h4 className="text-base sm:text-lg font-normal text-white leading-snug tracking-tight group-hover:text-white/80 transition-colors">
                    <Link href={article.slug}>{article.title}</Link>
                  </h4>

                  <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-normal line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}