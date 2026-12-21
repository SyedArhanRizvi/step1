import { WORK_FAQS } from "@/lib/work-faqs";

const SITE_URL = process.env.SITE_URL || "https://marketingpotter.com";
const PAGE_URL = `${SITE_URL}/our-work`;
const LOGO_URL = `${SITE_URL}/logo/marketing-potter.jpg`;
const TITLE = "Our Work | Digital Marketing Portfolio — SEO, Google Ads & Meta Ads | Marketing Potter";
const DESCRIPTION =
  "See Marketing Potter's digital marketing work for businesses in Greater Noida, Noida and Delhi NCR: local SEO, Google Ads, Meta Ads, landing pages and business websites tracked by calls, WhatsApp chats and enquiries.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "digital marketing portfolio Greater Noida",
    "SEO work Delhi NCR",
    "Google Ads case studies Noida",
    "Meta Ads agency work",
    "lead generation portfolio",
    "website development portfolio Greater Noida",
    "Marketing Potter our work",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Marketing Potter",
    type: "website",
    locale: "en_IN",
    images: [{ url: LOGO_URL, width: 627, height: 150, alt: "Marketing Potter work — SEO, websites and apps from Greater Noida, Delhi NCR" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: LOGO_URL, alt: "Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" }],
  },
};

const PROJECTS = [
  "High-performance web and full-funnel growth for Comfortify",
  "Custom equipment catalog and admin engine for Top Medical Equipments",
  "Interior web and ad funnels for Sophisticate Decor",
  "B2B and B2C artisan commerce ecosystem for LaCraf",
  "High-trust medical portfolio and social presence for Dr. Aazma",
];

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: LOGO_URL, width: 627, height: 150 },
      inLanguage: "en-IN",
      mainEntity: {
        "@type": "ItemList",
        name: "Marketing Potter digital marketing projects",
        itemListElement: PROJECTS.map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name,
            creator: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      },
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Marketing Potter",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: LOGO_URL, width: 627, height: 150 },
      email: "contact.marketingpotter@gmail.com",
      telephone: "+91-76683-62967",
      address: { "@type": "PostalAddress", addressLocality: "Greater Noida", addressRegion: "Delhi NCR", addressCountry: "IN" },
      areaServed: ["Greater Noida", "Noida", "Ghaziabad", "Delhi NCR", "India"],
      sameAs: [
        "https://www.linkedin.com/in/the-marketing-potter",
        "https://www.instagram.com/marketingpotter/",
        "https://www.facebook.com/marketingpotter.in",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Our Work", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: WORK_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function OurWorkLayout({ children }) {
  return (
    <>
      <div hidden aria-hidden="true" style={{ display: "none" }}><script type="application/ld+json" style={{ display: "none" }} dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph).replace(/</g, "\\u003c") }} /></div>
      {children}
    </>
  );
}
