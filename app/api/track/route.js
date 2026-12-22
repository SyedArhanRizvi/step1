import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import PageView from "@/models/PageView";
import Blog from "@/models/Blog";

export const runtime = "nodejs";

// Records a page view for traffic monitoring. Never stores raw IPs.
export async function POST(req) {
  try {
    const { path, referrer } = await req.json();
    if (!path || path.startsWith("/admin") || path.startsWith("/api")) return NextResponse.json({ ok: true });
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
    await connectDB();
    await PageView.create({
      path: String(path).slice(0, 300),
      referrer: String(referrer || "").slice(0, 300),
      userAgent: (req.headers.get("user-agent") || "").slice(0, 300),
      ipHash: crypto.createHash("sha256").update(ip).digest("hex"),
      date: new Date().toISOString().slice(0, 10),
    });
    // Count blog views when the path matches a published blog slug.
    const slug = String(path).replace(/^\//, "");
    if (slug && !slug.includes("/")) await Blog.updateOne({ slug, status: "published" }, { $inc: { views: 1 } });
  } catch { /* tracking must never break the site */ }
  return NextResponse.json({ ok: true });
}
