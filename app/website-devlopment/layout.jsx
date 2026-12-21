import { WEBSITE_DEVELOPMENT_FAQS } from "@/data/website-development-faq";

const SITE_URL = process.env.SITE_URL || "https://marketingpotter.com";
const PAGE_PATH = "/website-devlopment";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "Website Development Company in Delhi NCR | Marketing Potter";

const PAGE_DESCRIPTION =
  "Get a fast, responsive, SEO-friendly website from Marketing Potter in Delhi NCR. We build business websites, e-commerce stores, landing pages and custom web apps.";

const OG_IMAGE =
  `${SITE_URL}/website-development/service/best-web-development.jpg`;

export const metadata = {
  metadataBase: new URL(SITE_URL),

  // Search engine metadata
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  // Google ignores meta keywords for rankings, but included as requested.
  keywords: [
    "website development company in Delhi NCR",
    "website development services in Delhi NCR",
    "web design company in Delhi NCR",
    "business website development",
    "corporate website development",
    "e-commerce website development",
    "custom web application development",
    "landing page development",
    "SaaS platform development",
    "SEO-friendly website development",
    "responsive website design",
  ],

  // Canonical URL
  alternates: {
    canonical: PAGE_PATH,
  },

  // Open Graph for Facebook, LinkedIn and other social previews
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: "Marketing Potter",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: "High-performance website development, responsive design, and technical SEO by Marketing Potter",
      },
    ],
  },

  // Twitter / X sharing card
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: "Website development and performance optimization services by Marketing Potter",
      },
    ],
  },

  // Allow search engines to index and follow links
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

// FAQ structured data
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}#faq`,
  "url": PAGE_URL,
  "mainEntity": WEBSITE_DEVELOPMENT_FAQS.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

export default function WebsiteDevelopment({ children }) {
  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}