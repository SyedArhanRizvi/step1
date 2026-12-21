import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import PageView from "@/models/PageView";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectDB();
  const today = new Date().toISOString().slice(0, 10);
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const [totalViews, todayViews, weekViews, topPages, daily, published, drafts] = await Promise.all([
    PageView.countDocuments(),
    PageView.countDocuments({ date: today }),
    PageView.countDocuments({ date: { $gte: weekAgo } }),
    PageView.aggregate([{ $group: { _id: "$path", views: { $sum: 1 } } }, { $sort: { views: -1 } }, { $limit: 10 }]),
    PageView.aggregate([{ $match: { date: { $gte: weekAgo } } }, { $group: { _id: "$date", views: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
    Blog.countDocuments({ status: "published" }),
    Blog.countDocuments({ status: "draft" }),
  ]);
  return NextResponse.json({ totalViews, todayViews, weekViews, topPages, daily, published, drafts });
}
