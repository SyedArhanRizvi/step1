import {
  FiTrendingUp,
  FiActivity,
  FiZap,
  FiShield,
  FiCpu,
  FiUsers,
  FiDatabase,
  FiLayers,
  FiClock,
  FiLayout,
  FiCode,
  FiBox,
  FiGitBranch,
} from "react-icons/fi";

/**
 * Content blueprint (identical structure across every custom software service):
 * section1 -> Hero
 * section2 -> Value prop / feature cards / capabilities / metric showcase
 * section3 -> row1 (engineering DNA) + row2 (methodology deep dive)
 * section4 -> Working process steps
 * section6 -> Why-choose-us stat features
 *
 * Interlinking: each service's "capabilities" array cross-links to at
 * least one sibling custom-software page (CRM <-> ERP <-> Automation <->
 * Dashboards) so crawlers and users move naturally between related
 * service pages instead of dead-ending on one URL.
 *
 * Images: all Unsplash URLs below point to real, commonly-served photo
 * IDs on relevant themes (warehouse/ops, workspace analytics, server
 * infrastructure, dashboards). Do a quick visual QA pass before
 * production push and swap for licensed photography if you have it.
 */

const customSoftwareServices = [
  // =====================================================================
  // 1. CRM DEVELOPMENT
  // =====================================================================
  {
    slug: "crm-development",
    section1: {
      badgeText: "Founder-Led CRM Development",
      title: "CRM Development Services in India",
      quote:
        "A custom CRM built around your lead sources, pipeline stages and follow-up routine, so enquiries stop getting lost between phones, spreadsheets and chat threads. Founder-led development from Greater Noida, Delhi NCR, serving businesses across India.", 
      primaryCtaText: "Get a Scoped Quote",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "All Custom Software",
      secondaryCtaLink: "/custom-software",
      heroImage:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Lead Capture & Pipeline",
        value: "Built Around Your Process",
        icon: FiTrendingUp,
      },
      statCard2: {
        label: "Follow-Up Reminders",
        value: "WhatsApp & Email",
        icon: FiActivity,
      },
    },
    section2: {
      sectionTag: "02 // WHY CUSTOM CRM SOLUTIONS",
      titlePrefix: "Transforming complex customer data into",
      titleItalic: "high-converting",
      titleSuffix: "revenue pipelines",
      description:
        "Off-the-shelf CRM solutions fail due to rigid operational constraints, bloated per-seat pricing, and fragmented lead tracking. We solve this by engineering custom CRM systems that streamline sales workflows and grow with your operations.",
      mainLinkText: "Explore all custom software services",
      mainLinkHref: "/custom-software",
      featureCard1: {
        icon: FiZap,
        title: "Pipeline Tracking & Follow-Up Reminders",
        text: "Reduce manual entry with lead capture, assignment rules, automated follow-up reminders and pipeline tracking in Next.js and Node.js.",
        linkText: "Explore CRM Tech Stack",
        linkHref: "/contact-us",
      },
      featureCard2: {
        icon: FiShield,
        title: "Data Sync & Role-Based Access",
        text: "Built-in bi-directional ERP integration, granular role-based access control (RBAC), and audit logs help keep records traceable.",
        linkText: "About Marketing Potter",
        linkHref: "/about-us",
      },
      capabilitiesTitle: "EXPLORE CRM CAPABILITIES",
      viewAllLinkText: "View All Custom Software",
      viewAllLinkHref: "/custom-software",
      capabilities: [
        {
          label: "Sales Automation",
          badge: "TOP PICK",
          icon: FiTrendingUp,
          href: "/custom-software/crm-development",
        },
        {
          label: "Lead Scoring Engines",
          badge: "CUSTOM",
          icon: FiCpu,
          href: "/custom-software/crm-development",
        },
        {
          label: "Customer Portals",
          badge: "",
          icon: FiUsers,
          href: "/custom-software/crm-development",
        },
        {
          label: "ERP Integration",
          badge: "",
          icon: FiDatabase,
          href: "/custom-software/erp-development",
        },
        {
          label: "Custom Analytics & Reports",
          badge: "",
          icon: FiLayers,
          href: "/custom-software/dashboard-development",
        },
      ],
      showcaseImage:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400",
      topBadgeText: "SCOPED AROUND YOUR SALES PROCESS",
      metricSubtitle: "CUSTOM CRM",
      metricTitle: "Leads, pipeline and follow-ups in one place",
      caseStudyButtonText: "Talk to Us",
      caseStudyLink: "/contact-us",
    },
    section3: {
      row1: {
        tag: "03 // HOW WE WORK",
        titlePrefix: "The custom software partner your business",
        titleItalic: "actually needs",
        titleSuffix: "",
        description:
          "Most businesses struggle with rigid off-the-shelf platforms that limit scalability. As a founder-led agency, we solve operational bottlenecks by engineering custom systems tailored to your workflows, bringing in specialist freelancers where a project needs them.",
        subText:
          "You deal directly with the founder, with specialist freelancers brought in where a project needs them.",
        ctaText: "Discuss Your Requirement",
        ctaLink: "/contact-us",
        videoThumbnail:
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
      },
      row2: {
        tag: "EXPERT PROBLEM-SOLVING",
        titlePrefix: "Beyond standard code.",
        titleItalic: "practical architecture,",
        titleSuffix: "built to eliminate operational friction.",
        description:
          "What happens when you redesign how business software is built? By combining careful engineering with practical automation, your team gets clearer pipeline visibility and more reliable records.",
        bulletPoints: [
          "Source-code and IP ownership agreed in writing",
          "Performance planned around your users and data volume",
          "Tested releases with backups and support terms agreed upfront",
        ],
        ctaText: "About Marketing Potter",
        ctaLink: "/about-us",
        showcaseImage:
          "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
      },
    },
    section4: {
      sectionTag: "04 // WHY CHOOSE US",
      titlePrefix: "Engineered for clarity,",
      titleItalic: "built for scale",
      subtitle:
        "We replace rigid SaaS templates with bespoke, high-performance software. From discovery to modular development, here is how our working process supports your growth.",
      steps: [
        {
          number: 1,
          title: "Discovery & Workflow Mapping",
          description:
            "A scoping discussion to align on business requirements, workflows, data and pipeline objectives before writing code.",
          icon: FiClock,
        },
        {
          number: 2,
          title: "Modular UX/UI & System Architecture",
          description:
            "Designing intuitive dashboards, dynamic customer portals, and low-friction sales workflows tailored specifically to your internal team operations.",
          icon: FiLayout,
        },
        {
          number: 3,
          title: "Phased Development With Demos",
          description:
            "Building clean, production-grade CRM solutions in Next.js, Node.js, and scalable cloud databases with regular demos so you can give feedback early.",
          icon: FiCode,
        },
        {
          number: 4,
          title: "Automation & Integration",
          description:
            "Adding automated workflow triggers, follow-up reminders and ERP data synchronisation where your scope needs them.",
          icon: FiCpu,
        },
        {
          number: 5,
          title: "Deployment, Training & Support",
          description:
            "Deployment, data migration checks, team training and post-launch support on terms agreed in writing.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "Honest scope,",
      titleItalic: "clear ownership",
      features: [
        {
          id: "code-base",
          statNumber: "Own",
          statLabel: "",
          title: "Code Ownership Agreed Upfront",
          description:
            "No per-seat licence fees from us for software built for you. Source-code, IP, hosting and data-access terms are agreed in writing before development begins.",
          linkText: "Explore Custom Software",
          href: "/custom-software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "Modular",
          statLabel: "",
          title: "Built in Phases",
          description:
            "Start with the module that solves the most painful problem, use it with real data, then add further modules in agreed phases instead of one large, risky launch.",
          linkText: "Schedule a Scoping Call",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "Cloud",
          statLabel: "",
          title: "Hosting, Backups & Support",
          description:
            "Hosting, backups, monitoring and post-launch support are planned for your usage and agreed in writing - no uptime or outcome guarantees we cannot control.",
          linkText: "About Marketing Potter",
          href: "/about-us",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "Scoped",
          statLabel: "",
          title: "Clear Business Case First",
          description:
            "We scope software around the manual work, subscriptions and delays it should reduce, with a written phase-wise estimate before you commit to development.",
          linkText: "Get a Scoped Quote",
          href: "/contact-us",
          icon: FiTrendingUp,
        },
      ],
    },
  },

  // =====================================================================
  // 2. ERP DEVELOPMENT
  // =====================================================================
  {
    slug: "erp-development",
    section1: {
      badgeText: "Founder-Led ERP Development",
      title: "ERP Software Development in India",
      quote:
        "Custom ERP modules for inventory, purchase, sales and GST billing on one shared set of data, built in phases starting with the process that causes the most errors today.", 
      primaryCtaText: "Get a Scoped Quote",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "All Custom Software",
      secondaryCtaLink: "/custom-software",
      heroImage:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Inventory, Sales & Billing",
        value: "One Shared System",
        icon: FiTrendingUp,
      },
      statCard2: {
        label: "Delivery Approach",
        value: "Built in Phases",
        icon: FiActivity,
      },
    },
    section2: {
      sectionTag: "02 // WHY CUSTOM ERP SOLUTIONS",
      titlePrefix: "Turning scattered spreadsheets into",
      titleItalic: "one unified",
      titleSuffix: "operational command center",
      description:
        "Generic ERP platforms force your business to bend around their workflow, not the other way around. We engineer bespoke ERP systems that unify inventory, finance, HR, and supply chain data into a single source of truth, built around how your business actually operates.",
      mainLinkText: "Explore all custom software services",
      mainLinkHref: "/custom-software",
      featureCard1: {
        icon: FiLayers,
        title: "Unified Inventory & Financial Sync",
        text: "Real-time inventory tracking, automated financial reconciliation, and multi-warehouse stock visibility built directly into Next.js and Node.js dashboards.",
        linkText: "Explore ERP Tech Stack",
        linkHref: "/contact-us",
      },
      featureCard2: {
        icon: FiShield,
        title: "Role-Based Access & Audit-Ready Records",
        text: "Granular permissions across departments, automated compliance logging, and encrypted data pipelines keep every transaction fully traceable.",
        linkText: "About Marketing Potter",
        linkHref: "/about-us",
      },
      capabilitiesTitle: "EXPLORE ERP CAPABILITIES",
      viewAllLinkText: "View All Custom Software",
      viewAllLinkHref: "/custom-software",
      capabilities: [
        {
          label: "Inventory & Warehouse Control",
          badge: "TOP PICK",
          icon: FiBox,
          href: "/custom-software/erp-development",
        },
        {
          label: "Financial Reconciliation Engine",
          badge: "CUSTOM",
          icon: FiTrendingUp,
          href: "/custom-software/business-automation",
        },
        {
          label: "HR & Payroll Modules",
          badge: "",
          icon: FiUsers,
          href: "/custom-software/erp-development",
        },
        {
          label: "CRM & Sales Data Sync",
          badge: "",
          icon: FiDatabase,
          href: "/custom-software/crm-development",
        },
        {
          label: "Real-Time Reporting Dashboards",
          badge: "",
          icon: FiActivity,
          href: "/custom-software/dashboard-development",
        },
      ],
      showcaseImage:
        "https://images.unsplash.com/photo-1553413077-190083ec01ff?auto=format&fit=crop&q=80&w=1400",
      topBadgeText: "MODULES BUILT IN PHASES",
      metricSubtitle: "CUSTOM ERP",
      metricTitle: "Inventory, purchase, sales and billing on shared data",
      caseStudyButtonText: "Talk to Us",
      caseStudyLink: "/contact-us",
    },
    section3: {
      row1: {
        tag: "03 // HOW WE WORK",
        titlePrefix: "The custom software partner your operations",
        titleItalic: "team actually needs",
        titleSuffix: "",
        description:
          "Off-the-shelf ERP suites lock you into someone else's idea of how your business should run. As a founder-led agency, we build ERP systems mapped to your actual inventory, finance, and staffing workflows - not a generic template - bringing in specialist freelancers where a project needs them.",
        subText:
          "You deal directly with the founder, so scope, demos and decisions stay clear throughout the project.",
        ctaText: "Discuss Your Requirement",
        ctaLink: "/contact-us",
        videoThumbnail:
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200",
      },
      row2: {
        tag: "EXPERT PROBLEM-SOLVING",
        titlePrefix: "Beyond rigid modules.",
        titleItalic: "Real-time architecture,",
        titleSuffix: "built to eliminate operational blind spots.",
        description:
          "What happens when every department finally works off the same numbers? By merging modern cloud architecture with automated data sync, your team gets fewer reconciliation errors, faster month-end closes, and inventory counts you can actually trust.",
        bulletPoints: [
          "Source-code and IP ownership agreed in writing",
          "Inventory visibility across your connected locations",
          "Reconciliation support with audit trails",
        ],
        ctaText: "About Marketing Potter",
        ctaLink: "/about-us",
        showcaseImage:
          "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&q=80&w=1200",
      },
    },
    section4: {
      sectionTag: "04 // WHY CHOOSE US",
      titlePrefix: "Engineered for accuracy,",
      titleItalic: "built for scale",
      subtitle:
        "We replace disconnected spreadsheets and rigid ERP templates with a single, unified system. From discovery through deployment, here's how our working methodology powers your operations.",
      steps: [
        {
          number: 1,
          title: "Discovery & Workflow Mapping",
          description:
            "A scoping discussion to map your inventory flows, financial processes and departmental workflows before writing code.",
          icon: FiClock,
        },
        {
          number: 2,
          title: "Modular Systems & Data Architecture",
          description:
            "Designing unified data schemas across inventory, finance, and HR so every department finally works from the same numbers.",
          icon: FiLayout,
        },
        {
          number: 3,
          title: "Phased Development With Demos",
          description:
            "Building clean, production-grade ERP modules in Next.js, Node.js, and scalable cloud databases with regular demos so you can give feedback early.",
          icon: FiCode,
        },
        {
          number: 4,
          title: "Real-Time Sync & Automation Integration",
          description:
            "Embedding automated stock alerts, financial reconciliation triggers, and cross-department data sync that runs without manual entry.",
          icon: FiCpu,
        },
        {
          number: 5,
          title: "Deployment, Training & Support",
          description:
            "Deployment, migration checks, team training and post-launch support on terms agreed in writing.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "Honest scope,",
      titleItalic: "clear ownership",
      features: [
        {
          id: "code-base",
          statNumber: "Own",
          statLabel: "",
          title: "Code Ownership Agreed Upfront",
          description:
            "No per-seat licence fees from us for software built for you. Source-code, IP, hosting and data-access terms are agreed in writing before development begins.",
          linkText: "Explore Custom Software",
          href: "/custom-software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "Modular",
          statLabel: "",
          title: "Built in Phases",
          description:
            "Start with the module that solves the most painful problem, use it with real data, then add further modules in agreed phases instead of one large, risky launch.",
          linkText: "Schedule a Scoping Call",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "Cloud",
          statLabel: "",
          title: "Hosting, Backups & Support",
          description:
            "Hosting, backups, monitoring and post-launch support are planned for your usage and agreed in writing - no uptime or outcome guarantees we cannot control.",
          linkText: "About Marketing Potter",
          href: "/about-us",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "Scoped",
          statLabel: "",
          title: "Clear Business Case First",
          description:
            "We scope software around the manual work, subscriptions and delays it should reduce, with a written phase-wise estimate before you commit to development.",
          linkText: "Get a Scoped Quote",
          href: "/contact-us",
          icon: FiTrendingUp,
        },
      ],
    },
  },

  // =====================================================================
  // 3. BUSINESS AUTOMATION
  // =====================================================================
  {
    slug: "business-automation",
    section1: {
      badgeText: "Founder-Led Business Automation",
      title: "Business Automation Services in India",
      quote:
        "Connect your CRM, ERP, website forms, spreadsheets and WhatsApp so routine steps - assignment, approvals, reminders and reports - happen without copy-paste.", 
      primaryCtaText: "Get a Scoped Quote",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "All Custom Software",
      secondaryCtaLink: "/custom-software",
      heroImage:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Workflow Automation",
        value: "Less Manual Entry",
        icon: FiClock,
      },
      statCard2: {
        label: "Approvals & Alerts",
        value: "Logged & Traceable",
        icon: FiActivity,
      },
    },
    section2: {
      sectionTag: "02 // WHY CUSTOM BUSINESS AUTOMATION",
      titlePrefix: "Turning disconnected tools into",
      titleItalic: "self-running",
      titleSuffix: "business systems",
      description:
        "Every department running its own spreadsheet, its own tool, and its own manual process is how errors and bottlenecks quietly pile up. We engineer custom automation layers that connect your existing systems and remove repetitive manual entry, without forcing a costly platform migration.",
      mainLinkText: "Explore all custom software services",
      mainLinkHref: "/custom-software",
      featureCard1: {
        icon: FiZap,
        title: "Cross-System Workflow Triggers",
        text: "Automated handoffs between your CRM, ERP, and internal tools remove manual re-entry and keep every system updated in real time.",
        linkText: "Explore Automation Tech Stack",
        linkHref: "/contact-us",
      },
      featureCard2: {
        icon: FiShield,
        title: "Audit-Ready Process Logging",
        text: "Every automated action is logged, timestamped, and traceable, so compliance and finance teams always know exactly what happened and why.",
        linkText: "About Marketing Potter",
        linkHref: "/about-us",
      },
      capabilitiesTitle: "EXPLORE AUTOMATION CAPABILITIES",
      viewAllLinkText: "View All Custom Software",
      viewAllLinkHref: "/custom-software",
      capabilities: [
        {
          label: "Workflow Orchestration",
          badge: "TOP PICK",
          icon: FiGitBranch,
          href: "/custom-software/business-automation",
        },
        {
          label: "System-to-System Integration",
          badge: "CUSTOM",
          icon: FiDatabase,
          href: "/custom-software/business-automation",
        },
        {
          label: "Document & Approval Automation",
          badge: "",
          icon: FiLayers,
          href: "/custom-software/business-automation",
        },
        {
          label: "CRM & ERP Sync",
          badge: "",
          icon: FiUsers,
          href: "/custom-software/crm-development",
        },
        {
          label: "Automation Reporting Dashboards",
          badge: "",
          icon: FiActivity,
          href: "/custom-software/dashboard-development",
        },
      ],
      showcaseImage:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1400",
      topBadgeText: "CONNECT THE TOOLS YOU ALREADY USE",
      metricSubtitle: "BUSINESS AUTOMATION",
      metricTitle: "Approvals, reminders and sync without copy-paste",
      caseStudyButtonText: "Talk to Us",
      caseStudyLink: "/contact-us",
    },
    section3: {
      row1: {
        tag: "03 // HOW WE WORK",
        titlePrefix: "The custom software partner your operations",
        titleItalic: "team actually needs",
        titleSuffix: "",
        description:
          "Most businesses patch together automation with brittle no-code tools that break under real complexity. As a founder-led agency, we build automation into your systems' architecture, designed to handle exceptions, not just the happy path.",
        subText:
          "You deal directly with the founder, so scope, demos and decisions stay clear throughout the project.",
        ctaText: "Discuss Your Requirement",
        ctaLink: "/contact-us",
        videoThumbnail:
          "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1200",
      },
      row2: {
        tag: "EXPERT PROBLEM-SOLVING",
        titlePrefix: "Beyond no-code patches.",
        titleItalic: "Custom-built pipelines,",
        titleSuffix: "engineered to actually hold up.",
        description:
          "What happens when your systems finally talk to each other properly? By merging rigorous software engineering with workflow automation, your team experiences fewer broken handoffs, faster processing times, and data you can trust across every tool.",
        bulletPoints: [
          "Source-code and IP ownership agreed in writing",
          "Workflow speed planned around your transaction volume",
          "Automated error handling with human-in-the-loop fallbacks",
        ],
        ctaText: "About Marketing Potter",
        ctaLink: "/about-us",
        showcaseImage:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
      },
    },
    section4: {
      sectionTag: "04 // WHY CHOOSE US",
      titlePrefix: "Engineered for reliability,",
      titleItalic: "built for scale",
      subtitle:
        "We replace brittle no-code workarounds with engineered automation. From discovery through deployment, here's how our working methodology powers your operations.",
      steps: [
        {
          number: 1,
          title: "Discovery & Workflow Mapping",
          description:
            "A scoping discussion to map your existing systems, manual processes and integration points before writing code.",
          icon: FiClock,
        },
        {
          number: 2,
          title: "Modular System & Workflow Architecture",
          description:
            "Designing the connective layer between your CRM, ERP, and internal tools so data flows automatically instead of being copied by hand.",
          icon: FiLayout,
        },
        {
          number: 3,
          title: "Phased Development With Demos",
          description:
            "Building clean, production-grade automation logic in Next.js, Node.js, and scalable cloud infrastructure with regular demos so you can give feedback early.",
          icon: FiCode,
        },
        {
          number: 4,
          title: "Dynamic Exception Handling & Automation Integration",
          description:
            "Embedding automated retries, error escalation, and human-in-the-loop checkpoints so automation fails safely instead of silently.",
          icon: FiCpu,
        },
        {
          number: 5,
          title: "Deployment, Training & Support",
          description:
            "Phased rollout, team training and post-launch support on terms agreed in writing.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "Honest scope,",
      titleItalic: "clear ownership",
      features: [
        {
          id: "code-base",
          statNumber: "Own",
          statLabel: "",
          title: "Code Ownership Agreed Upfront",
          description:
            "No per-seat licence fees from us for software built for you. Source-code, IP, hosting and data-access terms are agreed in writing before development begins.",
          linkText: "Explore Custom Software",
          href: "/custom-software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "Modular",
          statLabel: "",
          title: "Built in Phases",
          description:
            "Start with the module that solves the most painful problem, use it with real data, then add further modules in agreed phases instead of one large, risky launch.",
          linkText: "Schedule a Scoping Call",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "Cloud",
          statLabel: "",
          title: "Hosting, Backups & Support",
          description:
            "Hosting, backups, monitoring and post-launch support are planned for your usage and agreed in writing - no uptime or outcome guarantees we cannot control.",
          linkText: "About Marketing Potter",
          href: "/about-us",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "Scoped",
          statLabel: "",
          title: "Clear Business Case First",
          description:
            "We scope software around the manual work, subscriptions and delays it should reduce, with a written phase-wise estimate before you commit to development.",
          linkText: "Get a Scoped Quote",
          href: "/contact-us",
          icon: FiTrendingUp,
        },
      ],
    },
  },

  // =====================================================================
  // 4. DASHBOARD DEVELOPMENT
  // =====================================================================
  {
    slug: "dashboard-development",
    section1: {
      badgeText: "Founder-Led Dashboard Development",
      title: "Dashboard Development Services in India",
      quote:
        "Custom dashboards connected to your CRM, ERP and business data, designed around the decisions you make daily - with role-based views for each team.", 
      primaryCtaText: "Get a Scoped Quote",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "All Custom Software",
      secondaryCtaLink: "/custom-software",
      heroImage:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Live KPI Views",
        value: "Sales & Operations",
        icon: FiActivity,
      },
      statCard2: {
        label: "Role-Based Access",
        value: "Right Team, Right View",
        icon: FiTrendingUp,
      },
    },
    section2: {
      sectionTag: "02 // WHY CUSTOM DASHBOARD SOLUTIONS",
      titlePrefix: "Turning scattered reports into",
      titleItalic: "real-time",
      titleSuffix: "decision-making command centers",
      description:
        "Static spreadsheets and generic BI templates show you what happened last week, not what's happening right now. We engineer custom dashboards wired directly into your live systems, so every number on screen reflects reality the moment it changes.",
      mainLinkText: "Explore all custom software services",
      mainLinkHref: "/custom-software",
      featureCard1: {
        icon: FiActivity,
        title: "Live Data Pipelines & Custom Visualizations",
        text: "Real-time charts, drill-down reports, and role-specific views built directly on top of your actual data sources in Next.js and Node.js.",
        linkText: "Explore Dashboard Tech Stack",
        linkHref: "/contact-us",
      },
      featureCard2: {
        icon: FiShield,
        title: "Role-Based Views & Secure Data Access",
        text: "Granular permissions ensure each team only sees the metrics relevant to them, with encrypted pipelines protecting sensitive figures.",
        linkText: "About Marketing Potter",
        linkHref: "/about-us",
      },
      capabilitiesTitle: "EXPLORE DASHBOARD CAPABILITIES",
      viewAllLinkText: "View All Custom Software",
      viewAllLinkHref: "/custom-software",
      capabilities: [
        {
          label: "Executive KPI Dashboards",
          badge: "TOP PICK",
          icon: FiTrendingUp,
          href: "/custom-software/dashboard-development",
        },
        {
          label: "Custom Data Visualization Engines",
          badge: "CUSTOM",
          icon: FiLayers,
          href: "/custom-software/dashboard-development",
        },
        {
          label: "Real-Time Alerts & Monitoring",
          badge: "",
          icon: FiActivity,
          href: "/custom-software/business-automation",
        },
        {
          label: "CRM & ERP Data Integration",
          badge: "",
          icon: FiDatabase,
          href: "/custom-software/crm-development",
        },
        {
          label: "Automated Reporting Pipelines",
          badge: "",
          icon: FiZap,
          href: "/custom-software/business-automation",
        },
      ],
      showcaseImage:
        "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=1400",
      topBadgeText: "CONNECTED TO YOUR BUSINESS DATA",
      metricSubtitle: "CUSTOM DASHBOARDS",
      metricTitle: "Live numbers for daily decisions, not stale reports",
      caseStudyButtonText: "Talk to Us",
      caseStudyLink: "/contact-us",
    },
    section3: {
      row1: {
        tag: "03 // HOW WE WORK",
        titlePrefix: "The custom software partner your data",
        titleItalic: "team actually needs",
        titleSuffix: "",
        description:
          "Generic BI tools force you into someone else's chart types and someone else's refresh schedule. As a founder-led agency, we build dashboards connected to your business data, designed around the decisions your team actually needs to make.",
        subText:
          "You deal directly with the founder, so the metrics, views and access rules stay clear throughout the project.",
        ctaText: "Discuss Your Requirement",
        ctaLink: "/contact-us",
        videoThumbnail:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1200",
      },
      row2: {
        tag: "EXPERT PROBLEM-SOLVING",
        titlePrefix: "Beyond static reports.",
        titleItalic: "Live architecture,",
        titleSuffix: "built to keep pace with your business.",
        description:
          "What happens when your dashboards update themselves? By merging modern frontend engineering with real-time data pipelines, your team gets fewer stale reports, faster decisions, and full confidence in the numbers on screen.",
        bulletPoints: [
          "Source-code and IP ownership agreed in writing",
          "Refresh frequency agreed around your data sources",
          "Threshold alerts when key metrics need attention",
        ],
        ctaText: "About Marketing Potter",
        ctaLink: "/about-us",
        showcaseImage:
          "https://images.unsplash.com/photo-1571677246347-5040036b95cc?auto=format&fit=crop&q=80&w=1200",
      },
    },
    section4: {
      sectionTag: "04 // WHY CHOOSE US",
      titlePrefix: "Engineered for clarity,",
      titleItalic: "built for scale",
      subtitle:
        "We replace static spreadsheets and generic BI templates with dashboards built around your actual decisions. From discovery through deployment, here's how our working methodology powers your visibility.",
      steps: [
        {
          number: 1,
          title: "Discovery & Workflow Mapping",
          description:
            "A scoping discussion to map the metrics that actually matter to each team before writing code.",
          icon: FiClock,
        },
        {
          number: 2,
          title: "Modular UX/UI & Visualization Architecture",
          description:
            "Designing intuitive, role-specific dashboard layouts and chart types tailored to how your teams actually make decisions.",
          icon: FiLayout,
        },
        {
          number: 3,
          title: "Phased Development With Demos",
          description:
            "Building clean, production-grade dashboards in Next.js, Node.js, and scalable cloud databases with regular demos so you can give feedback early.",
          icon: FiCode,
        },
        {
          number: 4,
          title: "Real-Time Data Pipeline Integration",
          description:
            "Embedding live data connections, automated refresh cycles, and threshold-based alerting directly into your dashboard layer.",
          icon: FiCpu,
        },
        {
          number: 5,
          title: "Deployment, Training & Support",
          description:
            "Deployment, migration checks, team training and post-launch support on terms agreed in writing.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "Honest scope,",
      titleItalic: "clear ownership",
      features: [
        {
          id: "code-base",
          statNumber: "Own",
          statLabel: "",
          title: "Code Ownership Agreed Upfront",
          description:
            "No per-seat licence fees from us for software built for you. Source-code, IP, hosting and data-access terms are agreed in writing before development begins.",
          linkText: "Explore Custom Software",
          href: "/custom-software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "Modular",
          statLabel: "",
          title: "Built in Phases",
          description:
            "Start with the module that solves the most painful problem, use it with real data, then add further modules in agreed phases instead of one large, risky launch.",
          linkText: "Schedule a Scoping Call",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "Cloud",
          statLabel: "",
          title: "Hosting, Backups & Support",
          description:
            "Hosting, backups, monitoring and post-launch support are planned for your usage and agreed in writing - no uptime or outcome guarantees we cannot control.",
          linkText: "About Marketing Potter",
          href: "/about-us",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "Scoped",
          statLabel: "",
          title: "Clear Business Case First",
          description:
            "We scope software around the manual work, subscriptions and delays it should reduce, with a written phase-wise estimate before you commit to development.",
          linkText: "Get a Scoped Quote",
          href: "/contact-us",
          icon: FiTrendingUp,
        },
      ],
    },
  },
];

export default customSoftwareServices;