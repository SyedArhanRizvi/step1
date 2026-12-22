import { getAiSeoBySlug } from "@/data/ai-seo-content";
import { serviceMetadata, serviceSchemaGraph, JsonLd } from "@/lib/seo-service";

// Only slugs in data/ai-seo-content.js route (page.jsx 404s the rest via
// services/aiSulutions.js). Unknown slugs get noindex fallback metadata.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getAiSeoBySlug(slug);
  if (!service) {
    return {
      title: { absolute: "AI Solutions | Marketing Potter" },
      description:
        "AI automation, AI agents, chatbots, RAG development and LLM integration from Marketing Potter, Greater Noida, Delhi NCR.",
      robots: { index: false, follow: true },
    };
  }
  return serviceMetadata({
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    path: service.path,
  });
}

export default async function AiSolutionSlugLayout({ children, params }) {
  const { slug } = await params;
  const service = getAiSeoBySlug(slug);
  if (!service) return children;

  const schemaGraph = serviceSchemaGraph({
    title: service.title,
    description: service.description,
    path: service.path,
    serviceName: service.serviceName,
    serviceType: service.serviceType,
    faqs: service.faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "AI Solutions", path: "/ai-solutions" },
      { name: service.serviceName, path: service.path },
    ],
  });

  return (
    <>
      <JsonLd graph={schemaGraph} />
      {children}
    </>
  );
}
