import CustomSoftware from "@/components/custom-software/CustomSoftware";
import { customSoftwareHubMeta } from "@/data/custom-software-inner-services-meta";
import { serviceSchemaGraph, JsonLd } from "@/lib/seo-service";
import React from "react";

const schemaGraph = serviceSchemaGraph({
  title: customSoftwareHubMeta.metaTitle,
  description: customSoftwareHubMeta.metaDescription,
  path: customSoftwareHubMeta.path,
  serviceName: customSoftwareHubMeta.serviceName,
  serviceType: customSoftwareHubMeta.serviceType,
  faqs: customSoftwareHubMeta.faqs,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Custom Software Development", path: "/custom-software" },
  ],
});

function page() {
  return (
    <>
      <JsonLd graph={schemaGraph} />
      <CustomSoftware />
    </>
  );
}

export default page;
