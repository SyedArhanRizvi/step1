import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { getCurrentUser } from "@/lib/auth";
import { sanitizeBlogInput } from "@/lib/blog-helpers";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectDB();
  const filter = user.role === "admin" ? {} : { authorId: user._id };
  const blogs = await Blog.find(filter).sort({ updated_at: -1 }).lean();
  return NextResponse.json({ blogs });
}

export async function POST(req) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const data = sanitizeBlogInput(body, user);
  if (!data.shortTitle || !data.body || !data.slug) {
    return NextResponse.json({ error: "Title, slug and content are required" }, { status: 400 });
  }
  // Editors can only save drafts; only admin can publish.
  const status = user.role === "admin" && body.status === "published" ? "published" : "draft";
  await connectDB();
  try {
    const blog = await Blog.create({
      ...data, status, authorId: /^[a-f\d]{24}$/i.test(String(user._id)) ? user._id : undefined,
      publishedAt: status === "published" ? new Date() : undefined,
    });
    return NextResponse.json({ blog }, { status: 201 });
  } catch (err) {
    if (err.code === 11000) return NextResponse.json({ error: "A blog with this slug already exists" }, { status: 409 });
    throw err;
  }
}
