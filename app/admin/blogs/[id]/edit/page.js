"use client";
import React, { use, useEffect, useState } from "react";
import BlogForm from "@/components/admin/BlogForm";
export default function EditBlogPage({ params }) {
  const { id } = use(params);
  const [blog, setBlog] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`/api/admin/blogs/${id}`).then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load blog");
      setBlog(data.blog);
    }).catch((err) => setError(err.message));
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setUser(d.user));
  }, [id]);
  if (error) return <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">{error}</p>;
  if (!blog) return <p>Loading blog...</p>;
  return (<div><h1 className="mp-h2 mb-6 font-semibold">Edit blog</h1><BlogForm initial={blog} user={user} /></div>);
}
