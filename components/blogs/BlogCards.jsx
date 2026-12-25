import Link from "next/link";

export function BlogCard({ blog }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#011120]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link href={`/${blog.slug}`} className="block aspect-[16/9] overflow-hidden bg-[#011120]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          loading="lazy"
          decoding="async"
          src={blog.highlightImage}
          alt={blog.imageAlt || `${blog.shortTitle} - Marketing Potter blog`}
          title={blog.imageTitle || blog.shortTitle}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#ad459e]">
          {blog.category} · {blog.readTime} min read
        </p>
        <h3 className="mt-2 text-[#011120]">
          <Link href={`/${blog.slug}`} className="hover:text-[#ad459e]">
            {blog.shortTitle}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#011120]/70">
          {blog.highlight}
        </p>
        <p className="mt-4 text-xs text-[#011120]/50">
          {blog.author} ·{" "}
          {new Date(`${blog.publishedAt}T00:00:00`).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
        <Link
          href={`/${blog.slug}`}
          className="mt-4 inline-flex self-start rounded-full bg-[#011120] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad459e]"
        >
          Read article
        </Link>
      </div>
    </article>
  );
}

export default function BlogCards({ blogs, heading, eyebrow, intro }) {
  return (
    <section className="w-full bg-[#F7F9F2] py-14 sm:py-20">
      <div className="mx-auto w-full mp-container">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ad459e]">{eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-[#011120]">{heading}</h2>
        {intro && <p className="mt-4 max-w-3xl leading-relaxed text-[#011120]/75">{intro}</p>}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.slug} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
}
