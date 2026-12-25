/* Self-hosted fonts via Fontsource (npm packages, no build-time Google fetch).
   next/font/google broke the Vercel build in Next 16.3.1 (Turbopack module
   resolution, then webpack loader null-match). Same families/weights as before:
   Inter 400-700 body, Montserrat 500-700 headings, Instrument Serif 400 accent. */
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";

import "./globals.css";
import { PopupFProvider } from "@/context/Form.Context";
import SiteChrome from "@/components/SiteChrome";
import TrafficTracker from "@/components/TrafficTracker";

const SITE_URL = "https://marketingpotter.com";

export const HOMEPAGE_FAQS = [
  {
    id: 1,
    question: "What services does Marketing Potter offer?",
    answer:
      "Marketing Potter offers digital marketing and technology services to help businesses strengthen their online presence and create growth opportunities. Our services include search engine optimisation (SEO), answer engine optimisation (AEO), generative engine optimisation (GEO), website design and development, Google Ads, Meta Ads, social media marketing, lead generation, and AI solutions. We combine marketing strategy, creative execution, and technical expertise to help businesses reach relevant audiences, improve their digital presence, and connect with potential customers.",
  },
  {
    id: 2,
    question:
      "Is Marketing Potter a digital marketing agency or a technology company?",
    answer:
      "Marketing Potter is a digital growth and engineering agency that brings marketing and technology together. Alongside digital marketing services such as SEO, paid advertising, social media marketing, and lead generation, we provide website development and AI-powered business solutions. This combination allows us to consider both how people discover your business and how your digital platforms support their journey from discovery to enquiry or conversion.",
  },
  {
    id: 3,
    question:
      "Where is Marketing Potter located, and which businesses do you serve?",
    answer:
      "Marketing Potter is an India-based digital growth and engineering agency operating from Delhi NCR. We work with businesses that want to improve their digital presence, reach relevant customers, and develop stronger online experiences. Our services are suitable for startups, small and medium-sized businesses, e-commerce brands, local service providers, clinics, professional service firms, and B2B companies. Project requirements and service delivery can be discussed for businesses operating in different locations.",
  },
  {
    id: 4,
    question: "How can digital marketing help my business get more customers?",
    answer:
      "Digital marketing helps your business reach potential customers through relevant online channels. SEO can improve your visibility when people search for products or services, while Google Ads and Meta Ads can help you reach selected audiences through paid campaigns. Social media marketing supports brand awareness and audience relationships, and a professional website gives visitors a place to understand your offerings and make enquiries. Marketing Potter brings these channels together through a strategy based on your business goals, target audience, and customer journey.",
  },
  {
    id: 5,
    question:
      "Does Marketing Potter provide complete digital marketing solutions for businesses?",
    answer:
      "Yes. Marketing Potter offers multiple digital marketing services under one roof, including SEO, AEO, GEO, Google Ads, Meta Ads, social media marketing, lead generation, and email marketing. We can also support your digital presence through website design and development. Instead of treating every service as an isolated activity, we consider how different channels can work together to support your marketing objectives. The combination of services depends on your business needs, target audience, and available resources.",
  },
  {
    id: 6,
    question:
      "Can Marketing Potter develop a professional website for my business?",
    answer:
      "Yes. Marketing Potter provides website design and development services for businesses that need a professional and effective online presence. Depending on your requirements, we can develop business websites, corporate websites, portfolio websites, e-commerce platforms, landing pages, and custom web applications. We consider your brand identity, website structure, user experience, performance, and business objectives when planning a website. Our goal is to build a digital platform that clearly communicates your offerings and makes it easier for visitors to take action.",
  },
  {
    id: 7,
    question: "Can Marketing Potter help my business generate qualified leads?",
    answer:
      "Yes. Our lead generation approach focuses on attracting relevant prospects through a combination of digital marketing and technology. Depending on your business, this may include SEO, Google Ads, Meta Ads, social media marketing, conversion-focused websites, landing pages, and email marketing. We consider your target audience, customer requirements, and business objectives when planning these activities. The focus is on creating meaningful enquiry opportunities and supporting your sales pipeline rather than simply increasing website traffic or collecting contact details.",
  },
  {
    id: 8,
    question:
      "Does Marketing Potter provide AI solutions and automation services?",
    answer:
      "Yes. Marketing Potter offers AI-related services designed around business and application requirements. These include AI automation, AI agent development, RAG development, chatbot development, and LLM integration. These solutions can help businesses explore ways to streamline workflows, make information easier to access, improve customer interactions, and integrate AI capabilities into existing applications. The right solution depends on your business processes, data, technical environment, and desired outcomes.",
  },
  {
    id: 9,
    question:
      "How much do Marketing Potter's digital marketing and development services cost?",
    answer:
      "The cost depends on the type of service, project scope, business objectives, technical requirements, competition, and level of ongoing support required. For example, an SEO campaign, a custom website, a paid advertising engagement, and an AI automation project involve different planning and execution requirements. Marketing Potter evaluates your needs before recommending a suitable scope of work and proposal. Contact our team to discuss your project and understand the services and investment involved.",
  },
  {
    id: 10,
    question:
      "Why should I choose Marketing Potter for digital marketing and technology services?",
    answer:
      "Marketing Potter combines digital marketing knowledge with website development and technical expertise. This means we can look beyond individual campaigns and consider the wider digital experience, including how customers discover your brand, interact with your website, and enquire about your services. Our approach is built around understanding your business, researching your audience, developing relevant strategies, and selecting suitable marketing and technology solutions. With multiple services under one partner, businesses can coordinate their digital growth and engineering requirements more effectively.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: HOMEPAGE_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Digital Marketing & Engineering Agency in Delhi NCR | Marketing Potter",
    template: "%s | Marketing Potter",
  },

  description:
    "Marketing Potter is a digital growth and engineering agency in Delhi NCR offering SEO, website development, Google Ads, Meta Ads, social media marketing, lead generation, and AI solutions.",

  keywords: [
    "digital marketing agency in Delhi NCR",
    "digital marketing company in Delhi NCR",
    "digital marketing agency",
    "digital growth agency",
    "digital marketing services",
    "SEO agency in Delhi NCR",
    "SEO services in Delhi NCR",
    "website development company in Delhi NCR",
    "web development agency",
    "Google Ads agency in Delhi NCR",
    "Meta Ads agency in Delhi NCR",
    "Facebook and Instagram advertising",
    "social media marketing agency in Delhi NCR",
    "social media management services",
    "lead generation agency in Delhi NCR",
    "online lead generation services",
    "AI development company",
    "AI solutions for businesses",
    "AI automation services",
    "AI agent development",
    "RAG development services",
    "business website development",
    "ecommerce website development",
    "conversion-focused website development",
    "paid advertising agency",
    "digital marketing for small businesses",
    "digital marketing for startups",
    "technology-driven digital marketing agency",
    "digital marketing agency in India",
  ],

  applicationName: "Marketing Potter",
  authors: [
    {
      name: "Marketing Potter",
      url: SITE_URL,
    },
  ],
  creator: "Marketing Potter",
  publisher: "Marketing Potter",

  alternates: {
    canonical: "/",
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

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Marketing Potter",
    title:
      "Digital Marketing & Engineering Agency in Delhi NCR | Marketing Potter",
    description:
      "Grow your business with strategic digital marketing and technology solutions. Explore SEO, web development, paid advertising, lead generation, and AI services by Marketing Potter.",
    locale: "en_IN",
    images: [
      {
        url: "/marketing-potter-og.jpg",
        width: 1200,
        height: 630,
        alt: "Marketing Potter - Digital Tech Agency in Greater Noida for SEO, ads, websites, apps and AI",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Digital Marketing & Engineering Agency in Delhi NCR | Marketing Potter",
    description:
      "Grow your business with SEO, website development, Google Ads, Meta Ads, social media marketing, lead generation, and AI solutions.",
    images: [
      {
        url: "/marketing-potter-og.jpg",
        alt: "Marketing Potter - Digital Tech Agency in Greater Noida for SEO, ads, websites, apps and AI",
      },
    ],
  },

  category: "Technology and Digital Marketing",
  referrer: "origin-when-cross-origin",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <PopupFProvider>
          <SiteChrome>{children}</SiteChrome>
        </PopupFProvider>
      <TrafficTracker /></body>
    </html>
  );
}
