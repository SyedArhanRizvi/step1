"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSliders,
  FiLayers,
  FiSearch,
  FiChevronDown,
  FiX,
  FiClock,
  FiArrowUpRight,
  FiCheck,
  FiLoader,
} from "react-icons/fi";

import blogsData from "@/blogs-json/single-blogs";

// DEFAULT CATEGORIES
const DEFAULT_CATEGORIES = [
  { id: "all", label: "All Categories" },
  { id: "social-media", label: "Social Media Creative" },
  { id: "video-production", label: "Video Production" },
  { id: "brand-identity", label: "Brand Identity" },
  { id: "ad-creative", label: "Ad Creative" },
  { id: "website-design", label: "Website Design" },
  { id: "ai-powered-creative", label: "AI-Powered Creative" },
  { id: "marketing-strategy", label: "Marketing Strategy" },
  { id: "illustration-design", label: "Illustration Design" },
  { id: "presentation-design", label: "Presentation Design" },
  { id: "ebook-digital-reports", label: "eBook & Digital Reports" },
  { id: "motion-design", label: "Motion Design" },
  { id: "print-design", label: "Print Design" },
  { id: "immersive-experiences", label: "Immersive Experiences" },
  { id: "packaging-merch", label: "Packaging & Merch Design" },
  { id: "ai-strategy", label: "AI Strategy Consulting" },
  { id: "email-design", label: "Email Design" },
  { id: "copywriting", label: "Copywriting Services" },
  { id: "campaign-creative", label: "Campaign Creative Strategy" },
  { id: "concept-creation", label: "Concept Creation" },
];

const DEFAULT_SUB_CATEGORIES = [
  { id: "sub-all", label: "All Sub-categories" },
  { id: "case-studies", label: "Case Studies" },
  { id: "design-ops", label: "Design Ops" },
  { id: "tutorials", label: "Tutorials & Guides" },
  { id: "industry-reports", label: "Industry Reports" },
];

// Helper to convert category strings into URL/ID-safe tags
const slugify = (text) =>
  text
    ? text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w\-]+/g, "")
        .replace(/\-\-+/g, "-")
    : "";

export default function S3({
  categories = DEFAULT_CATEGORIES,
  subCategories = DEFAULT_SUB_CATEGORIES,
  initialActiveCategory = "all",
  onSearchChange,
  onCategoryChange,
  onSubCategoryChange,
  onSortChange,
}) {
  // Excluded Slugs
  const excludedSlugs = [
    "best-website-development-agency-in-delhi-ncr",
    "best-digital-marketing-agency-in-delhi-ncr",
    "best-ai-solutions-agency-in-delhi-ncr",
    "best-mobile-app-development-agency-in-delhi-ncr",
    "best-custom-software-development-agency-in-delhi-ncr",
    "real-butchers-of-the-market-organic-enquiries",
    "boost-your-business-reach",
  ];

  // Process & Format Imported Blogs
  const blogs = useMemo(() => {
    const rawBlogs = Array.isArray(blogsData) ? blogsData : [];

    return rawBlogs
      .filter((blog) => !excludedSlugs.includes(blog.slug))
      .map((blog, idx) => ({
        id: blog.id || blog.slug || `blog-${idx}`,
        category: blog.category || "INSIGHTS",
        categoryTag: blog.categoryTag || slugify(blog.category || "insights"),
        readTime: blog.readTime ? `${blog.readTime} min read` : "5 min read",
        title: blog.longTitle || blog.shortTitle || blog.title || "",
        excerpt: blog.highlight || blog.metaDescription || blog.excerpt || "",
        image:
          blog.highlightImage ||
          blog.image ||
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000",
        slug: blog.slug ? `/${blog.slug}` : "#",
        brandLogoText: blog.brandLogoText || null,
        date: blog.date || null,
      }));
  }, []);

  const [activeCategory, setActiveCategory] = useState(initialActiveCategory);
  const [activeSubCategory, setActiveSubCategory] = useState("sub-all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSort, setSelectedSort] = useState("Latest");

  // Load More pagination state (12 initially)
  const [visibleCount, setVisibleCount] = useState(12);
  const [isLoading, setIsLoading] = useState(false);

  // Active drawer toggle state: "category" | "sub-category" | null
  const [activeDrawer, setActiveDrawer] = useState(null);

  // Filter & Sort Logic
  const filteredBlogs = useMemo(() => {
    let result = blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "all" ||
        blog.categoryTag === activeCategory ||
        slugify(blog.category) === activeCategory;

      const matchesSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (selectedSort === "Oldest") {
      result = [...result].reverse();
    }

    return result;
  }, [blogs, activeCategory, searchQuery, selectedSort]);

  const displayedBlogs = filteredBlogs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredBlogs.length;

  const handleCategorySelect = (id) => {
    setActiveCategory(id);
    setVisibleCount(12);
    if (onCategoryChange) onCategoryChange(id);
  };

  const handleSubCategorySelect = (id) => {
    setActiveSubCategory(id);
    setVisibleCount(12);
    if (onSubCategoryChange) onSubCategoryChange(id);
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    setVisibleCount(12);
    if (onSearchChange) onSearchChange(val);
  };

  const handleSort = (e) => {
    const val = e.target.value;
    setSelectedSort(val);
    if (onSortChange) onSortChange(val);
  };

  const toggleDrawer = (type) => {
    setActiveDrawer((prev) => (prev === type ? null : type));
  };

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 12);
      setIsLoading(false);
    }, 600);
  };

  const currentItems =
    activeDrawer === "category"
      ? categories
      : activeDrawer === "sub-category"
      ? subCategories
      : [];

  return (
    <section className="w-full bg-[#f9f9f6] text-[#0a211f] font-inter-tight py-12 sm:py-16 lg:py-20 px-5 sm:px-10 lg:px-16 relative">
      <div className="mx-auto w-full max-w-[1366px] space-y-8 lg:space-y-10">
        
        {/* TOP TOOLBAR & CONTROLS */}
        <div className="flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* FILTER TRIGGERS (LEFT) */}
            <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
              
              {/* Category Button */}
              <button
                onClick={() => toggleDrawer("category")}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all duration-200 ${
                  activeDrawer === "category"
                    ? "bg-[#0a211f] text-white border-[#0a211f]"
                    : "bg-white/80 text-[#0a211f] border-[#0a211f]/20 hover:border-[#0a211f]/60"
                }`}
              >
                <FiSliders className="w-4 h-4" />
                <span>Category</span>
                <motion.div
                  animate={{ rotate: activeDrawer === "category" ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              {/* Sub-category Button */}
              <button
                onClick={() => toggleDrawer("sub-category")}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all duration-200 ${
                  activeDrawer === "sub-category"
                    ? "bg-[#0a211f] text-white border-[#0a211f]"
                    : "bg-white/80 text-[#0a211f] border-[#0a211f]/20 hover:border-[#0a211f]/60"
                }`}
              >
                <FiLayers className="w-4 h-4" />
                <span>Sub-category</span>
                <motion.div
                  animate={{ rotate: activeDrawer === "sub-category" ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              {/* Active Filter Counter Tag */}
              {(activeCategory !== "all" || activeSubCategory !== "sub-all") && (
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setActiveSubCategory("sub-all");
                    setVisibleCount(12);
                  }}
                  className="hidden sm:flex items-center gap-1.5 text-xs text-[#0a211f]/60 hover:text-[#0a211f] transition-colors"
                >
                  <FiX className="w-3.5 h-3.5" />
                  Reset filters
                </button>
              )}
            </div>

            {/* SEARCH INPUT & SORT DROPDOWN (RIGHT) */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              
              {/* Search Pill Input */}
              <div className="relative flex-1 md:w-64">
                <FiSearch className="w-4 h-4 text-[#0a211f]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full bg-white/80 border border-[#0a211f]/20 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-[#0a211f] placeholder:text-[#0a211f]/40 outline-none focus:border-[#0a211f] focus:ring-1 focus:ring-[#0a211f] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setVisibleCount(12);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0a211f]/40 hover:text-[#0a211f]"
                  >
                    <FiX className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="relative">
                  <select
                    value={selectedSort}
                    onChange={handleSort}
                    className="appearance-none bg-white/80 border border-[#0a211f]/20 rounded-xl pl-3 pr-8 py-2 text-xs sm:text-sm text-[#0a211f] font-medium outline-none cursor-pointer focus:border-[#0a211f] transition-all"
                  >
                    <option value="Latest">Latest</option>
                    <option value="Popular">Popular</option>
                    <option value="Oldest">Oldest</option>
                  </select>
                  <FiChevronDown className="w-3.5 h-3.5 text-[#0a211f]/60 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* ANIMATED PILLS DRAWER */}
          <AnimatePresence>
            {activeDrawer && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden bg-white/40 border border-[#0a211f]/10 rounded-2xl p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ y: -8 }}
                  animate={{ y: 0 }}
                  exit={{ y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-wrap items-center gap-2 max-w-[1000px]"
                >
                  {currentItems.map((item) => {
                    const isSelected =
                      activeDrawer === "category"
                        ? activeCategory === item.id
                        : activeSubCategory === item.id;

                    const handleSelect = () => {
                      if (activeDrawer === "category") handleCategorySelect(item.id);
                      else handleSubCategorySelect(item.id);
                    };

                    return (
                      <motion.button
                        key={item.id}
                        onClick={handleSelect}
                        whileTap={{ scale: 0.96 }}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                          isSelected
                            ? "bg-[#0a211f] text-white border-[#0a211f] shadow-sm"
                            : "bg-white text-[#0a211f] border-[#0a211f]/20 hover:border-[#0a211f]/60"
                        }`}
                      >
                        {isSelected && <FiCheck className="w-3 h-3 text-white" />}
                        {item.label}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BLOG CARDS GRID - EQUAL HEIGHT & EXACT ALIGNMENT */}
        {displayedBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayedBlogs.map((blog, idx) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (idx % 12) * 0.05 }}
                className="group flex flex-col justify-between h-full bg-white/60 p-4 rounded-3xl border border-[#0a211f]/10 hover:border-[#0a211f]/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col space-y-4">
                  {/* CARD IMAGE */}
                  <Link
                    href={blog.slug || "#"}
                    className="block overflow-hidden rounded-2xl relative w-full aspect-[16/10] bg-[#0a211f]/5 shrink-0"
                  >
                    <img loading="lazy" decoding="async"
                      src={blog.image}
                      alt={`${blog.title} — Marketing Potter digital marketing blog`} title={blog.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {blog.brandLogoText && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none p-4">
                        <span className="text-white text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-md text-center line-clamp-1">
                          {blog.brandLogoText}
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* CONTENT AREA */}
                  <div className="flex flex-col space-y-2.5 px-1">
                    {/* CATEGORY & READ TIME */}
                    <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-[#0a211f]/60 uppercase">
                      <span className="bg-[#0a211f]/5 px-2.5 py-1 rounded-md font-semibold text-[#0a211f] truncate max-w-[60%]">
                        {blog.category}
                      </span>
                      <span className="flex items-center gap-1 text-[#0a211f]/50 shrink-0">
                        <FiClock className="w-3 h-3" />
                        {blog.readTime}
                      </span>
                    </div>

                    {/* TITLE - EXACT 2-LINE HEIGHT ALLOCATION */}
                    <h3 className="text-lg sm:text-xl font-semibold text-[#0a211f] leading-snug tracking-tight group-hover:text-[#0a211f]/80 transition-colors h-[3.25rem] sm:h-[3.5rem]">
                      <Link 
                        href={blog.slug || "#"} 
                        className="line-clamp-2 overflow-hidden flex items-start justify-between gap-2"
                        title={blog.title}
                      >
                        <span className="line-clamp-2">{blog.title}</span>
                        <FiArrowUpRight className="w-5 h-5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-[#0a211f] mt-0.5" />
                      </Link>
                    </h3>

                    {/* DESCRIPTION - EXACT 3-LINE HEIGHT ALLOCATION */}
                    <p 
                      className="text-[#0a211f]/70 text-xs sm:text-sm leading-relaxed font-normal line-clamp-3 h-[4rem] sm:h-[4.5rem] overflow-hidden"
                      title={blog.excerpt}
                    >
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white/40 rounded-3xl border border-[#0a211f]/10">
            <p className="text-[#0a211f]/60 text-sm">
              No articles found matching your criteria.
            </p>
          </div>
        )}

        {/* LOAD MORE BUTTON SECTION */}
        {hasMore && (
          <div className="flex justify-center pt-8 pb-4">
            <button
              onClick={handleLoadMore}
              disabled={isLoading}
              className="px-8 py-3.5 rounded-full border border-[#0a211f] text-[#0a211f] bg-transparent hover:bg-[#0a211f] hover:text-white text-sm sm:text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2.5 min-w-[150px] shadow-sm active:scale-95 disabled:opacity-80"
            >
              {isLoading ? (
                <>
                  <FiLoader className="w-4 h-4 animate-spin text-[#0a211f] group-hover:text-white" />
                  <span>Loading....</span>
                </>
              ) : (
                <span>Load More</span>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}