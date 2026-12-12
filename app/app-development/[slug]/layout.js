import { SITE_URL, mobileAppInnerServiceMeta } from "@/data/mobile-app-dev-meta";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const pageMeta = mobileAppInnerServiceMeta.find(
    (item) => item.slug === slug
  );

  if (!pageMeta) {
    return {
      title: "Mobile App Development | Marketing Potter",
      description:
        "Explore mobile app development services from Marketing Potter.",
    };
  }

  const canonicalUrl = new URL(pageMeta.path, SITE_URL).toString();

  const ogImageUrl = pageMeta.ogImage
    ? new URL(pageMeta.ogImage, SITE_URL).toString()
    : undefined;

  return {
    metadataBase: new URL(SITE_URL),

    title: pageMeta.metaTitle,
    description: pageMeta.metaDescription,
    keywords: pageMeta.metaKeywords,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: pageMeta.metaTitle,
      description: pageMeta.metaDescription,
      url: canonicalUrl,
      siteName: "Marketing Potter",
      locale: "en_IN",
      type: "website",
      ...(ogImageUrl && {
        images: [
          {
            url: ogImageUrl,
            alt: pageMeta.ogImageAlt,
            width: 1200,
            height: 630,
          },
        ],
      }),
    },

    twitter: {
      card: "summary_large_image",
      title: pageMeta.metaTitle,
      description: pageMeta.metaDescription,
      ...(ogImageUrl && {
        images: [
          {
            url: ogImageUrl,
            alt: pageMeta.ogImageAlt,
          },
        ],
      }),
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default function MobileDevelopmentSlugLayout({ children }) {
  return <>{children}</>;
}