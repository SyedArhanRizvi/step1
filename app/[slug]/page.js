import { notFound } from "next/navigation";
import singleBlogs from "@/blogs-json/single-blogs";
import BlogDetail from "@/components/blogs/BlogDetail";
import { getPublishedDbBlogs, getPublishedDbBlog } from "@/lib/public-blogs";

export const dynamic = "force-dynamic"; 

// 1. Dynamic SEO Metadata (Server Side)
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = singleBlogs.find((b) => b.slug === slug) || (await getPublishedDbBlog(slug));

  if (!blog) return { title: "Blog Not Found" };

  return {
    title: blog.metaTitle || blog.longTitle || blog.shortTitle || `${blog.title} | Blog`,
    description: blog.metaDescription || blog.highlight || blog.excerpt || blog.description || "Read our latest insights",
    keywords: blog.metaKeywords || blog.tags || [],
  };
}

// 2. Main Page Server Component
export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  // Fetch Dynamic Target Article
  const blog = singleBlogs.find((item) => item.slug === slug) || (await getPublishedDbBlog(slug));

  if (!blog) {
    return notFound();
  }

  // Compute Category Counts dynamically from dataset
  const dbBlogs = await getPublishedDbBlogs();
  const allBlogs = [...dbBlogs, ...singleBlogs.filter((b) => !dbBlogs.some((d) => d.slug === b.slug))];
  const categoryCounts = allBlogs.reduce((acc, currentBlog) => {
    const cat = currentBlog.category || "General";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const dynamicCategories = Object.keys(categoryCounts).map((catName) => ({
    name: catName,
    count: categoryCounts[catName],
  }));

  // Fetch Latest Articles (Excluding active blog)
  const latestBlogs = allBlogs
    .filter((b) => b.slug !== slug)
    .slice(0, 3);

  // Fetch Related Articles by Category or Matching Tags
  const relatedBlogs = allBlogs
    .filter(
      (b) =>
        b.slug !== slug &&
        (b.category === blog.category ||
          b.tags?.some((t) => blog.tags?.includes(t)))
    )
    .slice(0, 3);

  const finalRelatedBlogs =
    relatedBlogs.length > 0
      ? relatedBlogs
      : allBlogs.filter((b) => b.slug !== slug).slice(0, 3);

  // Pass calculated data directly into Client Component
  return (
    <BlogDetail
      blog={blog}
      dynamicCategories={dynamicCategories}
      latestBlogs={latestBlogs}
      finalRelatedBlogs={finalRelatedBlogs}
    />
  );
}