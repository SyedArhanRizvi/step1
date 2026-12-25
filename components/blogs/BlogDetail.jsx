import React from "react";
import Link from "next/link";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import QuickEnquiryForm from "@/components/QuickEnquiryForm";
import ShareBar from "./ShareBar";

const WRAP = "mx-auto w-full mp-container";
// Sticky sidebar with no visible scrollbar (important: beats the global scrollbar CSS).
const STICKY = "lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto [scrollbar-width:none]! [&::-webkit-scrollbar]:hidden!";
const CARD = "rounded-3xl border border-[#011120]/10 bg-white";

const SOCIALS = [
  ["WhatsApp", "https://wa.me/917668362967", FaWhatsapp],
  ["Phone", "tel:+917668362967", FiPhone],
  ["Email", "mailto:contact.marketingpotter@gmail.com", FiMail],
  ["LinkedIn", "https://www.linkedin.com/in/the-marketing-potter", FaLinkedinIn],
  ["Instagram", "https://www.instagram.com/marketingpotter/", FaInstagram],
  ["Facebook", "https://www.facebook.com/marketingpotter.in", FaFacebookF],
];

const parse = (data) => {
  if (typeof data !== "string") return data;
  try {
    const out = JSON.parse(data);
    return out && typeof out === "object" ? out : data;
  } catch {
    return data;
  }
};
const href = (slug) => (slug ? `/${String(slug).replace(/^\//, "")}` : "/blogs");
const titleOf = (b) => b.shortTitle || b.longTitle || b.title || "Untitled article";
const imageOf = (b) => b.highlightImage || b.featuredImage || b.image;
const readOf = (b) => (typeof b.readTime === "number" ? `${b.readTime} min read` : b.readTime);
const list = (value) => (Array.isArray(value) ? value : []);

function Thumb({ blog, className }) {
  const src = imageOf(blog);
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-xl bg-[#011120] ${className}`}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full! w-full object-cover transition duration-500 group-hover:scale-105" />
      )}
    </span>
  );
}

function Body({ content }) {
  const data = parse(content);
  if (!data) return <p>No content available.</p>;
  if (typeof data === "string") return <div dangerouslySetInnerHTML={{ __html: data }} />;
  if (React.isValidElement(data)) return data;
  if (data.rendered) return <div dangerouslySetInnerHTML={{ __html: data.rendered }} />;
  return <p className="whitespace-pre-line">{data.body || data.description || data.text || ""}</p>;
}

export default function BlogDetail({ blog, dynamicCategories = [], latestBlogs = [], finalRelatedBlogs = [] }) {
  if (!blog) return null;

  const raw = parse(blog.author);
  const obj = raw && typeof raw === "object" ? raw : {};
  const author = {
    name: obj.name || obj.author_name || (typeof raw === "string" && raw.trim()) || "Arhan Sabzwari",
    image: obj.image || obj.avatar || blog.authorImage,
    role: obj.role || obj.profession || blog.authorRole || blog.profession || "Full Stack Engineer",
  };
  const title = blog.longTitle || blog.shortTitle || blog.title || blog.heading || "Untitled article";
  const image = imageOf(blog);
  const rawDate = blog.publishedAt || blog.created_at || blog.date;
  const date = rawDate && new Date(rawDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
  const tags = list(blog.tags);

  return (
    <div className="w-full bg-[#F7F9F2] text-[#011120]">
      <div className={`${WRAP} grid grid-cols-1 items-start gap-6 py-8 sm:py-10 md:grid-cols-2 lg:grid-cols-[210px_minmax(0,1fr)_260px] lg:gap-5 xl:grid-cols-[250px_minmax(0,1fr)_300px] xl:gap-6`}>
        <article className={`${CARD} min-w-0 p-4 sm:p-8 md:col-span-2 lg:order-2 lg:col-span-1 lg:p-6 xl:p-10`}>
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#495464]">
              <Link href="/blogs" className="rounded-full bg-[#ad459e]/10 px-3 py-1 font-semibold text-[#ad459e]">{blog.category || "General"}</Link>
              <span>{readOf(blog) || "8 min read"}</span>
              {date && <span>{date}</span>}
            </div>
            <h1 className="mt-4 xl:text-[40px]!">{title}</h1>
            <div className="mt-5 flex items-center gap-3 border-y border-[#011120]/10 py-3">
              {author.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={author.image} alt={author.name} width={40} height={40} className="h-10! w-10 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ad459e]/10 font-semibold text-[#ad459e]">{author.name[0]}</span>
              )}
              <p className="text-sm">
                <span className="block font-semibold text-[#011120]">{author.name}</span>
                <span className="text-[#495464]">{author.role}</span>
              </p>
            </div>
          </div>
          {image && (
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-[#011120]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={blog.imageAlt || title} title={blog.imageTitle || title} fetchPriority="high" decoding="async" className="absolute inset-0 h-full! w-full object-cover" />
            </div>
          )}
          <div className="prose max-w-none space-y-5 text-[#495464] [&_a]:text-[#ad459e] [&_a]:underline [&_h2]:mt-8 [&_h2]:text-2xl! [&_h2]:text-[#011120] [&_h3]:mt-6 [&_h3]:text-[#011120] [&_img]:rounded-2xl [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_pre]:overflow-x-auto [&_table]:block [&_table]:overflow-x-auto [&_ul]:list-disc [&_ul]:pl-6">
            <Body content={blog.body || blog.content || blog.description || blog.excerpt} />
          </div>
          {tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="rounded-full border border-[#ad459e]/30 px-3 py-1 text-xs text-[#ad459e]">#{String(tag).replace(/^#/, "")}</span>
              ))}
            </div>
          )}
          <div className="mt-8 border-t border-[#011120]/10 pt-6">
            <p className="mb-3 font-semibold">Share this article</p>
            <ShareBar title={title} />
          </div>
        </article>

        <aside aria-label="Latest articles and categories" className={`order-last space-y-4 lg:order-1 ${STICKY}`}>
          <div className={`${CARD} p-4 xl:p-5`}>
            <p className="mb-4 text-lg font-semibold">Latest articles</p>
            <div className="space-y-4">
              {list(latestBlogs).slice(0, 5).map((b) => (
                <Link key={b.slug} href={href(b.slug)} className="group flex flex-col gap-2">
                  <Thumb blog={b} className="aspect-[16/9] w-full" />
                  <span className="min-w-0">
                    <span className="line-clamp-3 text-sm font-semibold leading-snug group-hover:text-[#ad459e]">{titleOf(b)}</span>
                    <span className="mt-1 block text-xs text-[#495464]">{readOf(b) || b.category}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          {list(dynamicCategories).length > 0 && (
            <div className={`${CARD} p-4 xl:p-5`}>
              <p className="mb-3 text-lg font-semibold">Categories</p>
              {list(dynamicCategories).map((c) => (
                <Link key={c.name} href="/blogs" className="flex justify-between gap-2 rounded-xl px-2 py-2 text-sm hover:bg-[#ad459e]/10">
                  <span>{c.name}</span>
                  <span className="text-[#ad459e]">{c.count ?? 0}</span>
                </Link>
              ))}
            </div>
          )}
        </aside>

        <aside aria-label="Enquiry and social links" className={`space-y-4 lg:order-3 ${STICKY}`}>
          <QuickEnquiryForm />
          <div className={`${CARD} p-4`}>
            <p className="text-sm font-semibold">Connect with us</p>
            <a href="tel:+917668362967" className="mt-1 block text-sm text-[#495464] hover:text-[#ad459e]">+91 76683 62967</a>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOCIALS.map(([name, url, Icon]) => (
                <a key={name} href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={`Marketing Potter on ${name}`} title={name} className="flex h-8 w-8 items-center justify-center rounded-full border border-[#011120]/10 text-[#495464] transition hover:border-[#ad459e] hover:text-[#ad459e]">
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {list(finalRelatedBlogs).length > 0 && (
        <section className={`${WRAP} pb-16`}>
          <h2 className="mb-8 text-center">You may also like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list(finalRelatedBlogs).map((b) => (
              <Link key={b.slug} href={href(b.slug)} className={`${CARD} group block p-3 transition hover:border-[#ad459e]/50 hover:shadow-xl`}>
                <Thumb blog={b} className="aspect-[16/9] w-full" />
                <span className="mt-4 block px-2 text-xs text-[#ad459e]">{b.category || "General"}</span>
                <h3 className="mt-1 px-2">{titleOf(b)}</h3>
                <p className="mt-2 line-clamp-2 px-2 pb-2 text-sm text-[#495464]">{b.metaDescription || b.highlight || b.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/blogs" className="theme-gradient-btn inline-block rounded-full px-7 py-3 font-semibold transition">See all articles</Link>
          </div>
        </section>
      )}
    </div>
  );
}