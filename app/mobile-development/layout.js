const SITE_URL = "https://marketingpotter.com";
const PAGE_PATH = "/mobile-development";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

// Open Graph and Twitter sharing image.
// Make sure this image exists at the specified public path.
const OG_IMAGE = "/mobile-development/mobile-app-development.jpg";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  // SEO metadata
  title: "Mobile App Development Company in Delhi NCR | Marketing Potter",

  description:
    "Marketing Potter provides mobile app development services for Android, iOS and cross-platform apps. Build scalable mobile applications in Delhi NCR, Noida and India.",

  keywords: [
    "mobile app development",
    "mobile app development company",
    "best mobile app development company",
    "app development company",
    "app development company in Delhi NCR",
    "mobile app development company in Delhi NCR",
    "mobile app development company in Delhi",
    "mobile app development company in Noida",
    "mobile app development company in India",
    "mobile app development services",
    "mobile application development",
    "application development",
    "app development",
    "app developers",
    "mobile app developers",
    "android app development",
    "iOS app development",
    "React Native app development",
    "cross-platform app development",
    "custom mobile app development",
    "custom mobile application development",
    "mobile app development cost",
    "MVP app development",
    "business app development",
    "AI mobile app development",
  ],

  applicationName: "Marketing Potter",
  creator: "Marketing Potter",
  publisher: "Marketing Potter",

  alternates: {
    canonical: PAGE_URL,
  },

  // Open Graph protocol
  openGraph: {
    title: "Mobile App Development Company in Delhi NCR | Marketing Potter",

    description:
      "Build your product with Marketing Potter's mobile app development services. We develop Android, iOS and cross-platform applications for businesses and startups.",

    url: PAGE_URL,
    siteName: "Marketing Potter",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Marketing Potter mobile app development services for Android, iOS and cross-platform applications",
      },
    ],
  },

  // Twitter / X Cards
  twitter: {
    card: "summary_large_image",

    title: "Mobile App Development Company in Delhi NCR | Marketing Potter",

    description:
      "Need a mobile app for your business? Marketing Potter develops Android, iOS and cross-platform applications tailored to your product requirements.",

    images: [
      {
        url: OG_IMAGE,
        alt: "Mobile app development services by Marketing Potter",
      },
    ],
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
};

export default function MobileDevelopment({ children }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        id: "1",
        question:
          "What mobile app development services does Marketing Potter provide?",
        answer:
          "Marketing Potter provides all the services needed to create a mobile app. This includes product planning, UI/UX design, Android app development, iOS app development, React Native development, cross-platform development, backend development, API integration, testing, and deployment. We also add AI, admin dashboards, optimisation, and ongoing maintenance to your application, depending on your project requirements.",
      },
      {
        id: "2",
        question: "How much will it cost to develop a mobile app in India?",
        answer:
          "This depends on many factors, such as how many features you require, how complex your design is, which platforms you want to develop for, what backend features you need, which integrations you require, your security requirements, and whether you need ongoing maintenance. We discuss your requirements and app objectives to provide a breakdown of your mobile application development costs.",
      },
      {
        id: "3",
        question: "How long will it take to create a mobile application?",
        answer:
          "This depends on how many features you want. A simple MVP takes less time to develop than a complex application with multiple roles, live communication, and complex business processes. We provide key milestones and an estimated timeframe for your project.",
      },
      {
        id: "4",
        question:
          "Can Marketing Potter provide Android and iOS app development?",
        answer:
          "Yes. Marketing Potter provides Android app development and iOS app development for your startup, business, or existing company. Android apps use technologies such as Kotlin and Jetpack Compose, while iOS apps are developed natively using Swift and SwiftUI. We also provide cross-platform development using React Native and Flutter.",
      },
      {
        id: "5",
        question: "Should I go for native or cross-platform app development?",
        answer:
          "If you need your application to run natively within the operating system and utilise specific device features, native app development is suitable for you. If you need similar features for Android and iOS, cross-platform app development using React Native or Flutter is a suitable choice. We determine which development approach best suits your application based on your features, performance requirements, budget, target platforms, and maintenance needs.",
      },
      {
        id: "6",
        question: "Can Marketing Potter provide React Native app development?",
        answer:
          "Yes. Marketing Potter provides React Native app development for your business. Using React Native, we develop reusable components and application logic. We also implement native modules for specific features. We use JavaScript or TypeScript to develop your application, incorporating API integrations, performance optimisation, and device testing to create a maintainable app based on your product requirements.",
      },
      {
        id: "7",
        question: "How can I find the best mobile app development company?",
        answer:
          "The best mobile app development company fully understands your business requirements, has the right expertise, and provides a clear breakdown of its development process and deliverables. It also clearly explains how it handles design, technology selection, security, testing, source code, communication, and ongoing support. At Marketing Potter, we start by discussing your product requirements and priorities for developing your app.",
      },
      {
        id: "8",
        question: "Can Marketing Potter build MVP apps?",
        answer:
          "Yes. Marketing Potter builds MVP apps. We identify the problem you want to solve, your target audience, the essential features you need, and the required user journeys before developing the application. MVP apps provide a working version of your product to users, allowing you to gather feedback and plan future improvements. We determine the features according to your product's technical requirements, development costs, and timeline.",
      },
      {
        id: "9",
        question:
          "What features can Marketing Potter provide for custom mobile app development?",
        answer:
          "Marketing Potter builds custom mobile apps with features such as user registration, authentication, user profiles, dashboards, push notifications, payment gateways, search and filters, booking, live tracking, messaging, and admin panels. We also provide AI assistants, analytics, subscriptions, and third-party integrations. We develop your app based on your business model, target audience, and agreed project deliverables.",
      },
      {
        id: "10",
        question:
          "Can Marketing Potter integrate payment gateways, maps, and APIs?",
        answer:
          "Yes. Marketing Potter integrates payment gateways, maps, notification systems, CRM platforms, and third-party APIs. We integrate online payments, map tracking, booking systems, delivery services, and customer information according to your project requirements. We use APIs provided by your chosen suppliers, with authentication and integration functionality defined by the agreed project scope.",
      },
      {
        id: "11",
        question:
          "How does Marketing Potter improve security and performance for mobile apps?",
        answer:
          "We implement appropriate authentication, role-based permissions, secure API integrations, input validation, dependency updates, and application testing. We also optimise APIs, improve data handling, optimise images, analyse crashes, and test on supported devices. We implement security measures and performance improvements based on your app's features, sensitive data, and expected usage.",
      },
      {
        id: "12",
        question:
          "Can Marketing Potter help me publish my mobile app on Google Play and the Apple App Store?",
        answer:
          "Yes. Marketing Potter helps you prepare your app for publishing. We create release builds, check functionality, and gather the required information for your app store listing. Publishing your app on Google Play and the Apple App Store requires compliance with their testing, policy, and approval processes. We prepare the technical deliverables and submission information required for the review process, while final approval remains with the respective platform.",
      },
      {
        id: "13",
        question:
          "Can Marketing Potter provide post-launch maintenance for mobile apps?",
        answer:
          "Yes. Marketing Potter provides post-launch maintenance for your mobile app. This includes fixing bugs, updating dependencies, improving security, reviewing performance, maintaining compatibility, and enhancing features. These services help keep your apps up to date with supported operating system versions and changes to your business requirements. We define the maintenance deliverables, response times, and costs before the support arrangement begins.",
      },
      {
        id: "14",
        question:
          "What industries can Marketing Potter develop mobile apps for?",
        answer:
          "Marketing Potter develops mobile apps for e-commerce, healthcare, real estate, communications, food ordering, restaurant bookings, cab bookings, local businesses, trading, CRM, HRMS, and business management. We design your solution around your industry, target audience, integrations, and reporting requirements. We provide features such as online payments, booking, property listings, live tracking, messaging, staff management, and dashboards according to your project requirements.",
      },
      {
        id: "15",
        question:
          "Can Marketing Potter provide mobile app development in Delhi NCR and Noida?",
        answer:
          "Yes. Marketing Potter provides mobile app development services from Delhi NCR, India. We provide Android apps, iOS apps, React Native development, cross-platform development, backend integrations, and custom business apps for businesses in Noida, Delhi, other parts of India, and international markets. We determine the development features according to your project requirements and agreed deliverables. We also establish the communication process and project milestones before development begins.",
      },
    ].map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
