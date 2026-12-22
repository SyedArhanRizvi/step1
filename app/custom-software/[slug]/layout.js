import { getCustomSoftwareMeta } from "@/data/custom-software-inner-services-meta";
import { serviceMetadata, serviceSchemaGraph, JsonLd } from "@/lib/seo-service";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const meta = getCustomSoftwareMeta(slug);
  if (!meta) {
    return {
      title: { absolute: "Page Not Found | Marketing Potter" },
      robots: { index: false, follow: false },
    };
  }
  return serviceMetadata({
    title: meta.metaTitle,
    description: meta.metaDescription,
    keywords: meta.metaKeywords,
    path: meta.path,
  });
}

export default async function CustomSoftwareSlugLayout({ children, params }) {
  const { slug } = await params;
  const meta = getCustomSoftwareMeta(slug);
  if (!meta) return <>{children}</>;

  const schemaGraph = serviceSchemaGraph({
    title: meta.metaTitle,
    description: meta.metaDescription,
    path: meta.path,
    serviceName: meta.serviceName,
    serviceType: meta.serviceType,
    faqs: meta.faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Custom Software Development", path: "/custom-software" },
      { name: meta.serviceName, path: meta.path },
    ],
  });

  return (
    <>
      <JsonLd graph={schemaGraph} />
      {children}
    </>
  );
}
