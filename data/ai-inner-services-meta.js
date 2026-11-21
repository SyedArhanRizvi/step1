// src/data/ai-inner-services-meta.js

export const SITE_URL = "https://marketingpotter.com";

export const aiInnerServicesMeta = [
  {
    slug: "ai-automation",

    path: "/ai-solutions/ai-automation",

    // SEO metadata
    metaTitle: "AI Automation Services in India | Marketing Potter",

    metaDescription:
      "Automate repetitive business tasks with custom AI workflows, intelligent agents, invoice processing, CRM integrations, and support automation from Marketing Potter.",

    metaKeywords: [
      "AI automation services",
      "AI automation solutions",
      "AI automation company",
      "AI workflow automation",
      "business process automation",
      "AI business process automation",
      "custom AI automation solutions",
      "intelligent workflow automation",
      "AI-powered workflow automation",
      "AI automation for businesses",
      "custom workflow automation",
      "AI automation and integration",
      "invoice processing automation",
      "automated invoice and expense processing",
      "AI customer support automation",
      "AI ticket triage",
      "AI-powered lead qualification",
      "CRM workflow automation",
      "HR onboarding automation",
      "AI agents for business processes",
      "business workflow automation services",
      "AI automation services in India",
      "AI automation company in Delhi NCR",
    ],

    // Social sharing image: ensure this file exists in the public directory.
    ogImage: "/ai-solutions/ai-automation/ai-automation-og.jpg",

    ogImageAlt:
      "Marketing Potter AI automation services for business workflows, invoice processing, customer support, HR onboarding, and CRM automation.",

    // FAQ content: keep synchronized with the visible FAQ section.
    faqs: [
      {
        id: 1,
        question:
          "What are AI automation solutions and how can they help my business?",
        answer:
          "AI automation solutions utilise artificial intelligence, business rules and integrated software solutions to complete repetitive tasks and multi-step processes. They can help with many different tasks within your business depending on your needs such as classifying inbound queries, data extraction from documents, updating CRM information, sending support tickets to the right team and generating reports. Marketing Potter can produce bespoke AI automation workflows for your business to help reduce manual processes and free up time for your team to take actions that require human judgement.",
      },
      {
        id: 2,
        question: "What processes can I automate with AI?",
        answer:
          "AI automation workflows can help with many different areas within your business including Finance & Operations, Customer Support, Sales, CRM and Onboarding. Some examples include extracting invoice details, identifying discrepancies in expenses, categorising support tickets, qualifying sales leads, generating follow up tasks, gathering onboarding documents and sending notifications. Processes that have clear goals, repeatable steps and easy to access data will have the most benefit. Marketing Potter will review your current workflow and advise you on what tasks would be best to use AI automation for and which would be better to use traditional automation for.",
      },
      {
        id: 3,
        question: "How should I get started with AI automation workflows?",
        answer:
          "Identify one repetitive process that takes up time, causes delays or requires employees to move data between multiple systems. Identify what steps are currently taking place and what the main bottleneck is. Decide how you want to measure the success of automating this process such as reducing processing time, reducing manual data entry or reducing missed follow ups. Marketing Potter can help you identify what would be the best process to start with to make sure it is achievable and set the scope of what is going to be automated. This will allow you to test and scale the automation to other workflows.",
      },
      {
        id: 4,
        question: "How does an AI automation workflow work?",
        answer:
          "Typically AI automations have three parts, a trigger, an AI automation and an action. The trigger could be a new email, a new form submission, database update or scheduled event. The AI part could be used to categorise, extract key information, summarise the request or make sense of unstructured text based on rules. The action will complete an approved step such as updating a CRM, sending a notification, generating a report or sending an exception to a human.",
      },
      {
        id: 5,
        question: "Can you integrate AI automation into my current systems?",
        answer:
          "If you have the required APIs, connections, permissions and access to integrate AI automation into your systems we can provide bespoke solutions to automate your current applications. Depending on your setup this could include integrating with your CRM(s), email, web forms, spreadsheets, databases, accountancy software, project management systems and internal APIs. Marketing Potter will review your current tools and data flow to see what is needed to integrate.",
      },
      {
        id: 6,
        question: "Can AI help with invoice and expense processing?",
        answer:
          "AI can help with processing invoices and expenses by automatically extracting information from the invoice or receipt, identifying the supplier and amount, categorising expenses and organising the data. A connected workflow can validate the data based on rules, check the purchase order information available, identify any missing information or discrepancies, alert the correct approver and send the information to an supported accountancy system. Marketing Potter can create the workflow based around your finance processes to ensure that payments and exceptions are still approved by a human.",
      },
      {
        id: 7,
        question: "Can AI help categorise customer support tickets/emails?",
        answer:
          "AI can be used to triage customer support tickets by analysing incoming emails, chats and tickets to identify the subject, categorise the query, identify where it should go and prioritise based on your rules. The workflow can search for relevant information in the knowledge base, generate a suggested response, update the ticket status and alert the correct team. Standard requests can be sent down an approved automated pathway but more sensitive, unsure or complex cases can be escalated to a human support agent. This will depend on your support system.",
      },
      {
        id: 8,
        question: "Can AI help qualify sales leads and update CRM?",
        answer:
          "AI can help qualify sales leads by analysing the form submissions, emails and conversations to extract customer details, summarise their requirements and categorise the enquiry. The workflow can then create/update CRM records, assign them to the right representative, set reminders and generate personalised follow up. Marketing Potter can help connect the steps to your current sales process. Rules will be set in place to qualify the leads, validate the data and escalate to the right people based around your business needs to ensure incomplete or unsure leads aren’t automatically approved.",
      },
      {
        id: 9,
        question: "Can AI help with onboarding and HR processes?",
        answer:
          "AI can help with onboarding by managing the admin processes once the candidate has accepted the role. Depending on your HR systems the workflow can send forms, gather required documents, create tasks for the HR and IT teams, schedule onboarding and alert the relevant team members. AI can also help organise documents or answer standard questions about policies using approved resources. Any sensitive decisions or exceptions should still be managed by the correct people. Permissions will be considered.",
      },
      {
        id: 10,
        question: "Do I need AI for all my automation workflows?",
        answer:
          "Traditional automation is often enough for predictable processes that have clear rules. For example transferring approved data between systems, setting reminders or updating statuses. When you need the automation to understand natural language, categorise different documents, extract information and generate context aware responses then AI can be more beneficial. Marketing Potter will use a combination of AI and traditional automation to avoid you paying for unnecessary model calls and causing unnecessary complexity to simple processes.",
      },
      {
        id: 11,
        question:
          "What happens if there is an error with the AI automation or other systems?",
        answer:
          "There can be errors with the AI outputs and other systems so this should be considered when designing the workflow. Depending on the use case there can be validation in place to ensure the inputs are correct, rules in place, duplicate checks, retries, alerts, logging, approval queues and escalations. If there is incomplete data or it can’t be safely completed the workflow can be set up to stop or escalate the case. Testing and monitoring requirements will be identified.",
      },
      {
        id: 12,
        question: "How secure is my data with AI automation?",
        answer:
          "This will depend on your data, systems, AI provider and how it is set up. An AI automation project may include authentication, permissions, restricted data access, secure API communications, validation and data retention. We will consider what data is being sent to external AI’s and how sensitive data should be handled. Marketing Potter will identify what security requirements are needed and set up the integrations based around the agreed requirements.",
      },
      {
        id: 13,
        question: "How much will AI automation cost?",
        answer:
          "The complexity of the workflow, how many integrations are needed, the quality of the data, AI model requirements, security requirements, testing and support will all impact the cost. Automating a simple lead routing workflow will be different to one that involves multiple systems for finance approvals. Marketing Potter will review your current process and desired outcome to provide you with an estimate. The proposal will outline what workflows, integrations, deliverables, milestones and relevant costs for software/AI usage will be needed.",
      },
      {
        id: 14,
        question: "How long will it take to set up a bespoke AI workflow?",
        answer:
          "This will depend on what process you are looking to automate, access to your systems, data quality, integration complexity, testing requirements and approvals. A targeted workflow with easy to access integrations will be different to one that involves multiple departments with multiple dependencies and sensitive decisions. Marketing Potter will map out the workflow and confirm the requirements before providing an estimated delivery. Testing will be carried out based on the agreed scope.",
      },
      {
        id: 15,
        question: "How can I measure return on investment from AI automation?",
        answer:
          "You can compare how well the automation is doing compared to your current process. Useful metrics to track could be how long tasks take to complete, how many records are being processed manually, how long invoices are taking to process, how long support tickets are taking to route, how quickly leads are being responded to, error rates and how many cases are needing human intervention. Take into consideration the setup costs, software subscriptions, AI usage and maintenance. Marketing Potter can help you identify what metrics to track during the planning stage but the actual savings will depend on the workflow, adoption and how well it performs.",
      },
      {
        id: 16,
        question:
          "Do you offer support and enhancements once the AI automation has gone live?",
        answer:
          "Yes we can offer support based on your agreed service requirements. Once the automation has gone live you may need to make changes to the workflow due to changes in APIs, business rules, different document formats or changes in external services. This can include monitoring the workflow, troubleshooting, updating integrations, checking the quality of the outputs, updating validation and improving exceptions handling. Marketing Potter can also help you scale from your initial workflow to other processes within your business once you have reviewed how well the automation is performing against your agreed goals.",
      },
    ],
  },

  {
    slug: "rag-development",

    path: "/ai-solutions/rag-development",

    // SEO metadata
    metaTitle: "RAG Development Services in India | Marketing Potter",

    metaDescription:
      "Build custom RAG solutions with Marketing Potter. Connect LLMs to business documents, databases, and knowledge bases for context-aware AI answers.",

    metaKeywords: [
      "RAG development services",
      "custom RAG development",
      "RAG development company",
      "retrieval augmented generation",
      "retrieval augmented generation development",
      "RAG solutions",
      "custom RAG solutions",
      "RAG AI development",
      "RAG chatbot development",
      "AI knowledge assistant development",
      "enterprise RAG development",
      "RAG application development",
      "document-based AI question answering",
      "AI document search",
      "intelligent document search system",
      "semantic search development",
      "vector database integration",
      "LLM integration services",
      "LLM-powered knowledge assistant",
      "business knowledge management AI",
      "private knowledge base chatbot",
      "AI chatbot trained on company data",
      "secure RAG development",
      "custom AI knowledge base",
      "RAG development services in India",
      "RAG development company in Delhi NCR",
    ],

    // Social sharing image
    ogImage: "/ai-solutions/rag-development/rag-development-og.jpg",

    ogImageAlt:
      "Marketing Potter custom RAG development services connecting business documents, vector databases, and large language models for intelligent AI knowledge assistants.",

    // FAQ content: keep synchronized with the visible FAQ section.
    faqs: [
      {
        id: 1,
        question:
          "What is Retrieval Augmented Generation (RAG)? How can it help my business?",
        answer:
          "Retrieval Augmented Generation (RAG) is an AI technology which links your business information to your LLM. When a question is asked, your linked documents, databases and knowledge sources will be searched for relevant information and this will be passed to your AI to give a more accurate answer. A custom RAG can be created to provide your business with intelligent knowledge assistants, search tools and chatbots to easily search your internal information.",
      },
      {
        id: 2,
        question:
          "How does a RAG chatbot differ to a standard ChatGPT chatbot?",
        answer:
          "A normal AI chatbot will give an answer by using the knowledge it already knows and the context given during the conversation. A RAG bot will search through your linked documents, databases and knowledge sources to find relevant information to give a more accurate answer. Instead of giving a generic answer, your custom RAG chatbot will search through your product documentation, FAQs, policies or internal knowledge base to give a more relevant answer. This is great if you want your chatbot to pull answers from your own business information, however RAG will only be accurate if the information is retrieved accurately.",
      },
      {
        id: 3,
        question: "What types of documents can I link to my RAG?",
        answer:
          "Your custom RAG solution can pull information from your PDFs, Word documents, web pages, product catalogues, company policies, FAQs, databases and internal knowledge base. Multiple sources can be used to build a searchable knowledge base for your employees or customers. During the implementation process we will look at the type of documents, data quality, permissions and whether they need any extra extraction. Scanned PDFs and complex tables may require extra processing such as OCR or document extraction.",
      },
      {
        id: 4,
        question: "How does a custom RAG solution work?",
        answer:
          "A RAG solution will typically have three main steps: ingest, search and respond. Information will first be ingested from your approved sources. This information will then be processed, split into meaningful chunks and turned into embeddings. These will then be indexed, usually within a vector database. Once a query is received, the system will search for relevant information. This will be passed onto your LLM to generate a natural language answer.",
      },
      {
        id: 5,
        question: "Can I get references to the documents in the answer?",
        answer:
          "Yes, your RAG AI application can be set up so that you can see where the information came from. Depending on how your documents are processed, your references can include the name of the document, page number, section or even a link to the source. This will allow your employees or customers to review the information. Marketing Potter can include this feature within the RAG development scope. As long as your source includes the meta data, we can include this.",
      },
      {
        id: 6,
        question:
          "How can we make sure answers are accurate and there is no hallucination?",
        answer:
          "Whilst RAG can help provide answers using your own information, there is no guarantee there will be no wrong answers. We will look at the quality of your documents, how well the text can be extracted, chunked, embedded and how relevant the information is. Depending on your application we can include extra steps to ensure answers are accurate. This could include filtering, ranking, source references, test questions, answer validation and default answers. We would test the system using realistic questions from your business to ensure the quality of your information retrieval and answer quality.",
      },
      {
        id: 7,
        question: "Can we update our documents after deployment?",
        answer:
          "Yes, your RAG knowledge base can be set up to allow new documents, updated information and old information to be removed. The ingest and index process will need to allow for these changes. Depending on how you want your system to be integrated, you can have scheduled, event driven or an upload interface. We will plan how your documents will be updated depending on your content sources and business needs so users are unlikely to receive answers to outdated information.",
      },
      {
        id: 8,
        question: "How can we ensure our business information is secure?",
        answer:
          "There is more to ensuring your information is secure than just linking your LLM to your private documents. We will ensure your RAG solution includes security features such as authentication, document permissions, user roles, secure integrations and ensuring your chosen AI and infrastructure providers handle data securely. If your employees have different levels of access, we will ensure the correct permissions are applied during the document search. Marketing Potter will consider these requirements when designing your architecture. We will define the security features based on your data sensitivity, integrations and deployment.",
      },
      {
        id: 9,
        question:
          "Can a custom RAG solution be integrated with our website/application/business software?",
        answer:
          "Yes, your RAG system can be delivered via APIs and integrated with your current website, mobile application, internal portal or support system. It can also be used to search through your supported databases, documents and business systems. An organisation can link their AI knowledge assistant to their current support system or internal application. Marketing Potter will review your current infrastructure and integration requirements to define how we will implement your solution.",
      },
      {
        id: 10,

        question: "What industries can use custom RAG development?",
        answer:
          "Custom RAG development can be used in businesses which need to search through lots of documents. In e-commerce and retail, RAG can be used to provide product knowledge assistants and support. In healthcare, it can be used to allow authorised professionals to search through verified medical documents and internal guidelines. In finance and insurance, teams can search through policies and compliance documents. Education providers, legal firms and professional service businesses can search through learning materials, contracts, research and internal documents. The system should have controls in place to ensure the correct people have access and there is human oversight.",
      },
      {
        id: 11,
        question: "Should we use a RAG solution or fine tune our LLM?",
        answer:
          "RAG and fine tuning can be used to solve different issues. RAG is useful if you need your AI application to search through your business documents, databases and knowledge sources. Fine tuning is used to change how your model behaves using the right training samples. If your main goal is to allow employees or customers to ask questions, RAG might be the best option. Marketing Potter will review your data, use case, answer requirements and maintenance requirements to advise you on whether to use a RAG solution, fine tune your LLM or both.",
      },
      {
        id: 12,
        question:
          "How much will a custom RAG development cost and how long will it take to develop?",
        answer:
          "The cost and time to develop a custom RAG solution will depend on how many data sources you have, the quality of your data, document types, ingest requirements, vector database chosen, LLM integration, permissions, application integration, testing and deployment requirements. A document question and answer assistant will have a completely different scope to an enterprise knowledge solution which integrates with multiple internal systems. Marketing Potter will first review your business requirements, example documents, users and integrations. We will then provide a project estimate and milestones. Costs should also be considered for hosting, model and infrastructure.",
      },
    ],
  },

  {
    slug: "ai-agents",

    path: "/ai-solutions/ai-agents",

    // SEO metadata
    metaTitle: "AI Agent Development Services in India | Marketing Potter",

    metaDescription:
      "Build custom AI agents for sales, customer support, and business operations. Marketing Potter connects LLMs, APIs, and business tools to automate multi-step workflows.",

    metaKeywords: [
      "AI agent development",
      "AI agent development services",
      "AI agent development company",
      "custom AI agent development",
      "custom AI agents",
      "AI agents for business",
      "business AI agents",
      "AI agent solutions",
      "intelligent AI agents",
      "autonomous AI agents",
      "AI agent integration",
      "AI-powered business automation",
      "AI agents for workflow automation",
      "LLM-powered AI agents",
      "AI agents with API integration",
      "multi-agent system development",
      "multi-agent AI solutions",
      "AI sales agents",
      "AI customer support agents",
      "AI agents for e-commerce",
      "AI agents for real estate",
      "AI agents for healthcare",
      "AI agents for finance",
      "AI agents for business operations",
      "custom AI agent development in India",
      "AI agent development company in Delhi NCR",
      "AI software development services",
      "AI automation and agent development",
    ],

    // Social sharing image
    ogImage: "/ai-solutions/ai-agents/ai-agents-og.jpg",

    ogImageAlt:
      "Marketing Potter custom AI agent development services for business automation, intelligent workflows, API integrations, and industry-specific AI solutions.",

    // FAQ content: keep synchronized with the visible FAQ section.
    faqs: [
      {
        id: 1,
        question: "What are AI agents and how do they work?",
        answer:
          "AI agents are intelligent software systems that can understand objectives, process information, select appropriate actions, and use connected tools to complete tasks. They can work with large language models (LLMs), APIs, business data, and external applications to handle multi-step workflows. Depending on their configuration and permissions, AI agents can support customer enquiries, lead qualification, data processing, order management, and business operations. Marketing Potter develops custom AI agents around your workflows, tools, and business requirements.",
      },
      {
        id: 2,
        question: "How can AI agents help my business?",
        answer:
          "AI agents can help reduce repetitive work, connect disconnected applications, and make routine business processes easier to manage. For example, sales AI agents can qualify incoming leads and update CRM records, customer support agents can retrieve information and respond to common enquiries, and operational agents can process information across connected systems. Marketing Potter develops AI agent solutions around your existing business processes so your team can spend less time on manual coordination and more time on customers, decisions, and growth.",
      },
      {
        id: 3,
        question: "What is the difference between AI agents and chatbots?",
        answer:
          "Traditional chatbots mainly focus on conversations, answering questions, and providing information. AI agents can go further by using connected tools and applications to complete defined tasks. For example, a chatbot might explain your returns policy, while an AI agent could retrieve an order, check the applicable return rules, initiate an approved return workflow, and update your system. The right choice depends on whether you need conversational assistance, task execution, or a combination of both.",
      },
      {
        id: 4,
        question: "What tasks can AI agents automate within my business?",
        answer:
          "AI agents can support many business workflows, including customer support, lead qualification, appointment coordination, email processing, invoice extraction, document analysis, order management, report generation, and CRM updates. They can also retrieve information from connected databases, communicate with business applications, and coordinate multi-step tasks. The most suitable opportunities usually involve repetitive processes with clear objectives, accessible information, and well-defined actions and permissions.",
      },
      {
        id: 5,
        question:
          "Can Marketing Potter develop custom AI agents for my business?",
        answer:
          "Yes. Marketing Potter develops custom AI agents based on your business objectives, processes, data sources, and existing technology. Depending on the use case, development may involve LLM integration, contextual data, tool calling, API connections, workflow orchestration, and defined permissions. Whether you need a sales agent, customer support agent, internal knowledge assistant, or a multi-step operational agent, we plan the implementation around the tasks it needs to perform and the systems it needs to access.",
      },
      {
        id: 6,
        question:
          "Can AI agents integrate with my existing CRM, ERP, and business applications?",
        answer:
          "Yes. AI agent integration can connect suitable business applications through APIs, webhooks, and supported connectors, depending on their available functionality and access permissions. This may include CRMs, ERP platforms, databases, e-commerce stores, websites, email systems, and communication tools. An AI agent can retrieve information, create or update records, trigger workflows, and perform approved actions across connected systems. Marketing Potter reviews your existing tools and integration requirements before defining the development approach.",
      },
      {
        id: 7,
        question: "How much does custom AI agent development cost?",
        answer:
          "The cost of custom AI agent development depends on the complexity of the tasks, number of workflows, selected AI models, connected tools, data sources, integrations, security requirements, and testing scope. A focused lead qualification agent has different requirements from a multi-agent system connected to several enterprise applications. You should also account for ongoing expenses such as model usage, API subscriptions, hosting, and maintenance. Marketing Potter reviews your requirements before preparing a project scope and cost estimate.",
      },
      {
        id: 8,
        question: "How long does it take to build a custom AI agent?",
        answer:
          "The development timeline depends on the agent's responsibilities, workflow complexity, data availability, integrations, approval requirements, and testing needs. An agent performing a few defined tasks may require a different development effort from a custom solution that coordinates multiple applications and business processes. Our process generally covers requirements analysis, workflow design, AI agent development, tool and API integration, testing, and deployment. Marketing Potter establishes estimated milestones after reviewing the actual project scope.",
      },
      {
        id: 9,
        question: "Are AI agents secure for business use?",
        answer:
          "AI agents can be designed with security controls appropriate to their tasks and the data they access. Depending on the application, these may include authentication, role-based permissions, restricted API access, secure communication, input validation, execution logs, and human approval for sensitive actions. Access should be limited to the information and operations each agent actually needs. Marketing Potter considers your business data, infrastructure, and security requirements when designing custom AI agent solutions. No AI system should be given unrestricted access to sensitive business operations.",
      },
      {
        id: 10,
        question:
          "Can AI agents make decisions and complete tasks independently?",
        answer:
          "AI agents can perform defined tasks using the tools, information, permissions, and rules provided to them. For example, an agent might categorise enquiries, retrieve order information, update a CRM, or prepare a report without requiring manual intervention at every step. However, independent execution should be limited according to the risk of each action. Sensitive activities involving payments, financial records, healthcare information, or customer accounts may require human review and explicit approval before execution.",
      },
      {
        id: 11,
        question: "Can AI agents generate leads and automate sales follow-ups?",
        answer:
          "Yes. AI sales agents can help capture incoming enquiries, extract customer requirements, qualify leads against predefined criteria, and organise follow-up activities. With suitable CRM and communication integrations, an agent can create or update customer records, retrieve relevant product or service information, schedule reminders, and prepare personalised responses. Marketing Potter can design these workflows around your existing sales process, helping reduce missed enquiries and giving sales representatives more time to build customer relationships and manage qualified opportunities.",
      },
      {
        id: 12,
        question: "Can AI agents provide 24/7 customer support?",
        answer:
          "AI customer support agents can handle configured support tasks outside normal business hours, including answering common questions, retrieving information from approved knowledge sources, and helping customers with supported requests. When connected to your CRM, order management, or support platform, they may also retrieve relevant customer information and initiate approved workflows. Complex, sensitive, or unresolved enquiries can be transferred to a human support representative with the relevant conversation context. The available support depends on the integrations, knowledge sources, and responsibilities defined for the agent.",
      },
      {
        id: 13,
        question:
          "What is the difference between AI agents and traditional automation?",
        answer:
          "Traditional automation generally follows predefined rules and conditions to execute predictable tasks, such as transferring information between applications or sending scheduled notifications. AI agents can interpret natural language, work with unstructured information, retrieve context, and select from permitted tools to complete more flexible tasks. For example, traditional automation may route a form submission based on a fixed field, while an AI agent may interpret the enquiry, extract its requirements, and recommend the appropriate next action. Many effective business solutions combine traditional automation with AI agents.",
      },
      {
        id: 14,
        question: "Do AI agents require ongoing maintenance and monitoring?",
        answer:
          "Yes. Like other software systems, AI agents need monitoring and occasional updates to remain aligned with changing business processes and connected services. Maintenance may include reviewing outputs, testing model changes, updating prompts and knowledge sources, checking API integrations, monitoring usage costs, and improving error handling. Marketing Potter can arrange post-deployment support according to your requirements, helping identify issues and adapt the agent as your workflows, tools, and data evolve.",
      },
      {
        id: 15,
        question:
          "Can multiple AI agents work together to automate complex business workflows?",
        answer:
          "Yes. A multi-agent system uses multiple specialised AI agents to coordinate different responsibilities within a larger workflow. For example, one agent might research incoming leads, another may qualify them, and another may update CRM records and prepare follow-ups. An orchestration layer manages task assignment, information exchange, execution order, and approval requirements. Multi-agent development can be useful for complex processes with distinct responsibilities, although a simpler single-agent or traditional automation approach may be more appropriate for straightforward tasks.",
      },
      {
        id: 16,
        question:
          "How do I get started with AI agent development at Marketing Potter?",
        answer:
          "Start by identifying a repetitive business process, operational bottleneck, or customer interaction that you want to improve. It helps to understand which tools your team currently uses, what information the agent needs, and which actions it should be allowed to perform. Marketing Potter will discuss your use case, review the relevant systems and data, identify suitable AI capabilities, and define the initial development scope. From there, we can outline the proposed architecture, integrations, estimated costs, and delivery milestones for your custom AI agent.",
      },
    ],
  },

  {
    slug: "llm-integration",

    path: "/ai-solutions/llm-integration",

    // SEO metadata
    metaTitle: "LLM Integration Services in India | Marketing Potter",

    metaDescription:
      "Integrate large language models into existing software or build AI-powered applications with LLM APIs, RAG, intelligent search, and workflow automation.",

    metaKeywords: [
      "LLM integration services",
      "LLM integration company",
      "large language model integration",
      "custom LLM integration",
      "LLM API integration",
      "LLM application development",
      "LLM development services",
      "AI integration services",
      "AI software development",
      "AI-powered application development",
      "custom AI application development",
      "integrate AI into existing software",
      "AI integration for business applications",
      "large language model development",
      "LLM-powered software development",
      "OpenAI API integration",
      "Claude API integration",
      "Gemini API integration",
      "RAG and LLM integration",
      "AI-powered workflow automation",
      "AI application development company",
      "enterprise LLM integration",
      "custom AI software development",
      "LLM integration services in India",
      "LLM integration company in Delhi NCR",
    ],

    // Social sharing image
    ogImage: "/ai-solutions/llm-integration/llm-integration-og.jpg",

    ogImageAlt:
      "Marketing Potter LLM integration services for AI-powered software, large language models, business applications, intelligent data processing, and workflow automation.",

    // FAQ content: keep synchronized with the visible FAQ section.
    faqs: [
      {
        id: 1,
        question: "What is LLM integration and how can it benefit my business?",
        answer:
          "LLM integration is where large language models can be connected to your applications, databases or processes. This can provide a range of benefits for your business depending on your requirements. You can utilise AI chat, document processing, information extraction, content creation, smart search and automation. We can provide bespoke LLM integration solutions to help improve your software, streamline repetitive processes and improve the experience for employees and customers.",
      },
      {
        id: 2,
        question:
          "Can you integrate AI into my website/web application/software?",
        answer:
          "Yes, we can integrate AI into your existing software. We can analyse your application and connect the right LLM API’s with your existing backend, APIs and processes. This can provide AI assistants, smart search, document summarisation, information extraction, recommendations and natural language. We will first look at your existing technology and processes to ensure the right integration method is deployed.",
      },
      {
        id: 3,
        question:
          "What features can I add to my application using large language models?",
        answer:
          "Large language models can provide a range of smart features to web applications, mobile applications, SaaS and enterprise applications. Common features include chatbots, email automation, summarisation, information extraction, smart search, text classification, content creation and natural language queries. The right API and database integration can allow these features to interact with your existing processes. We can help identify and implement the right AI features to benefit your users and business.",
      },
      {
        id: 4,
        question:
          "Can you integrate any LLM models into my business application?",
        answer:
          "Depending on your requirements, we can integrate any LLM models. The response quality, features, speed, cost, privacy and integration options will differ between models. Your application may use models such as OpenAI, Anthropic Claude, Google Gemini and others depending on what you need. We will identify the best option based on your use case and technical requirements.",
      },
      {
        id: 5,
        question: "Can LLM’s use private data from my company and databases?",
        answer:
          "Yes, LLM applications can use information from your business. We can connect your application to the right databases, APIs and information retrieval. Depending on your requirements, we can connect your company documents, customer information, product catalogues, knowledge base or operational information. Using Retrieval-Augmented Generation (RAG), information can be retrieved from the correct knowledge sources to give the model the right context. We can also ensure the right authentication, data permission and processing is in place.",
      },
      {
        id: 6,
        question:
          "What is the difference between LLM integration, RAG and fine-tuning?",
        answer:
          "LLM integration is where a language model is integrated into an application. RAG increases your application further by retrieving information from external knowledge sources such as company documents or databases to give the model the right context. Fine-tuning tailors the model using the right training examples. These can all help solve different issues. We can identify the right solution based on your requirements, data and what you want the application to do.",
      },
      {
        id: 7,
        question:
          "Can you use LLM’s to automate repetitive tasks and processes?",
        answer:
          "Yes, LLM integration can help automate processes. Large language models can help with email processing, enquiry classification, information extraction, report summarisation, response creation and organisation of requests. By connecting to the right APIs and processes, we can create workflows using the features. We will plan the integration based on your current processes and can add validation rules and approvals where needed.",
      },
      {
        id: 8,
        question:
          "How do you make sure your AI powered applications are reliable and reduce wrong responses?",
        answer:
          "LLM’s can provide incomplete or incorrect answers. Depending on the application, we can look at using structured prompts, input validation, information retrieval, structured response formats, business rules, validation and fallbacks. Using test cases based on representative scenarios can also help understand how the application behaves. If required, we can add human review to ensure sensitive actions are reviewed. This can help make your AI software more predictable but cannot guarantee all responses will be correct.",
      },
      {
        id: 9,
        question:
          "How do you keep sensitive data secure during LLM integration?",
        answer:
          "Depending on what information your application is using, which model provider you are using and your integration, we can ensure data is kept secure. We can use secure API authentication, secrets management on the server, limited access permissions, secure data transfer, input validation and data retention. We will also look at what information is being sent to external AI services and what terms the provider has in place. We will identify the right privacy and security requirements and develop the LLM integration to meet your business and data requirements.",
      },
      {
        id: 10,
        question: "Can you create an AI powered application from scratch?",
        answer:
          "Yes, we can develop new AI applications. We can help create a new application using large language models based on your business idea. Depending on your requirements, we can plan, design the front-end/back-end, databases, LLM API’s, Retrieval-Augmented Generation (RAG) for knowledge, authentication and external services. We will first understand who you want to use the application, what the main features are and what you want to achieve with your business.",
      },
      {
        id: 11,
        question: "How much does LLM integration or AI software cost?",
        answer:
          "The cost of LLM integration will depend on how complex your application is, how many features you want, the LLM model you use, API’s, data sources, integrations, security, testing and deployment. Adding an AI summarisation feature will be different to developing a full AI powered SaaS application using Retrieval-Augmented Generation, multiple workflows and integration. You should also consider the ongoing costs such as using the LLM model API’s, hosting, third party services and maintenance. We will identify your requirements to provide an estimate for your project.",
      },
      {
        id: 12,
        question:
          "Do you offer testing, deployment and support for LLM powered applications?",
        answer:
          "Yes, we can offer testing, deployment and maintenance for your LLM integration. We can test the application to ensure it handles different inputs, returns the right format, handles API failures, unexpected model outputs and the right application processes. Once deployed, we can monitor the API usage and costs, investigate errors, update prompts, review responses, adapt to changes from the provider and improve any existing AI features. We can help keep your AI powered application running and evolving as your business changes.",
      },
    ],
  },

  {
    slug: "chatbots",

    path: "/ai-solutions/chatbots",

    // SEO metadata
    metaTitle: "AI Chatbot Development Services in India | Marketing Potter",

    metaDescription:
      "Build custom AI chatbots for customer support, lead generation, and business automation. Marketing Potter delivers intelligent chatbot development and integrations.",

    metaKeywords: [
      "AI chatbot development",
      "AI chatbot development services",
      "AI chatbot development company",
      "custom AI chatbot development",
      "AI chatbot solutions",
      "custom chatbot development",
      "intelligent chatbot development",
      "conversational AI development",
      "AI customer support chatbot",
      "AI-powered customer service",
      "website AI chatbot development",
      "AI chatbot for website",
      "AI chatbot for business",
      "AI chatbot for lead generation",
      "AI chatbot integration",
      "chatbot CRM integration",
      "AI chatbot with API integration",
      "LLM-powered chatbot development",
      "RAG chatbot development",
      "customer support automation",
      "24/7 customer support chatbot",
      "e-commerce AI chatbot",
      "AI chatbot for real estate",
      "AI chatbot for healthcare",
      "business chatbot development services",
      "AI chatbot development in India",
      "AI chatbot development company in Delhi NCR",
    ],

    // Social sharing image
    ogImage: "/ai-solutions/chatbots/ai-chatbot-development-og.jpg",

    ogImageAlt:
      "Marketing Potter custom AI chatbot development services for lead generation, customer support automation, CRM integration, and intelligent business conversations.",

    // FAQ content: keep synchronized with the visible FAQ section.
    faqs: [
      {
        id: 1,
        question:
          "What is AI chatbot development and how can it help my business?",
        answer:
          "AI chatbot development is creating AI chatbots that can understand customer queries and provide helpful responses. Advanced AI chatbots can understand natural language and can provide assistance with varying customer queries. Based on the development, chatbots can help with capturing leads, answering questions about products/services, assisting with bookings, retrieving information and connecting to systems within your business. Marketing Potter create bespoke chatbots to suit your business aims and customer needs.",
      },
      {
        id: 2,
        question: "What is included in your bespoke AI chatbot development?",
        answer:
          "We can create bespoke AI chatbots with a range of features. This can include creating a chatbot strategy, conversation flows, knowledge base, LLM, adding to a website, API connections, lead capture and human handover. We can integrate with CRM, databases, e-commerce, booking tools and customer support tools based on your requirements. We will define what your chatbot will do, the use cases it can support, what systems it can connect with and what testing requirements there are.",
      },
      {
        id: 3,
        question:
          "Can you create an AI chatbot for my existing business website?",
        answer:
          "Yes, you do not need to redevelop your website. We can create a bespoke chatbot which can be integrated with an existing website/web application. This can answer questions about your services, explain products, help visitors find the right information and capture any enquiries. We will first look at your website technology, existing systems and chatbot requirements to see how we can integrate.",
      },
      {
        id: 4,
        question:
          "Can the chatbot answer questions based on my business documents, website and FAQs?",
        answer:
          "Yes, we can connect the chatbot to approved business information such as web pages, FAQs, product catalogues, policies, support articles and internal documents. This can be done by using a knowledge base or Retrieval-Augmented Generation (RAG) to help get the most relevant information. This will ensure the chatbot can answer questions based on your business information. However, the quality of the answers will depend on the quality of content used, retrieval methods and validation of the responses.",
      },
      {
        id: 5,
        question: "Can the chatbot help with generating leads?",
        answer:
          "Yes, we can create a chatbot to help generate leads. This can help engage with website visitors, understand their requirements, ask qualifying questions and capture their contact details with the correct consent. Based on your pre-defined criteria, we can categorise enquiries, identify opportunities and pass relevant information to your sales team. If there are CRM and booking integrations, we can also create lead records, schedule follow up or help the visitor to book a consultation. We will create bespoke conversation flows to suit your sales process.",
      },
      {
        id: 6,
        question: "Can the chatbot provide 24/7 customer support?",
        answer:
          "Yes, an AI customer support chatbot can answer any configured questions at anytime. This can help answer common questions, provide information about products/services, pull order information, explain policies and help customers with common requests. If there are the correct integrations, we can create support tickets or notify your team. If there are complex, sensitive or unanswered questions, we can pass this to a human representative.",
      },
      {
        id: 7,
        question: "If the AI chatbot can't help, can I talk to a real person?",
        answer:
          "Yes, we can set up human handover for your chatbot. If the customer asks for assistance, has a sensitive question or has an enquiry that can't be answered, we can pass this to the correct team member. Based on the integration, we can pass contact details, conversation history and summary of the issue to help the support team. This ensures any automation has the correct human element.",
      },
      {
        id: 8,
        question:
          "Can you integrate the AI chatbot with my CRM, e-commerce and booking system?",
        answer:
          "Yes, we can connect a bespoke AI chatbot to a CRM, e-commerce, database, booking systems, payment services and third party applications based on the available APIs and permissions. An e-commerce chatbot can pull product information and order information whilst a booking chatbot can check availability and submit a booking request. Connecting to a CRM can help to capture customer details, update leads and schedule follow ups. We will look at your existing systems to see what integrations are needed.",
      },
      {
        id: 9,
        question:
          "Can the chatbot be used on my website and other communication channels?",
        answer:
          "Yes, we can create a chatbot solution for multiple communication channels. This can include a website chat, mobile application and messaging channels like WhatsApp. We will need to consider the APIs, messaging rules, authentication and conversation handling for each platform. We can look at your preferred channels and plan how the customer information and chatbot will work.",
      },
      {
        id: 10,
        question:
          "How can you ensure the chatbot provides accurate and secure responses?",
        answer:
          "Sometimes AI models can provide incorrect information. To ensure the chatbot provides accurate information, based on the use case we can connect to approved knowledge bases, use Retrieval-Augmented Generation (RAG) to pull relevant information, provide instructions for responses, validate key outputs and provide fallback responses if information isn't available. Security can also be considered by ensuring only the correct people can access, secure API connections, authentication and correct handling of data. If the chatbot is being used for sensitive or complex issues we can set up escalation to humans.",
      },
      {
        id: 11,
        question:
          "What industries can benefit from bespoke AI chatbot development?",
        answer:
          "AI chatbot development can benefit businesses in many industries such as e-commerce, retail, healthcare, education, finance, insurance, legal, real estate, travel, hospitality, manufacturing, recruitment and technology. An e-commerce chatbot can help with product searches and order questions. Healthcare and education chatbots can answer approved questions and help with appointments/enrolment. Real estate and hospitality can use chatbots to help with property enquiries. We will create bespoke chatbots specific to your industry based on your business information, integrations, user requirements and correct oversight.",
      },
      {
        id: 12,
        question:
          "How much will bespoke AI chatbot development cost and how long will it take?",
        answer:
          "The cost and time to develop a bespoke AI chatbot will depend on the features you require, knowledge base, AI model, UI, API, CRM, security and testing. A chatbot for FAQs on your website will be different to a chatbot which can qualify leads, pull order information, book appointments and connect to multiple business applications. We will look at your requirements and existing systems to give you an idea of how much work will be involved, what stages will be involved and when they will be delivered. You should also consider ongoing costs such as AI usage, platform subscriptions, hosting and maintenance.",
      },
    ],
  },
];

// Use filter as requested to find the metadata that belongs to a URL slug.
export function getAiInnerServiceMeta(slug) {
  return (
    aiInnerServicesMeta.filter((service) => service.slug === slug)[0] ?? null
  );
}
