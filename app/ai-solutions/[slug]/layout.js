
import { aiInnerServicesMeta, SITE_URL } from "@/data/ai-inner-services-meta";
import { notFound } from "next/navigation";

function getServiceMeta(slug) {
  return aiInnerServicesMeta.find(
    (service) => service.slug === slug
  ) ?? null;
}

function getAbsoluteUrl(path) {
  return new URL(path, SITE_URL).toString();
}

// Dynamic SEO metadata for each AI inner service page.

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceMeta(slug);

  // Fallback metadata when SEO data is unavailable
  if (!service) {
    const title = `${slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")} | Marketing Potter`;

    return {
      metadataBase: new URL(SITE_URL),
      title,
      description:
        "Explore our AI solutions and intelligent technology services. Discover how Marketing Potter helps businesses grow with innovative AI solutions.",
      robots: {
        index: false,
        follow: true,
      },
      openGraph: {
        type: "website",
        title,
        description:
          "Discover intelligent AI solutions and technology services by Marketing Potter.",
        url: getAbsoluteUrl(`/ai-solutions/${slug}`),
        siteName: "Marketing Potter",
      },
      twitter: {
        card: "summary",
        title,
        description:
          "Discover AI solutions by Marketing Potter.",
      },
    };
  }

  // Existing metadata logic
  const canonicalUrl = getAbsoluteUrl(service.path);
  const ogImageUrl = getAbsoluteUrl(service.ogImage);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      absolute: service.metaTitle,
    },
    description: service.metaDescription,
    applicationName: "Marketing Potter",
    authors: [{ name: "Marketing Potter", url: SITE_URL }],
    creator: "Marketing Potter",
    publisher: "Marketing Potter",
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
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "Marketing Potter",
      title: service.metaTitle,
      description: service.metaDescription,
      locale: "en_IN",
      images: [{
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: service.ogImageAlt,
        type: "image/jpeg",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [{
        url: ogImageUrl,
        alt: service.ogImageAlt,
      }],
    },
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}


export default async function AiSolutionPageSlug({
  children,
  params,
}) {
  const { slug } = await params;
  const service = getServiceMeta(slug);

   if (!service) {
    return children;
  }

  const pageUrl = getAbsoluteUrl(service.path);
  const ogImageUrl = getAbsoluteUrl(service.ogImage);

  const faqs = service.faqs ?? [];

  // Structured data for the current service page.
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
        inLanguage: "en-IN",
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.metaTitle,
        serviceType: service.metaKeywords?.[0] ?? service.slug,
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
        keywords: service.metaKeywords?.join(", "),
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
            name: "AI Solutions",
            item: getAbsoluteUrl("/ai-solutions"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.metaTitle,
            item: pageUrl,
          },
        ],
      },

      // Include FAQ schema only when FAQs are configured.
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
