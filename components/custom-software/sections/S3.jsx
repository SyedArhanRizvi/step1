"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiTrello,
  FiDatabase,
  FiZap,
  FiActivity,
  FiArrowUpRight,
  FiCpu,
  FiCheckCircle,
} from "react-icons/fi";

const SOFTWARE_SERVICES = [
  {
    id: "crm",
    label: "CRM Systems",
    title: "Customized CRM Solutions",
    description:
      "Built around your sales cycle: lead capture, pipeline stages, follow-up reminders and sales reports.",
    href: "/custom-software/crm-development",
    icon: FiTrello,
    badge: "Sales & Leads",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "erp",
    label: "ERP Platforms",
    title: "Unified ERP Systems",
    description:
      "Connect inventory, purchase, sales, GST billing and reports on one shared set of data, module by module.",
    href: "/custom-software/erp-development",
    icon: FiDatabase,
    badge: "Core Operations",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "automation",
    label: "Business Automation",
    title: "End-to-End Automation",
    description:
      "Connect disconnected tools and automate approvals, reminders, sync and reports — with exceptions routed to a person.",
    href: "/custom-software/business-automation",
    icon: FiZap,
    badge: "Efficiency Engine",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "dashboard",
    label: "Custom Dashboards",
    title: "Live KPI Dashboards",
    description:
      "Turn CRM, ERP and business data into clear dashboards for daily decisions, with role-based views.",
    href: "/custom-software/dashboard-development",
    icon: FiActivity,
    badge: "Real-Time BI",
    image:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cloud",
    label: "Cloud Architecture",
    title: "Hosting & Support Planning",
    description:
      "Cloud architecture planned for reliability, backups and scaling as your usage grows.",
    href: "/custom-software",
    icon: FiCpu,
    badge: "Scalable Infra",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  },
];

// Double array for continuous seamless infinite loop
const MARQUEE_ITEMS = [...SOFTWARE_SERVICES, ...SOFTWARE_SERVICES];

export default function S3() {
  const [selectedService, setSelectedService] = useState(SOFTWARE_SERVICES[0]);

  return (
    <section className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 overflow-hidden border-b border-[#0a211f]/10">
      
      {/* INFINITE MARQUEE KEYFRAME ENGINE */}
      <style jsx global>{`
        @keyframes marqueeLoop {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee-infinite {
          display: flex;
          width: max-content;
          animation: marqueeLoop 40s linear infinite;
        }
        .animate-marquee-infinite:hover {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* AMBIENT BACKGROUND GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] lg:w-[1000px] h-[600px] lg:h-[1000px] bg-gradient-to-tr from-[#d8ff85]/20 via-[#EEE2CA]/25 to-transparent blur-[140px] rounded-full pointer-events-none -z-0" />

      <div className="w-full max-w-[1500px] mx-auto relative z-10 space-y-12 sm:space-y-16">
        
        {/* HEADER BLOCK */}
        <div className="px-4 sm:px-8 lg:px-16 text-center space-y-4 max-w-4xl mx-auto relative">
          
          {/* Top Tag Pill */}
          <div className="inline-flex items-center gap-2 bg-[#0a211f]/5 border border-[#0a211f]/15 px-4 py-1.5 rounded-full shadow-sm mb-2">
            <span className="w-2 h-2 rounded-full bg-[#184d43] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0a211f]">
              Custom Software Services in Greater Noida & Across India
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0a211f] leading-[1.05]">
            Custom CRM, ERP, Automation & Dashboards for{" "}
            <em className="font-instrument-serif italic font-normal text-[#184d43]">
              Your Workflow
            </em>
          </h2>

          <p className="text-base sm:text-lg text-[#0a211f]/80 font-medium max-w-2xl mx-auto pt-1 leading-relaxed">
            Replace fragmented spreadsheets and tools with software designed around your operational workflow — scoped honestly, built in phases.
          </p>

          {/* Annotation 1 */}
          <span className="hidden xl:block absolute -left-20 top-6 font-instrument-serif italic text-[#184d43] text-xl -rotate-12 pointer-events-none">
            // Built for Scale
          </span>

          {/* Annotation 2 */}
          <div className="hidden xl:flex absolute -right-20 top-6 flex-col items-center pointer-events-none">
            <span className="font-instrument-serif italic text-[#184d43] text-lg leading-none">
              No Per-Seat Fees From Us
            </span>
            <svg
              className="w-6 h-6 text-[#0a211f]/40 -rotate-45 mt-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>

        {/* PREMIUM INFINITE MARQUEE SLIDER */}
        <div className="relative w-full overflow-hidden py-4">
          
          {/* Left & Right Edge Gradient Fades for Seamless Flow */}
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#f7f9f2] to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#f7f9f2] to-transparent z-20 pointer-events-none" />

          <div className="animate-marquee-infinite gap-6 px-4">
            {MARQUEE_ITEMS.map((service, idx) => {
              const Icon = service.icon;
              const isSelected = selectedService.id === service.id;

              return (
                <div
                  key={`${service.id}-${idx}`}
                  onClick={() => setSelectedService(service)}
                  className={`group relative shrink-0 w-[300px] sm:w-[340px] lg:w-[380px] bg-white rounded-[24px] border transition-all duration-500 cursor-pointer flex flex-col justify-between p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 ${
                    isSelected
                      ? "border-[#0a211f] ring-2 ring-[#0a211f]/10 shadow-xl"
                      : "border-[#0a211f]/15 hover:border-[#0a211f]/40"
                  }`}
                >
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0a211f] bg-[#EEE2CA] px-3 py-1 rounded-full border border-[#0a211f]/10">
                        0{(idx % SOFTWARE_SERVICES.length) + 1} // {service.badge}
                      </span>
                    </div>

                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#0a211f] text-[#d8ff85]"
                          : "bg-[#0a211f]/5 text-[#0a211f] group-hover:bg-[#0a211f] group-hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Image Container with Smooth Scaling */}
                  <div className="w-full h-[190px] rounded-[16px] overflow-hidden relative my-5 border border-[#0a211f]/10 bg-[#0a211f]/5">
                    <img loading="lazy" decoding="async"
                      src={service.image}
                      alt={`${service.label} development services in Greater Noida — Marketing Potter`} title={`${service.label} development services`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Text Details */}
                  <div className="space-y-2 text-left z-10">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-[#0a211f] group-hover:text-[#184d43] transition-colors leading-tight">
                        {service.label}
                      </h3>
                      {isSelected && (
                        <FiCheckCircle className="w-4 h-4 text-[#184d43] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#0a211f]/75 font-medium leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Footer Action Bar */}
                  <div className="pt-4 mt-4 border-t border-[#0a211f]/10 flex items-center justify-between text-xs font-mono font-bold text-[#0a211f]">
                    <span>Explore Module</span>
                    <div className="w-7 h-7 rounded-full bg-[#0a211f]/5 group-hover:bg-[#d8ff85] group-hover:text-[#0a211f] flex items-center justify-center transition-colors">
                      <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM DYNAMIC ACTION CTA */}
        <div className="flex flex-col items-center justify-center gap-3 pt-2 text-center px-4">
          <div className="relative inline-block">
            <Link
              href={selectedService.href}
              className="normal-button font-bold text-xs sm:text-sm py-4 px-8 inline-flex items-center gap-3 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              <span>Explore {selectedService.title}</span>
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-xs font-mono font-medium text-[#0a211f]/60">
            Select a software service to see what it covers
          </p>
        </div>

      </div>
    </section>
  );
}