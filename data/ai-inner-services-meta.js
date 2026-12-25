// Derived from data/ai-seo-content.js (single source of truth for AI inner
// page metadata + visible FAQs). Kept for existing imports; do not add
// separate titles/FAQs here or schema and visible content will drift.
import { AI_INNER_SEO } from "./ai-seo-content";

export const SITE_URL = "https://marketingpotter.com";

export const aiInnerServicesMeta = AI_INNER_SEO.map((service) => ({
  slug: service.slug,
  path: service.path,
  metaTitle: service.title,
  metaDescription: service.description,
  metaKeywords: service.keywords,
  // OG/Twitter use the site logo via lib/seo-service.jsx; the previous
  // per-slug /ai-solutions/<slug>/*-og.jpg files do not exist in public/.
  ogImage: "/logo/marketing-potter.jpg",
  ogImageAlt: "Marketing Potter - digital tech agency in Greater Noida, Delhi NCR",
  faqs: service.faqs.map((faq, index) => ({ id: index + 1, ...faq })),
}));

export function getAiInnerServiceMeta(slug) {
  return aiInnerServicesMeta.find((service) => service.slug === slug) ?? null;
}
