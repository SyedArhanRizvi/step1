import Link from "next/link";

const formatDate = (d) =>
  new Date(`${d.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function BlogCard({ blog, featured = false }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#011120]/10 bg-white transition duration-300 hover:border-[#ad459e]/50 hover:shadow-xl hover:shadow-[#ad459e]/10 focus-within:ring-2 focus-within:ring-[#ad459e] ${featured ? "lg:grid lg:grid-cols-[1.25fr_1fr]" : ""}`}>
      <div className={`relative aspect-[16/9] overflow-hidden bg-[#011120] ${featured ? "lg:aspect-auto lg:min-h-[360px]" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          loading={featured ? "eager" : "lazy"}
          decoding="async"
          src={blog.highlightImage}
          alt={blog.imageAlt || `${blog.shortTitle} - Marketing Potter blog`}
          title={blog.imageTitle || blog.shortTitle}
          className="absolute inset-0 h-full! w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? "justify-center lg:p-10" : ""}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#495464]">
          <span className="rounded-full bg-[#ad459e]/10 px-3 py-1 font-semibold text-[#ad459e]">{blog.category}</span>
          {blog.readTime && <span>{blog.readTime} min read</span>}
        </div>
        {featured ? (
          <h2 className="mt-4 text-[#011120]">
            <Link href={`/${blog.slug}`} className="after:absolute after:inset-0">{blog.shortTitle}</Link>
          </h2>
        ) : (
          <h3 className="mt-3 text-[#011120] group-hover:text-[#ad459e]">
            <Link href={`/${blog.slug}`} className="after:absolute after:inset-0">{blog.shortTitle}</Link>
          </h3>
        )}
        <p className="mt-3 line-clamp-3 text-sm text-[#495464]">{blog.highlight}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-[#495464]">
          <span>
            {blog.author}
            {blog.publishedAt && <time dateTime={blog.publishedAt} className="block">{formatDate(blog.publishedAt)}</time>}
          </span>
          <span className="shrink-0 rounded-full bg-[#011120] px-4 py-2 font-semibold text-white transition group-hover:bg-[#ad459e]">
            Read article
          </span>
        </div>
      </div>
    </article>
  );
}

export default function BlogCards({ blogs, heading, eyebrow, intro }) {
  return (
    <section className="w-full bg-[#F7F9F2] py-14 sm:py-20">
      <div className="mx-auto w-full mp-container">
        {eyebrow && <p className="text-xs font-semibold text-[#ad459e]">{eyebrow}</p>}
        <h2 className="mt-3 max-w-3xl text-[#011120]">{heading}</h2>
        {intro && <p className="mt-4 max-w-3xl text-[#495464]">{intro}</p>}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => <BlogCard key={blog.slug} blog={blog} />)}
        </div>
      </div>
    </section>
  );
}