import {
  FiFileText,
  FiZap,
  FiSearch,
  FiLock,
  FiDatabase,
  FiLayers,
  FiCpu,
  FiSettings,
  FiMessageSquare,
  FiShield,
  FiTrendingUp,
  FiCode,
  FiGrid,
  FiImage,
  FiActivity,
  FiGitBranch,
  FiBox,
  FiRefreshCw,
  FiUsers,
  FiTarget,
  FiTool,
  FiTerminal,
  FiServer,
  FiSliders,
  FiGlobe,
  FiPieChart,
  FiMonitor,
  FiPackage,
  FiClock,
  FiCloud,
} from "react-icons/fi";

const aiSolutions = [
  // =====================================================================
  // 1. AI AUTOMATION
  // =====================================================================
  {
    slug: "ai-automation",
    section1: {
      tagline: "CUSTOM AI AUTOMATION SOLUTIONS",
      titlePrefix: "Transform Complex Workflows With",
      titleItalic: "Intelligent AI Automation",
      titleSuffix: "",
      description:
        "Tired of time-consuming manual work and complex business processes slowing your team down? Marketing Potter helps businesses streamline operations with intelligent AI automation solutions designed to handle repetitive tasks, connect workflows, and simplify multi-step processes. Our AI engineers develop custom automation workflows and intelligent agents that work with your existing systems to reduce manual effort, improve operational efficiency, and maintain consistent output quality. From routine task automation to complex workflow orchestration, we help you spend less time managing processes and more time growing your business.",
      backgroundImage:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
      serviceName: "AI Automation",
       cards: [
        {
          id: "agent-card-1",
          title: "Scale Operations Without Scaling Manual Work.",
          description:
            "Handle growing workloads with automated processes designed to adapt as your business evolves. Give your team more capacity without relying on manual effort for every task.",
        },
        {
          id: "agent-card-2",
          title: "Cost-Efficient Automation, Real Business Value",
          description:
            "Automate repetitive tasks and reduce manual workloads without adding unnecessary operational costs. Our tailored AI workflows help your team use time and resources more effectively.",
        },
      ],
    },
    section2: {
      chapterLabel: "THE AI ADVANTAGE YOUR BUSINESS NEEDS",
      titlePrefix: "The AI Era Is Moving Fast.",
      titleItalic: "Is Your Business",
      titleSuffix: "Keeping Up?",
      storyParagraph1:
        "Businesses that are using AI automation are becoming more efficient at managing their day-to-day operations and workflows in 2026. Some business owners are still stuck trying to keep up with tedious tasks, meeting project deadlines and overcoming operational issues. However, many are now using intelligent automation to focus on growing their business.",
      storyParagraph2:
        "At Marketing Potter we can help you get ahead by creating bespoke automation workflows and intelligent agents that will help you grow your business. There are still lots of opportunities to reduce your manual workload, increase efficiencies and create a business ready for the future.",
      overviewContext:
        "Marketing Potter is different from traditional agencies by providing strategic solutions that bring technology, strategy and innovation together to drive your business forward. We have a unique blend of an engineer's mind-set and growth-driven approach to help you make smarter decisions which create sustainable competitive advantage.",
      capabilities: [
        "Full-Stack AI Solutions",
        "Business Strategy & Growth Experts",
      ],
      useCasesHeader: {
        eyebrow: "AI AUTOMATION ACROSS INDUSTRIES",
        titlePrefix: "Real-World AI Automation Solutions We Build for",
        titleItalic: "Businesses",
        titleSuffix: "",
      },
      useCases: [
        {
          id: "automation-use-case-1",
          tag: "FINANCE & OPERATIONS",
          title: "Invoice and Expense Processing on Autopilot",
          description:
            "Use intelligent automation to streamline your invoice processing, expense management and financial input processes. With AI you can extract important information from your invoices and receipts, classify your expenses, match them to your purchase orders and identify any incomplete information or discrepancies. The process can then be automated to send the documents to be approved, add to your accounts and alert the right people. This will reduce the amount of manual work needed for your regular finance processes whilst still ensuring that people are involved where needed.",
          stat: "80% Faster",
          statLabel: "Invoice Turnaround",
          icon: FiFileText,
        },
        {
          id: "automation-use-case-2",
          tag: "CUSTOMER OPERATIONS",
          title: "Automate Support Workflows and Ticket Triage",
          description:
            "Simplify your customer support process. AI can analyse incoming email, chats and support requests to determine the nature of the request, categorise it, and prioritise it amongst your teams. Workflows can pull up relevant knowledge base information, suggest replies, update the status of a ticket and automatically notify customers. Complex or sensitive requests can be escalated to your human agents so your support team can quickly resolve requests and offer a more consistent experience.",
          stat: "60% Fewer",
          statLabel: "Manual Handoffs",
          icon: FiRefreshCw,
        },
        {
          id: "automation-use-case-3",
          tag: "HR & ONBOARDING",
          title: "Intelligent Employee Onboarding Workflows",
          description:
            "Simplify your onboarding process by streamlining your recruitment, documentation, approvals and communication processes. Once a candidate accepts their role, you can automatically begin gathering documents, sending onboarding forms, notifying HR and IT, creating tasks and scheduling orientation. With AI assistance using official company resources, you can help organise any documents sent in and answer standard policy related questions. This keeps everyone up to date, reduces any repeat admin work and makes starting a new role easier for new employees. However it does mean that sensitive employment decisions are passed onto authorised people.",
          stat: "3x Faster",
          statLabel: "Onboarding Cycle",
          icon: FiUsers,
        },
        {
          id: "automation-use-case-4",
          tag: "SALES & CRM",
          title: "AI-Powered Lead Qualification and CRM Automation",
          description:
            "Turn incoming enquiries into organised sales opportunities without relying on manual data entry and repetitive follow-ups. AI can analyse lead forms, emails, and conversations to extract customer details, identify intent, summarise requirements, and categorise leads against your predefined qualification criteria. Automated workflows can create or update CRM records, assign leads to the right sales representatives, schedule follow-up reminders, and trigger personalised outreach for review or delivery. Give your sales team clearer priorities, faster lead handling, and more time to focus on building relationships and closing deals.",
          stat: "45% Higher",
          statLabel: "Lead Response Rate",
          icon: FiTarget,
        },
      ],
      architectureHeader: {
        eyebrow: "THE ARCHITECTURE BEHIND INTELLIGENT AUTOMATION",
        titlePrefix: "How AI Automation Turns Complex Tasks Into",
        titleItalic: "Seamless Workflows",
        titleSuffix: "",
      },
      architectureSteps: [
        {
          step: "01",
          tabTitle: "Automation Triggers",
          title: "Automation Triggers",
          subtitle:
            "Every intelligent workflow starts with a trigger that tells the system when to act.",
          details:
            "Automation Triggers will look out for certain events or circumstances and will kick off your automation. These could be a new email coming into your inbox, your customer filling out a form, a change to an entry in your database or a scheduled task time. By automatically detecting these events you can trigger your processes at the right time.",
          icon: FiZap,
        },
        {
          step: "02",
          tabTitle: "AI-Powered Decision Making",
          title: "AI-Powered Decision Making",
          subtitle:
            "Transform raw data into meaningful insights and actionable outcomes.",
          details:
            "This determines how the identified information should be processed with the intelligence layer. This can provide intelligent insights using AI models to identify key information within the data – common patterns, understanding the request, summarise documents and understand natural language. Workflow systems can process this alongside business rules to effectively build complex intelligence steps.",
          icon: FiCpu,
        },
        {
          step: "03",
          tabTitle: "Actions & Integrations",
          title: "Actions & Integrations",
          subtitle:
            "Let connected systems handle the next steps automatically.",
          details:
            "Once the workflow determines the next step, it executes the appropriate actions, such as updating a CRM, sending a personalized email, generating a report, or transferring data between applications. Integration tools connect your existing systems so information can move between tasks with minimal manual intervention. This helps streamline operations, reduce repetitive work, and keep business processes running efficiently.",
          icon: FiGitBranch,
        },
      ],
    },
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

  // =====================================================================
  // 2.RAG
  // =====================================================================
  {
    // slug: "ai-agents",
    slug: "rag-development",
    section1: {
      tagline: "CUSTOM RAG DEVELOPMENT & AI KNOWLEDGE SOLUTIONS",
      titlePrefix: "Build Smarter AI Applications With",
      titleItalic: "Custom Retrieval-Augmented Generation (RAG)",
      titleSuffix: "",
      description:
        "Your business has valuable information, but finding the right answers across documents, databases, and internal systems can slow everything down. Retrieval-Augmented Generation (RAG) makes that knowledge accessible to AI applications by connecting large language models (LLMs) with your own business data. Our custom RAG development solutions help businesses build intelligent AI chatbots, knowledge assistants, and document search systems that retrieve relevant information and deliver context-aware answers. Turn scattered business knowledge into a smarter resource for your customers and team.",
      backgroundImage:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1920&auto=format&fit=crop",
      serviceName: "RAG Development",
      cards: [
        {
          id:"1",
          title: "Stop Losing Time Searching for Information",
          description:
            "Give employees and customers faster access to the information they need. Build AI knowledge assistants that search internal resources, retrieve relevant answers, and simplify everyday information retrieval.",
        },
        {
          id:"2",
          title: "Answers Based on Your Own Business Data",
          description:
            "Generic AI doesn't always know your products, processes, or services. Connect LLMs with your private knowledge sources to generate more relevant, business-specific responses grounded in your information.",
        },
      ],
    },
    section2: {
      chapterLabel: "THE PROBLEM WITH TRADITIONAL AI SOLUTIONS",
      titlePrefix: "Why Businesses Need Custom Retrieval-Augmented Generation",
      titleItalic: "(RAG)",
      titleSuffix: "Solutions",
      storyParagraph1:
        "Every day your business creates valuable data, but how accessible is this to your team? Records, documents, product info and company data can be kept on a number of different platforms meaning if you need to find an answer you could be searching through endless files and apps. This causes delays to decision making which can impact productivity.",
      storyParagraph2:
        "Get business insights in minutes. RAG-based AI solutions reduce the time it takes to access information whilst removing repetitive processes and helping teams to be more efficient. Whether it's helping your team respond to customer queries or discovering key business insights you'll be able to reduce the time spent searching. Being able to get your hands on the right information faster will allow your decision makers to act quickly, uncover new opportunities and make data driven decisions.",
      overviewContext:
        "There is no point having a separate AI tool if you are not solving a business problem. At Marketing Potter we work with our engineers to understand business needs, find the right opportunity and build custom RAG tools that help business owners to get better business insights. Let us help you find the right AI solution to improve your customer support and make your business more efficient.",
      capabilities: [
        "Beyond Traditional AI Development",
        "Business-First AI Engineering",
      ],
      useCasesHeader: {
        eyebrow: "INDUSTRY-SPECIFIC RAG DEVELOPMENT SOLUTIONS",
        titlePrefix: "Custom RAG Development Services for Every",
        titleItalic: "Industry",
        titleSuffix: "",
      },
      useCases: [
        {
          id: "rag-industry-1",
          tag: "E-COMMERCE, RETAIL & CONSUMER BRANDS",
          title: "Turn Product Knowledge Into Faster Customer Experiences",
          description:
            "Managing thousands of product information, specs, policies, inventory, and customer queries can be a real headache. With our bespoke RAG solutions, you can give your e-commerce and retail business easy access to product information, FAQs, order documentation and company knowledge. Create AI shopping assistants and support tools to easily pull relevant product information, answer common questions and help customers make informed purchase decisions. Provide your customers with quick access to the information they need whilst reducing repetitive tasks.",
          stat: "Instant",
          statLabel: "Product Lookup",
          icon: FiMessageSquare,
        },
        {
          id: "rag-industry-2",
          tag: "HEALTHCARE, CLINICS & PHARMACEUTICALS",
          title: "Make Critical Healthcare Information Easier to Access",
          description:
            "In healthcare, information is a major part of the job. There are lots of documents, clinical guidelines, admin, patient treatment information and processes. Finding what you need can really eat into your time. Our RAG development services can help healthcare professionals develop smart knowledge assistants that can find relevant information from verified medical documents, in house guidelines and healthcare knowledge bases. With RAG, you can easily find information whether it’s in the form of admin, document searching or managing pharmaceutical knowledge. You can ensure your data is appropriately secure with the correct permissions and oversight.",
          stat: "Secure",
          statLabel: "Data Oversight",
          icon: FiShield,
        },
        {
          id: "rag-industry-3",
          tag: "FINANCE, BANKING & INSURANCE",
          title: "Bring Financial Knowledge Closer to Every Decision",
          description:
            "Financial institutions deal with highly complex regulations, policies, transaction rules, insurance policies and large amounts of customer data. This can cause delays in standard processes and customer support due to manual searches. Our bespoke RAG offerings allow Financial businesses to create intelligent knowledge assistants that can pull out relevant information from trusted financial documents, compliance regulations, product policies and company knowledge bases. Whether it be answering policy based questions or assisting with internal research RAG gives teams fast access to relevant information. With control over sensitive data.",
          stat: "Fast",
          statLabel: "Compliance Access",
          icon: FiDatabase,
        },
        {
          id: "rag-industry-4",
          tag: "EDUCATION, LEGAL & PROFESSIONAL SERVICES",
          title: "Transform Complex Knowledge Into Answers People Can Use",
          description:
            "Education providers, law firms, and professional services often deal with a vast amount of information. From course materials, legal documents, research, contracts, and industry regulations. This can make finding information difficult. However, our RAG development solutions can help build AI knowledge assistants that can pull information from authorised learning sources, legal databases, case documents, and internal knowledge to help students find answers to their questions, legal professionals find information within their documents, and professionals manage their knowledge. Using RAG means complex information is easier to search, understand and find.",
          stat: "Clear",
          statLabel: "Document Insight",
          icon: FiCpu,
        },
      ],
      architectureHeader: {
        eyebrow: "INSIDE THE ARCHITECTURE OF INTELLIGENT AI",
        titlePrefix: "How Retrieval-Augmented Generation (RAG) Works",
        titleItalic: "Behind the Scenes",
        titleSuffix: "",
      },
      architectureSteps: [
        {
          step: "01",
          tabTitle: "Data Ingestion & Knowledge Processing",
          title: "DATA INGESTION & KNOWLEDGE PROCESSING",
          subtitle:
            "Transform scattered business information into structured, searchable knowledge for AI applications.",
          details:
            "Every intelligent RAG system begins with quality business data. This data is gathered from various sources such as PDFs, websites, databases, documents and internal applications. It is then processed to extract information, cleaned, broken down into smaller meaningful pieces of information. These pieces are then converted into numerical vectors using embedding models. These vectors are then stored in a vector database to create a searchable knowledge base that can be used by AI applications.",
          icon: FiDatabase,
        },
        {
          step: "02",
          tabTitle: "Semantic Search & Information Retrieval",
          title: "SEMANTIC SEARCH & INFORMATION RETRIEVAL",
          subtitle:
            "Find the most relevant business information based on the meaning and context of every query.",
          details:
            "The RAG system interprets the user's query and converts it into an embedding which is used to perform semantic search on your indexed business knowledge. This will return relevant information on the topic. Relevant chunks of documents are returned based on their similarity and relevance to the query. This gives your AI application the specific context needed to answer the query. You can now use your own business information to provide answers rather than just generic AI knowledge.",
          icon: FiSearch,
        },
        {
          step: "03",
          tabTitle: "Contextual Response & AI Generation",
          title: "CONTEXTUAL RESPONSE & AI GENERATION",
          subtitle:
            "Combine retrieved knowledge with powerful language models to generate relevant, context-aware answers.",
          details:
            "When relevant information has been retrieved it will be combined with the users prompt and used as input to a large language model (LLM). This will then provide a natural language answer based on the extra business context provided by the information. Whether it be answering customer questions, searching documents or helping employees the application can provide meaningful answers based on relevant business knowledge. This provides a more useful experience from your AI.",
          icon: FiCpu,
        },
      ],
    },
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

  // =====================================================================
  // 3. Ai Agent
  // =====================================================================
  {
    slug: "ai-agents",
    section1: {
      tagline: "AI AGENTS THAT WORK BEYOND AUTOMATION",
      titlePrefix: "Stop Managing Every Task. Let Intelligent AI Agents",
      titleItalic: "Take the Lead",
      titleSuffix: "",
      description:
        "The nature of business is changing. Being able to respond quickly is providing an edge. Manual processes will take up a lot of time. Intelligent AI agents can process information, organize, and manage your workflow throughout your business. With Marketing Potter we can help you implement bespoke AI agent solutions to help you streamline your processes, become more responsive, and get your business ready for the next step. Start working smarter with the systems you build.",
      backgroundImage:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop",
      serviceName: "AI Agents",
      cards: [
        {
          id: "agent-card-1",
          title: "Automate Complex Tasks With AI Agents",
          description:
            "Utilise AI agents to perform tasks, handle multi-step tasks, and automate repetitive processes within your business.",
        },
        {
          id: "agent-card-2",
          title: "Connect Your Entire Business Workflow",
          description:
            "Use APIs, Business Applications and AI Agents to work together to automate tasks.",
        },
      ],
    },
    section2: {
      chapterLabel: "THE AI SHIFT IS ALREADY UNDERWAY",
      titlePrefix: "AI Agents Are Redefining How Businesses",
      titleItalic: "Work, Compete, and Grow",
      titleSuffix: "",
      storyParagraph1:
        "Business are changing faster than ever before. Many companies are starting to look at using AI agents to help manage their customers. Whilst innovative companies are finding new ways to reduce manual tasks and increase efficiency, businesses which are still using traditional methods may get left behind. Every day lost doing repetitive tasks can be used to innovate, improve customers and grow your business. AI is a brilliant opportunity to improve your business. Don’t miss out. How long are you going to wait?",
      storyParagraph2:
        "By combining artificial intelligence engineering and business strategies, Marketing Potter provides solutions that solve problems in your business. Our engineers build bespoke AI agents by using large language models, APIs, tools, contextual data and automating workflows to help you complete tasks that would typically take many steps to complete manually. Whether it is processing orders for your e-commerce platform, managing real estate enquires, simplifying healthcare admin or improving your sales process, we will create bespoke AI solutions to match your business. This means you will have a more integrated operation with less repetitive tasks, quicker processes and an increased ability to grow.",
      overviewContext:
        "At Marketing Potter, we go beyond individual AI tools and provide AI Agent creation, end-to-end software engineering, API integration and digital growth solutions that will allow you to build your own tech stack. We take a software engineering approach to AI and bring everything together in a unified solution. We offer custom AI agents, business automation, web applications and digital growth solutions to help your business build their infrastructure to stand out in an increasingly AI driven market. Don’t just use another AI tool, build an intelligent foundation for your business.",
      capabilities: [
        "Business Automation and Innoation",
        "Digital Growth with Smart Engineering",
      ],
      useCasesHeader: {
        eyebrow: "INTELLIGENT AI SOLUTIONS FOR EVERY INDUSTRY",
        titlePrefix: "Custom AI Agents Built Around Your",
        titleItalic: "Industry's Biggest Challenges",
        titleSuffix: "",
      },
      useCases: [
        {
          id: "agent-industry-1",
          tag: "E-COMMERCE & RETAIL",
          title:
            "Turn Every Customer Interaction Into a Smoother Shopping Experience",
          description:
            "An online store requires you to manage many aspects including answering product questions, updating orders, checking stock levels and managing abandoned carts. Our AI agents allow e-commerce businesses to automate processes across their platform using integrations with platforms such as Shopify, WooCommerce, product databases and CRM systems. This allows the agent to answer product questions, check up-to-date order details, qualify purchase inquiries, prompt follow-up messages tailored to the customer and aid in stock management. Using custom AI agents within e-commerce helps your team save time on repetitive tasks, improves customer response times and provides a smoother experience for your customers as your business grows.",
          stat: "24/7",
          statLabel: "Automated Commerce",
          icon: FiMessageSquare,
        },
        {
          id: "agent-industry-2",
          tag: "HEALTHCARE & CLINICS",
          title:
            "Spend Less Time Managing Appointments. More Time Caring for Patients.",
          description:
            "Dealing with patient queries, appointments, reminders, and administration can be a constant drain on staff at healthcare providers. Healthcare AI agents can support your clinic or medical practice by helping with management of appointments, sending out reminders, managing patient queries and streamlining administration. The AI agents can integrate with your approved systems for appointment scheduling, communication and practice management. They are able to gather and provide relevant information and perform regular tasks within the set guidelines of who has access. This means that healthcare professionals can spend less time on administration and more on providing quality care whilst leaving clinical decision making to qualified people.",
          stat: "Streamlined",
          statLabel: "Patient Admin",
          icon: FiShield,
        },
        {
          id: "agent-industry-3",
          tag: "REAL ESTATE",
          title:
            "Never Let a Valuable Property Inquiry Get Lost in the Follow-Up.",
          description:
            "In real estate, you’ll often get questions from various sources. It can be challenging to respond quickly and know which of those leads are genuine buyers or renters. With our real estate AI agents, you can interact with property questions, understand the needs of buyers, qualify leads and suggest appropriate properties. They can connect using APIs to property databases, CRM and communication tools allowing them to pull information on properties, update leads and send personalised follow up messages based on what the customer wants. With bespoke AI agents, you can qualify your leads and manage property questions efficiently, helping you to streamline your sales process and concentrate on genuine buyers.",
          stat: "Instant",
          statLabel: "Lead Qualification",
          icon: FiTarget,
        },
        {
          id: "agent-industry-4",
          tag: "FINANCE & BANKING",
          title:
            "Reduce Financial Workloads Without Losing Control of Every Detail.",
          description:
            "Handling large amounts of documentation, transaction data, customer queries and repetitive verification tasks can be time-consuming within a financial environment. We can support financial services in automating their documentation extraction processes, invoice processing, expense classifications, financial data lookups and customer query handling. Through OCR, LLM information extraction, API integration and rule based validation we can extract relevant financial information, detect discrepancies and pass exceptions to manual review. If appropriate controls and logs are implemented during the development of the AI agents they can help your financial teams become more efficient whilst maintaining control around sensitive processes.",
          stat: "Secure",
          statLabel: "Data Verification",
          icon: FiLock,
        },
        {
          id: "agent-industry-5",
          tag: "EDUCATION & E-LEARNING",
          title: "Give Every Student Faster Access to the Guidance They Need.",
          description:
            "Educational institutions and e-learning platforms deal with thousands of queries from their students. Our AI agents provide an easy solution to this. The AI can answer course related questions, guide students through the enrollment process, find answers within educational resources and automate common administrative tasks. Using Retrieval Augmented Generation (RAG) the AI agents are able to search and find the correct answers from verified course content, knowledge bases and documents. The solution has been built to integrate with LMS platforms, student portals and CRM's to help teachers reduce the time spent on repetitive tasks and provide a more responsive experience.",
          stat: "Automated",
          statLabel: "Student Support",
          icon: FiSearch,
        },
        {
          id: "agent-industry-6",
          tag: "MANUFACTURING & LOGISTICS",
          title:
            "Keep Operations Moving Without Getting Buried in Manual Coordination.",
          description:
            "Operations within manufacturing and logistics rely on accurate stock levels, production updates, shipping information, and supplier coordination. Our AI agents can collect information from your systems, monitor operations, create updates and manage standard requests. Using our AI agents, you can integrate with your ERP, warehouse management and logistics systems using API’s. This can help give insights into bottlenecks within workflows, help structure information from your supply chain and direct any issues within your operations to the correct person.",
          stat: "Optimized",
          statLabel: "Supply Coordination",
          icon: FiTool,
        },
      ],
      architectureHeader: {
        eyebrow: "THE POWER OF INTELLIGENT AI AGENTS",
        titlePrefix: "How AI Agents Transform the Way Your",
        titleItalic: "Business Works",
        titleSuffix: "",
      },
      architectureSteps: [
        {
          step: "01",
          tabTitle: "Stop Spending Hours on Tasks AI Can Handle in Minutes",
          title: "Stop Spending Hours on Tasks AI Can Handle in Minutes",
          subtitle:
            "Let AI agents take repetitive work off your team's plate so they can focus on decisions that actually move your business forward.",
          details:
            "You should not have to waste hours doing monotonous admin work like answering questions and updating data to help you sort and follow up. AI agents will be able to do all this repetitive work by taking instructions, manipulating data and performing actions across your systems. This means you can concentrate on what really matters: your customers, strategy and opportunities.",
          icon: FiZap,
        },
        {
          step: "02",
          tabTitle:
            "Stop Switching Between Tools. Let Your Systems Work Together.",
          title:
            "Stop Switching Between Tools. Let Your Systems Work Together.",
          subtitle:
            "Connect your existing applications and business processes through AI agents that keep information and workflows moving.",
          details:
            "Having disconnected apps will create duplicate processes. You'll likely have to manually enter data between apps, make updates in multiple places and even manage tasks. With AI powered agents you can connect with your CRM, databases, communication tools, APIs and other business apps. This will help your team get all information going between systems and actions taken, creating a much more integrated process.",
          icon: FiGitBranch,
        },
        {
          step: "03",
          tabTitle:
            "Turn Business Data Into Decisions Without the Manual Busywork.",
          title:
            "Turn Business Data Into Decisions Without the Manual Busywork.",
          subtitle:
            "Give your business intelligent agents that analyze information, understand context, and help move decisions forward.",
          details:
            "Business information can often be spread amongst multiple documents, apps, databases and conversations. AI agents can extract the relevant information, analyse it and summarise key points. With the correct integrations and protections in place your team will have less time searching for information and more time doing the right thing with it!",
          icon: FiCpu,
        },
      ],
    },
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

  // =====================================================================
  // 4. CHATBOTS
  // =====================================================================
  {
    slug: "chatbots",
    section1: {
      tagline: "CUSTOM AI CHATBOT DEVELOPMENT COMPANY",
      titlePrefix: "Build AI Chatbots That Turn",
      titleItalic: "Conversations",
      titleSuffix: "Into Business Opportunities",
      description:
        "Are you still manually handling customer interactions? Enhance the customer experience by using AI chatbot development. We create smart chatbots to analyse customer questions, provide accurate answers, reduce repetitive support tasks, and keep your business available 24/7.",
      backgroundImage:
        "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=1920&auto=format&fit=crop",
      serviceName: "Chatbots",
       cards: [
        {
          id: "agent-card-1",
          title: "Turn Every Customer Conversation Into an Opportunity",
          description:
            "Ensure you never lose a potential customer due to unanswerable questions by engaging customers using AI chatbots to generate leads and ensure you are always available.",
        },
        {
          id: "agent-card-2",
          title: "Give Your Customers Answers, Not Waiting Time",
          description:
            "Reduce the chances of losing customers due to slow response times with intelligent chatbot development that can provide automation, simple communication and improve the customer experience.",
        },
      ],
      
    },
    section2: {
      chapterLabel: "THE COST OF UNANSWERED CONVERSATIONS",
      titlePrefix:
        "Every Missed Conversation Is a Lost Opportunity - Give Your Business the Power to",
      titleItalic: "Respond 24/7",
      titleSuffix: "",
      storyParagraph1:
        "On the daily your business is losing out on potential customers due to missed questions, slow response times, and limited support hours. Whilst some of your conversations remain unanswered, your competition is getting ahead using AI chatbots to deliver instant responses and seize opportunities. Customer expectations are changing, and intelligent chatbot solutions are essential to provide quicker support, greater engagement, and consistency.",
      storyParagraph2:
        "At Marketing Potter, we have experts in digital strategy and engineering creating real solutions using technology. We are not just a chatbot development agency; our team builds chatbots with your business goals, customer needs, and current system integrations in mind. We ensure each chatbot includes smart interactions to create a seamless journey and a digital ecosystem that helps grow your business sustainably.",
      useCases: [
        {
          id: "chatbots-use-case-1",
          tag: "LEAD GENERATION",
          title: "Turn Website Visitors Into Qualified Leads",
          description:
            "Engage visitors instantly, answer questions, provide recommendations, capture contact details, and qualify new leads conversationally. Qualified inquiries can be seamlessly passed onto your sales team.",
          stat: "24/7",
          statLabel: "Lead Capture Availability",
          icon: FiTarget,
        },
        {
          id: "chatbots-use-case-2",
          tag: "CUSTOMER SUPPORT",
          title: "Automate Support & Everyday Tasks",
          description:
            "Answer common questions, check order details, book appointments, and open support tickets. Advanced conversational AI handles variations of queries and cleanly escalates to humans with full context.",
          stat: "24/7",
          statLabel: "Automated Support & Tasks",
          icon: FiClock,
        },
        {
          id: "chatbots-use-case-3",
          tag: "SYSTEM INTEGRATION",
          title: "Connect Business Systems & Make Smarter Decisions",
          description:
            "Integrate directly with your CRM, website, database, e-commerce, and booking systems. Fetch real-time information, trigger actions, and use chatbot analytics to spot trends and identify areas for improvement.",
          stat: "100%",
          statLabel: "Connected Ecosystem",
          icon: FiDatabase,
        },
        {
          id: "chatbots-use-case-4",
          tag: "E-COMMERCE & RETAIL",
          title: "Turn Shopping Conversations Into Sales",
          description:
            "Help customers find products, compare qualities, check stock levels, track orders, and understand delivery policies to capture lost sales and reduce friction in purchasing.",
          stat: "Instant",
          statLabel: "Product & Order Assistance",
          icon: FiPackage,
        },
        {
          id: "chatbots-use-case-5",
          tag: "HEALTHCARE & EDUCATION",
          title: "Simplify Access to Essential Services",
          description:
            "Answer FAQs regarding appointments, admissions, courses, and memberships. Assist patients, students, and members with enrolment, booking, and reminders with privacy-focused integrations.",
          stat: "Seamless",
          statLabel: "Scheduling & Intake",
          icon: FiUsers,
        },
        {
          id: "chatbots-use-case-6",
          tag: "FINANCE & LEGAL",
          title: "Simplify Complex Information & Services",
          description:
            "Deliver accurate answers based on approved documentation, general explanations of service processes, step-by-step application guidance, and consultation bookings with robust security.",
          stat: "Secure",
          statLabel: "Document-Based Guidance",
          icon: FiMessageSquare,
        },
        {
          id: "chatbots-use-case-7",
          tag: "REAL ESTATE & HOSPITALITY",
          title: "Turn Every Inquiry Into a Better Experience",
          description:
            "Provide real-time updates on availability, costs, and property viewings. Recommend options, record preferences, and handle reservations integrated directly into your booking system.",
          stat: "Real-Time",
          statLabel: "Booking & Availability",
          icon: FiClock,
        },
        {
          id: "chatbots-use-case-8",
          tag: "MANUFACTURING & LOGISTICS",
          title: "Connect Customers With Technical Information",
          description:
            "Pull technical data instantly, suggest products, assist with test drives and servicing schedules, enable delivery tracking, and create service tickets to streamline operations.",
          stat: "Automated",
          statLabel: "Tracking & Technical Queries",
          icon: FiMonitor,
        },
        {
          id: "chatbots-use-case-9",
          tag: "TECH & RECRUITMENT",
          title: "Build Smarter Digital Experiences",
          description:
            "Handle high query volumes for SaaS products, job applications, employee requests, and content subscriptions by linking to knowledge bases, CRMs, and internal business applications.",
          stat: "Scalable",
          statLabel: "Onboarding & Candidate Capture",
          icon: FiTarget,
        },
      ],
      architectureSteps: [
        {
          step: "01",
          title: "Business Needs & Systems Mapping",
          subtitle: "Technology That Scales",
          details:
            "We analyze your business objectives, website technology, and customer interaction patterns to design custom chatbot workflows and smart interaction models.",
          icon: FiMessageSquare,
        },
        {
          step: "02",
          title: "Knowledge Base & API Integration",
          subtitle: "Intelligent Digital Solutions",
          details:
            "We ground your chatbot in approved business documents, RAG architecture, FAQs, and connect it directly via APIs to your CRM, database, e-commerce, and booking tools.",
          icon: FiDatabase,
        },
        {
          step: "03",
          title: "Validation, Security & Human Handover",
          subtitle: "Seamless Escalation & Safety",
          details:
            "We implement secure data handling, permission access control, response validation, and clean human escalation rules so your team steps in smoothly with full context.",
          icon: FiUsers,
        },
      ],
    },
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
  // =====================================================================
  // 5. LLM INTEGRATION
  // =====================================================================
  {
    slug: "llm-integration",
    section1: {
      tagline: "AI-POWERED SOFTWARE DEVELOPMENT & LLM INTEGRATION",
      titlePrefix: "Build Smarter AI-Powered Software With Custom",
      titleItalic: "LLM",
      titleSuffix: "Integration Solutions",
      description:
        "Looking to build AI powered software or add intelligent features or functions to your current applications? Our custom LLM integration services can help you turn your business concepts and traditional software solutions into smart solutions. We can help you integrate large language models into your existing solutions or build new AI powered applications to help automate processes, improve user experience and open up new opportunities.",
      backgroundImage:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1920&auto=format&fit=crop",
      serviceName: "LLM Integration",
      cards: [
        {
          id: "llm-card-1",
          title:
            "Bring intelligence to your traditional software applications.",
          description:
            "Add intelligent features to your applications to understand user requests and create helpful replies, document processing and increased efficiencies.",
        },
        {
          id: "llm-card-2",
          title: "Bring intelligence to your software to do more.",
          description:
            "Add large language models to your existing applications or create intelligent software using AI technologies to give your application contextual understanding, processing and intelligent replies.",
        },
      ],
    },
    section2: {
      chapterLabel: "WHY BUSINESSES ARE MOVING TOWARDS AI-POWERED SOFTWARE",
      titlePrefix: "Traditional Software Handles Tasks.",
      titleItalic: "AI-Powered",
      titleSuffix: "Software Understands, Adapts, and Does More.",
      storyParagraph1:
        "While some businesses may still be using traditional software, many are beginning to look towards AI. Smart business owners are now implementing AI solutions to simplify their processes, provide intelligent data handling, and create a better customer experience. This can depend on how well they’re making use of the technology to convert data into actions, and reduce repetition. As AI is becoming more popular in the industry, traditional software may struggle to keep up with the requirements of modern businesses. Those who implement LLMs into their business are unlocking a whole new world of potential that traditional applications might not offer. If you wait any longer to start looking at these changes there may be fewer opportunities available.",
      storyParagraph2:
        "The move to AI powered software is an exciting opportunity and now is a great time to get involved. At Marketing Potter we provide bespoke integration services using LLMs to add smart capabilities to your software. We help you connect Large Language Models to your data and streamline processes in your software. With our AI software development services we can help you create intelligent applications from your business needs. We can help upgrade your existing software or build new intelligent applications from scratch. We aim to provide solutions that will benefit your business in the long term. Get started today.",
      overviewContext:
        "Marketing Potter are unique because we’re able to look at the whole picture. We are a digital growth and engineering agency who bring together AI, software development and digital strategy. In addition to bespoke integration with LLMs, we will also create intelligent AI solutions, build high performing web apps and improve your businesses online presence with digital marketing. This enables us to ensure that every solution we provide will work towards supporting your business goal. By providing intelligent applications and digital experiences, we can help you to build cohesive technology that will help grow your business.",
      capabilities: [
        "One Partner. Complete Solutions.",
        "Digital Growth Meets Engineering",
      ],
      useCasesHeader: {
        eyebrow: "INTELLIGENT TECHNOLOGY FOR EVERY BUSINESS SECTOR",
        titlePrefix: "Transform Industry-Specific Challenges With",
        titleItalic: "AI-Powered Software Solutions",
        titleSuffix: "",
      },
      useCases: [
        {
          id: "llm-industry-1",
          tag: "E-COMMERCE, RETAIL & CONSUMER BRANDS",
          title:
            "Turn Complex Shopping Journeys Into Intelligent Customer Experiences",
          description:
            "E-commerce and retail industries have many interactions with customers around finding products, recommendations, prices, stock, order tracking and returns. Many traditional solutions offer limited functionality through static filtering and human assistance making it difficult to understand what a customer wants or answer complex questions about products. Our custom AI applications and LLM integration allow you to add intelligent product discovery, personal recommendations, chatbots, and auto customer service. Our LLM integration allows you to easily connect to your product catalogue, stock, CRM and order management APIs to create a more responsive shopping experience.",
          stat: "Smart",
          statLabel: "Product Discovery",
          icon: FiCpu,
        },
        {
          id: "llm-industry-2",
          tag: "HEALTHCARE, WELLNESS & EDUCATION",
          title: "Make Complex Information Easier to Access and Manage",
          description:
            "Healthcare providers, clinics, wellness centres and education face huge amounts of data, often repetitive queries and record keeping. Searching long documents, giving answers to frequently asked questions, and managing administration tasks can take a lot of time and effort. We can develop an AI enabled solution with LLM integration to help streamline document handling, knowledge searches, booking assistance, student support and automation of administration. We connect language models with verified knowledge bases and existing tools allowing organisations to more easily find the information they need quickly, reducing repetitive tasks and improving digital experiences. All sensitive data and decision making will be handled with the correct privacy measures and professionalism.",
          stat: "Secure",
          statLabel: "Document Handling",
          icon: FiShield,
        },
        {
          id: "llm-industry-3",
          tag: "BANKING, FINANCE, INSURANCE & LEGAL SERVICES",
          title:
            "Simplify Complex Documents, Data, and Information-Heavy Workflows",
          description:
            "Banks, insurance providers and law firms are well known for having vast amounts of procedures, policies, contracts, regulations, client data and information. This means document review to find the right clauses, application processing and answering standard questions can cause delays. Integrating LLMs allows the application to pull information from documents, summarise reports, search regulated knowledge bases, categorise requests and aid standard processes. We help provide access to information by using secure AI tools, RAG searches, API integration (with control) and role based access.",
          stat: "Compliant",
          statLabel: "Workflow Acceleration",
          icon: FiLock,
        },
        {
          id: "llm-industry-4",
          tag: "REAL ESTATE, TRAVEL & HOSPITALITY",
          title:
            "Create Smarter Booking, Property Discovery, and Customer Experiences",
          description:
            "Real estate agencies, travel and hospitality providers deal with constant customer inquiries regarding properties, prices, availability and bookings. Customers are often unable to easily find what they need using traditional platforms. Sales staff and customer service personnel also find themselves spending large amounts of time responding to frequently asked questions. By integrating LLMs with website and booking systems, CRMs and property management tools we provide a chatbot that enables customers to search for properties, receive personal recommendations, get smart help with bookings and automatically answer customer queries. This helps streamline processes for your business and helps you keep on top of customer queries.",
          stat: "Instant",
          statLabel: "Booking Assistance",
          icon: FiSearch,
        },
        {
          id: "llm-industry-5",
          tag: "MANUFACTURING, AUTOMOTIVE & LOGISTICS",
          title: "Connect Operational Data With Intelligent Business Workflows",
          description:
            "Manufacturing, automotive and logistics businesses deal with a wide range of complex data including technical documentation, stock management, maintenance schedules, supply chain data and shipping information. Finding the correct information across disparate systems and completing repetitive tasks can cause bottlenecks and additional manual processes. By integrating bespoke LLMs, we can create intelligent search tools for documents, technical knowledge assistants, maintenance tools, shipping information and workflow automation. By linking AI models to ERP, stock, logistics systems and internal APIs, we can enable teams to find the right information quickly, complete workflows simply and make the most of their current business data.",
          stat: "Optimized",
          statLabel: "Supply Chain Search",
          icon: FiTool,
        },
        {
          id: "llm-industry-6",
          tag: "TECHNOLOGY, SAAS, RECRUITMENT & MEDIA",
          title:
            "Build More Intelligent Digital Products and Business Platforms",
          description:
            "Tech companies, SaaS providers, recruitment agencies and media companies constantly need to manage product documentation, customer queries, candidate data, subscriptions, internal knowledge and large amounts of content. Conventional software can struggle to deliver smart contextual answers, natural language queries and personalisation. We offer AI software development and LLM integration to help you add intelligent product assistants, AI onboarding, semantic search, candidate processing, content creation and an internal knowledge assistant. By incorporating large language models into your application databases, APIs and business processes, we can help you create intelligent digital products, make information more accessible and create adaptable applications.",
          stat: "Adaptive",
          statLabel: "Digital Platforms",
          icon: FiCpu,
        },
      ],
      architectureHeader: {
        eyebrow: "WHY BUSINESSES ARE INTEGRATING LARGE LANGUAGE MODELS",
        titlePrefix: "Key Benefits of LLM Integration for Modern Business",
        titleItalic: "Applications",
        titleSuffix: "",
      },
      architectureSteps: [
        {
          step: "01",
          tabTitle: "Automate Repetitive Tasks",
          title: "Automate Repetitive Tasks and Streamline Business Workflows",
          subtitle:
            "Reduce manual effort by integrating LLMs into everyday business processes and applications.",
          details:
            "Integrating large language models into your business applications can be used to automate repetitive tasks. Large language models can be used to process and respond to emails, generate reports, extract info from documents, sort requests and create responses. With the power of APIs, databases and other systems you can use this to perform complex workflows. Using large language models can reduce repetitive tasks, increase productivity and help teams focus on high value tasks.",
          icon: FiCpu,
        },
        {
          step: "02",
          tabTitle: "Turn Complex Data Into Info",
          title: "Turn Complex Business Data Into Actionable Information",
          subtitle:
            "Make business information easier to understand, search, analyse, and use through intelligent AI-powered data processing.",
          details:
            "Businesses create lots of useful information. Integrating an LLM will allow businesses to easily access this information using natural language processing. This enables software to understand natural language, summarise large amounts of text, pull out key pieces of information and create bespoke answers. Using techniques like Retrieval Augmented Generation (RAG) allows your application to search for information from approved knowledge sources within the business. This makes it easier to search for information, understand complex data and make informed decisions.",
          icon: FiSearch,
        },
        {
          step: "03",
          tabTitle: "Intelligent Experiences",
          title:
            "Create More Intelligent and Personalised Application Experiences",
          subtitle:
            "Build applications that understand user intent, respond naturally, and deliver more relevant interactions.",
          details:
            "Large language models can be used to allow more natural ways for users to interact with web applications, mobile apps and enterprise software. By allowing natural language, users no longer have to interact with complicated interfaces but instead will receive responses based on the relevant contexts they provide. Features using Large Language Models can be used for intelligent search, chatbots, personalisation, content creation and contextual help. This can then be linked to application data and business logic to provide a more intuitive experience for the user which can improve accessibility, engagement and usability.",
          icon: FiFileText,
        },
      ],
    },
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
];

export default aiSolutions;
