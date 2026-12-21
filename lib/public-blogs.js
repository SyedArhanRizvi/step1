import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";

// Published blogs from MongoDB. Returns [] when DB is not configured,
// so the static blog pages keep working.
export async function getPublishedDbBlogs() {
  if (!process.env.MONGODB_URL && !process.env.MONGODB_URI) return [];
  try {
    await connectDB();
    const blogs = await Blog.find({ status: "published" }).sort({ publishedAt: -1 }).lean();
    return blogs.map((b) => ({ ...b, _id: String(b._id), authorId: b.authorId ? String(b.authorId) : undefined }));
  } catch { return []; }
}
export async function getPublishedDbBlog(slug) {
  const blogs = await getPublishedDbBlogs();
  return blogs.find((b) => b.slug === slug) || null;
}
