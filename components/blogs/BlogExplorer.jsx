"use client";

import { useState } from "react";
import Link from "next/link";
import { BlogCard } from "./BlogCards";

const RANGES = [
  { id: "all", label: "Any time" },
  { id: "30", label: "Last 30 days", days: 30 },
  { id: "90", label: "Last 3 months", days: 90 },
  { id: "year", label: "This year" },
  { id: "custom", label: "Pick dates" },
];
const START = { query: "", category: "All", range: "all", from: "", to: "", sort: "new" };

const field =
  "rounded-xl border border-[#011120]/15 bg-white px-3 py-2.5 text-[#011120] outline-none focus:border-[#ad459e] focus:ring-2 focus:ring-[#ad459e]/25";

function bounds({ range, from, to }) {
  if (range === "custom") return [from, to];
  if (range === "year") return [`${new Date().getFullYear()}-01-01`, ""];
  const days = RANGES.find((r) => r.id === range)?.days;
  return days ? [new Date(Date.now() - days * 864e5).toISOString().slice(0, 10), ""] : ["", ""];
}

export default function BlogExplorer({ blogs }) {
  const [f, setF] = useState(START);
  const set = (key, value) => setF((old) => ({ ...old, [key]: value }));

  const categories = ["All", ...new Set(blogs.map((b) => b.category))];
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean);
  const [from, to] = bounds(f);

  const results = blogs
    .filter((b) => {
      const text = `${b.shortTitle} ${b.highlight} ${b.category} ${b.author}`.toLowerCase();
      return (
        words.every((w) => text.includes(w)) &&
        (f.category === "All" || b.category === f.category) &&
        (!from || b.publishedAt >= from) &&
        (!to || (b.publishedAt && b.publishedAt <= to))
      );
    })
    .sort((a, b) => (f.sort === "new" ? 1 : -1) * b.publishedAt.localeCompare(a.publishedAt));

  const filtered = f.query || f.category !== "All" || f.range !== "all";
  const featured = !filtered && f.sort === "new" ? results[0] : null;
  const grid = featured ? results.slice(1) : results;

  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#011120] pb-24 pt-14 text-white sm:pt-20">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_12%_10%,rgba(173,69,158,0.35),transparent_65%),radial-gradient(40%_60%_at_90%_100%,rgba(250,151,86,0.22),transparent_70%)]" />
        <div className="relative mx-auto w-full mp-container text-center">
          <h1 className="mx-auto max-w-3xl">
            Ideas that bring your business <span className="theme-gradient-text">more enquiries</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            Simple, practical guides on websites, SEO, ads and AI for business owners.
          </p>
          <label className="mx-auto mt-8 block max-w-2xl">
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              value={f.query}
              onChange={(e) => set("query", e.target.value)}
              placeholder="Search articles, for example Google Ads"
              className="w-full rounded-full border border-white/20 bg-white px-6 py-4 text-[#011120] shadow-2xl shadow-[#ad459e]/25 outline-none focus:ring-4 focus:ring-[#fa9756]/60"
            />
          </label>
        </div>
      </section>

      <section className="w-full bg-[#F7F9F2] pb-16 sm:pb-24">
        <div className="mx-auto w-full mp-container">
          <div className="relative -mt-12 rounded-3xl border border-[#011120]/10 bg-white p-4 shadow-xl shadow-[#011120]/10 sm:p-6">
            <div role="group" aria-label="Topic" className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={f.category === c}
                  onClick={() => set("category", c)}
                  className={`shrink-0 border px-4 py-2 text-sm transition ${f.category === c ? "border-transparent bg-[#011120] text-white" : "border-[#011120]/15 text-[#495464] hover:border-[#ad459e] hover:text-[#ad459e]"}`}
                >
                  {c === "All" ? "All topics" : c}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-3 border-t border-[#011120]/10 pt-4 text-sm sm:flex-row sm:flex-wrap sm:items-end">
              <label className="flex flex-col gap-1 text-[#495464]">
                Published
                <select value={f.range} onChange={(e) => set("range", e.target.value)} className={field}>
                  {RANGES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
              </label>
              {f.range === "custom" && ["from", "to"].map((key) => (
                <label key={key} className="flex flex-col gap-1 text-[#495464]">
                  {key === "from" ? "From" : "To"}
                  <input type="date" value={f[key]} min={key === "to" ? f.from : undefined} max={key === "from" ? f.to || undefined : undefined} onChange={(e) => set(key, e.target.value)} className={field} />
                </label>
              ))}
              <label className="flex flex-col gap-1 text-[#495464]">
                Sort by
                <select value={f.sort} onChange={(e) => set("sort", e.target.value)} className={field}>
                  <option value="new">Newest first</option>
                  <option value="old">Oldest first</option>
                </select>
              </label>
              <p role="status" className="text-[#495464] sm:ml-auto sm:pb-2.5">
                {results.length} {results.length === 1 ? "article" : "articles"}
              </p>
              {filtered && (
                <button type="button" onClick={() => setF(START)} className="border border-[#ad459e]/40 px-4 py-2.5 text-[#ad459e] hover:bg-[#ad459e]/10">
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {featured && <div className="mt-10"><BlogCard blog={featured} featured /></div>}

          {grid.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((b) => <BlogCard key={b.slug} blog={b} />)}
            </div>
          )}

          {results.length === 0 && (
            <div className="mt-10 rounded-3xl border border-dashed border-[#011120]/20 p-10 text-center">
              <h2 className="text-[#011120]">No articles match</h2>
              <p className="mt-2 text-[#495464]">Try a shorter search or a wider date range.</p>
              <button type="button" onClick={() => setF(START)} className="theme-gradient-btn mt-5 px-6 py-3">Show all articles</button>
            </div>
          )}

          <div className="mt-14 flex flex-col items-center gap-5 rounded-3xl bg-[#011120] p-8 text-center text-white sm:p-12">
            <h2>Want more calls and WhatsApp enquiries?</h2>
            <Link href="/contact-us" className="theme-gradient-btn px-7 py-3 transition">Talk to Marketing Potter</Link>
          </div>
        </div>
      </section>
    </>
  );
}