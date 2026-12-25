import Link from "next/link";

const formatDate = (d) =>
  new Date(`${d.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function BlogCard({ blog }) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#011120]/10 bg-[linear-gradient(165deg,#ffffff_55%,#fdf1f8_80%,#fff3ea)] transition duration-300 hover:-translate-y-1 hover:border-[#ad459e]/60 focus-within:ring-2 focus-within:ring-[#ad459e]">
      {/* Image keeps its own ratio: full width, nothing cut */}
      <div className="border-b border-[#011120]/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async" src={blog.highlightImage} alt={blog.imageAlt || `${blog.shortTitle} - Marketing Potter blog`} title={blog.imageTitle || blog.shortTitle} className="block h-auto w-full" />
      </div>

      <div className="flex flex-1 flex-col p-4 lg:p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#495464]">
          <span className="rounded-md bg-[#ad459e]/10 px-2.5 py-1 font-semibold text-[#ad459e]">{blog.category}</span>
          {blog.readTime && <span>{blog.readTime} min read</span>}
        </div>
        <h3 className="mt-3 line-clamp-3 text-[#011120] transition-colors group-hover:text-[#ad459e]">
          <Link href={`/${blog.slug}`} className="after:absolute after:inset-0">{blog.shortTitle}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#495464]">{blog.highlight}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-[#495464]">
          <span className="min-w-0 border-l-2 border-[#fa9756] pl-3">
            <span className="block font-semibold text-[#011120]">{blog.author}</span>
            {blog.publishedAt && <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>}
          </span>
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#011120] text-lg text-white transition duration-500 group-hover:rotate-45 group-hover:bg-[#ad459e]">↗</span>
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
        <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-6 xl:gap-8">
          {blogs.map((blog) => <BlogCard key={blog.slug} blog={blog} />)}
        </div>
      </div>
    </section>
  );
}