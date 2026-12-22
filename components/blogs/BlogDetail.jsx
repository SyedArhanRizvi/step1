"use client";

import React from "react";
import Link from "next/link";
import {
  FiClock,
  FiShare2,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
  FiPhone,
  FiMail,
  FiChevronRight,
  FiTag,
  FiBookmark,
} from "react-icons/fi";
import {
  FaWhatsapp,
} from "react-icons/fa";
import QuickEnquiryForm from "@/components/QuickEnquiryForm";

export default function BlogDetail({
  blog,
  dynamicCategories = [],
  latestBlogs = [],
  finalRelatedBlogs = [],
}) {
  if (!blog) return null;

  // Helper to parse JSON string if legacy backend returns a stringified object
  const parseIfJSON = (data) => {
    if (typeof data === "string") {
      try {
        const parsed = JSON.parse(data);
        if (parsed && typeof parsed === "object") return parsed;
      } catch (e) {
        return data;
      }
    }
    return data;
  };

  // Extract author safely matching Mongoose Schema (Plain String or Object Fallback)
  const getAuthorDetails = () => {
    const rawAuthor = parseIfJSON(blog.author);

    if (typeof rawAuthor === "object" && rawAuthor !== null) {
      return {
        name: rawAuthor.name || rawAuthor.author_name || "Arhan Rizvi",
        image: rawAuthor.image || rawAuthor.avatar || blog.authorImage || null,
        role: rawAuthor.role || rawAuthor.profession || "Full Stack Engineer",
      };
    }

    return {
      name: typeof blog.author === "string" && blog.author.trim() ? blog.author : "Arhan Rizvi",
      image: blog.authorImage || null,
      role: blog.authorRole || blog.profession || "Full Stack Engineer",
    };
  };

  const author = getAuthorDetails();

  // Helper function to safely format blog slug links
  const getBlogHref = (slug) => {
    if (!slug || typeof slug !== "string") return "/blogs";
    return slug.startsWith("/") ? slug : `/${slug}`;
  };

  // Render blog content safely matching Mongoose `body` schema field
  const renderBlogContent = (content) => {
    if (!content) return <p className="text-[#0a211f]/60 italic">No content available.</p>;

    const parsedContent = parseIfJSON(content);

    if (typeof parsedContent === "string") {
      return (
        <div
          dangerouslySetInnerHTML={{ __html: parsedContent }}
          className="space-y-4"
        />
      );
    }

    if (React.isValidElement(parsedContent)) {
      return parsedContent;
    }

    if (typeof parsedContent === "object" && parsedContent !== null) {
      if (parsedContent.rendered) {
        return <div dangerouslySetInnerHTML={{ __html: parsedContent.rendered }} />;
      }
      return (
        <p className="whitespace-pre-line text-[#0a211f]/80 leading-relaxed">
          {parsedContent.body || parsedContent.description || parsedContent.text || JSON.stringify(parsedContent, null, 2)}
        </p>
      );
    }

    return <p>{String(parsedContent)}</p>;
  };

  const safeLatestBlogs = Array.isArray(latestBlogs) ? latestBlogs : [];
  const safeCategories = Array.isArray(dynamicCategories) ? dynamicCategories : [];
  const safeRelatedBlogs = Array.isArray(finalRelatedBlogs) ? finalRelatedBlogs : [];
  const safeMainTags = Array.isArray(blog.tags) ? blog.tags : [];

  // Mongoose Schema Keys Priority Binding
  const blogTitle = blog.longTitle || blog.shortTitle || blog.title || blog.heading || "Untitled Article";
  const blogContent = blog.body || blog.content || blog.description || blog.excerpt;
  const blogImage = blog.highlightImage || blog.featuredImage || blog.image;
  const formattedReadTime = typeof blog.readTime === "number" ? `${blog.readTime} min read` : blog.readTime || "8 min read";

  return (
    <section className="w-full bg-[#f9f9f6] text-[#0a211f] font-sans py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-12 selection:bg-[#0a211f] selection:text-white">
      <div className="mx-auto w-full mp-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* LEFT COLUMN: Latest Blogs & Categories */}
        <aside className="order-2 lg:order-1 lg:col-span-3 space-y-6 lg:sticky lg:top-8">
          <div className="bg-white/70 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-[#0a211f]/10 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-[#0a211f] uppercase flex items-center gap-2 border-b border-[#0a211f]/10 pb-3">
              <FiClock className="w-4 h-4" /> Latest Articles
            </h3>
            <div className="space-y-4">
              {safeLatestBlogs.map((item, idx) => (
                <Link
                  key={item?.id || item?.slug || idx}
                  href={getBlogHref(item?.slug)}
                  className="group block space-y-1"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#0a211f]/50">
                    {item?.category || "General"}
                  </span>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#0a211f] group-hover:text-[#0a211f]/70 transition-colors line-clamp-2 leading-snug">
                    {item?.shortTitle || item?.longTitle || item?.title || "Untitled Post"}
                  </h4>
                  <span className="text-[11px] text-[#0a211f]/40 block">
                    {typeof item?.readTime === "number" ? `${item.readTime} min read` : item?.readTime || "5 min read"}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-[#0a211f]/10 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-[#0a211f] uppercase flex items-center gap-2 border-b border-[#0a211f]/10 pb-3">
              <FiTag className="w-4 h-4" /> Categories
            </h3>
            <div className="space-y-2">
              {safeCategories.map((cat, idx) => (
                <Link
                  key={idx}
                  href="/blogs"
                  className="flex items-center justify-between text-xs sm:text-sm py-1.5 px-2 rounded-xl hover:bg-[#0a211f]/5 transition-colors text-[#0a211f]/80 hover:text-[#0a211f]"
                >
                  <span>{cat?.name || "Category"}</span>
                  <span className="text-[10px] font-mono bg-[#0a211f]/10 px-2 py-0.5 rounded-full font-semibold">
                    {cat?.count ?? 0}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER COLUMN: Main Blog Post Reader */}
        <main className="order-1 lg:order-2 lg:col-span-6 space-y-6 sm:space-y-8 bg-white/40 p-4 sm:p-8 rounded-3xl border border-[#0a211f]/10 backdrop-blur-sm">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-[#0a211f]/60">
              <span className="bg-[#0a211f] text-white px-3 py-1 rounded-md font-semibold text-[10px]">
                {blog.category || "General"}
              </span>
              <span className="flex items-center gap-1">
                <FiClock className="w-3.5 h-3.5" />
                {formattedReadTime}
              </span>
              <span>•</span>
              <span>{blog.publishedAt || blog.created_at || blog.date
                  ? new Date(blog.publishedAt || blog.created_at || blog.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                  : "Recent"}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-[#0a211f]">
              {blogTitle}
            </h1>

            {/* Author Meta Bar */}
            <div className="flex items-center justify-between border-y border-[#0a211f]/10 py-3 mt-4">
              <div className="flex items-center gap-3">
                {author.image ? (
                  <img loading="lazy" decoding="async"
                    src={author.image}
                    alt={`${author.name}, author at Marketing Potter digital tech agency`} title={author.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#0a211f]/20"
                  />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#011120] text-sm font-semibold text-white" aria-hidden="true">
                    {author.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </span>
                )}
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#0a211f]">
                    {author.name}
                  </h4>
                  <p className="text-[11px] text-[#0a211f]/60">
                    {author.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[#0a211f]/60">
                <button className="p-2 hover:bg-[#0a211f]/5 rounded-full hover:text-[#0a211f] transition-colors" title="Share via Twitter">
                  <FiTwitter className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-[#0a211f]/5 rounded-full hover:text-[#0a211f] transition-colors" title="Share via LinkedIn">
                  <FiLinkedin className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-[#0a211f]/5 rounded-full hover:text-[#0a211f] transition-colors" title="Bookmark">
                  <FiBookmark className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Hero Featured Image */}
          {blogImage && (
            <div className="overflow-hidden rounded-2xl aspect-[16/9] w-full bg-[#0a211f]/5 border border-[#0a211f]/10">
              <img loading="lazy" decoding="async"
                src={blogImage}
                alt={blog.imageAlt || `${blogTitle} — Marketing Potter digital marketing blog`} title={blog.imageTitle || blogTitle}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Article Body Content */}
          <article className="prose prose-slate max-w-none space-y-5 text-sm sm:text-base leading-relaxed text-[#0a211f]/80">
            {renderBlogContent(blogContent)}
          </article>

          {/* Tags */}
          {safeMainTags.length > 0 && (
            <div className="pt-4 flex flex-wrap gap-2 border-t border-[#0a211f]/10">
              {safeMainTags.map((tag, tIdx) => {
                const tagStr = String(tag);
                return (
                  <span
                    key={tIdx}
                    className="bg-[#0a211f]/5 text-[#0a211f] text-[11px] font-medium px-3 py-1 rounded-full border border-[#0a211f]/10"
                  >
                    {tagStr.startsWith("#") ? tagStr : `#${tagStr}`}
                  </span>
                );
              })}
            </div>
          )}

          {/* Share Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#0a211f]/10 pt-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0a211f]/60">
              Enjoyed this article? Share it with your network:
            </span>
            <div className="flex items-center gap-2">
              <button className="flex cursor-pointer items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#0a211f] text-white hover:bg-[#0a211f]/80 transition-colors">
                <FiShare2 className="w-3.5 h-3.5" /> Share
              </button>
            </div>
          </div>
        </main>

        {/* RIGHT COLUMN: Enquiry Form & Quick Connect */}
        <aside className="order-3 lg:order-3 lg:col-span-3 space-y-6 lg:sticky lg:top-8">
          <QuickEnquiryForm />

          <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-[#0a211f]/10 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-[#0a211f] uppercase border-b border-[#0a211f]/10 pb-3">
              Direct Connect
            </h3>

            <div className="space-y-2.5 text-xs font-medium">
              <a href="https://wa.me/917668362967" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 transition-colors">
                <div className="p-2 bg-[#25D366] text-white rounded-xl">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#128C7E]/70 uppercase font-mono">Chat on WhatsApp</span>
                  <span className="font-bold">+91 76683 62967</span>
                </div>
              </a>

              <a href="tel:+917668362967" className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#0a211f]/5 text-[#0a211f] hover:bg-[#0a211f]/10 transition-colors">
                <div className="p-2 bg-[#0a211f] text-white rounded-xl">
                  <FiPhone className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#0a211f]/60 uppercase font-mono">Phone Call</span>
                  <span className="font-semibold">+91 76683 62967</span>
                </div>
              </a>

              <a href="mailto:contact.marketingpotter@gmail.com" className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#0a211f]/5 text-[#0a211f] hover:bg-[#0a211f]/10 transition-colors">
                <div className="p-2 bg-[#0a211f] text-white rounded-xl">
                  <FiMail className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#0a211f]/60 uppercase font-mono">Email Us</span>
                  <span className="font-semibold">contact.marketingpotter@gmail.com</span>
                </div>
              </a>
            </div>

            <div className="pt-2 border-t border-[#0a211f]/10 space-y-2">
              <span className="text-[11px] font-semibold text-[#0a211f]/60 block">Follow Our Socials</span>
              <div className="flex items-center gap-2">
                <a href="https://wa.me/917668362967" target="_blank" rel="noreferrer" aria-label="WhatsApp Marketing Potter" className="w-9 h-9 cursor-pointer rounded-xl bg-[#0a211f]/5 flex items-center justify-center text-[#0a211f] hover:bg-[#0a211f] hover:text-white transition-all">
                  <FaWhatsapp className="w-4 h-4" />
                </a>
                <a href="tel:+917668362967" aria-label="Call Marketing Potter" className="w-9 h-9 cursor-pointer rounded-xl bg-[#0a211f]/5 flex items-center justify-center text-[#0a211f] hover:bg-[#0a211f] hover:text-white transition-all">
                  <FiPhone className="w-4 h-4" />
                </a>
                <a href="mailto:contact.marketingpotter@gmail.com" aria-label="Email Marketing Potter" className="w-9 h-9 cursor-pointer rounded-xl bg-[#0a211f]/5 flex items-center justify-center text-[#0a211f] hover:bg-[#0a211f] hover:text-white transition-all">
                  <FiMail className="w-4 h-4" />
                </a>
                <a href="https://www.linkedin.com/in/the-marketing-potter" target="_blank" rel="noreferrer" aria-label="Marketing Potter on LinkedIn" className="w-9 h-9 cursor-pointer rounded-xl bg-[#0a211f]/5 flex items-center justify-center text-[#0a211f] hover:bg-[#0a211f] hover:text-white transition-all">
                  <FiLinkedin className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/marketingpotter/" target="_blank" rel="noreferrer" aria-label="Marketing Potter on Instagram" className="w-9 h-9 cursor-pointer rounded-xl bg-[#0a211f]/5 flex items-center justify-center text-[#0a211f] hover:bg-[#0a211f] hover:text-white transition-all">
                  <FiInstagram className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/marketingpotter.in" target="_blank" rel="noreferrer" aria-label="Marketing Potter on Facebook" className="w-9 h-9 cursor-pointer rounded-xl bg-[#0a211f]/5 flex items-center justify-center text-[#0a211f] hover:bg-[#0a211f] hover:text-white transition-all">
                  <FiFacebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ================= BOTTOM CONTAINER (DYNAMIC RELATED BLOGS) ================= */}
      <div className="mx-auto w-full mp-container mt-16 sm:mt-24 pt-12 border-t border-[#0a211f]/10 space-y-8 sm:space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0a211f]/60 font-medium">RELATED ARTICLES</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0a211f]">You may also like these</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {safeRelatedBlogs.map((relBlog, idx) => {
            const relTags = Array.isArray(relBlog?.tags) ? relBlog.tags : [];
            const relImage = relBlog?.highlightImage || relBlog?.featuredImage || relBlog?.image || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800";
            const relTitle = relBlog?.shortTitle || relBlog?.longTitle || relBlog?.title || "Untitled Post";
            const relReadTime = typeof relBlog?.readTime === "number" ? `${relBlog.readTime} min read` : relBlog?.readTime || "8 min read";

            return (
              <article key={relBlog?.id || relBlog?.slug || idx} className="group flex flex-col space-y-4 bg-transparent rounded-3xl">
                <Link href={getBlogHref(relBlog?.slug)} className="block overflow-hidden rounded-2xl relative w-full aspect-[16/10] bg-[#0a211f]/5">
                  <img loading="lazy" decoding="async"
                    src={relImage}
                    alt={`${relTitle} — related article on the Marketing Potter blog`} title={relTitle}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </Link>

                <div className="flex flex-col space-y-2 px-1">
                  <div className="text-[11px] font-mono tracking-wider text-[#0a211f]/60 uppercase flex items-center gap-1.5 flex-wrap">
                    <span>{relBlog?.category || "General"}</span>
                    <span>•</span>
                    <span>{relReadTime}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0a211f] leading-snug tracking-tight group-hover:text-[#0a211f]/75 transition-colors">
                    <Link href={getBlogHref(relBlog?.slug)}>
                      {relTitle}
                    </Link>
                  </h3>

                  <p className="text-[#0a211f]/70 text-xs sm:text-sm leading-relaxed line-clamp-2">
                    {relBlog?.metaDescription || relBlog?.highlight || relBlog?.excerpt || relBlog?.description || ""}
                  </p>

                  {relTags.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {relTags.map((tag, tIdx) => {
                        const tagStr = String(tag);
                        return (
                          <span key={tIdx} className="bg-[#0a211f]/5 text-[#0a211f] text-[10px] font-medium px-2.5 py-1 rounded-full border border-[#0a211f]/10">
                            {tagStr.startsWith("#") ? tagStr : `#${tagStr}`}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="flex justify-center pt-4">
          <Link href="/blogs" className="px-8 py-3 rounded-full border border-[#0a211f] text-[#0a211f] hover:bg-[#0a211f] hover:text-white text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-sm active:scale-95 group">
            <span>Explore All Articles</span>
            <FiChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}