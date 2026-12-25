"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const load = () => fetch("/api/admin/blogs").then(async (res) => {
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not load blogs");
    setBlogs(data.blogs);
  }).catch((err) => setError(err.message));
  useEffect(() => { load(); fetch("/api/auth/me").then((r) => r.json()).then((d) => setUser(d.user)); }, []);

  async function remove(blog) {
    if (!confirm(`Delete "${blog.shortTitle}"? Its Cloudinary image will also be deleted.`)) return;
    const res = await fetch(`/api/admin/blogs/${blog._id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Delete failed"); return; }
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="mp-h2 font-semibold">Blogs</h1>
        <Link href="/admin/blogs/new" className="theme-gradient-btn rounded-full px-5 py-3 text-sm font-bold">Write blog</Link>
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">{error}</p>}
      {!blogs ? <p>Loading blogs...</p> : blogs.length === 0 ? (
        <p className="rounded-3xl border border-[#0a211f]/10 bg-white p-8">No blogs yet. Write your first blog - editors save drafts, admin publishes.</p>
      ) : (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <article key={blog._id} className="flex flex-col gap-4 rounded-3xl border border-[#0a211f]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
              {blog.highlightImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={blog.highlightImage} alt="" className="h-24 w-full shrink-0 rounded-2xl object-cover sm:w-36" />
              )}
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-bold">{blog.shortTitle}</h2>
                <p className="truncate text-sm text-[#0a211f]/65">/{blog.slug} · {blog.category || "General"} · {blog.views || 0} views</p>
                <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${blog.status === "published" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{blog.status}</span>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {blog.status === "published" && <Link href={`/${blog.slug}`} target="_blank" className="rounded-full border border-[#0a211f]/20 px-4 py-2 text-sm font-semibold">View</Link>}
                <Link href={`/admin/blogs/${blog._id}/edit`} className="rounded-full border border-[#0a211f]/20 px-4 py-2 text-sm font-semibold">Edit</Link>
                {user?.role === "admin" && <button type="button" onClick={() => remove(blog)} className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-700">Delete</button>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
