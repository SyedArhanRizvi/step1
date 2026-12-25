"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import {
  FiSend,
  FiCheckCircle,
  FiZap,
  FiShield,
  FiDollarSign,
  FiArrowDown,
  FiStar,
} from "react-icons/fi";

export default function S1() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitEnquiry({ source: "pricing-hero", ...formData });
      setSubmitted(true);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <section className="relative w-full min-h-screen background-color2 normal-text font-inter-tight pb-20 lg:pb-28 pt-18 px-5 sm:px-8 lg:px-12 border-b border-[#0a211f]/10 overflow-hidden flex items-center">
      
      {/* BACKGROUND GRAPHIC ACCENTS */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d8ff85]/30 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#e3a92b]/15 rounded-full blur-[100px] pointer-events-none -z-0" />

      <div className="relative z-10 mx-auto w-full mp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: ATTRACTIVE & CATCHY PRICING HERO CONTENT */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* BADGE */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0a211f] text-white mb-8 shadow-sm">
              <FiZap className="w-4 h-4 text-[#d8ff85]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#d8ff85]">
                TRANSPARENT VALUE & ROI
              </span>
            </div>

            {/* CATCHY MAIN HEADING */}
            <h1 className="text-[2.8rem] sm:text-[4rem] lg:text-[4.8rem] leading-[1.02] tracking-[-0.03em] font-medium text-[#0a211f] mb-6">
              Invest in outcomes, not{" "}
              <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
                inflated hours.
              </em>
            </h1>

            {/* SUBHEADER COPY */}
            <p className="text-base sm:text-lg lg:text-xl font-normal leading-relaxed opacity-85 text-[#0a211f] max-w-xl mb-10">
              No hidden retainers, no vague invoices, and zero long-term lock-ins. Get custom, high-converting growth engineering tailored to your precise budget and goals.
            </p>

            {/* KEY HIGHLIGHTS / PROMISES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-10">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/70 border border-[#0a211f]/10 backdrop-blur-sm">
                <div className="p-2 rounded-xl bg-[#0a211f] text-[#d8ff85]">
                  <FiShield className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]">
                  Clear Written Scope
                </span>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/70 border border-[#0a211f]/10 backdrop-blur-sm">
                <div className="p-2 rounded-xl bg-[#0a211f] text-[#e3a92b]">
                  <FiDollarSign className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]">
                  Zero Surprises Pricing
                </span>
              </div>
            </div>

            {/* SCROLL QUICK LINK */}
            <a
              href="#pricing-tiers"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#0a211f] hover:text-[#e3a92b] transition-colors group"
            >
              <span>Explore Custom Tiers</span>
              <FiArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>

          </div>

          {/* RIGHT SIDE: GRAPHIC SHAPES + QUICK ESTIMATE FORM */}
          <div className="lg:col-span-6 w-full relative">
            
            {/* ABSTRACT GRAPHIC SHAPE BACKGROUND DECORATION */}
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-3xl bg-[#e3a92b]/30 rotate-12 blur-sm -z-0" />
            <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-full bg-[#0a211f]/10 -rotate-6 blur-sm -z-0" />
            <div className="absolute top-1/2 -right-8 w-24 h-24 rounded-full border-4 border-[#d8ff85] opacity-40 -z-0 hidden sm:block" />

            {/* MAIN FORM CONTAINER WITH LUXURY FINISH */}
            <div className="relative z-10 bg-white p-8 sm:p-12 rounded-3xl border border-[#0a211f]/15 shadow-2xl backdrop-blur-xl">
              
              {/* FORM HEADER */}
              <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-[#0a211f]/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/60 mb-1">
                    <FiStar className="w-4 h-4 text-[#e3a92b]" />
                    <span>INSTANT ESTIMATE</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0a211f]">
                    Request a Custom Quote
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0a211f]/5 text-[11px] font-mono font-bold uppercase text-[#0a211f] border border-[#0a211f]/10">
                  24h Turnaround
                </span>
              </div>

              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="p-4 rounded-full bg-[#0a211f] text-[#d8ff85] mb-4">
                    <FiCheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#0a211f] mb-2">
                    Quote Request Received!
                  </h4>
                  <p className="text-sm opacity-75 max-w-sm mb-6 leading-relaxed">
                    Our team is auditing your requirements and will return a custom proposal tailored to your goals.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="highlight-button-styling px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
                  >
                    Request Another Quote
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  {/* FULL NAME */}
                  <div className="relative flex flex-col gap-1 group">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Arhan Sabzwari"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full py-2.5 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors placeholder:text-[#0a211f]/30"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* EMAIL ADDRESS */}
                    <div className="relative flex flex-col gap-1 group">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. arhan@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full py-2.5 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors placeholder:text-[#0a211f]/30"
                      />
                    </div>

                    {/* PHONE NUMBER */}
                    <div className="relative flex flex-col gap-1 group">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 76683 62967"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full py-2.5 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors placeholder:text-[#0a211f]/30"
                      />
                    </div>
                  </div>

                  {/* PROJECT MESSAGE */}
                  <div className="relative flex flex-col gap-1 group">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                        Project Scope / Estimated Budget
                      </label>
                      <span className="text-[11px] font-mono opacity-40 uppercase">
                        Optional
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Tell us what you're building, target launch dates, or target budget..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full py-2.5 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors resize-none placeholder:text-[#0a211f]/30"
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    className="highlight-button-styling w-full py-4 text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 mt-2 transition-transform active:scale-[0.99]"
                  >
                    <span>Get Pricing Breakdown</span>
                    <FiSend className="w-4 h-4" />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}