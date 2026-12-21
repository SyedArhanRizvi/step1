import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { getCurrentUser } from "@/lib/auth";
import { sanitizeBlogInput } from "@/lib/blog-helpers";
import { deleteBlogImage } from "@/lib/cloudinary";

export const runtime = "nodejs";

async function loadBlog(id, user) {
  await connectDB();
  const blog = await Blog.findById(id).catch(() => null);
  if (!blog) return { error: NextResponse.json({ error: "Blog not found" }, { status: 404 }) };
  if (user.role !== "admin" && String(blog.authorId) !== String(user._id)) {
    return { error: NextResponse.json({ error: "You can only manage your own blogs" }, { status: 403 }) };
  }
  return { blog };
}

export async function GET(req, { params }) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { blog, error } = await loadBlog(id, user);
  if (error) return error;
  return NextResponse.json({ blog });
}

export async function PUT(req, { params }) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { blog, error } = await loadBlog(id, user);
  if (error) return error;

  const body = await req.json();
  const data = sanitizeBlogInput(body, user);
  if (!data.shortTitle || !data.body || !data.slug) {
    return NextResponse.json({ error: "Title, slug and content are required" }, { status: 400 });
  }

  // If the highlight image changed, delete the old one from Cloudinary.
  if (blog.highlightImagePublicId && blog.highlightImagePublicId !== data.highlightImagePublicId) {
    await deleteBlogImage(blog.highlightImagePublicId);
  }

  // Editors cannot publish or unpublish; admin controls status.
  let status = blog.status;
  if (user.role === "admin" && ["draft", "published"].includes(body.status)) status = body.status;

  Object.assign(blog, data, { status });
  if (status === "published" && !blog.publishedAt) blog.publishedAt = new Date();
  try {
    await blog.save();
  } catch (err) {
    if (err.code === 11000) return NextResponse.json({ error: "A blog with this slug already exists" }, { status: 409 });
    throw err;
  }
  return NextResponse.json({ blog });
}

export async function DELETE(req, { params }) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  // Only admin can delete blogs.
  if (user.role !== "admin") return NextResponse.json({ error: "Only admin can delete blogs" }, { status: 403 });
  const { id } = await params;
  const { blog, error } = await loadBlog(id, user);
  if (error) return error;
  await deleteBlogImage(blog.highlightImagePublicId);
  await blog.deleteOne();
  return NextResponse.json({ ok: true });
}
