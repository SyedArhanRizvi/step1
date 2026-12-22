// Single source of truth for the /digital-marketing hub page:
// metadata + visible FAQs. app/digital-marketing/layout.js (schema)
// and components/digital-marketing/DigitalMarketingPage.jsx (visible
// accordion) both import from here so FAQ schema always matches the page.

export const DIGITAL_MARKETING_HUB = {
  path: "/digital-marketing",
  primaryKeyword: "digital marketing agency in Greater Noida",
  title: "Digital Marketing Agency in Greater Noida | Marketing Potter",
  description:
    "Founder-led digital marketing agency in Greater Noida, Delhi NCR. SEO, Google Ads & Meta Ads measured in calls, WhatsApp chats and enquiries across India.",
  keywords: [
    "digital marketing agency in Greater Noida",
    "digital marketing agency in Noida",
    "digital marketing agency in Delhi NCR",
    "digital marketing services in Greater Noida",
    "SEO services in Greater Noida",
    "Google Ads agency in Noida",
    "Meta Ads agency in Delhi NCR",
    "social media marketing agency in Greater Noida",
    "lead generation services in India",
    "performance marketing agency in Delhi NCR",
    "digital marketing for small businesses in India",
    "digital marketing cost in Greater Noida",
    "local SEO services in Greater Noida",
    "WhatsApp lead generation agency",
  ],
  serviceName: "Digital Marketing Services in Greater Noida, Delhi NCR",
  serviceType: "Digital Marketing",
};

export const DIGITAL_MARKETING_FAQS = [
  {
    id: 1,
    question: "What digital marketing services does Marketing Potter provide?",
    answer:
      "Marketing Potter is a founder-led digital marketing agency in Greater Noida, Delhi NCR. We provide SEO services, Google Ads management, Meta Ads (Facebook, Instagram and WhatsApp advertising), social media marketing and lead generation, supported by conversion-focused landing pages and websites. Specialist freelancers are brought in where a project needs them, and the founder stays accountable for strategy, tracking and reporting.",
  },
  {
    id: 2,
    question: "How much does digital marketing cost for a small business in Greater Noida?",
    answer:
      "Cost depends on the channels you run, your competition, your website's condition and how much content and creative work is needed. SEO and social media are usually monthly retainers; for Google Ads and Meta Ads, your ad spend is paid directly to Google or Meta from your own account and is separate from our management fee. See our pricing page for current plans, or contact us for a scope based on your goals and budget. We define deliverables in writing before work begins.",
  },
  {
    id: 3,
    question: "Which is better for my business: SEO, Google Ads or Meta Ads?",
    answer:
      "It depends on how your customers buy. SEO builds long-term visibility when people search on Google and Maps. Google Ads reaches people actively searching for your service right now. Meta Ads introduce your offer to relevant audiences on Facebook and Instagram and can start WhatsApp conversations. Many Greater Noida and Delhi NCR businesses start with one paid channel for enquiries while SEO compounds in the background. We recommend based on your offer, margins, competition and budget, not on a fixed package.",
  },
  {
    id: 4,
    question: "How do you measure digital marketing performance?",
    answer:
      "We measure success in calls, WhatsApp chats and genuine enquiries, not impressions alone. Depending on your setup we track organic clicks and search visibility in Google Search Console, website conversions in Google Analytics 4, and cost per enquiry in Google Ads and Meta Ads Manager. Reports explain what was done, what it produced and what we will change next.",
  },
  {
    id: 5,
    question: "Do I own my ad accounts, website and data?",
    answer:
      "Yes. Your Google Ads, Meta Ads, Google Analytics and Search Console accounts should be created in your business's name, with Marketing Potter added as a manager. Ad spend is paid directly to the platform from your account, so you keep full ownership of your campaigns, audiences and data if you ever change agency.",
  },
  {
    id: 6,
    question: "How long does SEO take to show results?",
    answer:
      "SEO is a long-term process. Timelines depend on your website's current condition, competition, keyword difficulty and content quality. Technical fixes can be reflected relatively quickly, while meaningful organic visibility usually builds over several months of consistent work. No agency can guarantee a first-page or number-one ranking, so we focus on measurable progress in visibility, clicks and enquiries instead of ranking promises.",
  },
  {
    id: 7,
    question: "Can you guarantee leads or sales from digital marketing?",
    answer:
      "No, and you should be careful with any agency that does. Lead volume and quality depend on your offer, pricing, competition, budget and how quickly enquiries are followed up. What we commit to is a clear strategy, correct tracking, honest reporting and continuous optimisation towards qualified calls, WhatsApp chats and enquiries.",
  },
  {
    id: 8,
    question: "Do you work with businesses outside Greater Noida and Delhi NCR?",
    answer:
      "Yes. Marketing Potter is based in Greater Noida, Delhi NCR and serves businesses across India. Meetings are online or by appointment, which keeps overheads low and communication direct with the founder. Local campaigns can target Greater Noida, Noida, Ghaziabad and the wider Delhi NCR, while SEO and ads can be scoped nationally where your customers are.",
  },
  {
    id: 9,
    question: "Do I need a website or landing page before running ads?",
    answer:
      "Usually, yes. Ads bring visitors, but a slow page, unclear offer or difficult enquiry process wastes that spend. A focused landing page with a clear service, proof of credibility, call and WhatsApp buttons and an enquiry form gives campaigns something to convert into. We can review your existing website first and fix the essentials before increasing ad spend.",
  },
  {
    id: 10,
    question: "How do I get started with Marketing Potter?",
    answer:
      "Call or WhatsApp us on +91 76683 62967, email contact.marketingpotter@gmail.com, or send an enquiry through our contact page. We will discuss your business, target customers and budget, review your current website and marketing, and recommend the smallest sensible starting scope with deliverables defined upfront.",
  },
];
