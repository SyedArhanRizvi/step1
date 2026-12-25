import { getPublishedDbBlogs } from "@/lib/public-blogs";
import staticBlogs from "@/public/blogs/blogs";
import BlogExplorer from "@/components/blogs/BlogExplorer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Digital Marketing & Web Development Blog | Marketing Potter",
  description:
    "Practical blogs from Marketing Potter, digital tech agency in Greater Noida, Delhi NCR: SEO, Google Ads, Meta Ads, websites, AI automation and lead generation.",
  keywords: ["digital marketing blog", "SEO blog India", "Google Ads vs Meta Ads", "web development blog Delhi NCR"],
  alternates: { canonical: "https://marketingpotter.com/blogs" },
  openGraph: {
    title: "Marketing Potter Blog - SEO, Ads, Websites & AI",
    description: "Practical guidance on turning impressions and website visits into calls, WhatsApp chats and enquiries.",
    url: "https://marketingpotter.com/blogs",
    type: "website",
    images: [{ url: "https://marketingpotter.com/logo/marketing-potter.jpg", alt: "Marketing Potter - Digital Tech Agency in Greater Noida, Delhi NCR" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketing Potter Blog - SEO, Ads, Websites & AI",
    description: "Practical guidance on turning impressions and website visits into enquiries.",
    images: ["https://marketingpotter.com/logo/marketing-potter.jpg"],
  },
};

// Send only plain, serialisable fields to the client component.
const toCard = (b) => {
  const date = b.publishedAt || b.createdAt;
  return {
    slug: b.slug,
    shortTitle: b.shortTitle,
    highlight: b.highlight,
    highlightImage: b.highlightImage,
    imageAlt: b.imageAlt || "",
    imageTitle: b.imageTitle || "",
    category: b.category || "General",
    readTime: b.readTime || null,
    author: b.author || "Marketing Potter",
    publishedAt: date ? new Date(date).toISOString().slice(0, 10) : "",
  };
};

export default async function Page() {
  const dbBlogs = await getPublishedDbBlogs();
  const bySlug = new Map([...staticBlogs, ...dbBlogs].map((b) => [b.slug, toCard(b)]));
  return <BlogExplorer blogs={[...bySlug.values()]} />;
}