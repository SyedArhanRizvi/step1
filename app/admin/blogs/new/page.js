"use client";
import React, { useEffect, useState } from "react";
import BlogForm from "@/components/admin/BlogForm";
export default function NewBlogPage() {
  const [user, setUser] = useState(null);
  useEffect(() => { fetch("/api/auth/me").then((r) => r.json()).then((d) => setUser(d.user)); }, []);
  return (<div><h1 className="mp-h2 mb-6 font-semibold">Write a blog</h1><BlogForm user={user} /></div>);
}
