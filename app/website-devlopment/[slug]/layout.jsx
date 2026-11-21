// app/website-devlopment/[slug]/layout.jsx

import {
  SITE_URL,
  getWebsiteInnerServiceMeta,
} from "@/data/website-inner-services-meta";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getWebsiteInnerServiceMeta(slug);

  if (!service) {
    return {
      title: "Website Development Services | Marketing Potter",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const canonicalUrl = `${SITE_URL}${service.path}`;
  const ogImageUrl = `${SITE_URL}${service.ogImage}`;

  return {
    metadataBase: new URL(SITE_URL),

    // Standard SEO metadata
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.metaKeywords,

    applicationName: "Marketing Potter",

    alternates: {
      canonical: service.path,
    },

    // Crawler directives
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },

    // Open Graph Protocol: Facebook, LinkedIn and other platforms
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "Marketing Potter",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [
        {
          url: ogImageUrl,
          alt: service.ogImageAlt,
        },
      ],
    },

    // Twitter / X social sharing
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [
        {
          url: ogImageUrl,
          alt: service.ogImageAlt,
        },
      ],
    },
  };
}

export default async function WebsiteServices({ children, params }) {
  const { slug } = await params;
  const service = getWebsiteInnerServiceMeta(slug);

  if (!service) {
    return <>{children}</>;
  }

  const pageUrl = `${SITE_URL}${service.path}`;

  // Structured data uses the same FAQ content as the configuration.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.metaTitle,
        description: service.metaDescription,
        mainEntity: {
          "@id": `${pageUrl}#service`,
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Business Website Development",
        serviceType: "Business Website Design and Development",
        url: pageUrl,
        description: service.metaDescription,
        provider: {
          "@type": "Organization",
          name: "Marketing Potter",
          url: SITE_URL,
        },
        areaServed: [
          {
            "@type": "Place",
            name: "Delhi NCR, India",
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}