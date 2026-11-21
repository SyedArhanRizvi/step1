"use client";

import React from "react";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";

const mobileAppDevelopmentFaqs = [
  {
    id: "1",
    question: "What mobile app development services does Marketing Potter provide?",
    answer: "Marketing Potter provides all the services needed to create a mobile app. This includes product planning, UI/UX design, Android app development, iOS app development, React Native development, cross-platform development, backend development, API integration, testing, and deployment. We also add AI, admin dashboards, optimisation, and ongoing maintenance to your application, depending on your project requirements.",
  },
  {
    id: "2",
    question: "How much will it cost to develop a mobile app in India?",
    answer: "This depends on many factors, such as how many features you require, how complex your design is, which platforms you want to develop for, what backend features you need, which integrations you require, your security requirements, and whether you need ongoing maintenance. We discuss your requirements and app objectives to provide a breakdown of your mobile application development costs.",
  },
  {
    id: "3",
    question: "How long will it take to create a mobile application?",
    answer: "This depends on how many features you want. A simple MVP takes less time to develop than a complex application with multiple roles, live communication, and complex business processes. We provide key milestones and an estimated timeframe for your project.",
  },
  {
    id: "4",
    question: "Can Marketing Potter provide Android and iOS app development?",
    answer: "Yes. Marketing Potter provides Android app development and iOS app development for your startup, business, or existing company. Android apps use technologies such as Kotlin and Jetpack Compose, while iOS apps are developed natively using Swift and SwiftUI. We also provide cross-platform development using React Native and Flutter.",
  },
  {
    id: "5",
    question: "Should I go for native or cross-platform app development?",
    answer: "If you need your application to run natively within the operating system and utilise specific device features, native app development is suitable for you. If you need similar features for Android and iOS, cross-platform app development using React Native or Flutter is a suitable choice. We determine which development approach best suits your application based on your features, performance requirements, budget, target platforms, and maintenance needs.",
  },
  {
    id: "6",
    question: "Can Marketing Potter provide React Native app development?",
    answer: "Yes. Marketing Potter provides React Native app development for your business. Using React Native, we develop reusable components and application logic. We also implement native modules for specific features. We use JavaScript or TypeScript to develop your application, incorporating API integrations, performance optimisation, and device testing to create a maintainable app based on your product requirements.",
  },
  {
    id: "7",
    question: "How can I find the best mobile app development company?",
    answer: "The best mobile app development company fully understands your business requirements, has the right expertise, and provides a clear breakdown of its development process and deliverables. It also clearly explains how it handles design, technology selection, security, testing, source code, communication, and ongoing support. At Marketing Potter, we start by discussing your product requirements and priorities for developing your app.",
  },
  {
    id: "8",
    question: "Can Marketing Potter build MVP apps?",
    answer: "Yes. Marketing Potter builds MVP apps. We identify the problem you want to solve, your target audience, the essential features you need, and the required user journeys before developing the application. MVP apps provide a working version of your product to users, allowing you to gather feedback and plan future improvements. We determine the features according to your product's technical requirements, development costs, and timeline.",
  },
  {
    id: "9",
    question: "What features can Marketing Potter provide for custom mobile app development?",
    answer: "Marketing Potter builds custom mobile apps with features such as user registration, authentication, user profiles, dashboards, push notifications, payment gateways, search and filters, booking, live tracking, messaging, and admin panels. We also provide AI assistants, analytics, subscriptions, and third-party integrations. We develop your app based on your business model, target audience, and agreed project deliverables.",
  },
  {
    id: "10",
    question: "Can Marketing Potter integrate payment gateways, maps, and APIs?",
    answer: "Yes. Marketing Potter integrates payment gateways, maps, notification systems, CRM platforms, and third-party APIs. We integrate online payments, map tracking, booking systems, delivery services, and customer information according to your project requirements. We use APIs provided by your chosen suppliers, with authentication and integration functionality defined by the agreed project scope.",
  },
  {
    id: "11",
    question: "How does Marketing Potter improve security and performance for mobile apps?",
    answer: "We implement appropriate authentication, role-based permissions, secure API integrations, input validation, dependency updates, and application testing. We also optimise APIs, improve data handling, optimise images, analyse crashes, and test on supported devices. We implement security measures and performance improvements based on your app's features, sensitive data, and expected usage.",
  },
  {
    id: "12",
    question: "Can Marketing Potter help me publish my mobile app on Google Play and the Apple App Store?",
    answer: "Yes. Marketing Potter helps you prepare your app for publishing. We create release builds, check functionality, and gather the required information for your app store listing. Publishing your app on Google Play and the Apple App Store requires compliance with their testing, policy, and approval processes. We prepare the technical deliverables and submission information required for the review process, while final approval remains with the respective platform.",
  },
  {
    id: "13",
    question: "Can Marketing Potter provide post-launch maintenance for mobile apps?",
    answer: "Yes. Marketing Potter provides post-launch maintenance for your mobile app. This includes fixing bugs, updating dependencies, improving security, reviewing performance, maintaining compatibility, and enhancing features. These services help keep your apps up to date with supported operating system versions and changes to your business requirements. We define the maintenance deliverables, response times, and costs before the support arrangement begins.",
  },
  {
    id: "14",
    question: "What industries can Marketing Potter develop mobile apps for?",
    answer: "Marketing Potter develops mobile apps for e-commerce, healthcare, real estate, communications, food ordering, restaurant bookings, cab bookings, local businesses, trading, CRM, HRMS, and business management. We design your solution around your industry, target audience, integrations, and reporting requirements. We provide features such as online payments, booking, property listings, live tracking, messaging, staff management, and dashboards according to your project requirements.",
  },
  {
    id: "15",
    question: "Can Marketing Potter provide mobile app development in Delhi NCR and Noida?",
    answer: "Yes. Marketing Potter provides mobile app development services from Delhi NCR, India. We provide Android apps, iOS apps, React Native development, cross-platform development, backend integrations, and custom business apps for businesses in Noida, Delhi, other parts of India, and international markets. We determine the development features according to your project requirements and agreed deliverables. We also establish the communication process and project milestones before development begins.",
  },
 
];

export default function Faq() {
  // Split FAQs into two balanced columns for desktop grid display
  const halfLength = Math.ceil(mobileAppDevelopmentFaqs.length / 2);
  const leftColumnFaqs = mobileAppDevelopmentFaqs.slice(0, halfLength);
  const rightColumnFaqs = mobileAppDevelopmentFaqs.slice(halfLength);

  return (
    <section className="relative w-full theme-bg-light py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 font-inter-tight theme-text-dark border-t theme-border-accent overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] space-y-12 sm:space-y-16">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border theme-border-accent shadow-sm">
            <FiHelpCircle className="w-4 h-4 theme-text-primary" />
            <span className="text-xs font-mono font-semibold tracking-widest uppercase theme-text-primary">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.08] theme-text-dark">
            Mobile App Development{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              FAQs
            </em>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted">
            Have questions about mobile app development costs, timelines, tech stacks, or deployment? Find key answers below.
          </p>
        </div>

        {/* TWO-COLUMN GRID ACCORDION FAQ CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          
          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {leftColumnFaqs.map((faq) => (
              <details
                key={faq.id}
                className="group border theme-border-accent rounded-2xl bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-primary)] overflow-hidden [&[open]]:bg-white [&[open]]:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none select-none">
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight theme-text-dark pr-2 leading-snug">
                    {faq.question}
                  </h3>
                 <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center shrink-0 theme-text-primary group-open:rotate-180 group-open:bg-[var(--color-primary)] group-open:text-white transition-all duration-300">
  <FiChevronDown className="w-5 h-5 group-open:text-white transition-colors duration-300" />
</div>
                </summary>

                <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted border-t border-black/5 mt-1 pt-4">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {rightColumnFaqs.map((faq) => (
              <details
                key={faq.id}
                className="group border theme-border-accent rounded-2xl bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-primary)] overflow-hidden [&[open]]:bg-white [&[open]]:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none select-none">
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight theme-text-dark pr-2 leading-snug">
                    {faq.question}
                  </h3>
                 <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center shrink-0 theme-text-primary group-open:rotate-180 group-open:bg-[var(--color-primary)] group-open:text-white transition-all duration-300">
  <FiChevronDown className="w-5 h-5 group-open:text-white transition-colors duration-300" />
</div>
                </summary>

                <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm lg:text-base leading-relaxed theme-text-muted border-t border-black/5 mt-1 pt-4">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}