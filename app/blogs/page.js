import BlogPage from "@/components/blogs/BlogPage";
import React from "react";
import Link from "next/link";
import { getPublishedDbBlogs } from "@/lib/public-blogs";

export const dynamic = "force-dynamic";

async function page() {
  const dbBlogs = await getPublishedDbBlogs();
  return (
    <>
      {dbBlogs.length > 0 && (
        <section className="background-color2 font-inter-tight px-4 pt-14 sm:px-8 lg:px-12">
          <div className="mx-auto w-full max-w-[1280px]">
            <h2 className="mp-h2 font-semibold text-[#0a211f]">Latest articles</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dbBlogs.map((blog) => (
                <article key={blog._id} className="overflow-hidden rounded-3xl border border-[#0a211f]/10 bg-white shadow-sm">
                  {blog.highlightImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img loading="lazy" decoding="async" src={blog.highlightImage} alt={`${blog.shortTitle} — digital marketing blog by Marketing Potter`} title={blog.shortTitle} className="h-48 w-full object-cover" />
                  )}
                  <div className="p-5">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#ad459e]">{blog.category || "Blog"}</p>
                    <h3 className="mt-2 text-lg font-bold text-[#0a211f]">{blog.shortTitle}</h3>
                    {blog.highlight && <p className="mt-2 line-clamp-3 text-sm text-[#0a211f]/70">{blog.highlight}</p>}
                    <Link href={`/${blog.slug}`} className="mt-4 inline-block text-sm font-bold underline">Read article</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <BlogPage />
    </>
  );
}

export default page;
