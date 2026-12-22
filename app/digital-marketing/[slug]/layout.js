import { notFound } from "next/navigation";
import {
  serviceMetadata,
  serviceSchemaGraph,
  JsonLd,
} from "@/lib/seo-service";
import { digitalMarketingInnerMeta } from "@/data/digital-marketing-inner-services-meta";

function getServiceMeta(slug) {
  return digitalMarketingInnerMeta.find((service) => service.slug === slug) ?? null;
}

// Dynamic SEO metadata for digital marketing inner service pages.
// OG/Twitter image comes from the shared helper (site logo): the
// per-service ogImage files referenced previously do not exist in public/.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceMeta(slug);

  if (!service) {
    return {
      title: "Page Not Found | Marketing Potter",
      robots: { index: false, follow: false },
    };
  }

  return serviceMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.metaKeywords,
    path: service.path,
  });
}

export default async function DigitalMarketingSlugLayout({ children, params }) {
  const { slug } = await params;
  const service = getServiceMeta(slug);

  if (!service) {
    notFound();
  }

  // FAQ schema uses service.faqs — the same array DMSlugPage renders
  // visibly, so schema and page content always match.
  const schemaGraph = serviceSchemaGraph({
    title: service.metaTitle,
    description: service.metaDescription,
    path: service.path,
    serviceName: service.serviceName,
    serviceType: service.serviceType,
    faqs: service.faqs ?? [],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Digital Marketing", path: "/digital-marketing" },
      { name: service.breadcrumbName, path: service.path },
    ],
  });

  return (
    <>
      <JsonLd graph={schemaGraph} />
      {children}
    </>
  );
}
