const SITE_URL = "https://marketingpotter.com";
const PAGE_URL = `${SITE_URL}/ai-solutions`;
const OG_IMAGE = `${SITE_URL}/images/og/ai-solutions.jpg`;

const PAGE_TITLE = "AI Automation & Development Services | Marketing Potter";

const PAGE_DESCRIPTION =
  "Automate business workflows with custom AI solutions, AI agents, chatbots, RAG development, LLM integration, and machine learning from Marketing Potter.";

const AI_FAQS = [
  {
    id: "1",
    question: "What AI Development Services can Marketing Potter offer?",
    answer:
      "We offer AI development and integration services to give you practical AI capabilities. These could include automating your workflows with AI, developing bespoke AI agents, chat bots, Retrieval Augmented Generation (RAG), Large Language Model (LLM) integration, machine learning and predictive analysis. We will start by understanding your business objectives, current systems and any challenges you have. We will then work out which AI capabilities can help and what scope is needed.",
  },
  {
    id: "2",
    question: "What processes can be automated with AI?",
    answer:
      "Processes like repetitive data entry can be automated. This could include processing inbound queries, categorising documents, pulling data, lead qualification, updating CRM, creating reports, routing requests and providing answers to common customer questions. It is important to understand your business, data and systems to know what opportunities you have. Marketing Potter can help identify workflows that can be automated to reduce manual effort, but ensuring important decisions are still being made.",
  },
  {
    id: "3",
    question: "How do I know if my business needs AI automation?",
    answer:
      "Start by looking at any processes which are taking up a lot of time for your staff members, involve lots of repetition with data entry, causing unnecessary delays or require searching across multiple systems. Not every process will need an AI solution, some issues will just be easier to resolve with standard workflow automation. We will work out if AI workflow automation or another solution is best for you by understanding your current process, business objective, data and desired outcome.",
  },
  {
    id: "4",
    question: "What are AI Agents and how can they help my business?",
    answer:
      "An AI agent uses AI models, tools and workflows to complete tasks with the aim of achieving a specific outcome. They could be used to pull data, categorise requests, call APIs, create responses, update business systems or orchestrate multiple actions. Marketing Potter can help create bespoke AI agents for your workflows, ensuring the correct boundaries, error handling and approvals are in place.",
  },
  {
    id: "5",
    question:
      "Can you integrate AI into our CRM, ERP, website or business systems?",
    answer:
      "Yes, we can integrate an AI solution to utilise the correct AI capabilities with your systems. This could include updating your CRM, managing leads, providing internal reports, customer support, document processing or notifications. We will understand what integrations you have available, what access you have, data flow and any technical restrictions.",
  },
  {
    id: "6",
    question:
      "Can Marketing Potter create a bespoke AI Chat Bot for our website?",
    answer:
      "Yes, we can create an AI chat bot based around your website. This can be used to answer common questions, provide information about your products/services, help users find information, gather relevant information and pass complex queries to your team. This can be integrated with the correct knowledge bases and business systems. We will work out what the chat bot can do and what escalations should happen.",
  },
  {
    id: "7",
    question: "What is RAG development and why would I need it?",
    answer:
      "Retrieval Augmented Generation (RAG) links an AI model to the relevant information. This could include your business documentation, product guides, FAQs, policies or internal knowledge bases. This will allow the AI model to pull the relevant information to help provide contextual answers. Marketing Potter can create RAG development solutions within your customer support or knowledge bases. This will depend on your documentation, data access, what information needs retrieving and accuracy requirements.",
  },
  {
    id: "8",
    question: "Can you create a bespoke LLM solution using our company data?",
    answer:
      "Yes, we can look at how we can adapt an LLM powered application to use your knowledge and workflows. This could include RAG, prompt engineering, tool orchestration, fine tuning or a mixture of these. Using RAG to link your model to company documents is not the same as training or fine tuning. We will work out what the task is, what data you have available, any data privacy requirements and how the application should behave to recommend the correct bespoke AI development solution.",
  },
  {
    id: "9",
    question:
      "Can you create Machine Learning models and Predictive Analysis solutions?",
    answer:
      "Yes, if you have a clear prediction or classification requirement and relevant historical data then this could be a good solution. This could include predicting demand, scoring leads, analysing trends, segmenting customers or identifying patterns within your operations. Whether this is feasible will depend on the quality of your data, how many examples there are, how you want to measure the success and what decision it will help make. We will work out what the best model development project will be.",
  },
  {
    id: "10",
    question:
      "How do you minimise errors and hallucinations with AI applications?",
    answer:
      "AI models can produce incorrect information. We will ensure accuracy is considered within the solution. Depending on the application, this could include pulling relevant knowledge, citing sources, using structured outputs, well designed prompts, validation rules, test data, confidence checks and human approval. Whilst using a RAG system can help keep answers grounded, it will not completely remove hallucinations. We will work out what accuracy checks and escalations should happen.",
  },
  {
    id: "11",
    question:
      "How will you ensure our business data is safe with AI solutions?",
    answer:
      "This will depend on what data you are using, who is providing the AI, what infrastructure you are using and how the application is set up. A project may include access control, authentication, permissions, secure API communications, data minimisation and careful consideration of what documents are being used. We will also consider what terms the provider has regarding data, retention and privacy. We will work out what data can be processed, who can access it and what security requirements need to be met.",
  },
  {
    id: "12",
    question: "Will the AI automation take over our employees’ roles?",
    answer:
      "AI automation can take over some repetitive tasks but your employees can still handle any exceptions, complex customer queries and decisions. This will depend on the process and risk involved. Marketing Potter can design workflows to utilise AI to provide information or recommendations, whilst having a team member check or approve. We can include human approvals, escalations and clear ownership.",
  },
  {
    id: "13",
    question:
      "How much will bespoke AI development or AI workflow automation cost?",
    answer:
      "The cost of bespoke AI development will depend on how complex your workflow is, how many integrations are needed, how much data needs preparing, what model you are using, security requirements and what infrastructure you are deploying to. If you are looking to create a chat bot or automate one process this will have different requirements to creating a RAG platform or multi step AI agent integrating with multiple business systems. We will work out what the scope, complexity, infrastructure and any ongoing costs will be based on your use case and technical requirements.",
  },
  {
    id: "14",
    question: "How long will it take to develop an AI solution?",
    answer:
      "The time it will take to develop an AI solution will depend on how complex the solution is, how ready your data is, how many integrations are needed, how much access you have to your systems, how much testing is needed and how much you want to review. A small proof of concept may take less time than a full system handling sensitive information and integrating with multiple applications. Marketing Potter will work out what the main stages of implementation will be and what the estimated timescales will be based on your requirements.",
  },
  {
    id: "15",
    question: "How can I measure the value or ROI of AI automation?",
    answer:
      "The value of AI automation should be measured against a clear business objective. Depending on the workflow, this could include measuring how long each task takes, how much manual processing there is, how quickly you are responding, error rate, how quickly leads are followed up, cost per request processed or how many cases require human involvement. Marketing Potter can help you understand what your baseline is and what the best way to measure this will be. The actual results will depend on how well it is adopted, what the process is, quality of data, any ongoing costs and how accurate it is.",
  },
  {
    id: "16",
    question: "Do you offer monitoring, maintenance and support for AI?",
    answer:
      "Yes, we can offer monitoring, maintenance and support based on what is required. Depending on what system you are using this could include monitoring the workflow, troubleshooting any failed integrations, checking the quality of outputs, updating dependencies, managing any model or API changes, monitoring costs and improving knowledge retrieval or prompts. We can also help you prioritise improvements as your workflows change. We will work out what monitoring, escalation and maintenance will be included.",
  },
];

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    absolute: PAGE_TITLE,
  },

  description: PAGE_DESCRIPTION,

  applicationName: "Marketing Potter",

  authors: [
    {
      name: "Marketing Potter",
      url: SITE_URL,
    },
  ],

  creator: "Marketing Potter",
  publisher: "Marketing Potter",

  category: "AI Development and Business Automation",

  keywords: [
    "AI development services",
    "AI solutions",
    "AI automation services",
    "AI workflow automation",
    "custom AI development",
    "AI integration services",
    "AI agent development",
    "AI chatbot development",
    "RAG development",
    "retrieval augmented generation",
    "LLM integration services",
    "large language model integration",
    "custom AI agents",
    "machine learning development",
    "predictive analytics solutions",
    "business process automation with AI",
    "AI-powered business automation",
    "AI solutions company in India",
    "AI development company in Delhi NCR",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  referrer: "origin-when-cross-origin",

  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Marketing Potter",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Marketing Potter AI development services for workflow automation, AI agents, chatbots, RAG, and LLM integration",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: "Marketing Potter AI solutions for business automation and intelligent systems",
      },
    ],
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Marketing Potter",
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Marketing Potter",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${PAGE_URL}#service`,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#service`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "AI Automation & Development Services",
      serviceType: [
        "AI development",
        "AI workflow automation",
        "AI agent development",
        "AI chatbot development",
        "Retrieval-augmented generation (RAG)",
        "Large language model integration",
        "Machine learning and predictive analytics",
      ],
      url: PAGE_URL,
      description: PAGE_DESCRIPTION,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: [
        {
          "@type": "Country",
          name: "India",
        },
        {
          "@type": "AdministrativeArea",
          name: "Delhi NCR",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Solutions",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faqpage`,
      url: PAGE_URL,
      isPartOf: {
        "@id": `${PAGE_URL}#webpage`,
      },
      mainEntity: AI_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function AiSolutionsLayout({ children }) {
  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
