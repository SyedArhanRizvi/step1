
import {
  digitalMarketingInnerMeta,
  SITE_URL,
} from "@/data/digital-marketing-inner-services-meta";

import { notFound } from "next/navigation";

function getServiceMeta(slug) {
  return (
    digitalMarketingInnerMeta.filter(
      (service) => service.slug === slug
    )[0] ?? null
  );
}

function getAbsoluteUrl(path) {
  return new URL(path, SITE_URL).toString();
}

// Dynamic SEO metadata for digital marketing inner service pages.
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = getServiceMeta(slug);

  if (!service) {
    return {
      title: "Page Not Found | Marketing Potter",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = getAbsoluteUrl(service.path);
  const ogImageUrl = getAbsoluteUrl(service.ogImage);

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      absolute: service.metaTitle,
    },

    description: service.metaDescription,

    applicationName: "Marketing Potter",

    authors: [
      {
        name: "Marketing Potter",
        url: SITE_URL,
      },
    ],

    creator: "Marketing Potter",
    publisher: "Marketing Potter",

    category: "Digital Marketing",

    keywords: service.metaKeywords,

    alternates: {
      canonical: canonicalUrl,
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

    referrer: "origin-when-cross-origin",

    // Open Graph Protocol
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "Marketing Potter",
      title: service.metaTitle,
      description: service.metaDescription,
      locale: "en_IN",

      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: service.ogImageAlt,
          type: "image/jpeg",
        },
      ],
    },

    // Twitter / X Card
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

    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

// Dynamic layout and JSON-LD structured data.
export default async function DigitalMarketingSlug({
  children,
  params,
}) {
  const { slug } = await params;

  const service = getServiceMeta(slug);

  if (!service) {
    notFound();
  }

  const pageUrl = getAbsoluteUrl(service.path);
  const ogImageUrl = getAbsoluteUrl(service.ogImage);

  const faqs = service.faqs ?? [];

  // Structured data for the current digital marketing service.
  const jsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Marketing Potter",
        url: SITE_URL,
      },

      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Marketing Potter",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-IN",
      },

      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.metaTitle,
        description: service.metaDescription,

        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },

        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImageUrl,
        },

        about: {
          "@id": `${pageUrl}#service`,
        },

        mainEntity: {
          "@id": `${pageUrl}#service`,
        },

        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },

        inLanguage: "en-IN",
      },

      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,

        name: service.metaTitle,

        serviceType: [
          "Search Engine Optimization",
          "On-Page SEO",
          "Off-Page SEO",
          "Technical SEO",
          "Local SEO",
          "SEO Audit Services",
          "Answer Engine Optimization",
          "Generative Engine Optimization",
        ],

        description: service.metaDescription,

        url: pageUrl,

        provider: {
          "@id": `${SITE_URL}/#organization`,
        },

        areaServed: [
          {
            "@type": "Country",
            name: "India",
          },
          {
            "@type": "AdministrativeArea",
            name: "Delhi NCR",
          },
        ],

        keywords: service.metaKeywords.join(", "),
      },

      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Digital Marketing",
            item: getAbsoluteUrl("/digital-marketing"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "SEO Services",
            item: pageUrl,
          },
        ],
      },

      // Generate FAQ schema from the selected service's FAQ array.
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faqpage`,
              url: pageUrl,

              isPartOf: {
                "@id": `${pageUrl}#webpage`,
              },

              mainEntity: faqs.map((faq) => ({
                "@type": "Question",

                name: faq.question,

                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
