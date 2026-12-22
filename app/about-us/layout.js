import { ABOUT_FAQS } from "@/lib/about-faqs";

const SITE_URL = process.env.SITE_URL || "https://marketingpotter.com";
const PAGE_URL = `${SITE_URL}/about-us`;
const LOGO_URL = `${SITE_URL}/logo/marketing-potter.jpg`;
const TITLE = "About Us | Digital Marketing Agency in Greater Noida, Delhi NCR | Marketing Potter";
const DESCRIPTION =
  "Marketing Potter is a focused digital marketing agency in Greater Noida, Delhi NCR offering SEO services, Google Ads, Meta Ads, lead generation and website development for businesses across Noida, Delhi NCR and India.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "about Marketing Potter",
    "digital marketing agency in Greater Noida",
    "digital marketing agency in Noida",
    "SEO agency in Greater Noida",
    "SEO services in Delhi NCR",
    "Google Ads agency in Noida",
    "Meta Ads agency in Delhi NCR",
    "lead generation agency in Greater Noida",
    "website development company in Greater Noida",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "About Marketing Potter | Digital Marketing Agency in Greater Noida",
    description:
      "SEO, Google Ads and Meta Ads agency in Greater Noida, Delhi NCR, focused on calls, WhatsApp chats and genuine enquiries.",
    url: PAGE_URL,
    siteName: "Marketing Potter",
    type: "website",
    locale: "en_IN",
    images: [{ url: LOGO_URL, width: 627, height: 150, alt: "Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Marketing Potter | Digital Marketing Agency in Greater Noida",
    description: "SEO services, Google Ads and Meta Ads for businesses in Greater Noida, Noida and Delhi NCR.",
    images: [{ url: LOGO_URL, alt: "Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" }],
  },
};

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#organization` },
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
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About Us", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: ABOUT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function AboutUsLayout({ children }) {
  return (
    <>
      <div hidden aria-hidden="true" style={{ display: "none" }}><script type="application/ld+json" style={{ display: "none" }} dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph).replace(/</g, "\\u003c") }} /></div>
      {children}
    </>
  );
}
