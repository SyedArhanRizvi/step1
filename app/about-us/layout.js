const SITE_URL = process.env.SITE_URL || "https://marketingpotter.com";
const PAGE_URL = `${SITE_URL}/about-us`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "About Us | Digital Marketing Agency in Greater Noida, Delhi NCR | Marketing Potter",
  description:
    "Marketing Potter is a founder-led digital marketing agency in Greater Noida, Delhi NCR offering SEO services, Google Ads, Meta Ads, lead generation and website development for businesses across Noida, Delhi NCR and India.",
  keywords: [
    "digital marketing agency in Greater Noida",
    "digital marketing agency in Noida",
    "SEO agency in Greater Noida",
    "SEO services in Delhi NCR",
    "Google Ads agency in Noida",
    "Meta Ads agency in Delhi NCR",
    "lead generation agency in Greater Noida",
    "website development company in Greater Noida",
    "Marketing Potter",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "About Marketing Potter | Digital Marketing Agency in Greater Noida",
    description:
      "Founder-led SEO, Google Ads and Meta Ads agency in Greater Noida, Delhi NCR, focused on calls, WhatsApp chats and genuine enquiries.",
    url: PAGE_URL,
    siteName: "Marketing Potter",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Marketing Potter | Digital Marketing Agency in Greater Noida",
    description:
      "SEO services, Google Ads and Meta Ads for businesses in Greater Noida, Noida and Delhi NCR.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Marketing Potter",
  url: PAGE_URL,
  mainEntity: {
    "@type": "ProfessionalService",
    name: "Marketing Potter",
    url: SITE_URL,
    email: "contact.marketingpotter@gmail.com",
    telephone: "+91-76683-62967",
    description:
      "Founder-led digital marketing agency in Greater Noida, Delhi NCR offering SEO services, Google Ads, Meta Ads, lead generation and website development.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Greater Noida",
      addressRegion: "Delhi NCR",
      addressCountry: "IN",
    },
    areaServed: ["Greater Noida", "Noida", "Delhi NCR", "India"],
    sameAs: [
      "https://www.linkedin.com/in/the-marketing-potter",
      "https://www.instagram.com/marketingpotter/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-76683-62967",
      email: "contact.marketingpotter@gmail.com",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  },
};

export default function AboutUsPageLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
