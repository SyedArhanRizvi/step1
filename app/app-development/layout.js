import { mobileAppHubMeta } from "@/data/mobile-app-dev-meta";
import { serviceMetadata } from "@/lib/seo-service";

export const metadata = serviceMetadata({
  title: mobileAppHubMeta.metaTitle,
  description: mobileAppHubMeta.metaDescription,
  keywords: mobileAppHubMeta.metaKeywords,
  path: mobileAppHubMeta.path,
});


export default function MobileDevelopmentLayout({ children }) {
  // Hub JSON-LD lives in page.js so it does not leak onto [slug] pages.
  return <>{children}</>;
}
