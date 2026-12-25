"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import RichTextEditor from "./RichTextEditor";

export default function BlogForm({ initial, user }) {
  const router = useRouter();
  const [form, setForm] = useState({
    shortTitle: "", longTitle: "", slug: "", highlight: "", category: "", subCategory: "",
    tags: "", type: "blog", metaTitle: "", metaDescription: "", metaKeywords: "",
    highlightImage: "", highlightImagePublicId: "", body: "", status: "draft",
    ...(initial ? {
      ...initial,
      subCategory: (initial.subCategory || []).join(", "),
      tags: (initial.tags || []).join(", "),
      metaKeywords: (initial.metaKeywords || []).join(", "),
    } : {}),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const input = "w-full min-w-0 rounded-xl border border-[#0a211f]/20 bg-white px-4 py-3 text-base focus:outline-none focus:border-[#ad459e]";
  const label = "text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/70";

  async function uploadImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setError("");
    try {
      const fd = new FormData(); fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setForm((f) => ({ ...f, highlightImage: data.url, highlightImagePublicId: data.publicId }));
    } catch (err) { setError(err.message); }
    finally { setUploading(false); }
  }

  async function save(status) {
    setSaving(true); setError("");
    try {
      const payload = { ...form, status };
      const res = await fetch(initial?._id ? `/api/admin/blogs/${initial._id}` : "/api/admin/blogs", {
        method: initial?._id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      router.push("/admin/blogs");
      router.refresh();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  return (
    <div className="space-y-5">
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2"><label className={label}>Short title *</label>
          <input className={input} value={form.shortTitle} onChange={(e) => set("shortTitle", e.target.value)} placeholder="SEO Services in Greater Noida" /></div>
        <div className="space-y-2"><label className={label}>Slug (URL)</label>
          <input className={input} value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated from title" /></div>
      </div>
      <div className="space-y-2"><label className={label}>Long title (H1)</label>
        <input className={input} value={form.longTitle} onChange={(e) => set("longTitle", e.target.value)} /></div>
      <div className="space-y-2"><label className={label}>Highlight / excerpt</label>
        <textarea className={input} rows={2} value={form.highlight} onChange={(e) => set("highlight", e.target.value)} /></div>

      <div className="rounded-2xl border border-[#0a211f]/15 bg-white p-5 space-y-3">
        <label className={label}>Highlight image (uploads to Cloudinary)</label>
        {form.highlightImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={form.highlightImage} alt="Selected blog highlight image preview" className="max-h-56 w-full rounded-xl object-cover" />
        )}
        <input type="file" accept="image/*" onChange={uploadImage} className="block w-full text-sm" />
        {uploading && <p className="text-sm">Uploading to Cloudinary...</p>}
        {form.highlightImage && <p className="break-all text-xs text-[#0a211f]/60">{form.highlightImage}</p>}
        {form.highlightImage && (
          <button type="button" onClick={() => setForm((f) => ({ ...f, highlightImage: "", highlightImagePublicId: "" }))}
            className="text-sm font-semibold text-red-600 underline">Remove image (deletes from Cloudinary on save)</button>
        )}
      </div>

      <div className="space-y-2"><label className={label}>Blog content *</label>
        <RichTextEditor value={form.body} onChange={(html) => set("body", html)} /></div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="space-y-2"><label className={label}>Category</label>
          <input className={input} value={form.category} onChange={(e) => set("category", e.target.value)} placeholder="SEO" /></div>
        <div className="space-y-2"><label className={label}>Sub-categories (comma separated)</label>
          <input className={input} value={form.subCategory} onChange={(e) => set("subCategory", e.target.value)} /></div>
        <div className="space-y-2"><label className={label}>Tags (comma separated)</label>
          <input className={input} value={form.tags} onChange={(e) => set("tags", e.target.value)} /></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2"><label className={label}>Meta title</label>
          <input className={input} value={form.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} /></div>
        <div className="space-y-2"><label className={label}>Meta keywords (comma separated)</label>
          <input className={input} value={form.metaKeywords} onChange={(e) => set("metaKeywords", e.target.value)} /></div>
      </div>
      <div className="space-y-2"><label className={label}>Meta description</label>
        <textarea className={input} rows={2} value={form.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} /></div>

      <div className="flex flex-col gap-3 pb-10 sm:flex-row">
        <button type="button" disabled={saving} onClick={() => save("draft")}
          className="rounded-full border border-[#0a211f]/25 bg-white px-6 py-3.5 text-sm font-bold disabled:opacity-60">
          {saving ? "Saving..." : "Save as draft"}
        </button>
        {user?.role === "admin" && (
          <button type="button" disabled={saving} onClick={() => save("published")}
            className="theme-gradient-btn rounded-full px-6 py-3.5 text-sm font-bold disabled:opacity-60">
            {saving ? "Publishing..." : "Publish blog"}
          </button>
        )}
        {user?.role !== "admin" && <p className="self-center text-sm text-[#0a211f]/65">Editors save drafts - admin publishes.</p>}
      </div>
    </div>
  );
}
