export function slugify(text) {
  return String(text || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120);
}
export function estimateReadTime(html) {
  const words = String(html || "").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
export function sanitizeBlogInput(body, user) {
  const toList = (v) => Array.isArray(v) ? v.map((s) => String(s).trim()).filter(Boolean)
    : String(v || "").split(",").map((s) => s.trim()).filter(Boolean);
  const data = {
    highlight: body.highlight?.trim() || "",
    shortTitle: body.shortTitle?.trim(),
    longTitle: body.longTitle?.trim() || body.shortTitle?.trim(),
    body: body.body || "",
    slug: slugify(body.slug || body.shortTitle),
    metaTitle: body.metaTitle?.trim() || "",
    metaDescription: body.metaDescription?.trim() || "",
    metaKeywords: toList(body.metaKeywords),
    category: body.category?.trim() || "General",
    subCategory: toList(body.subCategory),
    type: ["article", "case study", "blog"].includes(body.type) ? body.type : "blog",
    tags: toList(body.tags),
    author: body.author?.trim() || user.fullName,
    highlightImage: body.highlightImage?.trim() || "",
    highlightImagePublicId: body.highlightImagePublicId?.trim() || "",
  };
  data.readTime = estimateReadTime(data.body);
  return data;
}
