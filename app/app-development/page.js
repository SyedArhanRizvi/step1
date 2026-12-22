import MobileDevelopmentPage from "@/components/mobile-development/MobileDevelopmentPage";
import { JsonLd, serviceSchemaGraph } from "@/lib/seo-service";
import { mobileAppHubFaqs, mobileAppHubMeta } from "@/data/mobile-app-dev-meta";
import React from "react";

const schemaGraph = serviceSchemaGraph({
  title: mobileAppHubMeta.metaTitle,
  description: mobileAppHubMeta.metaDescription,
  path: mobileAppHubMeta.path,
  serviceName: mobileAppHubMeta.serviceName,
  serviceType: mobileAppHubMeta.serviceType,
  faqs: mobileAppHubFaqs,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Mobile App Development", path: "/app-development" },
  ],
});

function page() {
  return (
    <>
      <JsonLd graph={schemaGraph} />
      <MobileDevelopmentPage />
    </>
  );
}

export default page;
