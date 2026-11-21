/**
 * SEO metadata for /ai-solutions/[slug]
 *
 * Notes on the approach used for every entry below:
 * - metaTitle: kept under ~60 characters so it doesn't get truncated in
 *   Google's SERP, primary keyword placed first, brand-agnostic (add
 *   "| Marketing Potter" at render time if your template doesn't
 *   already append the brand suffix globally).
 * - metaDescription: kept in the ~150-160 character sweet spot, written
 *   as a human sentence (not a keyword list), leads with the core benefit,
 *   and ends with a soft call-to-action to lift click-through rate.
 * - metaKeywords: primary + secondary + long-tail intent phrases. Modern
 *   search engines don't rank off this tag directly, but it's kept here
 *   for internal SEO tracking, PPC seeding, and any tooling that still
 *   reads it - ordered highest-intent first.
 */

const metaData = [
  {
    slug: "ai-automation",
    metaTitle: "AI Automation Services | Custom Workflow Automation",
    metaDescription:
      "Automate repetitive business processes with AI that reads, decides, and acts - not just triggers. Cut manual work and errors across finance, HR, and support.",
    metaKeywords: [
      "AI automation services",
      "business process automation",
      "AI workflow automation",
      "intelligent process automation",
      "AI powered automation company",
      "automate manual business processes",
      "invoice automation AI",
      "AI automation for enterprise",
      "custom automation development",
      "AI vs RPA automation",
      "workflow automation agency",
      "automate customer support tickets",
    ],
  },
  {
    slug: "ai-agents",
    metaTitle: "AI Agent Development Services | Autonomous AI Agents",
    metaDescription:
      "Custom AI agents that complete tasks end-to-end - not just chat. From support resolution to research, we build autonomous agents with real guardrails.",
    metaKeywords: [
      "AI agent development services",
      "autonomous AI agents",
      "custom AI agent development",
      "AI agents for business",
      "agentic AI development company",
      "AI agent vs chatbot",
      "AI customer support agent",
      "AI sales agent development",
      "build AI agents for enterprise",
      "multi step AI agent",
      "tool calling AI agent",
      "AI automation agents",
    ],
  },
  {
    slug: "rag-development",
    metaTitle: "RAG Development Services | Enterprise AI Retrieval",
    metaDescription:
      "Enterprise RAG systems that ground every AI answer in your real data, with citations attached. Eliminate hallucinations across search, support, and compliance.",
    metaKeywords: [
      "RAG development services",
      "retrieval augmented generation development",
      "enterprise RAG architecture",
      "RAG development company",
      "AI hallucination prevention",
      "vector database development",
      "custom RAG pipeline",
      "AI knowledge base search",
      "semantic search development",
      "RAG for enterprise data",
      "AI document search company",
      "grounded AI answers with citations",
    ],
  },
  {
    slug: "chatbots",
    metaTitle: "AI Chatbot Development | Custom Conversational AI",
    metaDescription:
      "Custom AI chatbots that resolve tickets, qualify leads, and book appointments 24/7 - with natural conversation and clean human handoffs when it matters.",
    metaKeywords: [
      "AI chatbot development services",
      "custom conversational AI",
      "AI chatbot development company",
      "24/7 customer support chatbot",
      "AI chatbot for lead generation",
      "conversational AI for business",
      "AI chatbot for e-commerce",
      "build a custom chatbot",
      "AI chatbot integration",
      "AI chatbot vs live chat",
      "appointment booking chatbot",
      "AI support chatbot development",
    ],
  },
  {
    slug: "llm-integration",
    metaTitle: "LLM Integration Services | Embed AI Into Your Product",
    metaDescription:
      "Integrate OpenAI, Claude, or open-source LLMs directly into your product - with proper prompt engineering, cost controls, and fallback logic built in.",
    metaKeywords: [
      "LLM integration services",
      "integrate OpenAI into product",
      "Claude API integration company",
      "custom LLM integration",
      "embed AI into SaaS product",
      "LLM integration development",
      "AI copilot development",
      "prompt engineering services",
      "LLM cost optimization",
      "AI feature development for SaaS",
      "large language model integration company",
      "in-app AI assistant development",
    ],
  },
  {
    slug: "genai-applications",
    metaTitle: "Generative AI App Development | Custom GenAI Solutions",
    metaDescription:
      "Custom generative AI applications for text, image, and data - engineered for consistent output quality at real production scale, not just a demo.",
    metaKeywords: [
      "generative AI app development",
      "custom GenAI applications",
      "generative AI development company",
      "AI content generation platform",
      "generative AI product development",
      "synthetic data generation services",
      "AI image generation tool development",
      "build a generative AI product",
      "generative AI for business",
      "AI personalization engine development",
      "text generation application development",
      "GenAI software development company",
    ],
  },
];

export default metaData;