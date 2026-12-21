"use client";

import React from "react";
import Link from "next/link";
import { 
  FiArrowUpRight, 
  FiCheckCircle, 
  FiPhoneCall, 
  FiMail, 
  FiShield, 
  FiCpu, 
  FiLayers, 
  FiClock, 
  FiXCircle,
  FiTerminal
} from "react-icons/fi";

const DEFAULT_PROCESS_STEPS = [
  {
    step: "01",
    title: "Data Audit & Vector Topology Design",
    description: "We index unstructured PDFs, SQL databases, and live API streams into a custom vector topology designed specifically for your precision requirements.",
    icon: FiLayers,
    badge: "Architecture"
  },
  {
    step: "02",
    title: "Hybrid Search & Re-Ranking Engine",
    description: "Combining BM25 keyword precision with dense semantic vectors, capped with Cohere re-ranking models for sub-200ms latency.",
    icon: FiCpu,
    badge: "Engineering"
  },
  {
    step: "03",
    title: "Zero-Hallucination Security Guardrails",
    description: "Strict citation verification loops and prompt boundary constraints ensuring every output maps directly to verified internal sources.",
    icon: FiShield,
    badge: "Security"
  }
];

export default function S3({
  chapterLabel = "OUR METHOD",
  titlePrefix = "Built for",
  titleItalic = "reliability",
  titleSuffix = "not demo-day polish",
  subtitle = "How our engineering team designs, ships, and maintains automation systems that keep running long after the kickoff call ends.",
  comparisonTitle = "Why Teams Switch to Us",
  comparisonRows = [],
  processSteps = DEFAULT_PROCESS_STEPS,
  contactHref = "/contact-us",
  directEmail = "contact.marketingpotter@gmail.com",
  directPhone = "+1 (800) 555-0199",
}) {
  const stepsToRender = processSteps && processSteps.length > 0 ? processSteps : DEFAULT_PROCESS_STEPS;

  return (
    <section className="w-full background-color2 py-24 sm:py-32 px-6 sm:px-12 lg:px-20 font-inter-tight normal-text border-t border-[#0a211f]/10">
      <div className="mx-auto w-full max-w-[1280px] space-y-24">
        
        {/* ========================================================================= */}
        {/* 1. EDITORIAL HEADER */}
        {/* ========================================================================= */}
        <div className="max-w-4xl space-y-6">
          <div className="flex items-center gap-2">
            <FiTerminal className="w-4 h-4 text-[#0a211f]" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase opacity-70">
              {chapterLabel}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.05] text-[#0a211f]">
            {titlePrefix}{" "}
            <em className="font-instrument-serif italic font-normal">
              {titleItalic}
            </em>{" "}
            {titleSuffix}
          </h2>

          <p className="text-lg sm:text-xl opacity-80 leading-relaxed font-light max-w-2xl">
            {subtitle}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 2. MINIMALIST 3-COLUMN PROCESS */}
        {/* ========================================================================= */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-[#0a211f]/15 pb-4">
            <span className="text-xs font-mono font-semibold tracking-widest uppercase opacity-60">
              OUR ENGINEERING PROCESS
            </span>
            <span className="text-xs font-mono opacity-50">
              01 - {String(stepsToRender.length).padStart(2, '0')} STAGES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stepsToRender.map((item, idx) => {
              const IconComp = item.icon || FiLayers;
              return (
                <div 
                  key={idx}
                  className="p-8 rounded-3xl bg-white/40 border border-[#0a211f]/10 backdrop-blur-sm flex flex-col justify-between space-y-8 hover:bg-white/60 transition-all duration-300"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#0a211f] text-white">
                        {item.step || `0${idx + 1}`}
                      </span>
                      {item.badge && (
                        <span className="text-[11px] font-mono tracking-wider uppercase opacity-60">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xl font-medium tracking-tight leading-snug text-[#0a211f]">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs font-mono opacity-60 font-medium">
                          {item.subtitle}
                        </p>
                      )}
                      <p className="text-sm opacity-75 leading-relaxed font-light">
                        {item.description || item.details}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0a211f]/10 flex items-center gap-2 text-xs font-medium opacity-70">
                    <IconComp className="w-4 h-4 text-[#0a211f]" />
                    <span>Production Standard</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. CLEAN COMPARISON MATRIX */}
        {/* ========================================================================= */}
        {comparisonRows && comparisonRows.length > 0 && (
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold tracking-widest uppercase opacity-60">
                THE ADVANTAGE
              </span>
              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#0a211f]">
                {comparisonTitle}
              </h3>
            </div>

            <div className="rounded-3xl border border-[#0a211f]/10 bg-white/30 backdrop-blur-md overflow-hidden">
              <div className="grid grid-cols-12 p-6 border-b border-[#0a211f]/10 text-xs font-mono font-semibold uppercase opacity-60">
                <div className="col-span-4 sm:col-span-4">Capability</div>
                <div className="col-span-4 sm:col-span-4 text-[#0a211f]">Marketing Potter</div>
                <div className="col-span-4 sm:col-span-4 opacity-70">Generic Providers</div>
              </div>

              <div className="divide-y divide-[#0a211f]/10 text-sm">
                {comparisonRows.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-12 p-6 items-center hover:bg-white/40 transition-colors">
                    <div className="col-span-4 font-medium text-[#0a211f]">
                      {row.metric}
                    </div>
                    <div className="col-span-4 font-semibold text-[#0a211f] flex items-center gap-2">
                      <FiCheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{row.us}</span>
                    </div>
                    <div className="col-span-4 opacity-60 flex items-center gap-2">
                      <FiXCircle className="w-4 h-4 text-rose-700 shrink-0" />
                      <span>{row.others}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. 24/7 SUPPORT & DIRECT CONSULTATION BANNER */}
        {/* ========================================================================= */}
        <div className="rounded-3xl bg-[#0a211f] text-white p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>DIRECT FOUNDER ACCESS</span>
            </div>

            <h3 className="text-3xl sm:text-5xl font-light tracking-tight">
              Ready to talk directly with an engineer?
            </h3>

            <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed">
              No sales calls or middle management. Connect straight with our core technical team to review your data infrastructure.
            </p>

            <div className="flex items-center gap-6 pt-2 text-xs text-white/60 font-mono">
              <span className="flex items-center gap-1.5">
                <FiClock className="w-4 h-4 text-emerald-400" /> Reply within one business day
              </span>
              <span>•</span>
              <span>NDA available on request</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full lg:w-auto shrink-0">
            {directPhone && (
              <a
                href={`tel:${directPhone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-[#0a211f] font-semibold text-sm hover:bg-emerald-300 transition-colors shadow-lg"
              >
                <FiPhoneCall className="w-4 h-4" />
                <span>{directPhone}</span>
              </a>
            )}

            {contactHref && (
              <Link
                href={contactHref}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-colors"
              >
                <FiMail className="w-4 h-4" />
                <span>Book Architecture Call</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}