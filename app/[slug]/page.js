import { notFound } from "next/navigation";
import singleBlogs from "@/blogs-json/single-blogs";
import staticBlogs from "@/public/blogs/blogs";
import BlogDetail from "@/components/blogs/BlogDetail";
import { getPublishedDbBlogs, getPublishedDbBlog } from "@/lib/public-blogs";

export const dynamic = "force-dynamic";

import { SITE_URL, OG_IMAGE_URL } from "@/lib/site-url";

async function findBlog(slug) {
  return (
    staticBlogs.find((b) => b.slug === slug) ||
    singleBlogs.find((b) => b.slug === slug) ||
    (await getPublishedDbBlog(slug))
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await findBlog(slug);
  if (!blog) return { title: "Blog Not Found" };
  const title = blog.metaTitle || blog.longTitle || blog.shortTitle || `${blog.title} | Blog`;
  const description = blog.metaDescription || blog.highlight || blog.excerpt || blog.description || "Read our latest insights";
  // Social scrapers reject SVG og:images; blog banners are SVG, so fall
  // back to the generated 1200x630 PNG unless the banner is a raster image.
  const rawImage = blog.highlightImage || "";
  const image =
    rawImage && !/\.svg(\?|$)/i.test(rawImage)
      ? rawImage.startsWith("http")
        ? rawImage
        : `${SITE_URL}${rawImage}`
      : OG_IMAGE_URL;
  return {
    title,
    description,
    keywords: blog.metaKeywords || blog.tags || [],
    alternates: { canonical: `${SITE_URL}/${slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${slug}`,
      type: "article",
      publishedTime: blog.publishedAt || undefined,
      authors: [blog.author || "Arhan Sabzwari"],
      images: [{ url: image, alt: blog.imageAlt || title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await findBlog(slug);
  if (!blog) return notFound();

  const dbBlogs = await getPublishedDbBlogs();
  const seen = new Set();
  const allBlogs = [...staticBlogs, ...dbBlogs, ...singleBlogs].filter((b) => {
    if (!b.slug || seen.has(b.slug)) return false;
    seen.add(b.slug);
    return true;
  });

  const categoryCounts = allBlogs.reduce((acc, currentBlog) => {
    const cat = currentBlog.category || "General";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const dynamicCategories = Object.keys(categoryCounts).map((catName) => ({
    name: catName,
    count: categoryCounts[catName],
  }));

  const latestBlogs = allBlogs.filter((b) => b.slug !== slug).slice(0, 3);
  const relatedBlogs = allBlogs
    .filter(
      (b) =>
        b.slug !== slug &&
        (b.category === blog.category || b.tags?.some((t) => blog.tags?.includes(t)))
    )
    .slice(0, 3);
  const finalRelatedBlogs =
    relatedBlogs.length > 0 ? relatedBlogs : allBlogs.filter((b) => b.slug !== slug).slice(0, 3);

  // Social scrapers reject SVG og:images; blog banners are SVG, so fall
  // back to the generated 1200x630 PNG unless the banner is a raster image.
  const rawImage = blog.highlightImage || "";
  const image =
    rawImage && !/\.svg(\?|$)/i.test(rawImage)
      ? rawImage.startsWith("http")
        ? rawImage
        : `${SITE_URL}${rawImage}`
      : OG_IMAGE_URL;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/${slug}#article`,
        headline: blog.longTitle || blog.shortTitle,
        description: blog.metaDescription || blog.highlight,
        image,
        author: { "@type": "Person", name: blog.author || "Arhan Sabzwari" },
        publisher: {
          "@type": "Organization",
          name: "Marketing Potter",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/logo/marketing-potter.jpg` },
        },
        datePublished: blog.publishedAt || undefined,
        mainEntityOfPage: `${SITE_URL}/${slug}`,
        articleSection: blog.category,
        keywords: (blog.metaKeywords || blog.tags || []).join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
          { "@type": "ListItem", position: 3, name: blog.shortTitle || blog.longTitle, item: `${SITE_URL}/${slug}` },
        ],
      },
      ...(Array.isArray(blog.faqs) && blog.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: blog.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        style={{ display: "none" }}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
        }}
      />
      <BlogDetail
        blog={blog}
        dynamicCategories={dynamicCategories}
        latestBlogs={latestBlogs}
        finalRelatedBlogs={finalRelatedBlogs}
      />
    </>
  );
}
