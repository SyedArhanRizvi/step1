import Link from "next/link";
import { getPublishedDbBlogs } from "@/lib/public-blogs";
import staticBlogs from "@/public/blogs/blogs";
import blogCategories from "@/public/blogs/categories";
import BlogCards, { BlogCard } from "@/components/blogs/BlogCards";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Digital Marketing & Web Development Blog | Marketing Potter",
  description:
    "Practical blogs from Marketing Potter, digital tech agency in Greater Noida, Delhi NCR: SEO, Google Ads, Meta Ads, websites, AI automation and lead generation.",
  keywords: ["digital marketing blog", "SEO blog India", "Google Ads vs Meta Ads", "web development blog Delhi NCR"],
  alternates: { canonical: "https://marketingpotter.com/blogs" },
  openGraph: {
    title: "Marketing Potter Blog - SEO, Ads, Websites & AI",
    description: "Practical guidance on turning impressions and website visits into calls, WhatsApp chats and enquiries.",
    url: "https://marketingpotter.com/blogs",
    type: "website",
    images: [{ url: "https://marketingpotter.com/logo/marketing-potter.jpg", alt: "Marketing Potter - Digital Tech Agency in Greater Noida, Delhi NCR" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketing Potter Blog - SEO, Ads, Websites & AI",
    description: "Practical guidance on turning impressions and website visits into enquiries.",
    images: ["https://marketingpotter.com/logo/marketing-potter.jpg"],
  },
};

async function page() {
  const dbBlogs = await getPublishedDbBlogs();
  return (
    <>
      <section className="w-full bg-[#011120] py-14 text-white sm:py-20">
        <div className="mx-auto w-full mp-container">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fa9756]">Our Blog</p>
          <h1 className="mt-3 max-w-4xl">Digital marketing, websites and AI - explained for business owners</h1>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/75">
            Practical articles from Marketing Potter in Greater Noida, Delhi NCR, focused on one outcome:
            more calls, WhatsApp chats and genuine enquiries for your business.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {blogCategories.map((cat) => (
              <span key={cat.id} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
                {cat.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <BlogCards
        blogs={staticBlogs}
        eyebrow="Latest Articles"
        heading="Insights from Marketing Potter"
        intro="Start with who we are and how we work, then read our practical guides on Google Ads vs Meta Ads and building a website that brings enquiries."
      />

      {dbBlogs.length > 0 && (
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="mx-auto w-full mp-container">
            <h2 className="text-[#011120]">More articles</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {dbBlogs.map((blog) => (
                <BlogCard key={blog._id} blog={{ ...blog, publishedAt: blog.publishedAt ? new Date(blog.publishedAt).toISOString().slice(0, 10) : "2026-12-23" }} />
              ))}
            </div>
            <Link href="/contact-us" className="mt-8 inline-block font-semibold underline">Talk to Marketing Potter</Link>
          </div>
        </section>
      )}
    </>
  );
}

export default page;
