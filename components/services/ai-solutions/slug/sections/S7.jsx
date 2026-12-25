"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import { 
  FiPhone, 
  FiMessageSquare, 
  FiUsers, 
  FiInstagram, 
  FiFacebook, 
  FiSend, 
  FiLinkedin, 
  FiTwitter,
  FiArrowUpRight,
  FiZap
} from "react-icons/fi";

const DEFAULT_SERVICES = [
  "AI Integration & RAG Pipelines",
  "Enterprise Web Applications",
  "Luxury Web & Motion Design",
  "Custom SaaS Architecture",
  "E-Commerce Engine",
  "Mobile App Development"
];

export default function S7({
  servicesOptions = DEFAULT_SERVICES,
  formImage = "/form-section.jpg"
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: servicesOptions[0] || "",
    aiPromptHint: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectService = (service) => {
    setFormData({ ...formData, service });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitEnquiry({
        source: "ai-solutions-detail",
        ...formData,
        extra: formData.aiPromptHint || "",
      });
      alert("Thank you! Your enquiry has been received. We will get back to you shortly.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: servicesOptions[0] || "",
        aiPromptHint: "",
        message: "",
      });
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <section className="w-full background-color2 font-inter-tight text-[#091e1c] py-20 sm:py-28 lg:py-36 px-4 sm:px-10 lg:px-20 overflow-hidden">
      <div className="w-full max-w-none space-y-16">
        
        {/* Full Width Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#091e1c]/15 pb-10">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#091e1c]/50 block">
              [ 03 // ARCHITECT INITIATION ]
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#091e1c] leading-none">
              Let&apos;s build something{" "}
              <em className="font-instrument-serif italic font-normal text-[#091e1c]">
                extraordinary.
              </em>
            </h2>
          </div>
          <p className="text-xs font-mono text-[#091e1c]/60 uppercase tracking-widest max-w-xs shrink-0">
            [ DIRECT ARCHITECT ACCESS // NO SALES MIDDLEMEN ]
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Direct Access Details & Meta */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-8">
              <p className="text-[#091e1c]/80 text-lg lg:text-xl leading-relaxed font-light">
                Bypass standard sales channels. Gain direct access to lead software architects, system designers, and creative directors.
              </p>

              {/* Minimal Image Banner */}
              <div className="relative w-full h-64 sm:h-80 overflow-hidden rounded-2xl border border-[#091e1c]/15 group">
                <img loading="lazy" decoding="async"
                  src={formImage}
                  alt="Discuss your AI automation project with Marketing Potter in Greater Noida" title="AI project enquiry - Marketing Potter"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091e1c]/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-lg bg-white/90 backdrop-blur-md border border-[#091e1c]/10 text-xs font-mono text-[#091e1c] flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#091e1c] animate-pulse" />
                    RESPONSE TIME
                  </span>
                  <span className="font-bold text-[#091e1c]">&lt; 2 HOURS</span>
                </div>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4 pt-6 border-t border-[#091e1c]/15">
              <span className="text-xs font-mono uppercase tracking-widest text-[#091e1c]/40 font-semibold block">
                DIRECT CHANNELS
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+917668362967"
                  className="inline-flex items-center gap-2 border border-[#091e1c]/20 hover:bg-[#091e1c] hover:text-white px-5 py-3 rounded-full text-xs font-mono font-medium transition-all"
                >
                  <FiPhone className="h-3.5 w-3.5" />
                  <span>Call Direct</span>
                </a>
                <a
                  href="https://wa.me/917668362967"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#091e1c]/20 hover:bg-[#091e1c] hover:text-white px-5 py-3 rounded-full text-xs font-mono font-medium transition-all"
                >
                  <FiMessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp Architect</span>
                </a>
                <a
                  href="https://chat.whatsapp.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#091e1c]/20 hover:bg-[#091e1c] hover:text-white px-5 py-3 rounded-full text-xs font-mono font-medium transition-all"
                >
                  <FiUsers className="h-3.5 w-3.5" />
                  <span>Dev Community</span>
                </a>
              </div>
            </div>

            {/* Social Connectivity */}
            <div className="space-y-4 pt-6 border-t border-[#091e1c]/15">
              <span className="text-xs font-mono uppercase tracking-widest text-[#091e1c]/40 font-semibold block">
                CONNECTIVITY
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "WhatsApp", icon: FiMessageSquare, href: "https://wa.me/917668362967" },
                  { name: "Call Us", icon: FiPhone, href: "tel:+917668362967" },
                  { name: "Email Us", icon: FiSend, href: "mailto:contact.marketingpotter@gmail.com" },
                  { name: "LinkedIn", icon: FiLinkedin, href: "https://www.linkedin.com/in/the-marketing-potter" },
                  { name: "Instagram", icon: FiInstagram, href: "https://www.instagram.com/marketingpotter/" },
                  { name: "Facebook", icon: FiFacebook, href: "https://www.facebook.com/marketingpotter.in" },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#091e1c]/70 hover:text-[#091e1c] px-3 py-1.5 border border-[#091e1c]/10 rounded-full hover:border-[#091e1c]/30 transition-all"
                  >
                    <s.icon className="h-3 w-3" />
                    <span>{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Full Width Editorial Form Panel */}
          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#091e1c]/15 pt-10 lg:pt-0 lg:pl-16 space-y-10">
            <div className="flex items-center justify-between border-b border-[#091e1c]/15 pb-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-light text-[#091e1c] tracking-tight">
                  Technical Scope
                </h3>
                <p className="text-[#091e1c]/50 text-xs font-mono mt-1">
                  CONFIGURE REQUIREMENTS &amp; AI BRIEF ASSISTANT
                </p>
              </div>
              <div className="p-3 rounded-full border border-[#091e1c]/20 text-[#091e1c]">
                <FiZap className="w-5 h-5" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              
              {/* Service Selection */}
              <div className="space-y-4">
                <label className="text-xs uppercase font-mono font-semibold text-[#091e1c]/50 block">
                  01 // SELECT SERVICE CAPABILITY *
                </label>
                <div className="flex flex-wrap gap-2">
                  {servicesOptions.map((service, idx) => {
                    const isSelected = formData.service === service;
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => handleSelectService(service)}
                        className={`px-4 py-2.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "bg-[#091e1c] text-white font-medium"
                            : "bg-transparent text-[#091e1c]/70 hover:text-[#091e1c] border border-[#091e1c]/15 hover:border-[#091e1c]/30"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col space-y-2 border-b border-[#091e1c]/15 focus-within:border-[#091e1c] pb-2 transition-colors">
                  <label htmlFor="name" className="text-xs uppercase font-mono tracking-wider text-[#091e1c]/50 font-semibold">
                    02 // Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. Arhan Sabzwari"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent text-base sm:text-lg text-[#091e1c] outline-none placeholder:text-[#091e1c]/30 py-1"
                  />
                </div>

                <div className="flex flex-col space-y-2 border-b border-[#091e1c]/15 focus-within:border-[#091e1c] pb-2 transition-colors">
                  <label htmlFor="email" className="text-xs uppercase font-mono tracking-wider text-[#091e1c]/50 font-semibold">
                    03 // Corporate Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="arhan@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent text-base sm:text-lg text-[#091e1c] outline-none placeholder:text-[#091e1c]/30 py-1"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="flex flex-col space-y-2 border-b border-[#091e1c]/15 focus-within:border-[#091e1c] pb-2 transition-colors">
                <label htmlFor="phone" className="text-xs uppercase font-mono tracking-wider text-[#091e1c]/50 font-semibold">
                  04 // Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent text-base sm:text-lg text-[#091e1c] outline-none placeholder:text-[#091e1c]/30 py-1"
                />
              </div>

              {/* AI Specification Helper */}
              <div className="flex flex-col space-y-2 border-b border-[#091e1c]/15 focus-within:border-[#091e1c] pb-2 transition-colors">
                <label htmlFor="aiPromptHint" className="text-xs uppercase font-mono tracking-wider text-[#091e1c]/50 font-semibold">
                  05 // AI Specification Helper (Optional Reference Link)
                </label>
                <input
                  type="text"
                  id="aiPromptHint"
                  name="aiPromptHint"
                  placeholder="Paste target app, website, or reference URL..."
                  value={formData.aiPromptHint}
                  onChange={handleChange}
                  className="w-full bg-transparent text-sm sm:text-base text-[#091e1c] outline-none placeholder:text-[#091e1c]/30 py-1 font-mono"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col space-y-2 border-b border-[#091e1c]/15 focus-within:border-[#091e1c] pb-2 transition-colors">
                <label htmlFor="message" className="text-xs uppercase font-mono tracking-wider text-[#091e1c]/50 font-semibold">
                  06 // Project Scope &amp; Deliverables *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Describe your technical objectives, stack preferences, or target timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent text-base sm:text-lg text-[#091e1c] outline-none resize-none placeholder:text-[#091e1c]/30 py-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-between bg-[#091e1c] text-white font-mono font-medium py-5 px-8 rounded-full transition-all duration-300 text-xs uppercase tracking-widest hover:bg-[#091e1c]/90 cursor-pointer group"
              >
                <span>Dispatch Technical Inquiry</span>
                <FiArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}