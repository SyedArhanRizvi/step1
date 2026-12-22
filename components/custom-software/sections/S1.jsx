"use client";

import React from "react";
import Link from "next/link";
import {
  FiDatabase,
  FiTrello,
  FiZap,
  FiActivity,
  FiArrowUpRight,
  FiCheckCircle,
  FiCpu,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";

const SOFTWARE_SERVICES = [
  {
    label: "CRM Development",
    subtitle: "Customized customer relationship management tools",
    href: "/custom-software/crm-development",
    icon: FiTrello,
  },
  {
    label: "ERP Development",
    subtitle: "Inventory, purchase, sales and GST billing in one system",
    href: "/custom-software/erp-development",
    icon: FiDatabase,
    badge: "Phased",
  },
  {
    label: "Business Automation",
    subtitle: "Connect systems and eliminate repetitive manual entry",
    href: "/custom-software/business-automation",
    icon: FiZap,
  },
  {
    label: "Dashboard Development",
    subtitle: "Real-time interactive data dashboards & analytics",
    href: "/custom-software/dashboard-development",
    icon: FiActivity,
    badge: "Popular",
  },
];

export default function S1() {
  const marqueeItems = [
    ...SOFTWARE_SERVICES,
    ...SOFTWARE_SERVICES,
    ...SOFTWARE_SERVICES,
  ];

  return (
    <section className="relative w-full min-h-screen  normal-text font-inter-tight overflow-hidden pt-20  pb-12 lg:pb-16 flex flex-col justify-between border-b border-[#0a211f]/10">
      
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-0 right-0 w-[400px] sm:w-[700px] lg:w-[900px] h-[400px] sm:h-[700px] lg:h-[900px] bg-gradient-to-br from-[#d8ff85]/30 via-[#EEE2CA]/40 to-transparent blur-[120px] rounded-full pointer-events-none -z-0 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute top-1/3 left-0 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-[#0a211f]/5 blur-[100px] rounded-full pointer-events-none -z-0 -translate-x-1/2" />

      {/* MAIN HERO CONTAINER */}
      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-16 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT HERO CONTENT */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* TOP PILL LABEL */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full background-color text-white border border-[#0a211f]/20 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#d8ff85] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-widest uppercase text-white/90">
                CUSTOM SOFTWARE ENGINEERING
              </span>
            </div>

            {/* MAIN HEADLINE WITH LIGHT FONT WEIGHT & HIGHLIGHT TEXT */}
            <h1 className="text-4xl xs:text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tight text-[#0a211f] leading-[1.05]">
              Custom Software Development Company in{" "}
              <em className="font-instrument-serif italic font-normal text-[#184d43]">
                Greater Noida
              </em>
            </h1>

            {/* SUBTITLE */}
            <p className="text-base sm:text-lg lg:text-xl text-[#0a211f]/75 font-light leading-relaxed max-w-2xl">
              CRM, ERP, business automation and dashboard development built around your workflows — based in Greater Noida, Delhi NCR, serving businesses across India online or by appointment.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact-us"
                className="highlight-button-styling inline-flex items-center gap-3 font-semibold py-3.5 sm:py-4 px-6 sm:px-8 text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl"
              >
                <span>Get a Scoped Quote</span>
                <FiArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>

              <Link
                href="/custom-software/crm-development"
                className="normal-button inline-flex items-center gap-2 py-3.5 sm:py-4 px-6 sm:px-8 text-xs sm:text-sm font-medium transition-all duration-300 shadow-sm"
              >
                <span>Explore CRM Development</span>
              </Link>
            </div>

            {/* TRUST METRICS */}
            <div className="pt-6 border-t border-[#0a211f]/15 flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono text-[#0a211f]/80">
              <div className="flex items-center gap-2">
                <FiCheckCircle className="text-[#184d43] w-4 h-4" />
                <span>No Per-Seat Licence Fees From Us</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCpu className="text-[#184d43] w-4 h-4" />
                <span>Built in Phases, Scoped in Writing</span>
              </div>
              <div className="flex items-center gap-2">
                <FiShield className="text-[#184d43] w-4 h-4" />
                <span>Role-Based Access & Backups</span>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: IMAGE COMPOSITION WITH MOCKUPS */}
          <div className="lg:col-span-5 relative h-[420px] sm:h-[500px] lg:h-[540px] w-full flex items-center justify-center">
            
            {/* MAIN IMAGE CARD 1: ERP / DASHBOARD SYSTEM */}
            <div className="absolute top-0 right-2 sm:right-6 w-[230px] sm:w-[280px] h-[300px] sm:h-[360px] rounded-t-[100px] rounded-b-[2rem] background-color p-2 shadow-2xl border-4 border-white transform rotate-[5deg] hover:rotate-0 hover:scale-105 transition-all duration-500 z-20 group">
              <div className="w-full h-full rounded-t-[92px] rounded-b-[1.5rem] overflow-hidden relative">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
                  alt="Custom ERP and dashboard software development in Greater Noida for business operations" title="Custom ERP software development in Greater Noida"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-mono font-bold bg-[#d8ff85] text-[#0a211f] px-2 py-0.5 rounded-full uppercase">
                    ERP Core
                  </span>
                  <p className="text-xs font-bold mt-1">Resource Planning</p>
                </div>
              </div>
            </div>

            {/* SECONDARY IMAGE CARD 2: ANALYTICS & CRM */}
            <div className="absolute top-12 left-0 sm:left-4 w-[210px] sm:w-[250px] h-[160px] sm:h-[200px] rounded-[2rem] bg3 p-2 shadow-xl border-4 border-white transform -rotate-[7deg] hover:rotate-0 hover:scale-105 transition-all duration-500 z-30 group">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                  alt="CRM software development in Delhi NCR with sales pipeline and customer analytics" title="CRM development services in Delhi NCR"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-2 left-2 bg-[#0a211f]/90 text-[#d8ff85] text-[9px] font-mono font-bold px-2 py-0.5 rounded-full">
                  Custom CRM
                </div>
              </div>
            </div>

            {/* TERTIARY IMAGE CARD 3: AUTOMATION PIPELINE */}
            <div className="absolute bottom-2 right-4 sm:right-8 w-[220px] sm:w-[270px] h-[180px] sm:h-[210px] rounded-[2rem] bg-white p-2 shadow-xl border-4 border-white transform rotate-[2deg] hover:rotate-0 hover:scale-105 transition-all duration-500 z-10 group">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800"
                  alt="Business automation software in India to reduce manual work and speed up operations" title="Business automation software development"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-xl text-[#0a211f]">
                  <p className="text-[10px] font-mono font-bold uppercase">Automated Workflows</p>
                  <p className="text-[11px] font-medium text-[#0a211f]/70">Less Manual Data Entry</p>
                </div>
              </div>
            </div>

            {/* FLOATING METRIC CHIP */}
            <div className="absolute bottom-16 left-2 sm:left-6 z-40 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#0a211f]/15 shadow-2xl flex items-center gap-2.5 animate-[bounce_5s_easeInOut_infinite]">
              <div className="p-1.5 rounded-lg background-color text-[#d8ff85]">
                <FiTrendingUp className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-mono font-bold text-[#0a211f]">
                  Workflow Automation
                </p>
                <p className="text-xs font-bold text-[#184d43]">Less Manual Work</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* INFINITE MARQUEE SLIDER */}
      <div className="w-full border-y border-[#0a211f]/15 bg-white/40 backdrop-blur-md py-4 overflow-hidden mt-8 lg:mt-12">
        <div className="flex w-max animate-marquee space-x-4">
          {marqueeItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={index}
                href={item.href}
                className="flex items-center gap-3.5 bg-white/80 hover:bg-white border border-[#0a211f]/15 px-5 py-3 rounded-full text-[#0a211f] transition-all shrink-0 group shadow-sm hover:shadow-md"
              >
                <div className="p-2 rounded-full background-color text-white group-hover:bg-[#d8ff85] group-hover:text-[#0a211f] transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#0a211f]">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="text-[9px] font-mono font-bold bg-[#d8ff85] text-[#0a211f] px-1.5 py-0.2 rounded-full uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-[#0a211f]/60 font-mono">
                    {item.subtitle}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* CSS MARQUEE KEYFRAMES */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

    </section>
  );
}