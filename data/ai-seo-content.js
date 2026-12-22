// Single source of truth for AI Solutions SEO: metadata, visible SEO
// content and visible FAQs. Layouts build schema from `faqs` here, and the
// page components render the same `faqs`, so schema always matches the page.
// Honest positioning only: founder-led, Greater Noida / Delhi NCR, serving
// businesses across India online or by appointment. No invented metrics,
// guarantees, testimonials or prices — cost answers explain scope factors.

export const AI_HUB_SEO = {
  slug: "ai-solutions",
  path: "/ai-solutions",
  keyword: "AI solutions and automation services in India",
  serviceName: "AI Solutions and Automation Services",
  serviceType: "AI automation, AI agents, chatbots, RAG development and LLM integration",
  title: "AI Solutions & Automation in India | Marketing Potter",
  description:
    "AI solutions from Greater Noida, Delhi NCR: automation, AI agents, chatbots, RAG and LLM integration for businesses across India, built around real workflows.",
  keywords: [
    "AI solutions in India",
    "AI automation services in India",
    "AI agent development company",
    "AI chatbot development in Delhi NCR",
    "RAG development services",
    "LLM integration services",
    "AI solutions in Greater Noida",
    "AI company in Delhi NCR",
  ],
  h1: "AI Solutions & Automation Services in India",
  intro: [
    "Marketing Potter is a founder-led digital tech agency in Greater Noida, Delhi NCR. We build practical AI solutions for businesses across India — starting from one real workflow, such as slow lead follow-up, repeated document handling or the same customer questions arriving every day — rather than selling AI for its own sake.",
    "Depending on the problem, that can mean workflow automation, a custom AI agent, a website or WhatsApp chatbot, a RAG system that answers from your own documents, or LLM features inside software you already use. Meetings are online or by appointment, and every build keeps a person in control of decisions that matter.",
  ],
  sections: [
    {
      h2: "Which AI solution fits your business problem?",
      body: "Start with the bottleneck, not the technology. If staff copy data between tools, look at automation. If a task needs several steps across systems, an AI agent may fit. If customers wait for answers, a chatbot helps. If answers live in your documents, RAG grounds them. If your product needs search, summaries or extraction, LLM integration adds that inside your software.",
      links: [
        { href: "/ai-solutions/ai-automation", label: "AI automation services" },
        { href: "/ai-solutions/ai-agents", label: "AI agent development" },
        { href: "/ai-solutions/chatbots", label: "AI chatbot development" },
        { href: "/ai-solutions/rag-development", label: "RAG development services" },
        { href: "/ai-solutions/llm-integration", label: "LLM integration services" },
      ],
    },
    {
      h2: "How we build AI without overpromising",
      body: "We first map the current process, the data involved and what a good result looks like. Then we scope the smallest useful version, connect only the systems it needs, and test it on realistic examples from your business before launch. AI can still produce wrong answers, so we plan validation, source references where relevant, and human approval or handover for sensitive steps.",
    },
    {
      h2: "AI services in Greater Noida, Delhi NCR and across India",
      body: "We are based in Greater Noida and work with businesses in Noida, Ghaziabad, Delhi NCR and across India online or by appointment. To discuss a workflow, call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry through our contact page.",
      links: [{ href: "/contact-us", label: "Contact Marketing Potter" }],
    },
  ],
  faqs: [
    {
      question: "What AI solutions does Marketing Potter offer?",
      answer:
        "We offer AI workflow automation, custom AI agents, AI chatbots for websites and WhatsApp, RAG development that answers from your documents, and LLM integration into existing websites and software. We start by understanding your process and systems, then recommend the smallest build that solves the actual problem.",
    },
    {
      question: "How do I know if my business needs AI automation?",
      answer:
        "Look for work that is repetitive, time-consuming or delayed: copying data between tools, answering the same questions, qualifying leads by hand or searching across documents. Some problems are better solved with ordinary workflow automation and no AI at all — we will say so if that is the case.",
    },
    {
      question: "Can you integrate AI with our CRM, website or business software?",
      answer:
        "Usually, yes, where the system offers an API or another supported way to connect. We check what access you have, how data should flow and what permissions are safe before scoping the integration, so the AI only touches the records it needs.",
    },
    {
      question: "How much does an AI solution cost in India?",
      answer:
        "It depends on scope: the number of workflows and integrations, data preparation, the model used, security needs and testing. Budget for two parts — the one-time build and ongoing running costs such as model/API usage, hosting and maintenance. We quote after understanding your use case, rather than publishing a price that may not match your scope.",
    },
    {
      question: "How do you reduce wrong answers from AI?",
      answer:
        "By grounding answers in your approved content where possible, using structured outputs and validation rules, testing with realistic questions, and routing uncertain or sensitive cases to a person. These steps reduce errors but cannot remove them completely, which is why human oversight stays part of the design.",
    },
    {
      question: "Where are you based, and how do we start?",
      answer:
        "Marketing Potter is a founder-led agency in Greater Noida, Delhi NCR, serving businesses across India online or by appointment. Call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or use the contact page and describe the workflow you want to improve.",
    },
  ],
};

export const AI_INNER_SEO = [
  {
    slug: "ai-automation",
    path: "/ai-solutions/ai-automation",
    keyword: "AI automation services in India",
    serviceName: "AI Automation Services",
    serviceType: "AI workflow and business process automation",
    title: "AI Automation Services in India | Marketing Potter",
    description:
      "AI automation services from Greater Noida, Delhi NCR for lead follow-up, documents, CRM updates and support triage, with human approval where it matters.",
    keywords: [
      "AI automation services in India",
      "AI workflow automation",
      "business process automation",
      "AI automation company in Delhi NCR",
      "CRM automation services",
      "document processing automation",
    ],
    h1: "AI Automation Services in India",
    intro: [
      "Our AI automation services connect the tools you already use so repetitive work moves without manual copying: new enquiries are qualified and added to your CRM, documents are read and checked, support tickets are categorised and routed, and follow-ups go out on time.",
      "Marketing Potter is founder-led and based in Greater Noida, Delhi NCR, working with businesses across India online or by appointment. We automate one well-understood workflow first, measure it against your current process, and keep human approval on steps where a mistake would cost you.",
    ],
    sections: [
      {
        h2: "Workflows we can automate with AI",
        body: "Common starting points are lead capture and follow-up, invoice and document data extraction, customer support triage, CRM updates, report preparation and employee or customer onboarding steps. AI is used where the work involves understanding text or documents; simple, predictable steps use ordinary automation, which is cheaper and more reliable.",
        links: [
          { href: "/ai-solutions/ai-agents", label: "AI agents for multi-step tasks" },
          { href: "/ai-solutions/chatbots", label: "Chatbots for customer questions" },
        ],
      },
      {
        h2: "How an AI automation project runs",
        body: "We map the current process and its bottleneck, agree what success looks like (for example processing time, missed follow-ups or manual entries), build the workflow with your systems, and test it on real examples including edge cases. Errors and exceptions are routed to a person instead of failing silently.",
      },
      {
        h2: "Start with one workflow",
        body: "Tell us the process that eats your team's time. Call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry and we will scope the smallest useful automation first.",
        links: [{ href: "/contact-us", label: "Discuss an automation workflow" }],
      },
    ],
    faqs: [
      {
        question: "What processes can be automated with AI?",
        answer:
          "Processes with repeatable steps and accessible data: qualifying and following up leads, extracting data from invoices and documents, categorising support tickets or emails, updating CRM records, preparing reports and sending onboarding reminders. We review your workflow and advise which parts suit AI and which suit simple automation.",
      },
      {
        question: "Do I need AI for every automation?",
        answer:
          "No. Predictable, rule-based steps — moving approved data, sending reminders, updating a status — usually need only standard workflow automation. AI earns its place when the work involves reading documents, understanding messages or drafting context-aware replies.",
      },
      {
        question: "Can AI automation connect to our CRM and other tools?",
        answer:
          "Where your tools provide APIs or supported integrations, yes. We confirm access, permissions and data flow during scoping, and design the workflow so it only reads or updates the records it needs.",
      },
      {
        question: "How much does AI automation cost?",
        answer:
          "Cost depends on the number of workflows and integrations, document or data preparation, model usage and testing. Alongside the build, plan for running costs such as API usage, platform subscriptions and maintenance. We quote for your specific workflow after a scoping discussion.",
      },
      {
        question: "What happens when the automation makes a mistake?",
        answer:
          "We design for it: validation checks, confidence thresholds, logs of what the workflow did, and escalation to a team member for uncertain or sensitive cases. Important approvals stay with your staff.",
      },
      {
        question: "How do we measure whether automation is working?",
        answer:
          "Against a baseline agreed before the build — for example time per task, manual entries per week, response time or missed follow-ups. We compare the same measures after launch so you can see the change in your own numbers.",
      },
    ],
  },
  {
    slug: "ai-agents",
    path: "/ai-solutions/ai-agents",
    keyword: "AI agent development company in India",
    serviceName: "AI Agent Development Services",
    serviceType: "Custom AI agent development",
    title: "AI Agent Development Company in India | Marketing Potter",
    description:
      "Custom AI agent development in Greater Noida, Delhi NCR: agents that use your tools and data with clear limits, approvals and handover to your team.",
    keywords: [
      "AI agent development company",
      "AI agent development services in India",
      "custom AI agents",
      "AI agents for business",
      "multi-agent systems",
      "AI agent development in Delhi NCR",
    ],
    h1: "AI Agent Development Company in India",
    intro: [
      "An AI agent does more than reply: given a goal, it can look up information, use connected tools and complete several steps — for example checking an enquiry against your catalogue, updating the CRM and drafting a follow-up for your approval.",
      "As a founder-led agency in Greater Noida, Delhi NCR, Marketing Potter builds custom AI agents for businesses across India with clear boundaries: what the agent may do alone, what needs human approval, and when it must hand over to your team.",
    ],
    sections: [
      {
        h2: "What a custom AI agent can do for your business",
        body: "Typical agent work includes lead qualification and follow-up, support triage with suggested replies, order or booking lookups, document checks and internal reporting. The agent works through your existing systems and data rather than replacing them, so your team keeps one source of truth.",
        links: [
          { href: "/ai-solutions/ai-automation", label: "AI automation for defined workflows" },
          { href: "/ai-solutions/rag-development", label: "RAG so agents answer from your documents" },
        ],
      },
      {
        h2: "Agents with limits, approvals and logs",
        body: "Autonomy is a setting, not a promise. We define the tools an agent can call, the data it can see, spending or action limits, and approval steps for anything customer-facing or irreversible. Activity is logged so you can review what the agent did and improve it.",
      },
      {
        h2: "Discuss an AI agent for your workflow",
        body: "Describe the multi-step task your team repeats. Call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry — we will tell you honestly whether an agent, simpler automation or a chatbot fits best.",
        links: [{ href: "/contact-us", label: "Contact Marketing Potter" }],
      },
    ],
    faqs: [
      {
        question: "What is an AI agent, and how is it different from a chatbot?",
        answer:
          "A chatbot mainly converses. An AI agent can also take actions: it uses tools and APIs to look up records, update systems and complete multi-step tasks toward a goal, within limits you set. Many businesses start with a chatbot and add agent actions later.",
      },
      {
        question: "Can an AI agent integrate with our CRM or business software?",
        answer:
          "Yes, where those systems offer APIs or supported integrations. We scope exactly which records the agent can read or update, and keep permissions as narrow as the task allows.",
      },
      {
        question: "How much does custom AI agent development cost?",
        answer:
          "It depends on how many tools and systems the agent uses, how much data preparation and testing is needed, and the approval and security controls required. Running costs for model usage, hosting and monitoring are separate from the build. We quote after scoping your workflow.",
      },
      {
        question: "Can AI agents work without human supervision?",
        answer:
          "They can run routine, low-risk steps on their own, but we recommend human approval for customer-facing messages, payments, deletions or anything hard to reverse. The level of autonomy is agreed per task, not assumed.",
      },
      {
        question: "Are AI agents secure for business use?",
        answer:
          "Security depends on design: least-privilege access, authentication, careful handling of documents, provider data terms and logging. We agree what data the agent may process and who can access it before building.",
      },
      {
        question: "Do AI agents need ongoing maintenance?",
        answer:
          "Yes. Models, APIs and your own processes change, so agents need monitoring, output checks and periodic tuning. We can include maintenance and improvement support in the engagement scope.",
      },
    ],
  },
  {
    slug: "rag-development",
    path: "/ai-solutions/rag-development",
    keyword: "RAG development services in India",
    serviceName: "RAG Development Services",
    serviceType: "Retrieval-augmented generation (RAG) development",
    title: "RAG Development Services in India | Marketing Potter",
    description:
      "RAG development services in Greater Noida, Delhi NCR: connect an LLM to your documents and knowledge base for grounded answers with sources and access control.",
    keywords: [
      "RAG development services",
      "retrieval augmented generation",
      "RAG chatbot development",
      "AI knowledge base",
      "document search with AI",
      "RAG development in Delhi NCR",
    ],
    h1: "RAG Development Services in India",
    intro: [
      "Retrieval-augmented generation (RAG) connects a large language model to your own documents — product guides, policies, FAQs, manuals or internal knowledge — so answers come from your approved content instead of the model's general knowledge.",
      "Marketing Potter, a founder-led agency in Greater Noida, Delhi NCR, builds RAG systems for businesses across India: document ingestion, search, cited answers and access controls, tested against real questions from your customers or team.",
    ],
    sections: [
      {
        h2: "What a RAG system can power",
        body: "A customer support assistant that answers from your help content, an internal knowledge assistant for staff, or document search across contracts and manuals. Because answers are retrieved from your sources, they can show references, and updating a document updates future answers without retraining a model.",
        links: [
          { href: "/ai-solutions/chatbots", label: "Put RAG inside a chatbot" },
          { href: "/ai-solutions/llm-integration", label: "LLM integration into your software" },
        ],
      },
      {
        h2: "Accuracy, sources and access control",
        body: "RAG reduces made-up answers but does not eliminate them. We improve reliability with clean document preparation, retrieval tuning, source citations, test question sets and a clear fallback — such as saying the answer is not in the documents and offering human help. Private documents stay behind the same permissions your team already uses.",
      },
      {
        h2: "Start with your documents",
        body: "Share the kind of documents and questions involved. Call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry and we will scope a first RAG build around one knowledge base.",
        links: [{ href: "/contact-us", label: "Discuss a RAG project" }],
      },
    ],
    faqs: [
      {
        question: "What is RAG, in simple terms?",
        answer:
          "RAG (retrieval-augmented generation) first searches your documents for the passages relevant to a question, then asks a language model to answer using those passages. The answer is grounded in your content and can cite its sources.",
      },
      {
        question: "How is RAG different from fine-tuning?",
        answer:
          "RAG gives the model your information at question time, so content stays current and sources can be shown. Fine-tuning changes how a model behaves using training examples. For answering questions from business documents, RAG is usually the right first step.",
      },
      {
        question: "What documents can a RAG system use?",
        answer:
          "Guides, policies, FAQs, product catalogues, manuals, contracts and knowledge-base articles, in formats such as PDF, Word, web pages or database records. Document quality matters: clear, current source content produces better answers.",
      },
      {
        question: "Can answers show their sources?",
        answer:
          "Yes. We can include references to the documents or sections an answer came from, which helps users verify information and helps your team spot content gaps.",
      },
      {
        question: "How much does RAG development cost?",
        answer:
          "It depends on document volume and condition, the number of sources and channels, permission requirements and accuracy testing. Ongoing costs include model usage, vector storage or hosting and content updates. We quote after reviewing your documents and use case.",
      },
      {
        question: "How is our business data kept private?",
        answer:
          "Through access controls, authentication, least-privilege permissions and careful choice of model provider and data terms. We agree which documents are indexed, who can query them and what is sent to external services before building.",
      },
    ],
  },
  {
    slug: "chatbots",
    path: "/ai-solutions/chatbots",
    keyword: "AI chatbot development in Delhi NCR",
    serviceName: "AI Chatbot Development Services",
    serviceType: "AI chatbot development for websites and WhatsApp",
    title: "AI Chatbot Development in Delhi NCR | Marketing Potter",
    description:
      "AI chatbot development in Greater Noida, Delhi NCR for websites and WhatsApp: answer common questions, capture enquiries and hand over to a person when needed.",
    keywords: [
      "AI chatbot development in Delhi NCR",
      "chatbot development services",
      "WhatsApp chatbot development",
      "website chatbot",
      "AI chatbot for lead generation",
      "chatbot development company in India",
    ],
    h1: "AI Chatbot Development in Delhi NCR",
    intro: [
      "A well-built AI chatbot answers the questions your customers ask again and again — services, prices you choose to publish, timings, location and next steps — and captures an enquiry when someone is ready to talk, including outside your working hours.",
      "Marketing Potter is a founder-led agency in Greater Noida, Delhi NCR, building chatbots for websites and WhatsApp for businesses across India. The chatbot answers from your approved content and hands over to a person whenever a question is complex, sensitive or outside its scope.",
    ],
    sections: [
      {
        h2: "What your chatbot can handle",
        body: "Common questions about services and products, lead capture with the details your team needs, appointment or callback requests, and guidance to the right page or person. Where useful, it can connect to your CRM so enquiries arrive organised instead of sitting in a chat window.",
        links: [
          { href: "/ai-solutions/rag-development", label: "Answer from your documents with RAG" },
          { href: "/ai-solutions/ai-automation", label: "Automate what happens after an enquiry" },
        ],
      },
      {
        h2: "Accurate answers and human handover",
        body: "The chatbot is grounded in your website content, FAQs and documents, with clear limits on what it may promise. If it cannot answer confidently, it says so and offers your phone, WhatsApp or contact form instead of guessing.",
      },
      {
        h2: "Add a chatbot to your website or WhatsApp",
        body: "Tell us the questions customers ask most. Call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry to scope your chatbot.",
        links: [{ href: "/contact-us", label: "Discuss a chatbot" }],
      },
    ],
    faqs: [
      {
        question: "What can an AI chatbot do for my business?",
        answer:
          "Answer common customer questions from your approved content, capture leads with useful details, take callback or appointment requests and route complex queries to your team. It works on your website and, where suitable, on WhatsApp.",
      },
      {
        question: "Can the chatbot answer from our documents and FAQs?",
        answer:
          "Yes. Using RAG, the chatbot retrieves answers from your website content, FAQs and documents, so responses reflect your services and policies and can be updated by updating the source content.",
      },
      {
        question: "What happens when the chatbot cannot help?",
        answer:
          "It hands over gracefully: it explains its limit and offers your phone number, WhatsApp or contact form, passing along what the visitor already shared so they do not repeat themselves.",
      },
      {
        question: "Can the chatbot connect to our CRM or booking system?",
        answer:
          "Where those systems offer APIs or supported integrations, yes — for example creating a lead record or checking appointment availability. We confirm access and permissions during scoping.",
      },
      {
        question: "How much does AI chatbot development cost?",
        answer:
          "It depends on channels (website, WhatsApp or both), knowledge-base size, integrations and handover requirements. Running costs can include model usage, WhatsApp/platform fees, hosting and maintenance. We quote for your scope after a short discussion.",
      },
      {
        question: "Will a chatbot replace our support team?",
        answer:
          "No. It handles repetitive questions and enquiry capture so your team can focus on conversations that need judgement. Human handover is built in, not bolted on.",
      },
    ],
  },
  {
    slug: "llm-integration",
    path: "/ai-solutions/llm-integration",
    keyword: "LLM integration services in India",
    serviceName: "LLM Integration Services",
    serviceType: "Large language model (LLM) integration",
    title: "LLM Integration Services in India | Marketing Potter",
    description:
      "LLM integration services in Greater Noida, Delhi NCR: add search, summaries, extraction and chat to your website or software, with testing and cost controls.",
    keywords: [
      "LLM integration services",
      "large language model integration",
      "OpenAI integration services",
      "AI features for software",
      "generative AI integration",
      "LLM integration in Delhi NCR",
    ],
    h1: "LLM Integration Services in India",
    intro: [
      "LLM integration adds language intelligence to software you already run: search that understands questions, summaries of long documents, extraction of structured data from emails and files, drafting assistance, or a chat interface over your own content.",
      "Marketing Potter is a founder-led digital tech agency in Greater Noida, Delhi NCR. We integrate suitable models into websites and applications for businesses across India, with testing, fallbacks and usage controls so quality and running costs stay predictable.",
    ],
    sections: [
      {
        h2: "LLM features we can add to your product",
        body: "Document and email summarisation, data extraction into your database or CRM, semantic search, content drafting with human review, classification and routing, and conversational interfaces. We choose the model for the task — capability, speed, cost and data terms — rather than defaulting to the biggest option.",
        links: [
          { href: "/ai-solutions/rag-development", label: "Ground answers in your documents with RAG" },
          { href: "/ai-solutions/ai-agents", label: "AI agents that act across systems" },
        ],
      },
      {
        h2: "Reliability, privacy and cost control",
        body: "Production LLM features need more than an API key: structured outputs, validation, test cases from real inputs, retries and fallbacks, logging, and limits on usage. We also agree what data may be sent to a model provider and check its retention terms before launch.",
      },
      {
        h2: "Add LLM features to your software",
        body: "Describe the feature and your current stack. Call or WhatsApp +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry and we will scope the integration.",
        links: [{ href: "/contact-us", label: "Discuss LLM integration" }],
      },
    ],
    faqs: [
      {
        question: "What is LLM integration?",
        answer:
          "It means connecting a large language model to your website, application or internal tools so it can understand and generate text as part of a real feature — such as search, summaries, extraction, classification or chat — with your data and business rules around it.",
      },
      {
        question: "Which LLM should we use?",
        answer:
          "It depends on the task: answer quality, speed, cost per request, language needs and data-privacy terms. We compare suitable options, including models from providers such as OpenAI, Anthropic and Google, against your requirements instead of locking you in by default.",
      },
      {
        question: "Can an LLM use our private company data?",
        answer:
          "Yes, typically through RAG: your documents are indexed and relevant passages are supplied at question time, with access controls. We agree what data is processed, where it is stored and which provider terms apply before building.",
      },
      {
        question: "How much does LLM integration cost?",
        answer:
          "Build cost depends on the feature, integrations, data preparation and testing. Running cost depends mainly on usage volume and model choice, plus hosting and monitoring. We estimate both during scoping so there are no surprises after launch.",
      },
      {
        question: "How do you keep LLM outputs reliable?",
        answer:
          "With structured outputs, validation rules, test sets built from realistic inputs, confidence checks, fallbacks and human review for sensitive actions. No setup makes every response correct, so the feature is designed to fail safely.",
      },
      {
        question: "Can you build an AI-powered application from scratch?",
        answer:
          "Yes — a focused application around one clear use case, or LLM features inside your existing product. We scope the smallest useful version first, then extend it based on real usage.",
      },
    ],
  },
];

export function getAiSeoBySlug(slug) {
  return AI_INNER_SEO.find((service) => service.slug === slug) ?? null;
}
