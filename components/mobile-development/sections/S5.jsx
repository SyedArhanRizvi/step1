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
} from "react-icons/fi";

const INDUSTRIES = [
  {
    id: "ecommerce",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
    category: "E-Commerce Mobile Apps",
    navLabel: "E-Commerce",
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
    tech: ["React Native", "Flutter", "Node.js", "Next.js", "MongoDB", "PostgreSQL", "MySQL", "Razorpay", "Stripe", "Firebase Cloud Messaging", "REST APIs"],
    cta: "Build Your E-Commerce App",
  },
  {
    id: "healthcare",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    category: "Medical Apps",
    navLabel: "Healthcare",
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
    tech: ["React Native", "Flutter", "Swift", "Kotlin", "Node.js", "PostgreSQL", "MongoDB", "WebRTC", "Firebase Cloud Messaging", "Secure REST APIs"],
    cta: "Build Your Healthcare App",
  },
  {
    id: "real-estate",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    category: "Real Estate Apps",
    navLabel: "Real Estate",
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
    tech: ["React Native", "Flutter", "Node.js", "PostgreSQL", "MongoDB", "Google Maps Platform", "Mapbox", "Cloud Storage APIs", "REST APIs", "CRM Integrations"],
    cta: "Create Your Real Estate App",
  },
  {
    id: "communication",
    image:
      "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=1200&auto=format&fit=crop",
    category: "Communication Apps",
    navLabel: "Communication",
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
    tech: ["React Native", "Flutter", "Node.js", "WebSockets", "Socket.IO", "WebRTC", "Redis", "PostgreSQL", "MongoDB", "Firebase Cloud Messaging"],
    cta: "Discuss Your Communication App",
  },
  {
    id: "food",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    category: "Food Ordering & Restaurant Booking Apps",
    navLabel: "Food & Restaurants",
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
    tech: ["React Native", "Flutter", "Node.js", "PostgreSQL", "MongoDB", "Google Maps Platform", "Mapbox", "WebSockets", "Razorpay", "Stripe", "Firebase Cloud Messaging"],
    cta: "Build Your Food Ordering App",
  },
  {
    id: "cab",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop",
    category: "Cab Booking Apps",
    navLabel: "Cab Booking",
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
    tech: ["React Native", "Flutter", "Node.js", "PostgreSQL", "Redis", "Google Maps Platform", "Mapbox", "WebSockets", "Firebase Cloud Messaging", "Payment Gateway APIs"],
    cta: "Discuss Your Cab Booking App",
  },
  {
    id: "local-business",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop",
    category: "Local Business Apps",
    navLabel: "Local Business",
    icon: FiMapPin,
    title: "Mobile Application Development",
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
    tech: ["React Native", "Flutter", "Node.js", "Next.js", "MongoDB", "PostgreSQL", "Google Maps Platform", "Razorpay", "Stripe", "Firebase Cloud Messaging"],
    cta: "Build Your Business App",
  },
  {
    id: "trading",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    category: "Trading Apps",
    navLabel: "Trading",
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
    tech: ["React Native", "Swift", "Kotlin", "Node.js", "PostgreSQL", "Redis", "WebSockets", "Financial Data APIs", "Charting Libraries", "Multi-Factor Authentication"],
    cta: "Discuss Your Trading App",
  },
  {
    id: "crm",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    category: "Customer Relationship Management (CRM)",
    navLabel: "CRM",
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
    tech: ["React Native", "Flutter", "Node.js", "PostgreSQL", "MongoDB", "Redis", "REST APIs", "Webhooks", "Firebase Cloud Messaging", "Analytics Integrations"],
    cta: "Build Your CRM App",
  },
  {
    id: "hrms",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
    category: "Human Resource Management (HRMS)",
    navLabel: "HRMS",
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
    tech: ["React Native", "Flutter", "Node.js", "PostgreSQL", "MongoDB", "REST APIs", "Role-Based Access Control", "Firebase Cloud Messaging", "Cloud Storage APIs", "Identity & Authentication"],
    cta: "Talk About Your HRMS App",
  },
  {
    id: "business-management",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    category: "Business and Management Applications",
    navLabel: "Business Management",
    icon: FiLayers,
    title: "Business Management Application Development",
    subtitle: "Manage Your Processes, Teams, and Information",
    short:
      "Marketing Potter builds bespoke business management applications to help manage projects, tasks, approvals, business data, and day-to-day operations.",
    long: [
      "Many businesses use multiple tools to manage teams, projects, stock, service requests, and internal approvals. Marketing Potter builds solutions that bring these processes together in one place, giving your team clear access to relevant workflows, well-organised information, and useful analytics.",
      "Features include task allocation, project tracking, employee workflows, stock management, document sharing, approvals, timesheets, and bespoke dashboards. The application integrates with existing software through APIs, helping reduce duplicate data entry.",
    ],
    features: [
      "Tasks and Projects",
      "Team allocation",
      "Approvals and notifications",
      "Stock and business data",
      "Timesheets",
      "Bespoke reports and dashboards",
      "Document storage and business integration",
    ],
    tech: ["React Native", "Flutter", "Node.js", "Next.js", "PostgreSQL", "MongoDB", "Redis", "REST APIs", "Webhooks", "Cloud Storage APIs", "Firebase Cloud Messaging"],
    cta: "Build Your Management Application",
  },
];

/* Image with a branded gradient fallback if the photo fails to load */
function IndustryImage({ src, alt, Icon, className = "", children }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden ${className}`}
      style={{ background: "var(--gradient-primary)" }}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-white/70">
          <Icon className="h-20 w-20" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/75 via-[#011120]/10 to-transparent" />
      {children}
    </div>
  );
}

export default function S5() {
  return (
    <section className="relative w-full theme-bg-light theme-hero-radial py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-16 font-inter-tight theme-text-dark overflow-clip">
      <div className="mx-auto w-full max-w-[1366px] space-y-12 sm:space-y-16 lg:space-y-24">
        {/* ---------------- Header ---------------- */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full theme-badge bg-white/60 px-4 py-1.5 text-[10px] sm:text-xs font-mono font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase">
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
              Marketing Potter provides mobile application development services for various industries, including e-commerce, healthcare, real estate, communication, food ordering, mobility, local services, trading, CRM, HRMS, and business management. Marketing Potter plans each application around the features and workflows required by your industry.
            </p>
            <p className="font-medium theme-text-dark">
              Each application—whether customer-facing, internal, or complex—gets the right features, an easy-to-use interface, secure data handling, and a suitable technology stack.
            </p>
          </div>
        </div>

        {/* ---------------- Jump Nav (scrolls sideways on small screens) ---------------- */}
        <nav
          aria-label="Industries"
          className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto sm:overflow-visible"
        >
          <ul className="flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 w-max sm:w-auto mx-auto">
            {INDUSTRIES.map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#industry-${item.id}`}
                  className="inline-block rounded-full border theme-border-accent bg-white/70 px-4 py-2 text-xs sm:text-sm font-medium theme-text-dark transition-colors hover:bg-white hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  {item.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------------- Alternating Industry Rows ---------------- */}
        <div className="space-y-14 sm:space-y-20 lg:space-y-28">
          {INDUSTRIES.map((item, index) => {
            const Icon = item.icon;
            const number = String(index + 1).padStart(2, "0");
            // 1st, 3rd, 5th... => image left / content right
            // 2nd, 4th, 6th... => content left / image right
            const imageOnLeft = index % 2 === 0;

            return (
              <article
                key={item.id}
                id={`industry-${item.id}`}
                className="scroll-mt-8 grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-12"
              >
                {/* Image side */}
                <div
                  className={`lg:col-span-4 lg:sticky lg:top-24 ${
                    imageOnLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <IndustryImage
                    src={item.image}
                    alt={`${item.navLabel} mobile app development`}
                    Icon={Icon}
                    className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/5] max-h-[260px] sm:max-h-[300px] lg:max-h-[380px] w-full rounded-[20px] sm:rounded-[28px] border border-white/60 shadow-lg"
                  >
                    <span className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-mono font-bold theme-text-dark backdrop-blur">
                      {number}
                    </span>

                    <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 flex items-center gap-2.5 rounded-xl border border-white/30 bg-white/15 p-2.5 sm:p-3 backdrop-blur-md">
                      <span
                        className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-lg"
                        style={{ background: "var(--gradient-primary)" }}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-white leading-snug">
                        {item.category}
                      </span>
                    </div>
                  </IndustryImage>
                </div>

                {/* Content side */}
                <div
                  className={`lg:col-span-8 rounded-[24px] sm:rounded-[32px] border theme-border-accent bg-white/80 p-5 sm:p-8 lg:p-10 shadow-sm space-y-7 ${
                    imageOnLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Title block */}
                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight theme-text-dark">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium theme-text-secondary">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="rounded-2xl border-l-4 border-[var(--color-primary)] bg-[var(--bg-light)] px-4 py-3 sm:px-5 sm:py-4">
                    <p className="text-sm sm:text-base font-medium leading-relaxed theme-text-dark">
                      {item.short}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="space-y-3 text-sm sm:text-base leading-relaxed theme-text-muted">
                    {item.long.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="space-y-4 border-t theme-border-accent pt-6">
                    <h4 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] theme-text-primary">
                      Key Features &amp; Integrations
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm theme-text-dark"
                        >
                          <span
                            className="mt-0.5 flex shrink-0 items-center justify-center rounded-full text-white"
                            style={{
                              background: "var(--gradient-primary)",
                              width: 20,
                              height: 20,
                            }}
                          >
                            <FiCheck className="h-3 w-3" />
                          </span>
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology */}
                  <div className="space-y-4 border-t theme-border-accent pt-6">
                    <h4 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] theme-text-primary">
                      Technology Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border theme-border-accent bg-[var(--bg-light)] px-3 py-1.5 text-[11px] sm:text-xs font-mono theme-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-1">
                    <Link
                      href="/contact-us"
                      className="theme-gradient-btn group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300"
                    >
                      <span>{item.cta}</span>
                      <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ---------------- Final CTA ---------------- */}
        <div className="relative rounded-[24px] sm:rounded-[32px] border theme-border-accent bg-white p-6 sm:p-10 lg:p-14 text-center shadow-lg">
          <div className="mx-auto max-w-6xl space-y-4">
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
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-primary)] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
            >
              <FiPhoneCall className="h-4 w-4" />
              <span>Get a Call Back</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}