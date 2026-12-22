import WebsitePage from "@/components/services/website-development/WebsitePage";
import { JsonLd, serviceSchemaGraph } from "@/lib/seo-service";
import { WEBSITE_DEVELOPMENT_FAQS } from "@/data/website-development-faq";
import {
  WEBSITE_HUB_PATH,
  WEBSITE_HUB_TITLE,
  WEBSITE_HUB_DESCRIPTION,
} from "./layout";
import React from "react";

const schemaGraph = serviceSchemaGraph({
  title: WEBSITE_HUB_TITLE,
  description: WEBSITE_HUB_DESCRIPTION,
  path: WEBSITE_HUB_PATH,
  serviceName: "Website Development Services",
  serviceType: "Website Design and Development",
  faqs: WEBSITE_DEVELOPMENT_FAQS,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Website Development", path: WEBSITE_HUB_PATH },
  ],
});

function page() {
  return (
    <>
      <JsonLd graph={schemaGraph} />
      <WebsitePage />
    </>
  );
}

export default page;
