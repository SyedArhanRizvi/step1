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
      badgeText: "Enterprise CRM Engineering",
      title: "Transforming Customer Relationships Into Infinite Growth",
      quote:
        '"Building scalable custom CRM systems isn\'t just about managing data-it\'s about empowering sales teams to execute with precision. It is about believing in automated workflows and knowing your business pipeline will perform flawlessly tomorrow." - Operations Lead',
      primaryCtaText: "Get Started",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "Contact Us",
      secondaryCtaLink: "#demo",
      heroImage:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Lead Conversion Rate",
        value: "+48.2%",
        icon: FiTrendingUp,
      },
      statCard2: {
        label: "Pipeline Health",
        value: "99.4% Active",
        icon: FiActivity,
      },
    },
    section2: {
      sectionTag: "02 // WHY CUSTOM CRM SOLUTIONS",
      titlePrefix: "Transforming complex customer data into",
      titleItalic: "high-converting",
      titleSuffix: "revenue pipelines",
      description:
        "Off-the-shelf CRM solutions fail due to rigid operational constraints, bloated per-seat pricing, and fragmented lead tracking. We solve this by engineering bespoke, enterprise-grade CRM architectures that streamline sales workflows and scale seamlessly with your operations. ",
      mainLinkText: "Explore custom software architectures",
      mainLinkHref: "/custom-software-services",
      featureCard1: {
        icon: FiZap,
        title: "Real-Time Pipeline & Lead Scoring Guarantee",
        text: "Eliminate manual data entry with automated workflow triggers, multi-channel lead capture, and predictive deal scoring in Next.js and Node.js.",
        linkText: "Explore CRM Tech Stack",
        linkHref: "/tech-stack",
      },
      featureCard2: {
        icon: FiShield,
        title: "Omnichannel Data Sync & Enterprise Security",
        text: "Built-in bi-directional ERP integration, granular role-based access control (RBAC), and automated audit logs ensure 100% data integrity.",
        linkText: "See Security Standards",
        linkHref: "/security",
      },
      capabilitiesTitle: "EXPLORE CRM CAPABILITIES",
      viewAllLinkText: "View All Capabilities",
      viewAllLinkHref: "/capabilities",
      capabilities: [
        {
          label: "Sales Automation",
          badge: "TOP PICK",
          icon: FiTrendingUp,
          href: "/custom-software-services/sales-automation",
        },
        {
          label: "Lead Scoring Engines",
          badge: "PROPRIETARY",
          icon: FiCpu,
          href: "/custom-software-services/lead-scoring",
        },
        {
          label: "Customer Portals",
          badge: "",
          icon: FiUsers,
          href: "/custom-software-services/customer-portals",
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
      topBadgeText: "TESTED ON 100K+ CONCURRENT LEADS",
      metricSubtitle: "CRM REVENUE IMPACT",
      metricTitle: "+46% average boost in quarterly deal velocity",
      caseStudyButtonText: "Read Case Study",
      caseStudyLink: "/case-studies/crm-transformation",
    },
    section3: {
      row1: {
        tag: "03 // OUR ENGINEERING DNA",
        titlePrefix: "The custom software partner your enterprise",
        titleItalic: "has been asking for",
        titleSuffix: "",
        description:
          "Most businesses struggle with rigid off-the-shelf platforms that limit scalability. Our senior full-stack architects solve real-world operational bottlenecks by engineering bespoke, high-performance systems tailored precisely to your workflows.",
        subText:
          "See us as an extension of your core team, freeing your internal resources to focus on high-impact business growth and strategic execution.",
        ctaText: "Book a Demo",
        ctaLink: "/contact-us",
        videoThumbnail:
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
      },
      row2: {
        tag: "EXPERT PROBLEM-SOLVING",
        titlePrefix: "Beyond standard code.",
        titleItalic: "AI-first architecture,",
        titleSuffix: "built to eliminate operational friction.",
        description:
          "What happens when you redesign how business software is built? By merging rigorous agile engineering with cutting-edge automation, your team experiences fewer deployment bugs, razor-sharp pipeline visibility, and stronger data integrity.",
        bulletPoints: [
          "Zero vendor lock-in with 100% IP & source code ownership",
          "Sub-second query response times under high concurrency",
          "Automated CI/CD pipelines with rigorous 99.9% uptime SLAs",
        ],
        ctaText: "Explore Our Methodology",
        ctaLink: "/methodology",
        showcaseImage:
          "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
      },
    },
    section4: {
      sectionTag: "04 // WHY CHOOSE US",
      titlePrefix: "Engineered for clarity,",
      titleItalic: "built for scale",
      subtitle:
        "We replace rigid SaaS templates with bespoke, high-performance software. From 24/7 technical consulting to rapid modular development, here is how our working methodology powers your growth.",
      steps: [
        {
          number: 1,
          title: "24/7 Strategic Consulting & Discovery",
          description:
            "Round-the-clock advisory to align on business requirements, architecture blueprints, data schemas, and pipeline objectives before writing a single line of code.",
          icon: FiClock,
        },
        {
          number: 2,
          title: "Modular UX/UI & System Architecture",
          description:
            "Designing intuitive enterprise dashboards, dynamic customer portals, and low-friction sales workflows tailored specifically to your internal team operations.",
          icon: FiLayout,
        },
        {
          number: 3,
          title: "Agile Development & High-Velocity Sprints",
          description:
            "Building clean, production-grade CRM solutions in Next.js, Node.js, and scalable cloud databases with continuous integration and rapid delivery cycles.",
          icon: FiCode,
        },
        {
          number: 4,
          title: "Dynamic AI & Automation Integration",
          description:
            "Embedding predictive lead scoring algorithms, automated workflow triggers, and real-time bi-directional ERP data synchronization.",
          icon: FiCpu,
        },
        {
          number: 5,
          title: "Seamless Deployment & Dedicated SLAs",
          description:
            "Full server optimization, zero-downtime database migrations, 100% IP code transfer, and continuous 24/7 post-launch SLA monitoring.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "The best return on",
      titleItalic: "your investment",
      features: [
        {
          id: "code-base",
          statNumber: "100%",
          statLabel: "",
          title: "Proprietary Codebase",
          description:
            "Zero monthly per-seat licensing fees. Get 100% full IP source code ownership and total operational control from day one.",
          linkText: "Explore Architecture Standards",
          href: "/services/software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "10x",
          statLabel: "",
          title: "Velocity & Scalability",
          description:
            "High-performance microservices and modern Next.js 15 SSR architecture built to outpace legacy SaaS platforms by multiples.",
          linkText: "Schedule Tech Consultation",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "99.9%",
          statLabel: "",
          title: "Guaranteed SLA Uptime",
          description:
            "Engineered on fault-tolerant cloud infrastructure to ensure high availability, zero data loss, and uninterrupted 24/7 business continuity.",
          linkText: "Review Enterprise SLAs",
          href: "/about",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "6",
          statLabel: "Months",
          title: "Accelerated ROI Payback",
          description:
            "Eliminate redundant SaaS subscriptions and automate internal workflows to recoup total software development costs in under half a year.",
          linkText: "View Case Studies",
          href: "/work",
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
      badgeText: "Enterprise ERP Engineering",
      title: "One System Running Every Part of Your Business",
      quote:
        '"A real ERP isn\'t a bigger spreadsheet - it\'s the difference between guessing what your business is doing and knowing exactly what it\'s doing, in real time." - Systems Architect',
      primaryCtaText: "Get Started",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "Contact Us",
      secondaryCtaLink: "#demo",
      heroImage:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Operational Efficiency",
        value: "+52%",
        icon: FiTrendingUp,
      },
      statCard2: {
        label: "Real-Time Data Sync",
        value: "100% Live",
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
      mainLinkText: "Explore custom software architectures",
      mainLinkHref: "/custom-software-services",
      featureCard1: {
        icon: FiLayers,
        title: "Unified Inventory & Financial Sync",
        text: "Real-time inventory tracking, automated financial reconciliation, and multi-warehouse stock visibility built directly into Next.js and Node.js dashboards.",
        linkText: "Explore ERP Tech Stack",
        linkHref: "/tech-stack",
      },
      featureCard2: {
        icon: FiShield,
        title: "Role-Based Access & Audit-Ready Records",
        text: "Granular permissions across departments, automated compliance logging, and encrypted data pipelines keep every transaction fully traceable.",
        linkText: "See Security Standards",
        linkHref: "/security",
      },
      capabilitiesTitle: "EXPLORE ERP CAPABILITIES",
      viewAllLinkText: "View All Capabilities",
      viewAllLinkHref: "/capabilities",
      capabilities: [
        {
          label: "Inventory & Warehouse Control",
          badge: "TOP PICK",
          icon: FiBox,
          href: "/custom-software-services/inventory-management",
        },
        {
          label: "Financial Reconciliation Engine",
          badge: "PROPRIETARY",
          icon: FiTrendingUp,
          href: "/custom-software-services/financial-automation",
        },
        {
          label: "HR & Payroll Modules",
          badge: "",
          icon: FiUsers,
          href: "/custom-software-services/hr-payroll",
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
      topBadgeText: "TESTED ACROSS 50+ WAREHOUSE LOCATIONS",
      metricSubtitle: "ERP OPERATIONAL IMPACT",
      metricTitle: "+52% reduction in manual reconciliation time",
      caseStudyButtonText: "Read Case Study",
      caseStudyLink: "/case-studies/erp-transformation",
    },
    section3: {
      row1: {
        tag: "03 // OUR ENGINEERING DNA",
        titlePrefix: "The custom software partner your operations",
        titleItalic: "team has been waiting for",
        titleSuffix: "",
        description:
          "Off-the-shelf ERP suites lock you into someone else's idea of how your business should run. Our senior full-stack architects build ERP systems mapped precisely to your actual inventory, finance, and staffing workflows - not a generic template.",
        subText:
          "See us as an extension of your operations team, freeing your staff from manual reconciliation to focus on decisions that actually grow the business.",
        ctaText: "Book a Demo",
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
          "Zero vendor lock-in with 100% IP & source code ownership",
          "Real-time inventory sync across every connected location",
          "Automated month-end reconciliation with full audit trails",
        ],
        ctaText: "Explore Our Methodology",
        ctaLink: "/methodology",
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
          title: "24/7 Strategic Consulting & Discovery",
          description:
            "Round-the-clock advisory to map your inventory flows, financial processes, and departmental workflows before writing a single line of code.",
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
          title: "Agile Development & High-Velocity Sprints",
          description:
            "Building clean, production-grade ERP modules in Next.js, Node.js, and scalable cloud databases with continuous delivery cycles.",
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
          title: "Seamless Deployment & Dedicated SLAs",
          description:
            "Full server optimization, zero-downtime migrations, 100% IP code transfer, and continuous post-launch SLA monitoring.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "The best return on",
      titleItalic: "your investment",
      features: [
        {
          id: "code-base",
          statNumber: "100%",
          statLabel: "",
          title: "Proprietary Codebase",
          description:
            "Zero monthly per-seat licensing fees. Get full IP source code ownership and total operational control from day one.",
          linkText: "Explore Architecture Standards",
          href: "/services/software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "10x",
          statLabel: "",
          title: "Velocity & Scalability",
          description:
            "High-performance microservices and modern Next.js architecture built to outpace legacy ERP suites by multiples.",
          linkText: "Schedule Tech Consultation",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "99.9%",
          statLabel: "",
          title: "Guaranteed SLA Uptime",
          description:
            "Engineered on fault-tolerant cloud infrastructure to ensure high availability, zero data loss, and uninterrupted business continuity.",
          linkText: "Review Enterprise SLAs",
          href: "/about",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "6",
          statLabel: "Months",
          title: "Accelerated ROI Payback",
          description:
            "Eliminate redundant software subscriptions and manual reconciliation to recoup total development costs in under half a year.",
          linkText: "View Case Studies",
          href: "/work",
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
      badgeText: "Enterprise Automation Engineering",
      title: "Turning Manual Busywork Into Systems That Run Themselves",
      quote:
        '"The real cost of manual processes isn\'t the time they take - it\'s the decisions that never get made because your team is buried in data entry instead of strategy." - Automation Lead',
      primaryCtaText: "Get Started",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "Contact Us",
      secondaryCtaLink: "#demo",
      heroImage:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Manual Hours Saved",
        value: "1,200+/mo",
        icon: FiClock,
      },
      statCard2: {
        label: "Process Accuracy",
        value: "99.8%",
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
      mainLinkText: "Explore custom software architectures",
      mainLinkHref: "/custom-software-services",
      featureCard1: {
        icon: FiZap,
        title: "Cross-System Workflow Triggers",
        text: "Automated handoffs between your CRM, ERP, and internal tools remove manual re-entry and keep every system updated in real time.",
        linkText: "Explore Automation Tech Stack",
        linkHref: "/tech-stack",
      },
      featureCard2: {
        icon: FiShield,
        title: "Audit-Ready Process Logging",
        text: "Every automated action is logged, timestamped, and traceable, so compliance and finance teams always know exactly what happened and why.",
        linkText: "See Security Standards",
        linkHref: "/security",
      },
      capabilitiesTitle: "EXPLORE AUTOMATION CAPABILITIES",
      viewAllLinkText: "View All Capabilities",
      viewAllLinkHref: "/capabilities",
      capabilities: [
        {
          label: "Workflow Orchestration",
          badge: "TOP PICK",
          icon: FiGitBranch,
          href: "/custom-software-services/workflow-orchestration",
        },
        {
          label: "System-to-System Integration",
          badge: "PROPRIETARY",
          icon: FiDatabase,
          href: "/custom-software-services/system-integration",
        },
        {
          label: "Document & Approval Automation",
          badge: "",
          icon: FiLayers,
          href: "/custom-software-services/document-automation",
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
      topBadgeText: "TESTED ACROSS 30+ INTEGRATED SYSTEMS",
      metricSubtitle: "AUTOMATION IMPACT",
      metricTitle: "+65% reduction in manual processing time",
      caseStudyButtonText: "Read Case Study",
      caseStudyLink: "/case-studies/automation-transformation",
    },
    section3: {
      row1: {
        tag: "03 // OUR ENGINEERING DNA",
        titlePrefix: "The custom software partner your operations",
        titleItalic: "team has been asking for",
        titleSuffix: "",
        description:
          "Most businesses patch together automation with brittle no-code tools that break under real complexity. Our senior full-stack architects build automation directly into your systems' architecture, engineered to handle exceptions, not just the happy path.",
        subText:
          "See us as an extension of your operations team, freeing your staff from repetitive tasks to focus on decisions that actually need a human.",
        ctaText: "Book a Demo",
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
          "Zero vendor lock-in with 100% IP & source code ownership",
          "Sub-second workflow execution under high transaction volume",
          "Automated error handling with human-in-the-loop fallbacks",
        ],
        ctaText: "Explore Our Methodology",
        ctaLink: "/methodology",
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
          title: "24/7 Strategic Consulting & Discovery",
          description:
            "Round-the-clock advisory to map your existing systems, manual processes, and integration points before writing a single line of code.",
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
          title: "Agile Development & High-Velocity Sprints",
          description:
            "Building clean, production-grade automation logic in Next.js, Node.js, and scalable cloud infrastructure with continuous delivery cycles.",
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
          title: "Seamless Deployment & Dedicated SLAs",
          description:
            "Full server optimization, zero-downtime rollouts, 100% IP code transfer, and continuous post-launch SLA monitoring.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "The best return on",
      titleItalic: "your investment",
      features: [
        {
          id: "code-base",
          statNumber: "100%",
          statLabel: "",
          title: "Proprietary Codebase",
          description:
            "Zero monthly per-seat licensing fees. Get full IP source code ownership and total operational control from day one.",
          linkText: "Explore Architecture Standards",
          href: "/services/software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "10x",
          statLabel: "",
          title: "Velocity & Scalability",
          description:
            "High-performance microservices and modern Next.js architecture built to outpace brittle no-code automation tools by multiples.",
          linkText: "Schedule Tech Consultation",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "99.9%",
          statLabel: "",
          title: "Guaranteed SLA Uptime",
          description:
            "Engineered on fault-tolerant cloud infrastructure to ensure high availability, zero data loss, and uninterrupted business continuity.",
          linkText: "Review Enterprise SLAs",
          href: "/about",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "6",
          statLabel: "Months",
          title: "Accelerated ROI Payback",
          description:
            "Eliminate redundant tools and manual processing to recoup total development costs in under half a year.",
          linkText: "View Case Studies",
          href: "/work",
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
      badgeText: "Enterprise Analytics Engineering",
      title: "Turning Raw Data Into Decisions You Can Act On Today",
      quote:
        '"A dashboard nobody checks is just a chart nobody trusts. Real analytics infrastructure means the numbers update themselves, and the people who need them actually look." - Data Systems Lead',
      primaryCtaText: "Get Started",
      primaryCtaLink: "/contact-us",
      secondaryCtaText: "Contact Us",
      secondaryCtaLink: "#demo",
      heroImage:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
      statCard1: {
        label: "Decision Speed",
        value: "3.5x Faster",
        icon: FiActivity,
      },
      statCard2: {
        label: "Live Data Accuracy",
        value: "99.9%",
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
      mainLinkText: "Explore custom software architectures",
      mainLinkHref: "/custom-software-services",
      featureCard1: {
        icon: FiActivity,
        title: "Live Data Pipelines & Custom Visualizations",
        text: "Real-time charts, drill-down reports, and role-specific views built directly on top of your actual data sources in Next.js and Node.js.",
        linkText: "Explore Dashboard Tech Stack",
        linkHref: "/tech-stack",
      },
      featureCard2: {
        icon: FiShield,
        title: "Role-Based Views & Secure Data Access",
        text: "Granular permissions ensure each team only sees the metrics relevant to them, with encrypted pipelines protecting sensitive figures.",
        linkText: "See Security Standards",
        linkHref: "/security",
      },
      capabilitiesTitle: "EXPLORE DASHBOARD CAPABILITIES",
      viewAllLinkText: "View All Capabilities",
      viewAllLinkHref: "/capabilities",
      capabilities: [
        {
          label: "Executive KPI Dashboards",
          badge: "TOP PICK",
          icon: FiTrendingUp,
          href: "/custom-software-services/executive-dashboards",
        },
        {
          label: "Custom Data Visualization Engines",
          badge: "PROPRIETARY",
          icon: FiLayers,
          href: "/custom-software-services/data-visualization",
        },
        {
          label: "Real-Time Alerts & Monitoring",
          badge: "",
          icon: FiActivity,
          href: "/custom-software-services/real-time-monitoring",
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
      topBadgeText: "TESTED ACROSS 1M+ DAILY DATA POINTS",
      metricSubtitle: "DASHBOARD DECISION IMPACT",
      metricTitle: "+3.5x faster time-to-decision across leadership teams",
      caseStudyButtonText: "Read Case Study",
      caseStudyLink: "/case-studies/dashboard-transformation",
    },
    section3: {
      row1: {
        tag: "03 // OUR ENGINEERING DNA",
        titlePrefix: "The custom software partner your data",
        titleItalic: "team has been waiting for",
        titleSuffix: "",
        description:
          "Generic BI tools force you into someone else's chart types and someone else's refresh schedule. Our senior full-stack architects build dashboards wired directly to your live data, engineered around the decisions your team actually needs to make.",
        subText:
          "See us as an extension of your data team, freeing your analysts from manual report-building to focus on the insights that actually move the business.",
        ctaText: "Book a Demo",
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
          "Zero vendor lock-in with 100% IP & source code ownership",
          "Sub-second refresh rates on live operational metrics",
          "Automated alerting the moment key metrics drift off target",
        ],
        ctaText: "Explore Our Methodology",
        ctaLink: "/methodology",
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
          title: "24/7 Strategic Consulting & Discovery",
          description:
            "Round-the-clock advisory to map the metrics that actually matter to each team before writing a single line of code.",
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
          title: "Agile Development & High-Velocity Sprints",
          description:
            "Building clean, production-grade dashboards in Next.js, Node.js, and scalable cloud databases with continuous delivery cycles.",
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
          title: "Seamless Deployment & Dedicated SLAs",
          description:
            "Full server optimization, zero-downtime migrations, 100% IP code transfer, and continuous post-launch SLA monitoring.",
          icon: FiZap,
        },
      ],
    },
    section6: {
      sectionTag: "WHY WE ARE DIFFERENT",
      titlePrefix: "The best return on",
      titleItalic: "your investment",
      features: [
        {
          id: "code-base",
          statNumber: "100%",
          statLabel: "",
          title: "Proprietary Codebase",
          description:
            "Zero monthly per-seat licensing fees. Get full IP source code ownership and total operational control from day one.",
          linkText: "Explore Architecture Standards",
          href: "/services/software",
          icon: FiCode,
        },
        {
          id: "performance",
          statNumber: "10x",
          statLabel: "",
          title: "Velocity & Scalability",
          description:
            "High-performance microservices and modern Next.js architecture built to render live dashboards faster than legacy BI platforms.",
          linkText: "Schedule Tech Consultation",
          href: "/contact-us",
          icon: FiZap,
        },
        {
          id: "uptime",
          statNumber: "99.9%",
          statLabel: "",
          title: "Guaranteed SLA Uptime",
          description:
            "Engineered on fault-tolerant cloud infrastructure to ensure high availability, zero data loss, and uninterrupted business continuity.",
          linkText: "Review Enterprise SLAs",
          href: "/about",
          icon: FiShield,
        },
        {
          id: "payback",
          statNumber: "6",
          statLabel: "Months",
          title: "Accelerated ROI Payback",
          description:
            "Eliminate redundant BI subscriptions and manual report-building to recoup total development costs in under half a year.",
          linkText: "View Case Studies",
          href: "/work",
          icon: FiTrendingUp,
        },
      ],
    },
  },
];

export default customSoftwareServices;