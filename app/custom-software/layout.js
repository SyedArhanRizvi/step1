import { customSoftwareHubMeta } from "@/data/custom-software-inner-services-meta";
import { serviceMetadata } from "@/lib/seo-service";

// Hub metadata. Inner [slug] pages override this via generateMetadata in
// app/custom-software/[slug]/layout.js. Hub JSON-LD lives in page.js (not
// here) so hub FAQ/Service schema does not leak onto inner URLs, since
// this layout also wraps the [slug] segment.
export const metadata = serviceMetadata({
  title: customSoftwareHubMeta.metaTitle,
  description: customSoftwareHubMeta.metaDescription,
  keywords: customSoftwareHubMeta.metaKeywords,
  path: customSoftwareHubMeta.path,
});

export default function CustomSoftwareLayout({ children }) {
  return <>{children}</>;
}
