// Single source of truth for /digital-marketing/[slug] pages: metadata,
// visible SEO content and FAQs (rendered by DMSlugPage, used for FAQPage schema).

export const SITE_URL = "https://marketingpotter.com";

export const digitalMarketingInnerMeta = [
  {
    slug: "seo-services",

    path: "/digital-marketing/seo-services",

    // SEO metadata
    metaTitle: "SEO Services in Greater Noida & Delhi NCR | Marketing Potter",

    metaDescription:
      "SEO services in Greater Noida & Delhi NCR: technical, on-page, local SEO and audits that turn Google searches into calls, WhatsApp chats and enquiries.",

    metaKeywords: [
      "SEO services in Greater Noida",
      "SEO agency in Greater Noida",
      "SEO services in Noida",
      "SEO company in Delhi NCR",
      "local SEO services in Greater Noida",
      "technical SEO services",
      "on-page SEO services",
      "off-page SEO services",
      "SEO audit services",
      "Google Business Profile optimisation",
      "SEO services cost in India",
      "SEO for small businesses",
      "AEO and GEO services",
      "SEO services in India",
    ],


    primaryKeyword: "SEO services in Greater Noida",
    serviceName: "SEO Services in Greater Noida, Delhi NCR",
    serviceType: "Search Engine Optimization",
    breadcrumbName: "SEO Services",

    // Visible SEO content section rendered by DMSlugPage above the FAQs.
    seoContent: {
      heading: "SEO services in Greater Noida that turn searches into enquiries",
      intro: "When a customer in Greater Noida, Noida or Ghaziabad searches for your service plus their area, the businesses on the first page and in the Google Maps results get the calls. Our SEO services in Greater Noida are built around that moment: the right service pages, a technically sound website, and local signals that help Google understand where you work and who you serve.",
      points: [
        { heading: "Local SEO for Greater Noida & Delhi NCR", text: "Google Business Profile optimisation, consistent business information, location-focused service pages and review guidance, so nearby searches can find and contact you." },
        { heading: "Technical & on-page SEO", text: "Crawlability, indexing, site speed, headings, internal links and schema fixed first, then keyword-mapped content that answers what buyers actually ask." },
        { heading: "Measured in enquiries, not just rankings", text: "We report search visibility and organic clicks alongside calls, WhatsApp chats and enquiry forms, so you can see whether SEO is producing business." },
      ],
      links: [
        { href: "/digital-marketing/google-ads-services", label: "Google Ads agency in Noida" },
        { href: "/digital-marketing/lead-generation", label: "lead generation services" },
        { href: "/pricing", label: "SEO pricing" },
        { href: "/contact-us", label: "request an SEO audit" },
      ],
    },

    // FAQ content: rendered visibly by DMSlugPage and used for FAQPage schema.
    faqs: [
      {
        id: 1,
        question: "What SEO services does Marketing Potter provide?",
        answer:
          "Marketing Potter provides comprehensive SEO services to help businesses improve search visibility, attract relevant organic traffic, and create more opportunities for customer enquiries. Our services include on-page SEO, off-page SEO and link building, technical SEO, local SEO, and detailed SEO audits. We also offer Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) to help businesses improve how their content and brand information can be discovered across answer engines and AI-powered search experiences. Each SEO strategy is planned around your website, target audience, competition, and business objectives.",
      },
      {
        id: 2,
        question:
          "How can SEO help my business get more customers and qualified leads?",
        answer:
          "Search Engine Optimization helps your business become more discoverable when potential customers search for products, services, or solutions related to what you offer. Through keyword research, search intent analysis, technical improvements, and useful website content, SEO can attract visitors who are actively looking for relevant information. We also consider landing page structure, internal links, and calls to action to help visitors take the next step. Better visibility creates opportunities for enquiries and conversions, although actual lead generation depends on your offer, competition, website experience, and audience.",
      },
      {
        id: 3,
        question: "How long does SEO take to show results?",
        answer:
          "SEO is a continuous process, and the time required to see improvements depends on your website's existing condition, competition, industry, content quality, technical issues, and the keywords you're targeting. Some technical changes may be reflected relatively quickly, while improvements to organic visibility and authority can take several months. At Marketing Potter, we focus on identifying priority issues, implementing relevant improvements, and monitoring progress through search performance data. SEO does not have a guaranteed ranking timeline, so we establish realistic expectations according to your website and market.",
      },
      {
        id: 4,
        question:
          "Can an SEO agency guarantee first-page or number-one Google rankings?",
        answer:
          "No legitimate SEO agency can guarantee a number-one position or a fixed ranking on Google. Search results are influenced by competition, relevance, content quality, website technical health, and Google's continuously evolving systems. Marketing Potter focuses on improving the factors within your website and SEO strategy that support organic search visibility. We use keyword research, technical SEO, content optimisation, and performance monitoring to make informed improvements rather than promising rankings that no agency can control.",
      },
      {
        id: 5,
        question: "What is included in a technical SEO audit?",
        answer:
          "A technical SEO audit examines the issues that can affect how search engines crawl, index, and understand your website. Depending on your website, our audit can review indexing and crawlability, XML sitemaps, robots.txt, website architecture, URL structure, redirects, broken links, mobile usability, page speed, Core Web Vitals, canonical tags, and structured data. We identify technical problems, assess their potential impact, and organise recommendations according to priority. The aim is to establish a clearer technical foundation for ongoing search engine optimization.",
      },
      {
        id: 6,
        question:
          "What is the difference between on-page SEO, off-page SEO, and technical SEO?",
        answer:
          "On-page SEO focuses on improving individual website pages through keyword research, search intent, titles, headings, content, metadata, images, and internal linking. Off-page SEO focuses on signals and recognition beyond your website, including relevant backlinks, digital PR, and brand mentions. Technical SEO addresses the website's underlying structure, including crawling, indexing, page performance, redirects, and mobile usability. Marketing Potter combines these SEO activities according to your website's requirements rather than treating them as unrelated tasks.",
      },
      {
        id: 7,
        question:
          "How does local SEO help my business appear in Delhi NCR searches?",
        answer:
          "Local SEO helps businesses improve their visibility for location-based searches when potential customers are looking for nearby products or services. Depending on your business, our local SEO strategy can include location-specific keyword research, Google Business Profile optimisation, local business information consistency, relevant website pages, local content, and opportunities to strengthen your online presence. For businesses serving Delhi NCR, we consider relevant cities and service areas such as Delhi, Noida, Gurugram, Faridabad, and Ghaziabad. Local search visibility depends on relevance, distance, prominence, competition, and the accuracy of your business information.",
      },
      {
        id: 8,
        question: "How does your off-page SEO and link-building strategy work?",
        answer:
          "Off-page SEO helps strengthen your website's visibility and reputation through relevant external signals. Our approach can include backlink opportunity research, competitor backlink analysis, relevant industry placements, digital PR opportunities, and relationship-based link acquisition. We focus on link relevance, source quality, and the context of the linking page rather than simply pursuing a high number of backlinks. Link-building activities should follow search engine guidelines and avoid manipulative link schemes or guaranteed quantities of paid links.",
      },
      {
        id: 9,
        question:
          "What are AEO and GEO, and how are they different from traditional SEO?",
        answer:
          "Answer Engine Optimization (AEO) focuses on making useful website information easier for answer engines to understand and present in direct answers. Generative Engine Optimization (GEO) focuses on improving how a brand's information may be understood, referenced, or cited by AI-powered search experiences and generative systems. Traditional SEO provides an important foundation through crawlable pages, relevant content, clear website structure, and reliable information. Marketing Potter brings these approaches together to improve your brand's discoverability across traditional search and emerging AI-assisted search experiences. None of these methods guarantees inclusion in a particular AI-generated answer.",
      },
      {
        id: 10,
        question: "How do you measure SEO performance and report progress?",
        answer:
          "SEO performance should be measured using more than keyword rankings alone. We can review organic clicks, impressions, search queries, average search positions, indexed pages, landing page performance, and relevant website conversions. Google Search Console helps analyse search visibility, while Google Analytics 4 can help measure website engagement and configured conversion events. Depending on your agreed reporting scope, we also review completed SEO activities, technical issues, content improvements, and opportunities for the next reporting period. This helps connect SEO work with meaningful business objectives such as enquiries and lead generation.",
      },
      {
        id: 11,
        question: "How is Marketing Potter different from other SEO agencies?",
        answer:
          "Marketing Potter brings digital marketing, engineering, and business strategy together rather than treating SEO as keyword placement alone. Our technical expertise helps us consider website architecture, page speed, mobile performance, and other development-related factors alongside content and search intent. We also consider how SEO connects with conversion-focused website development, paid campaigns, and lead generation. Our approach is built around understanding your business, identifying search opportunities, improving the website experience, and continuously reviewing performance so the work supports wider business growth.",
      },
      {
        id: 12,
        question:
          "How much do SEO services cost, and what information do you need to get started?",
        answer:
          "SEO pricing depends on your website size, industry competition, target locations, current technical condition, number of pages, content requirements, and the SEO activities included in the project. A local business targeting Delhi NCR will have different requirements from a national e-commerce website or an international B2B company. To prepare an estimate, we review your website, business objectives, target audience, competitors, and priority keywords. Marketing Potter can then outline a suitable SEO scope, deliverables, priorities, and ongoing requirements. You can start with a discussion or request a complimentary 30-minute growth consultation to explore potential opportunities.",
      },
    ],
  },

  // Google Ads Service Metadata
  {
    slug: "google-ads-services",

    path: "/digital-marketing/google-ads-services",

    // SEO metadata
    metaTitle: "Google Ads Agency in Greater Noida | Marketing Potter",

    metaDescription:
      "Google Ads agency in Greater Noida & Noida managing Search, Shopping and Performance Max for tracked calls and enquiries. You own your ad account.",

    metaKeywords: [
      "Google Ads agency in Greater Noida",
      "Google Ads agency in Noida",
      "Google Ads management services",
      "PPC agency in Delhi NCR",
      "Google Search Ads management",
      "Performance Max campaign management",
      "Google Shopping Ads management",
      "YouTube Ads management",
      "Google Ads for lead generation",
      "Google Ads cost in India",
      "PPC management cost",
      "conversion tracking setup",
      "remarketing services",
      "Google Ads for local businesses",
    ],


    primaryKeyword: "Google Ads agency in Greater Noida",
    serviceName: "Google Ads Management in Greater Noida & Noida",
    serviceType: "Google Ads Management",
    breadcrumbName: "Google Ads Services",

    // Visible SEO content section rendered by DMSlugPage above the FAQs.
    seoContent: {
      heading: "A Google Ads agency in Noida & Greater Noida focused on cost per enquiry",
      intro: "Google Ads works when intent is high: someone searching for your service in Greater Noida or Noida is ready to call. As a Google Ads agency serving Noida, Greater Noida and Delhi NCR, we structure campaigns around those searches, track calls and WhatsApp clicks properly, and cut the queries that spend budget without producing enquiries.",
      points: [
        { heading: "Search, Shopping, YouTube & Performance Max", text: "Campaign type chosen by how your customers buy, not by what is fashionable. Local services usually start with Search; stores add Shopping and remarketing." },
        { heading: "Tracking before scaling", text: "Call tracking, enquiry forms and WhatsApp clicks measured through Google Ads conversion tracking, GA4 and Tag Manager, so optimisation is based on enquiries, not clicks." },
        { heading: "Your account, your data", text: "Campaigns run in your own Google Ads account and ad spend is paid directly to Google. Our management fee is separate and defined upfront." },
      ],
      links: [
        { href: "/digital-marketing/seo-services", label: "SEO services in Greater Noida" },
        { href: "/digital-marketing/meta-ads-agency", label: "Meta Ads agency" },
        { href: "/pricing", label: "Google Ads pricing" },
        { href: "/contact-us", label: "get a Google Ads audit" },
      ],
    },

    // FAQ content: rendered visibly by DMSlugPage and used for FAQPage schema.
    faqs: [
      {
        id: 1,
        question:
          "What Google Ads management services does Marketing Potter provide?",
        answer:
          "Marketing Potter provides Google Ads management and PPC advertising services designed to help businesses reach relevant audiences and generate enquiries, sales, and other valuable conversions. Our services include Google Search Ads, Display Ads, Shopping Ads, YouTube Video Ads, Performance Max, Demand Gen, and App Campaigns. We also handle keyword research, competitor analysis, audience targeting, ad copywriting, creative planning, remarketing, conversion tracking, and ongoing campaign optimisation. Each campaign is structured around your business objectives, target audience, industry, and advertising budget.",
      },
      {
        id: 2,
        question:
          "How does Marketing Potter create a Google Ads strategy for my business?",
        answer:
          "We begin by understanding your products or services, target customers, business objectives, and competitive landscape. Our Google Ads strategy includes market research, competitor analysis, keyword research, search intent mapping, audience planning, and budget allocation. We then structure relevant campaigns, write persuasive ad copy, plan creative assets, and consider the landing pages where potential customers will arrive. This research-driven approach helps us make more informed campaign decisions before investing your advertising budget.",
      },
      {
        id: 3,
        question: "Which Google Ads campaign type is right for my business?",
        answer:
          "The right Google Ads campaign depends on your business model, advertising objectives, target audience, and available creative assets. Search Ads are suitable for reaching people actively searching for products or services. Shopping Ads help e-commerce businesses showcase products and prices, while Display and YouTube Ads can support visual reach and brand awareness. Performance Max can reach audiences across Google's advertising channels, while Demand Gen focuses on visual discovery and engagement across supported Google surfaces. App Campaigns are designed to promote mobile applications. Marketing Potter evaluates your requirements before recommending the appropriate campaign mix.",
      },
      {
        id: 4,
        question: "How much budget do I need to start advertising on Google?",
        answer:
          "Your Google Ads budget depends on your industry, keyword competition, target locations, average cost per click, campaign objectives, and the number of conversions you want to evaluate. A local service business targeting a particular area will have different advertising requirements from a national e-commerce brand or a B2B company targeting specialised commercial searches. Marketing Potter reviews your market and keyword opportunities before recommending a practical starting budget. We focus on allocating your advertising spend strategically rather than encouraging you to increase it without understanding the potential value.",
      },
      {
        id: 5,
        question:
          "How long does it take for Google Ads to generate leads and sales?",
        answer:
          "Google Ads can begin generating visibility once your campaigns are approved and eligible to serve, but meaningful lead and sales performance depends on your keywords, budget, competition, landing pages, conversion tracking, and offer. Newly launched campaigns also require performance evaluation and optimisation as relevant data becomes available. At Marketing Potter, we monitor search queries, campaign engagement, conversions, and other performance indicators to identify improvement opportunities. We do not promise a fixed number of leads or a guaranteed timeline because actual results depend on several factors outside an agency's control.",
      },
      {
        id: 6,
        question:
          "Why are my Google Ads getting clicks but not generating leads?",
        answer:
          "Clicks without enquiries can indicate problems beyond the advertising campaign itself. Your ads may be attracting searches with the wrong intent, your landing page may not clearly communicate your offer, or your enquiry process may be difficult to complete. Incorrect conversion tracking can also make it difficult to understand what users actually do after clicking an ad. Marketing Potter reviews keyword relevance, search terms, ad messaging, audience and location targeting, landing page experience, and conversion tracking to identify potential bottlenecks and recommend improvements.",
      },
      {
        id: 7,
        question:
          "How do you reduce wasted Google Ads spend and attract more qualified leads?",
        answer:
          "We focus on improving the relevance of your campaigns by researching customer search intent, organising keywords, reviewing search terms, and identifying irrelevant queries that may need negative keywords. We also assess geographical targeting, ad messaging, audience relevance, bidding strategies, and landing page content. For lead generation campaigns, the objective is not simply to increase form submissions but to attract people who match your services, location, and business requirements. Lead quality also depends on how enquiries are handled and followed up by your sales team.",
      },
      {
        id: 8,
        question:
          "Do you provide Google Ads conversion tracking and campaign reporting?",
        answer:
          "Yes. Conversion tracking and performance measurement are important parts of our campaign strategy. Depending on your website and requirements, we can configure relevant tracking through Google Ads conversion tracking, Google Analytics 4, and Google Tag Manager. This may include measuring enquiry form submissions, phone calls, purchases, and other valuable website actions. Our reporting approach considers campaign spend, clicks, conversions, conversion rates, cost per conversion, and other relevant performance indicators so you can understand how your campaigns are progressing.",
      },
      {
        id: 9,
        question:
          "Do I need a landing page or website to run Google Ads campaigns?",
        answer:
          "A suitable website or landing page is important because it gives potential customers the information they need after clicking your advertisement. A relevant landing page should clearly explain your product or service, address customer questions, provide useful details, and make it easy to enquire or purchase. Marketing Potter combines Google Ads management with conversion-focused website and landing page development. We consider page relevance, content, loading experience, mobile usability, and calls to action to help create a smoother journey from advertisement to conversion.",
      },
      {
        id: 10,
        question:
          "Can Marketing Potter manage Google Ads campaigns for my specific industry?",
        answer:
          "Yes. We develop Google Ads strategies around different business models and industry requirements. Our target sectors include e-commerce and retail, real estate, healthcare and wellness, education and coaching, B2B and SaaS, professional and financial services, home and local services, and hospitality and travel. For example, e-commerce campaigns may focus on Shopping Ads and product-feed quality, while real estate campaigns can target property searches and site-visit enquiries. Healthcare and financial campaigns also require careful consideration of applicable Google Ads policies and advertising restrictions.",
      },
      {
        id: 11,
        question:
          "How do Google Ads remarketing and Performance Max campaigns work?",
        answer:
          "Remarketing helps businesses reconnect with eligible audiences who have previously interacted with their website, app, or advertising, subject to available data, consent, and Google's advertising policies. It can support follow-up messaging for people who have viewed products, visited service pages, or shown interest without completing an action. Performance Max uses Google's automated systems to serve ads across supported advertising channels based on campaign goals, assets, audience signals, and conversion information. Marketing Potter considers your objectives, available creative assets, conversion data, and campaign structure when determining whether these approaches are suitable.",
      },
      {
        id: 12,
        question:
          "Why should I choose Marketing Potter for Google Ads management in Greater Noida and Noida?",
        answer:
          "Marketing Potter combines PPC advertising, market research, creative strategy, and technical website expertise to manage campaigns around real business objectives. We look beyond launching advertisements by considering the entire customer journey, from keyword research and competitor analysis to persuasive ad messaging, landing page optimisation, conversion tracking, and performance refinement. As a technology-driven digital marketing agency in Delhi NCR, we also help businesses connect advertising with their websites and lead generation systems. Our focus is on making informed campaign decisions, measuring meaningful outcomes, and continuously identifying opportunities to improve advertising efficiency.",
      },
    ],
  },

  // Meta Ads Service Metadata
  {
    slug: "meta-ads-agency",

    path: "/digital-marketing/meta-ads-agency",

    // SEO metadata
    metaTitle: "Meta Ads Agency in Greater Noida | Marketing Potter",

    metaDescription:
      "Meta Ads agency in Greater Noida, Delhi NCR: Facebook, Instagram & WhatsApp ads with creative testing and tracking, built for enquiries, not just clicks.",

    metaKeywords: [
      "Meta Ads agency in Greater Noida",
      "Meta Ads agency in Delhi NCR",
      "Facebook Ads agency in Noida",
      "Instagram Ads agency in Delhi NCR",
      "Meta Ads management services",
      "WhatsApp click-to-chat ads",
      "Facebook lead generation ads",
      "Instagram lead generation",
      "Meta Pixel and Conversions API setup",
      "Meta Ads retargeting",
      "Meta Ads cost in India",
      "social media advertising agency",
      "Meta Ads for local businesses",
      "Meta Ads for e-commerce",
    ],


    primaryKeyword: "Meta Ads agency in Greater Noida",
    serviceName: "Meta Ads Management in Greater Noida, Delhi NCR",
    serviceType: "Meta Ads Management",
    breadcrumbName: "Meta Ads Agency",

    // Visible SEO content section rendered by DMSlugPage above the FAQs.
    seoContent: {
      heading: "Meta Ads agency in Delhi NCR for WhatsApp enquiries and sales",
      intro: "Facebook and Instagram ads interrupt scrolling, so the offer and creative have to earn the tap. Our Meta Ads management for Greater Noida and Delhi NCR businesses combines audience research, scroll-stopping creative, lead forms with qualifying questions and Click-to-WhatsApp campaigns, then optimises towards genuine enquiries rather than cheap clicks.",
      points: [
        { heading: "Lead quality over lead volume", text: "Qualifying questions, higher-intent forms and audience exclusions filter out time-wasters, and we review lead quality with you to tighten targeting." },
        { heading: "Creative testing that learns", text: "Multiple hooks, formats and offers tested systematically across Feed, Stories and Reels, with budget moved towards what produces enquiries." },
        { heading: "Pixel, Conversions API & ownership", text: "Tracking set up in your own Meta Business account, ad spend paid directly to Meta, and reporting based on cost per qualified enquiry." },
      ],
      links: [
        { href: "/digital-marketing/google-ads-services", label: "Google Ads management" },
        { href: "/digital-marketing/social-media-marketing", label: "social media marketing" },
        { href: "/pricing", label: "Meta Ads pricing" },
        { href: "/contact-us", label: "plan your Meta Ads campaign" },
      ],
    },

    // FAQ content: rendered visibly by DMSlugPage and used for FAQPage schema.
    faqs: [
      {
        id: 1,
        question:
          "What Meta Ads management services does Marketing Potter provide?",
        answer:
          "Marketing Potter provides Meta Ads management services to help businesses reach relevant audiences, generate enquiries, and increase online sales through Facebook and Instagram advertising. Our services include Facebook Ads management, Instagram Ads campaigns, WhatsApp Click-to-Chat Ads, lead generation campaigns, e-commerce advertising, remarketing, and creative optimisation. We also handle audience research, campaign planning, ad copywriting, creative development, budget allocation, conversion tracking, and ongoing performance optimisation. Each campaign is planned around your business objectives, target customers, industry, and advertising budget.",
      },
      {
        id: 2,
        question:
          "How does Marketing Potter create a Meta Ads strategy for my business?",
        answer:
          "We begin by understanding your business model, products or services, target customers, marketing objectives, and competitive landscape. Our strategy involves audience research, competitor analysis, customer segmentation, campaign objective selection, creative planning, and budget allocation. We then structure campaigns, develop relevant ad copy and creatives, plan audience targeting, and review the destination where potential customers will land. This approach helps us build campaigns around your business requirements rather than simply launching advertisements and waiting for results.",
      },
      {
        id: 3,
        question:
          "How much budget do I need to start Facebook and Instagram advertising?",
        answer:
          "Your Meta Ads budget depends on your industry, target location, audience size, competition, campaign objective, and the cost of reaching potential customers. A local business targeting customers in a specific area may have different requirements from a national e-commerce brand or a B2B company. Marketing Potter evaluates your objectives, audience opportunities, and expected campaign requirements before recommending a practical starting budget. We focus on allocating your advertising spend strategically and reviewing performance before making budget adjustments.",
      },
      {
        id: 4,
        question:
          "Why are my Facebook and Instagram ads getting clicks but not generating leads or sales?",
        answer:
          "Ad clicks without enquiries or sales can indicate issues at different stages of your customer journey. Your creatives may be attracting attention without communicating a compelling offer, your audience targeting may be too broad, or your landing page may not provide enough information to encourage action. A lengthy enquiry process, unclear calls to action, or incorrect conversion tracking can also affect campaign performance. Marketing Potter reviews your audience selection, creative messaging, campaign structure, landing page experience, and tracking setup to identify potential bottlenecks and recommend improvements.",
      },
      {
        id: 5,
        question: "How do you generate better-quality leads through Meta Ads?",
        answer:
          "Generating better-quality leads requires more than increasing form submissions. We consider your ideal customer profile, audience segmentation, advertising message, offer, and lead collection process when planning campaigns. Depending on your business, we may recommend lead forms with relevant qualifying questions, website enquiry campaigns, or Click-to-WhatsApp advertising. We also review campaign performance and available lead feedback to identify which audiences and creatives are attracting more relevant enquiries. Lead quality ultimately depends on your offer, targeting, qualification process, and how enquiries are handled by your sales team.",
      },
      {
        id: 6,
        question:
          "Can you run Facebook, Instagram, and WhatsApp advertising campaigns together?",
        answer:
          "Yes. We can plan Facebook and Instagram advertising alongside WhatsApp Click-to-Chat campaigns, depending on your objectives and campaign requirements. Facebook and Instagram placements can help introduce your brand, promote products or services, and generate website visits or enquiries. WhatsApp advertising can make it easier for interested customers to start a conversation with your business. We consider your audience, preferred communication channel, campaign objective, and enquiry-handling process before deciding how these platforms should work together.",
      },
      {
        id: 7,
        question:
          "What type of creatives work best for Facebook and Instagram ads?",
        answer:
          "The right creative format depends on your audience, product or service, campaign objective, and advertising message. Reels and short-form videos can demonstrate products, explain services, and communicate offers quickly. Stories and vertical creatives can support mobile-first advertising, while carousel ads can showcase multiple products, features, or benefits. Static images may also work well when the message is clear and visually relevant. At Marketing Potter, we develop and test different creative concepts, visual directions, hooks, headlines, and calls to action to understand what resonates with your target audience.",
      },
      {
        id: 8,
        question:
          "How does Meta Ads retargeting help businesses reach interested customers?",
        answer:
          "Meta Ads retargeting helps businesses reconnect with eligible people who have previously interacted with their website, app, Facebook or Instagram content, or advertising. Depending on available audience data, tracking configuration, consent requirements, and Meta's advertising policies, campaigns can be planned for people who viewed products, visited important pages, engaged with content, or started an enquiry without completing it. Retargeting can support consideration and follow-up campaigns by showing relevant messages to audiences who have already demonstrated interest in your business.",
      },
      {
        id: 9,
        question:
          "Do you provide Meta Pixel and Conversions API setup for campaign tracking?",
        answer:
          "Yes. We can help configure Meta Pixel and Conversions API for eligible websites and campaign requirements. These technologies support the measurement of relevant website activity, such as page views, enquiry submissions, and purchases, helping businesses understand how people interact with their campaigns. The implementation depends on your website platform, existing tracking setup, consent requirements, and available integrations. We also review event configuration and tracking accuracy so campaign decisions can be informed by more meaningful conversion data.",
      },
      {
        id: 10,
        question:
          "Can Marketing Potter manage Meta Ads campaigns for my specific industry?",
        answer:
          "Yes. We plan Meta Ads campaigns around different business models, customer journeys, and industry requirements. Our target sectors include e-commerce and retail, real estate, healthcare and clinics, education and coaching, B2B and SaaS, professional services, home and local services, and hospitality and travel. For example, an e-commerce campaign may focus on product discovery and purchases, while a real estate campaign may prioritise relevant property enquiries. Healthcare, financial services, housing, and other regulated categories may have additional advertising requirements, which need to be considered during campaign planning.",
      },
      {
        id: 11,
        question:
          "How long does it take for Meta Ads campaigns to generate results?",
        answer:
          "Meta Ads can begin reaching eligible audiences after campaigns are approved and start delivering. However, meaningful lead generation and sales performance depend on your budget, audience, offer, creative quality, competition, landing page, and conversion tracking. New campaigns also need performance evaluation as data becomes available, and different creatives or audience segments may require testing. At Marketing Potter, we monitor relevant campaign indicators and identify opportunities for improvement. We do not promise a fixed number of leads or a guaranteed timeline because actual results depend on several business and market factors.",
      },
      {
        id: 12,
        question:
          "Why should I choose Marketing Potter for Meta Ads management in Greater Noida and Delhi NCR?",
        answer:
          "Marketing Potter combines digital marketing strategy, creative development, audience research, and technical website expertise to manage Facebook and Instagram campaigns around real business objectives. We look beyond likes, impressions, and clicks by considering the complete customer journey, from audience selection and ad creatives to landing page experience, conversion tracking, and lead generation. As a technology-driven digital marketing agency in Delhi NCR, we also understand how advertising connects with websites, enquiry systems, and business workflows. Our focus is on making informed campaign decisions, measuring meaningful outcomes, and continuously identifying opportunities to improve advertising performance.",
      },
    ],
  },

  // Social Media Marketing Service Metadata
  {
    slug: "social-media-marketing",

    path: "/digital-marketing/social-media-marketing",

    // SEO metadata
    metaTitle: "Social Media Marketing in Greater Noida | Marketing Potter",

    metaDescription:
      "Social media marketing agency in Greater Noida for Instagram, Facebook & LinkedIn content that builds trust and supports enquiries across Delhi NCR & India.",

    metaKeywords: [
      "social media marketing agency in Greater Noida",
      "social media marketing in Noida",
      "social media management services",
      "Instagram marketing agency in Delhi NCR",
      "Facebook marketing agency",
      "LinkedIn marketing services",
      "social media content creation",
      "Reels and short-form video content",
      "social media marketing cost in India",
      "social media for small businesses",
      "brand awareness campaigns",
      "community management services",
      "YouTube Shorts content",
      "social media strategy services",
    ],


    primaryKeyword: "social media marketing agency in Greater Noida",
    serviceName: "Social Media Marketing in Greater Noida, Delhi NCR",
    serviceType: "Social Media Marketing",
    breadcrumbName: "Social Media Marketing",

    // Visible SEO content section rendered by DMSlugPage above the FAQs.
    seoContent: {
      heading: "Social media marketing in Greater Noida that builds trust before the first call",
      intro: "Most buyers check your Instagram or Facebook page before they call. A social media marketing agency in Greater Noida should make that check reassuring: consistent, useful content that shows what you do, who it is for and how to enquire. We plan content around your services and local audience across Delhi NCR, then connect it with your ads and lead generation.",
      points: [
        { heading: "Content planned around enquiries", text: "Posts, carousels and Reels mapped to your services, common customer questions and offers, with clear call and WhatsApp actions." },
        { heading: "Right platforms, not every platform", text: "Instagram and Facebook for most local businesses, LinkedIn for B2B, YouTube Shorts where video fits. We recommend based on where your buyers actually are." },
        { heading: "Organic and paid working together", text: "Organic content builds credibility; Meta Ads put your best offers in front of targeted local audiences. Both are reported against enquiries." },
      ],
      links: [
        { href: "/digital-marketing/meta-ads-agency", label: "Meta Ads agency in Delhi NCR" },
        { href: "/digital-marketing/lead-generation", label: "lead generation services" },
        { href: "/pricing", label: "social media pricing" },
        { href: "/contact-us", label: "get a social media plan" },
      ],
    },

    // FAQ content: rendered visibly by DMSlugPage and used for FAQPage schema.
    faqs: [
      {
        id: 1,
        question:
          "What social media marketing services does Marketing Potter provide?",
        answer:
          "Marketing Potter provides strategic social media marketing services designed to strengthen your brand presence, increase audience engagement, and create more business opportunities. Our services include social media strategy, audience and competitor research, content planning, creative content development, platform management, brand communication, community building, and performance optimisation. We manage platforms such as Instagram, Facebook, LinkedIn, X (Twitter), YouTube, Pinterest, Snapchat, Threads, WhatsApp Business, and Google Business Profile. Every strategy is tailored to your business goals, industry, and target audience.",
      },
      {
        id: 2,
        question:
          "Which social media platforms does Marketing Potter manage for businesses?",
        answer:
          "Marketing Potter provides social media management across major platforms, including Instagram, Facebook, LinkedIn, X (Twitter), YouTube, Pinterest, Snapchat, Threads, and WhatsApp Business. We also manage Google Business Profile to help businesses maintain an active local presence. Our services cover social networking, short-form video, professional networking, content sharing, and community-focused platforms. Rather than using the same approach everywhere, we consider your audience and business objectives when planning your presence across these channels.",
      },
      {
        id: 3,
        question:
          "How do I choose the right social media platforms for my business?",
        answer:
          "The right social media platforms depend on your target audience, industry, products or services, marketing objectives, and the type of content your business can produce. Instagram and Facebook can support visual brand communication and customer engagement, while LinkedIn is particularly relevant for B2B companies and professional audiences. YouTube Shorts and Instagram Reels can support video-led content, while Pinterest may suit brands with visually discoverable products and ideas. Marketing Potter researches your business and audience before recommending a platform strategy, helping you focus your efforts where they are most relevant instead of trying to maintain every platform unnecessarily.",
      },
      {
        id: 4,
        question:
          "Do you create a separate social media marketing strategy for each platform?",
        answer:
          "Yes. Different social media platforms attract different audiences and support different content experiences. A LinkedIn strategy for a B2B company should not simply copy the approach used for Instagram or Facebook. At Marketing Potter, we develop platform-specific content strategies by considering audience behaviour, content formats, brand messaging, and your business objectives. This helps your brand communicate consistently while adapting its content to the expectations and strengths of each platform.",
      },
      {
        id: 5,
        question:
          "What type of content do you create for social media marketing?",
        answer:
          "Our social media content strategy can include creative graphics, carousel posts, short-form videos, Instagram Reels, YouTube Shorts, Stories, educational posts, promotional campaigns, brand storytelling, blogs, captions, and industry-relevant content. We also consider platform-specific content formats, relevant keywords, hashtags, visual direction, and calls to action. The objective is to create useful and engaging content that communicates your brand identity, attracts the right audience, and supports your wider marketing goals.",
      },
      {
        id: 6,
        question:
          "How often should a business post on social media to grow its online presence?",
        answer:
          "The ideal posting frequency depends on your industry, target audience, selected platforms, content formats, and available resources. Publishing frequently without a clear content strategy may not produce meaningful engagement or brand growth. Marketing Potter develops a structured content plan around your business requirements, balancing consistency, content quality, platform suitability, and audience interests. We focus on maintaining an active and relevant social media presence rather than publishing content simply to meet an arbitrary posting target.",
      },
      {
        id: 7,
        question:
          "Can social media marketing help my business generate leads and sales?",
        answer:
          "Yes. Social media marketing can create opportunities for lead generation and sales by helping potential customers discover your brand, understand your products or services, engage with your content, and take the next step. Marketing Potter develops content and engagement strategies around your business objectives, using relevant messaging, calls to action, customer-focused information, and suitable platform experiences. Social media can support enquiries, website visits, conversations, and purchase decisions, although actual results depend on your offer, audience, market competition, sales process, and consistency of execution.",
      },
      {
        id: 8,
        question:
          "Does social media management include paid advertising on Facebook and Instagram?",
        answer:
          "Organic social media management and paid social media advertising serve related but different purposes. Our social media marketing approach focuses on strategy, content, brand presence, audience engagement, and community building. Businesses that also want to reach targeted audiences through paid Facebook and Instagram campaigns can explore our dedicated Meta Ads management services. The right combination depends on your marketing objectives, available budget, audience, and growth requirements.",
      },
      {
        id: 9,
        question:
          "Do you manage social media comments, messages, and audience engagement?",
        answer:
          "Building meaningful relationships with your audience is an important part of social media marketing. Marketing Potter develops engagement and community-building strategies to help your brand interact with relevant audiences and maintain a more connected online presence. Depending on the agreed service scope, social media management can include engagement activities and guidance for handling comments, messages, and customer interactions. The response process and responsibilities are aligned with your business requirements so that important customer conversations are handled appropriately.",
      },
      {
        id: 10,
        question:
          "How do you measure the performance of social media marketing campaigns?",
        answer:
          "We evaluate social media performance using metrics that relate to your business objectives. Depending on the platform and campaign, this can include reach, impressions, audience growth, engagement rate, video views, profile visits, website clicks, content interactions, and enquiries. We look beyond likes and follower counts to understand whether your content is reaching relevant audiences and creating meaningful opportunities. These insights help us evaluate content performance, identify audience interests, and refine your social media strategy over time.",
      },
      {
        id: 11,
        question:
          "How much does social media marketing cost for a business in Greater Noida?",
        answer:
          "The cost of social media marketing in Delhi NCR depends on the number of platforms you want to manage, the volume and type of content required, creative development needs, research, engagement requirements, and the overall scope of work. A business focusing on Instagram and Facebook may have different requirements from a company managing LinkedIn, YouTube, and multiple other channels. Marketing Potter develops social media marketing plans around your business goals and operational requirements. Contact our team to discuss your needs and receive a suitable service proposal.",
      },
      {
        id: 12,
        question:
          "Why should I choose Marketing Potter as my social media marketing agency in Greater Noida?",
        answer:
          "Marketing Potter combines creative social media strategies with research-driven planning and technical expertise. We begin by understanding your business, industry, competitors, target audience, and growth objectives. Our approach brings together deep research, creative ideas, strategic content creation, content optimisation, audience engagement, and lead generation strategies. We also understand that every platform requires a different approach, which is why we develop tailored strategies instead of relying on generic posts. Our focus is to help your business build a recognisable online presence, establish meaningful customer relationships, and turn social media activity into valuable business opportunities.",
      },
    ],
  },

  // Lead Generation Service Metadata
  {
    slug: "lead-generation",

    path: "/digital-marketing/lead-generation",

    // SEO metadata
    metaTitle: "Lead Generation Services in Greater Noida | Marketing Potter",

    metaDescription:
      "Lead generation services in Greater Noida & India combining SEO, Google Ads and Meta Ads, measured by qualified calls, WhatsApp chats and enquiries.",

    metaKeywords: [
      "lead generation services in Greater Noida",
      "lead generation agency in Delhi NCR",
      "lead generation services in India",
      "qualified lead generation",
      "B2B lead generation services",
      "lead generation for small businesses",
      "Google Ads lead generation",
      "Meta Ads lead generation",
      "WhatsApp lead generation",
      "landing page for lead generation",
      "cost per lead optimisation",
      "lead generation cost in India",
      "local lead generation",
      "enquiry generation services",
    ],


    primaryKeyword: "lead generation services in Greater Noida",
    serviceName: "Lead Generation Services in Greater Noida, India",
    serviceType: "Lead Generation",
    breadcrumbName: "Lead Generation",

    // Visible SEO content section rendered by DMSlugPage above the FAQs.
    seoContent: {
      heading: "Lead generation services in India, defined by qualified enquiries",
      intro: "A name and phone number is not automatically a lead. Our lead generation services for Greater Noida, Delhi NCR and businesses across India start by defining a qualified enquiry for your business, right service, right area, real need, then combine SEO, Google Ads and Meta Ads with landing pages and WhatsApp follow-up to produce more of them.",
      points: [
        { heading: "Channels matched to buying intent", text: "Google Ads and SEO capture people already searching; Meta Ads create demand and start WhatsApp conversations. Budget follows cost per qualified enquiry." },
        { heading: "Landing pages that convert", text: "Fast, mobile-first pages with one clear offer, call and WhatsApp buttons and short enquiry forms, tracked end to end." },
        { heading: "No guaranteed lead counts", text: "Anyone promising a fixed number of leads before understanding your offer is guessing. We commit to tracking, honest reporting and optimisation instead." },
      ],
      links: [
        { href: "/digital-marketing/google-ads-services", label: "Google Ads agency" },
        { href: "/digital-marketing/seo-services", label: "SEO services" },
        { href: "/pricing", label: "lead generation pricing" },
        { href: "/contact-us", label: "discuss your lead goals" },
      ],
    },

    // FAQ content: rendered visibly by DMSlugPage and used for FAQPage schema.
    faqs: [
      {
        id: 1,
        question:
          "What lead generation services does Marketing Potter provide?",
        answer:
          "Marketing Potter provides technology-driven lead generation services designed to help businesses attract relevant prospects and create more sales opportunities. Our services combine professional website development, SEO, AEO and GEO optimisation, Google Ads, Meta Ads, social media marketing, and email marketing. We also focus on target audience research, keyword strategy, digital presence development, and lead capture opportunities. By bringing these channels together, we help businesses reach potential customers, encourage enquiries, and build a stronger sales pipeline around their business objectives.",
      },
      {
        id: 2,
        question: "How does Marketing Potter generate leads for my business?",
        answer:
          "We begin by understanding your business model, products or services, ideal customers, industry, competitors, and growth objectives. Based on this research, we develop a lead generation strategy using the most relevant digital channels for your audience. This may include building a conversion-focused website, improving search visibility through SEO, reaching high-intent prospects through Google Ads, attracting audiences through Meta Ads and social media, and nurturing potential customers through email marketing. Our approach focuses on connecting your business with relevant prospects and creating opportunities for them to enquire about your offerings.",
      },
      {
        id: 3,
        question: "What is the difference between a lead and a qualified lead?",
        answer:
          "A lead is an individual or business that has shown interest in your product or service by taking an action such as submitting an enquiry form, requesting information, or contacting your business. A qualified lead is a prospect who also matches relevant criteria such as your target audience, location, requirements, budget, or potential need for your offering. Generating more leads does not automatically mean generating better business opportunities. At Marketing Potter, we consider your ideal customer profile and business objectives when developing strategies to attract more relevant prospects and improve lead quality.",
      },
      {
        id: 4,
        question:
          "Which digital marketing channels do you use for lead generation?",
        answer:
          "Marketing Potter uses a combination of digital marketing channels depending on your target audience, industry, and campaign objectives. These can include SEO, AEO and GEO optimisation, Google Search Ads, paid social media campaigns, Facebook and Instagram advertising, organic social media marketing, professional website development, and email marketing. Search engine optimisation helps businesses improve organic visibility, while paid advertising can reach relevant audiences through targeted campaigns. Websites and landing pages support lead capture, while email marketing helps maintain communication with potential customers. We select and combine channels based on your business requirements rather than applying the same marketing formula to every company.",
      },
      {
        id: 5,
        question:
          "Can Marketing Potter generate leads for both B2B and B2C businesses?",
        answer:
          "Yes. Our lead generation approach can be adapted to different business models, customer journeys, and audience requirements. B2B businesses may need strategies that reach decision-makers, generate business enquiries, and build relationships over a longer sales cycle. B2C businesses may focus on reaching individual customers who are researching products or services and are ready to enquire or purchase. We consider your ideal customer profile, industry, offer, and buying journey before developing a suitable combination of SEO, paid advertising, website development, social media, and email marketing strategies.",
      },
      {
        id: 6,
        question:
          "Do I need a professional website for effective lead generation?",
        answer:
          "A professional website or dedicated landing page can play an important role in generating business leads. It gives potential customers a place to understand your services, evaluate your credibility, explore your offerings, and contact your business. A well-planned website should communicate your value clearly, provide relevant information, work smoothly on mobile devices, and make it easy for visitors to submit enquiries or take action. Marketing Potter combines website development with digital marketing strategies to help businesses create a stronger online presence and turn relevant website traffic into potential customer enquiries.",
      },
      {
        id: 7,
        question:
          "How does SEO help generate leads compared with paid advertising?",
        answer:
          "SEO and paid advertising help businesses attract potential customers through different approaches. SEO improves your website's visibility in organic search results by targeting relevant keywords, improving website content, and strengthening your search presence. AEO and GEO strategies also help structure your content for relevant discovery across AI-powered search experiences. Paid advertising, such as Google Ads and Meta Ads, allows businesses to reach selected audiences through advertising campaigns. SEO can support long-term organic discovery, while paid campaigns can provide opportunities to reach audiences without waiting for organic rankings to develop. Marketing Potter can combine both approaches based on your objectives, competition, and available budget.",
      },
      {
        id: 8,
        question:
          "How do you attract better-quality leads instead of just increasing enquiry volume?",
        answer:
          "Attracting better-quality leads starts with understanding who your ideal customers are and what they are looking for. We research your target audience, business offering, market competition, and relevant search behaviour before developing campaign strategies. We then consider keyword intent, advertising audiences, content relevance, website messaging, and enquiry processes to attract prospects who are more aligned with your services. The quality of leads also depends on your pricing, offer, market demand, qualification criteria, and follow-up process. Our focus is to help your business attract more relevant enquiries rather than simply increasing website traffic or form submissions.",
      },
      {
        id: 9,
        question:
          "How long does it take for lead generation strategies to deliver results?",
        answer:
          "The time required to generate leads depends on your industry, competition, target audience, marketing channels, budget, and existing online presence. Paid advertising campaigns can begin reaching potential customers once they are approved and running, while SEO and organic visibility usually require a longer period of consistent work. Website improvements, content development, audience targeting, and campaign optimisation can also influence performance. Marketing Potter evaluates your current digital presence and business requirements before planning a strategy. We focus on monitoring performance and identifying opportunities to improve lead generation rather than promising a fixed number of leads within a guaranteed timeframe.",
      },
      {
        id: 10,
        question: "How much do lead generation services cost in Greater Noida and India?",
        answer:
          "The cost of lead generation services in Delhi NCR depends on your business objectives, target audience, industry competition, selected marketing channels, campaign requirements, and overall scope of work. A strategy focused on SEO and website development may have different requirements from one that includes Google Ads, Meta Ads, social media marketing, and email campaigns. Advertising budgets and agency service fees should also be understood separately when evaluating a proposal. Marketing Potter develops lead generation strategies around your business needs and available resources. Contact our team to discuss your requirements and receive a suitable proposal.",
      },
      {
        id: 11,
        question: "How do you track and measure lead generation performance?",
        answer:
          "Lead generation performance should be evaluated using metrics that connect marketing activities with meaningful business opportunities. Depending on your website and campaign setup, relevant measurements can include website enquiries, form submissions, phone calls, advertising conversions, cost per lead, lead sources, and the quality of incoming prospects. We also consider how different channels contribute to your customer acquisition process. Tracking requirements depend on your existing website, advertising platforms, and available integrations. By reviewing performance indicators alongside feedback from your sales process, businesses can make more informed decisions about which marketing activities need improvement.",
      },
      {
        id: 12,
        question:
          "Why should I choose Marketing Potter as my lead generation agency in Greater Noida?",
        answer:
          "Marketing Potter combines digital marketing expertise with technical knowledge to create a connected lead generation approach for businesses. Instead of focusing on a single marketing channel, we bring together website development, SEO, AEO, GEO, Google Ads, Meta Ads, social media marketing, and email marketing under one growth-focused strategy. We begin with deep business and audience research, develop strategies around your objectives, and focus on attracting relevant prospects rather than simply generating traffic. With multiple digital solutions under one partner, we aim to help your business strengthen its online presence, improve customer acquisition opportunities, and build a more consistent sales pipeline.",
      },
    ],
  },
];

// Find SEO metadata using the dynamic URL slug.
export function getDigitalMarketingInnerMeta(slug) {
  return (
    digitalMarketingInnerMeta.filter((service) => service.slug === slug)[0] ??
    null
  );
}
