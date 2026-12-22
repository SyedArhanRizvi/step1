import { mobileAppInnerServiceMeta } from "@/data/mobile-app-dev-meta";
import { JsonLd, serviceMetadata, serviceSchemaGraph } from "@/lib/seo-service";

function findPageMeta(slug) {
  return mobileAppInnerServiceMeta.find((item) => item.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageMeta = findPageMeta(slug);

  if (!pageMeta) {
    return serviceMetadata({
      title: "Mobile App Development in Greater Noida | Marketing Potter",
      description:
        "Explore Android, iOS and cross-platform mobile app development services from Marketing Potter in Greater Noida, Delhi NCR, serving businesses across India.",
      path: "/app-development",
    });
  }

  return serviceMetadata({
    title: pageMeta.metaTitle,
    description: pageMeta.metaDescription,
    keywords: pageMeta.metaKeywords,
    path: pageMeta.path,
  });
}

export default async function MobileDevelopmentSlugLayout({ children, params }) {
  const { slug } = await params;
  const pageMeta = findPageMeta(slug);

  if (!pageMeta) {
    return <>{children}</>;
  }

  const schemaGraph = serviceSchemaGraph({
    title: pageMeta.metaTitle,
    description: pageMeta.metaDescription,
    path: pageMeta.path,
    serviceName: pageMeta.serviceName,
    serviceType: pageMeta.serviceType,
    faqs: pageMeta.faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Mobile App Development", path: "/app-development" },
      { name: pageMeta.serviceName, path: pageMeta.path },
    ],
  });

  return (
    <>
      <JsonLd graph={schemaGraph} />
      {children}
    </>
  );
}
