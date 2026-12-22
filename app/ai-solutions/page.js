import AiSolutionPage from "@/components/services/ai-solutions/AiSolutionPage";
import { AI_HUB_SEO } from "@/data/ai-seo-content";
import { serviceMetadata, serviceSchemaGraph, JsonLd } from "@/lib/seo-service";

export const metadata = serviceMetadata({
  title: AI_HUB_SEO.title,
  description: AI_HUB_SEO.description,
  keywords: AI_HUB_SEO.keywords,
  path: AI_HUB_SEO.path,
});

const schemaGraph = serviceSchemaGraph({
  title: AI_HUB_SEO.title,
  description: AI_HUB_SEO.description,
  path: AI_HUB_SEO.path,
  serviceName: AI_HUB_SEO.serviceName,
  serviceType: AI_HUB_SEO.serviceType,
  faqs: AI_HUB_SEO.faqs,
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "AI Solutions", path: "/ai-solutions" },
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd graph={schemaGraph} />
      <AiSolutionPage />
    </>
  );
}
