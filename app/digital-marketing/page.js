import DigitalMarketingPage from "@/components/digital-marketing/DigitalMarketingPage";
import { JsonLd, serviceSchemaGraph } from "@/lib/seo-service";
import {
  DIGITAL_MARKETING_HUB,
  DIGITAL_MARKETING_FAQS,
} from "@/data/digital-marketing-hub";
import React from "react";

const schemaGraph = serviceSchemaGraph({
  title: DIGITAL_MARKETING_HUB.title,
  description: DIGITAL_MARKETING_HUB.description,
  path: DIGITAL_MARKETING_HUB.path,
  serviceName: DIGITAL_MARKETING_HUB.serviceName,
  serviceType: DIGITAL_MARKETING_HUB.serviceType,
  faqs: DIGITAL_MARKETING_FAQS,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Digital Marketing", path: DIGITAL_MARKETING_HUB.path },
  ],
});

function page() {
  return (
    <>
      <JsonLd graph={schemaGraph} />
      <DigitalMarketingPage />
    </>
  );
}

export default page;
