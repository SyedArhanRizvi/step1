import { getWebsiteInnerServiceMeta } from "@/data/website-inner-services-meta";
import websiteDevelopmentServices from "@/services/websiteDevelopment";
import { JsonLd, serviceMetadata, serviceSchemaGraph } from "@/lib/seo-service";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getWebsiteInnerServiceMeta(slug);
  if (!service) {
    return {
      title: "Website Development Services | Marketing Potter",
      robots: { index: false, follow: true },
    };
  }
  return serviceMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.metaKeywords,
    path: service.path,
  });
}

export default async function WebsiteServiceLayout({ children, params }) {
  const { slug } = await params;
  const service = getWebsiteInnerServiceMeta(slug);
  if (!service) return <>{children}</>;

  // FAQ schema reads the same source as the visible FAQ section
  // (services/websiteDevelopment.js) so schema and page always match.
  const visible = websiteDevelopmentServices.find((item) => item.slug === slug);
  const faqs = visible?.faq?.length ? visible.faq : service.faqs;

  const schemaGraph = serviceSchemaGraph({
    title: service.metaTitle,
    description: service.metaDescription,
    path: service.path,
    serviceName: service.serviceName || service.metaTitle,
    serviceType: service.serviceType,
    faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Website Development", path: "/website-devlopment" },
      { name: service.serviceName || service.metaTitle, path: service.path },
    ],
  });

  return (
    <>
      <JsonLd graph={schemaGraph} />
      {children}
    </>
  );
}
