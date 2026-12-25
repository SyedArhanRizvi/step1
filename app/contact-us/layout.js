import { SITE_URL, OG_IMAGE } from "@/lib/site-url";
const PAGE_URL = `${SITE_URL}/contact-us`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Contact Us | Digital Marketing Agency in Greater Noida | Marketing Potter",
  description:
    "Contact Marketing Potter, a digital marketing agency in Greater Noida, Delhi NCR. Call or WhatsApp +91 76683 62967 for SEO services, Google Ads, Meta Ads and lead generation.",
  keywords: [
    "contact digital marketing agency Greater Noida",
    "SEO agency contact Noida",
    "Google Ads agency Delhi NCR",
    "Meta Ads agency Greater Noida",
    "lead generation agency contact",
    "Marketing Potter contact",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Contact Marketing Potter | Greater Noida, Delhi NCR",
    description:
      "Call or WhatsApp +91 76683 62967 for SEO, Google Ads and Meta Ads that generate real enquiries.",
    url: PAGE_URL,
    siteName: "Marketing Potter",
    type: "website",
    locale: "en_IN",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Marketing Potter | Greater Noida, Delhi NCR",
    description: "Call or WhatsApp +91 76683 62967 for SEO, Google Ads and Meta Ads that generate real enquiries.",
    images: [OG_IMAGE],
  },
};

export default function ContactUsLayout({ children }) {
  return <>{children}</>;
}
