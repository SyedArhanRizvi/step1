"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiShoppingCart,
  FiActivity,
  FiHome,
  FiMessageCircle,
  FiCoffee,
  FiNavigation,
  FiMapPin,
  FiTrendingUp,
  FiUsers,
  FiUserCheck,
  FiLayers,
  FiArrowUpRight,
  FiCheck,
  FiPhoneCall,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

const INDUSTRIES = [
  {
    id: "ecommerce",
    category: "E-Commerce Mobile Apps",
    icon: FiShoppingCart,
    title: "E-Commerce App Development",
    subtitle: "Create An E-Commerce App",
    short:
      "Marketing Potter creates e-commerce mobile applications that help your business display products and manage orders.",
    long: [
      "Whether you want to create a brand-new online store or already have a retail business, your e-commerce application needs reliable ways to search for products, complete checkout, manage orders, and track stock. Marketing Potter builds applications with product categories, advanced search, filters, wishlists, shopping carts, secure payments, order tracking, and customer notifications.",
      "When required, Marketing Potter integrates the app with your existing e-commerce platform, stock management system, delivery services, and business dashboard. Marketing Potter also provides admin features for managing products, pricing, promotions, orders, and customer activity.",
    ],
    features: [
      "Product Catalogue, Search, Filters, Wishlists",
      "Shopping Cart & Checkout",
      "Payment Gateway Integration",
      "Order Tracking & Delivery",
      "Stock & Product Management",
      "Coupons, Loyalty & Promotions",
      "Sales Analytics & Admin Dashboard",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "Next.js",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Razorpay",
      "Stripe",
      "Firebase Cloud Messaging",
      "REST APIs",
    ],
    cta: "Build Your E-Commerce App",
  },
  {
    id: "healthcare",
    category: "Medical Apps",
    icon: FiActivity,
    title: "Healthcare App Development",
    subtitle: "Improve Patient Experience",
    short:
      "Marketing Potter creates healthcare applications that help manage appointments, communicate with patients, streamline clinical processes, and provide relevant information.",
    long: [
      "Healthcare applications need careful planning to ensure that users have the right permissions, data is secure, and information is handled reliably. Marketing Potter develops applications for clinics, healthcare providers, and medical service businesses, with features such as doctor profiles, appointment management, availability, reminders, patient portals, and teleconsultation.",
      "Depending on project requirements and provider system availability, applications also include prescription management, reports, medical record access, and admin dashboards. Marketing Potter implements secure data handling and appropriate access controls, with development aligned to applicable healthcare regulations.",
    ],
    features: [
      "Doctor Profiles & Appointment Management",
      "Patient Registration & Management",
      "Appointment Reminder & Notifications",
      "Teleconsultation & Video Call",
      "Patient Portal & Access To Medical Records",
      "Prescription & Report Management",
      "Access Based On Role & Admin Dashboard",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Swift",
      "Kotlin",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "WebRTC",
      "Firebase Cloud Messaging",
      "Secure REST APIs",
    ],
    cta: "Build Your Healthcare App",
  },
  {
    id: "real-estate",
    category: "Real Estate Apps",
    icon: FiHome,
    title: "Real Estate Application Development",
    subtitle: "Simplify your property searches and lead generation.",
    short:
      "Marketing Potter develops property apps that allow buyers, renters, agents, and businesses to search for properties and submit enquiries.",
    long: [
      "Real estate apps need to provide accurate property information, useful filters, location details, images, and an easy way to contact an agent. Marketing Potter develops property apps that let customers search listings, view properties on maps, save properties, submit enquiries, and schedule viewings.",
      "The app also includes agent and admin interfaces for managing property listings, tracking leads, updating listings, and handling customer enquiries. When required, Marketing Potter integrates the app with CRMs, mapping services, and property databases.",
    ],
    features: [
      "Property Listings (with images & videos)",
      "Search properties by location, price, property type and amenities",
      "Find properties on maps",
      "Save favourite properties and compare",
      "Lead generation & Inquiring",
      "Schedule site visits",
      "Agent interfaces & CRM Integration",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Google Maps Platform",
      "Mapbox",
      "Cloud Storage APIs",
      "REST APIs",
      "CRM Integrations",
    ],
    cta: "Create Your Real Estate App",
  },
  {
    id: "communication",
    category: "Communication Apps",
    icon: FiMessageCircle,
    title: "Communication Application Development",
    subtitle: "Create Real-Time Communication Apps.",
    short:
      "Communication apps must be reliable, fast, and secure. Marketing Potter develops apps that help users, customers, and teams communicate effectively.",
    long: [
      "Marketing Potter builds apps with one-to-one messaging, group chats, notifications, file sharing, and message history.",
      "Depending on the project scope, the app also includes online presence, voice and video calling, team channels, moderation, and admin controls. The backend is designed around expected connections, data storage, security, and message delivery requirements.",
    ],
    features: [
      "One-to-one & Group Chat",
      "Push notifications",
      "File sharing",
      "Team Channels",
      "Voice & Video Calling",
      "Online Presence",
      "Reports, Moderation, Admin",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "WebSockets",
      "Socket.IO",
      "WebRTC",
      "Redis",
      "PostgreSQL",
      "MongoDB",
      "Firebase Cloud Messaging",
    ],
    cta: "Discuss Your Communication App",
  },
  {
    id: "food",
    category: "Food Ordering & Restaurant Booking Apps",
    icon: FiCoffee,
    title: "Food Delivery & Restaurant Booking Application Development",
    subtitle: "Simplify restaurant bookings and food ordering.",
    short:
      "Marketing Potter develops mobile apps for restaurants, food businesses, and delivery services, simplifying food ordering and restaurant bookings.",
    long: [
      "The apps allow customers to search for food, browse restaurants, view available tables, and receive order updates. The app also lets customers filter food by category, customise items, add products to their cart, check out, select tables, choose time slots, and make payments.",
      "Depending on your business model, the app supports restaurant order management, delivery partner workflows, location management, promotions, and order administration. Marketing Potter builds a backend that connects customer actions with restaurant and delivery services.",
    ],
    features: [
      "Restaurant Profiles & Menus",
      "Food search, category filters, and item customisation",
      "Online ordering with secure payment integration",
      "Table bookings",
      "Order updates and notifications",
      "Restaurant and delivery management",
      "Promotions, notifications, and customer feedback",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Google Maps Platform",
      "Mapbox",
      "WebSockets",
      "Razorpay",
      "Stripe",
      "Firebase Cloud Messaging",
    ],
    cta: "Build Your Food Ordering App",
  },
  {
    id: "cab",
    category: "Cab Booking Apps",
    icon: FiNavigation,
    title: "Cab Booking Application Development",
    subtitle: "Connect Passengers with Drivers.",
    short:
      "Cab booking apps use location services to show driver availability, assign rides, and support communication between passengers and drivers.",
    long: [
      "Marketing Potter develops apps that let users select pickup and destination points, estimate fares, book rides, view driver profiles, track locations, and review ride history.",
      "Depending on the project scope, the app includes separate passenger and driver interfaces, an admin interface, payment integration, ride updates, and reports. Marketing Potter uses mapping and real-time communication technologies and designs the backend around the service area and expected demand.",
    ],
    features: [
      "Passenger & Driver Interfaces",
      "Pickup and destination selection",
      "Location tracking on maps",
      "Ride booking and driver assignment",
      "Fare estimates and payment integration",
      "Ride updates and notifications",
      "Driver availability and admin interface",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Google Maps Platform",
      "Mapbox",
      "WebSockets",
      "Firebase Cloud Messaging",
      "Payment Gateway APIs",
    ],
    cta: "Discuss Your Cab Booking App",
  },
  {
    id: "local-business",
    category: "Local Business Apps",
    icon: FiMapPin,
    title: "Local Business Application Development",
    subtitle: "Manage Your Relationships with Local Customers.",
    short:
      "Many local service providers need an app to showcase their services, manage appointments, and receive enquiries.",
    long: [
      "Marketing Potter develops apps for salons, repair services, consultants, gyms, educational service providers, and more.",
      "Depending on your business requirements, the app includes service listings, appointment booking, staff availability, location information, customer accounts, loyalty schemes, reminders, and payment integration. Marketing Potter also includes an admin interface for managing appointments, customer information, and available services.",
    ],
    features: [
      "Business profiles and services",
      "Appointment and service booking",
      "Staff availability",
      "Enquiries and contact options",
      "Location and maps",
      "Loyalty schemes and promotions",
      "Payment integration and business dashboard",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "Next.js",
      "MongoDB",
      "PostgreSQL",
      "Google Maps Platform",
      "Razorpay",
      "Stripe",
      "Firebase Cloud Messaging",
    ],
    cta: "Build Your Business App",
  },
  {
    id: "trading",
    category: "Trading Apps",
    icon: FiTrendingUp,
    title: "Trading Application Development",
    subtitle: "Give Your Users Access to Market Data, Portfolio Summaries, Watchlists, and Notifications.",
    short:
      "Financial apps must provide secure access and handle data accurately.",
    long: [
      "Marketing Potter develops apps with market data, watchlists, financial charts, portfolio summaries, price alerts, transaction history, and account dashboards.",
      "For live data, order placement, or portfolio synchronisation, Marketing Potter integrates suitable third-party providers. The app's architecture and security measures are designed around your financial workflows, provider requirements, and applicable regulations.",
    ],
    features: [
      "Market data and watchlists",
      "Financial charts and price alerts",
      "Portfolio and account dashboards",
      "Transaction history and reports",
      "Secure access",
      "Live data integration",
      "Broker and financial service API integration",
    ],
    tech: [
      "React Native",
      "Swift",
      "Kotlin",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "Financial Data APIs",
      "Charting Libraries",
      "Multi-Factor Authentication",
    ],
    cta: "Discuss Your Trading App",
  },
  {
    id: "crm",
    category: "Customer Relationship Management (CRM)",
    icon: FiUsers,
    title: "CRM Application Development",
    subtitle: "Managing Leads, Sales, and Customer Interactions",
    short:
      "Marketing Potter builds CRM mobile applications that help sales teams and businesses manage customer relationships.",
    long: [
      "The solution gives teams access to relevant customer data. Marketing Potter builds CRM applications with contact management, lead tracking, sales pipelines, task management, reminders, communication logs, and analytics dashboards.",
      "Marketing Potter's CRM applications use role-based access and API integrations to connect with your existing website, business systems, communication channels, and marketing tools. The application is tailored to reflect your company's sales processes and analytics requirements.",
    ],
    features: [
      "Contact/customer information",
      "Lead capture and sales pipeline",
      "Tasks and reminders",
      "Customer interactions",
      "Sales reports and analytics",
      "Role-based access",
      "Email, communication, and third-party integrations",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "REST APIs",
      "Webhooks",
      "Firebase Cloud Messaging",
      "Analytics Integrations",
    ],
    cta: "Build Your CRM App",
  },
  {
    id: "hrms",
    category: "Human Resource Management (HRMS)",
    icon: FiUserCheck,
    title: "Human Resource Management Application Development",
    subtitle: "Manage Employees Easily",
    short:
      "Marketing Potter builds HRMS mobile applications that help businesses manage employee information.",
    long: [
      "HR teams manage employee information across processes that include attendance, time off, schedules, documents, and approvals. Marketing Potter builds HRMS applications that help employees, managers, and administrators access and manage these processes.",
      "The application includes attendance tracking, time-off requests, shift scheduling, document access, company updates, approvals, and analytics. Role-based access helps protect employee information. The application integrates with supported payroll, attendance, and business systems according to project requirements.",
    ],
    features: [
      "Employee information",
      "Attendance",
      "Time off",
      "Shifts",
      "Documents",
      "HR Reports",
      "Payroll and attendance integration",
    ],
    tech: [
      "React Native",
      "Flutter",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Role-Based Access Control",
      "Firebase Cloud Messaging",
      "Cloud Storage APIs",
      "Identity & Authentication",
    ],
    cta: "Talk About Your HRMS App",
  },
];

export default function S5() {
  const [openCards, setOpenCards] = useState({});

  const toggleReadMore = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Pair cards into rows of 2 so both cards in a row match height and expand together cleanly without cutting text
  const rows = [];
  for (let i = 0; i < INDUSTRIES.length; i += 2) {
    rows.push(INDUSTRIES.slice(i, i + 2));
  }

  return (
    <section className="relative w-full theme-bg-light theme-hero-radial py-14 sm:py-20 lg:py-28 px-4 sm:px-8 lg:px-16 font-inter-tight theme-text-dark overflow-x-clip">
      <div className="mx-auto w-full max-w-[1366px] space-y-10 sm:space-y-14 lg:space-y-16">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full theme-badge bg-white/75 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
            <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
            Mobile App Development For Various Industries
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] theme-text-dark">
            Custom Mobile App Development for{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              Various Industries
            </em>
          </h2>

          <div className="space-y-3 text-sm sm:text-base lg:text-lg leading-relaxed theme-text-muted max-w-3xl mx-auto">
            <p>
              Marketing Potter provides mobile application development services for various industries, including e-commerce, healthcare, real estate, communication, food ordering, mobility, local services, trading, CRM, HRMS, and business management.
            </p>
            <p className="font-medium theme-text-dark">
              Each application-whether customer-facing, internal, or complex-gets the right features, an easy-to-use interface, secure data handling, and a suitable technology stack.
            </p>
          </div>
        </div>

        {/* 2 Cards Per Row - Equal Height Per Row, Full Text Visible (No Cutting) */}
        <div className="space-y-6 lg:space-y-8">
          {rows.map((pair, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch"
            >
              {pair.map((item) => {
                const Icon = item.icon;
                const index = INDUSTRIES.findIndex((x) => x.id === item.id);
                const number = String(index + 1).padStart(2, "0");
                const isOpen = Boolean(openCards[item.id]);

                return (
                  <article
                    key={item.id}
                    className="h-full rounded-[24px] border theme-border-accent bg-white/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      {/* Top Icon & Number */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                            style={{ background: "var(--gradient-primary)" }}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-wider theme-text-primary truncate">
                            {item.category}
                          </span>
                        </div>

                        <span className="shrink-0 rounded-full border theme-border-accent bg-[var(--bg-light)] px-3 py-1 text-xs font-semibold theme-text-muted">
                          {number}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <div className="space-y-1">
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug theme-text-dark">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium theme-text-secondary">
                          {item.subtitle}
                        </p>
                      </div>

                      {/* Summary & Overview */}
                      <p className="text-sm sm:text-base leading-relaxed theme-text-muted">
                        {item.short}
                      </p>

                      <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed theme-text-muted">
                        {item.long.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>

                      {/* Key Features & Technology Stack (Full content shown on Read More without clipping) */}
                      {isOpen && (
                        <div className="space-y-5 pt-4 border-t theme-border-accent">
                          <div className="space-y-2.5">
                            <h4 className="text-xs font-bold uppercase tracking-[0.14em] theme-text-primary">
                              Key Features &amp; Integrations
                            </h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {item.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm theme-text-dark"
                                >
                                  <span
                                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                                    style={{
                                      background: "var(--gradient-primary)",
                                    }}
                                  >
                                    <FiCheck className="h-2.5 w-2.5" />
                                  </span>
                                  <span className="leading-snug">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-2.5 pt-4 border-t theme-border-accent">
                            <h4 className="text-xs font-bold uppercase tracking-[0.14em] theme-text-primary">
                              Technology Stack
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {item.tech.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border theme-border-accent bg-[var(--bg-light)] px-3 py-1 text-xs font-medium theme-text-muted"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Read More Toggle + CTA pinned cleanly at bottom of equal-height card */}
                    <div className="pt-4 border-t theme-border-accent flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleReadMore(item.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold theme-text-primary hover:opacity-80 transition-opacity cursor-pointer shrink-0"
                      >
                        <span>{isOpen ? "Read Less" : "Read More"}</span>
                        {isOpen ? (
                          <FiChevronUp className="h-4 w-4" />
                        ) : (
                          <FiChevronDown className="h-4 w-4" />
                        )}
                      </button>

                      <Link
                        href="/contact-us"
                        className="theme-gradient-btn group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300"
                      >
                        <span>{item.cta}</span>
                        <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="relative rounded-[24px] sm:rounded-[32px] border theme-border-accent bg-white p-6 sm:p-10 lg:p-14 text-center shadow-lg">
          <div className="mx-auto max-w-4xl space-y-4">
            <h3 className="text-2xl sm:text-4xl font-light tracking-tight leading-tight theme-text-dark">
              Ready to build your{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                mobile application?
              </em>
            </h3>
            <p className="text-sm sm:text-base leading-relaxed theme-text-muted">
              Have an idea for your application? Marketing Potter helps you design and build your mobile application. Whether you are starting a new startup, looking to digitise your business, or enhancing your existing digital product, Marketing Potter aligns the development process with your requirements. Discuss your preferred platforms, essential features, and budget with Marketing Potter.
            </p>
            <p className="text-sm sm:text-base font-medium theme-text-dark">
              Marketing Potter offers mobile application development services tailored to your product needs.
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/contact-us"
              className="theme-gradient-btn group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300"
            >
              <span>Talk to Marketing Potter About Your Project</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="tel:+917668362967"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-primary)] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
            >
              <FiPhoneCall className="h-4 w-4" />
              <span>Call Now</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}