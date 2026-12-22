// Shared SEO helpers for Marketing Potter service pages.
// One consistent pattern: metadata + OG/Twitter + JSON-LD graph
// (WebPage, Service, ProfessionalService, BreadcrumbList, FAQPage).
import { SOCIAL_LINKS } from "@/lib/socials";

export const SITE_URL = process.env.SITE_URL || "https://marketingpotter.com";
export const LOGO_URL = `${SITE_URL}/logo/marketing-potter.jpg`;
export const PHONE = "+91-76683-62967";
export const EMAIL = "contact.marketingpotter@gmail.com";

export function serviceMetadata({ title, description, keywords, path, ogTitle, ogDescription }) {
  const url = `${SITE_URL}${path}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url,
      siteName: "Marketing Potter",
      type: "website",
      locale: "en_IN",
      images: [{ url: LOGO_URL, width: 627, height: 150, alt: "Marketing Potter — digital tech agency in Greater Noida, Delhi NCR" }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || title,
      description: ogDescription || description,
      images: [{ url: LOGO_URL, alt: "Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" }],
    },
  };
}

export function organizationSchema(description) {
  return {
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: "Marketing Potter",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 627, height: 150 },
    image: LOGO_URL,
    description,
    email: EMAIL,
    telephone: PHONE,
    founder: { "@type": "Person", name: "Arhan Rizvi", jobTitle: "Founder" },
    address: { "@type": "PostalAddress", addressLocality: "Greater Noida", addressRegion: "Delhi NCR", addressCountry: "IN" },
    areaServed: ["Greater Noida", "Noida", "Ghaziabad", "Delhi NCR", "India"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE,
      email: EMAIL,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.instagram, SOCIAL_LINKS.facebook],
  };
}

// faqs: [{question, answer}] — must match visible FAQ content on the page.
// breadcrumbs: [{name, path}]
export function serviceSchemaGraph({ title, description, path, serviceName, serviceType, faqs = [], breadcrumbs = [] }) {
  const url = `${SITE_URL}${path}`;
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      primaryImageOfPage: { "@type": "ImageObject", url: LOGO_URL, width: 627, height: 150 },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: serviceName,
      serviceType: serviceType || serviceName,
      description,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Greater Noida", "Noida", "Ghaziabad", "Delhi NCR", "India"],
    },
    organizationSchema(description),
  ];
  if (breadcrumbs.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: `${SITE_URL}${b.path}`,
      })),
    });
  }
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function JsonLd({ graph }) {
  // JSON-LD structured data: source only, never visible UI.
  // Next.js App Router has no metadata API for ld+json and React only
  // hoists <title>/<meta>/<link> (and async src scripts) into <head>, so
  // per-page schema is rendered as a native script tag in the page, as
  // Next.js docs recommend. Browsers never render <script> content; the
  // inline display:none plus the globals.css guard keep it hidden even
  // under CSS resets. Do NOT wrap in a div or use next/script (that would
  // remove it from the server-rendered source crawlers read).
  return (
    <script
      type="application/ld+json"
      style={{ display: "none" }}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
