import Home from "@/components/home/Home";
import React from "react";
import { HOME_FAQS } from "@/lib/home-faqs";

const SITE_URL = process.env.SITE_URL || "https://marketingpotter.com";
const LOGO_URL = `${SITE_URL}/logo/marketing-potter.jpg`;
const TITLE = "Digital Marketing Agency in Greater Noida | SEO, Google Ads & Meta Ads | Marketing Potter";
const DESCRIPTION =
  "Marketing Potter is a digital marketing agency in Greater Noida, Delhi NCR helping small businesses get more calls, WhatsApp chats and enquiries with SEO services, Google Ads, Meta Ads and landing pages. Transparent pricing, enquiries tracked, no false guarantees.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "digital marketing agency in Greater Noida",
    "digital marketing agency in Noida",
    "digital marketing company in Delhi NCR",
    "SEO agency in Greater Noida",
    "SEO services in Delhi NCR",
    "local SEO Greater Noida",
    "Google Ads agency in Noida",
    "Meta Ads agency in Delhi NCR",
    "Facebook and Instagram ads agency Greater Noida",
    "lead generation agency in Greater Noida",
    "website development company in Greater Noida",
    "best digital marketing agency near me",
    "Marketing Potter",
  ],
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Marketing Potter",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: LOGO_URL,
        width: 627,
        height: 150,
        alt: "Marketing Potter — Digital Tech Agency in Greater Noida for SEO, ads, web, apps and AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: LOGO_URL, alt: "Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" }],
  },
};

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Marketing Potter",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: LOGO_URL, width: 627, height: 150 },
      inLanguage: "en-IN",
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Marketing Potter",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: LOGO_URL, width: 627, height: 150 },
      image: LOGO_URL,
      description: DESCRIPTION,
      email: "contact.marketingpotter@gmail.com",
      telephone: "+91-76683-62967",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Greater Noida",
        addressRegion: "Delhi NCR",
        addressCountry: "IN",
      },
      areaServed: ["Greater Noida", "Noida", "Ghaziabad", "Delhi NCR", "India"],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-76683-62967",
        email: "contact.marketingpotter@gmail.com",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      sameAs: [
        "https://www.linkedin.com/in/the-marketing-potter",
        "https://www.instagram.com/marketingpotter/",
        "https://www.facebook.com/marketingpotter.in",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital marketing services",
        itemListElement: [
          ["SEO Services", "/digital-marketing/seo-services"],
          ["Google Ads Management", "/digital-marketing/google-ads-services"],
          ["Meta Ads Management", "/digital-marketing/meta-ads-agency"],
          ["Lead Generation", "/digital-marketing/lead-generation"],
          ["Social Media Marketing", "/digital-marketing/social-media-marketing"],
          ["Website Development", "/website-devlopment/business-website"],
          ["Landing Pages", "/website-devlopment/landing-pages"],
        ].map(([name, path]) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, url: `${SITE_URL}${path}` },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: HOME_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

function page() {
  return (
    <>
      <div hidden aria-hidden="true" style={{ display: "none" }}>
        <script
          type="application/ld+json"
        style={{ display: "none" }}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
          }}
        />
      </div>
      <Home />
    </>
  );
}

export default page;
