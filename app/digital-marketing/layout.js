import { serviceMetadata } from "@/lib/seo-service";
import { DIGITAL_MARKETING_HUB } from "@/data/digital-marketing-hub";

// Hub metadata + JSON-LD via the shared service helper (logo OG image;
// the previous /images/og/digital-marketing-agency.jpg did not exist).
export const metadata = serviceMetadata({
  title: DIGITAL_MARKETING_HUB.title,
  description: DIGITAL_MARKETING_HUB.description,
  keywords: DIGITAL_MARKETING_HUB.keywords,
  path: DIGITAL_MARKETING_HUB.path,
});


export default function DigitalMarketingLayout({ children }) {
  // Hub JSON-LD lives in page.js so it does not leak onto [slug] pages.
  return <>{children}</>;
}
