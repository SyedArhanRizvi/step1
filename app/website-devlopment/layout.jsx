import { serviceMetadata } from "@/lib/seo-service";

export const WEBSITE_HUB_PATH = "/website-devlopment";
export const WEBSITE_HUB_TITLE = "Website Development Company, Greater Noida | Marketing Potter";
export const WEBSITE_HUB_DESCRIPTION =
  "Website development in Greater Noida, Delhi NCR for calls, WhatsApp chats and enquiries — business, ecommerce and landing pages. Talk to Marketing Potter.";

export const metadata = serviceMetadata({
  title: WEBSITE_HUB_TITLE,
  description: WEBSITE_HUB_DESCRIPTION,
  keywords: [
    "website development company in Greater Noida",
    "website development services in Delhi NCR",
    "web design company in Greater Noida",
    "website development cost in Greater Noida",
    "business website development",
    "ecommerce website development",
    "landing page design services",
    "custom web application development",
    "SEO-friendly website development",
    "website developer in Noida",
  ],
  path: WEBSITE_HUB_PATH,
});


export default function WebsiteDevelopmentLayout({ children }) {
  // Hub JSON-LD lives in page.js so it does not leak onto [slug] pages.
  return <>{children}</>;
}
