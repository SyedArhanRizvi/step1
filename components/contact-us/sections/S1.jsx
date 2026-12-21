"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import {
  FiPhoneCall,
  FiMail,
  FiMessageSquare,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
  FiCheckCircle,
  FiClock,
  FiLinkedin,
  FiInstagram,
  FiStar,
} from "react-icons/fi";

const SERVICES_OPTIONS = [
  "Website Development",
  "Mobile Development",
  "AI Solutions",
  "Digital Marketing",
  "Custom Software",
  "Creative Services",
  "Other",
];

const DIRECT_CONTACT = [
  { name: "WhatsApp", url: "https://wa.me/917668362967", icon: FiMessageSquare },
  { name: "Call Us", url: "tel:+917668362967", icon: FiPhoneCall },
  {
    name: "Email Us",
    url: "mailto:contact.marketingpotter@gmail.com",
    icon: FiMail,
  },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/the-marketing-potter", icon: FiLinkedin },
  { name: "Instagram", url: "https://www.instagram.com/marketingpotter/", icon: FiInstagram },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: SERVICES_OPTIONS[0],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitEnquiry({ source: "contact-page", ...formData });
      setSubmitted(true);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <section className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#0a211f]/10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1400px]">
        
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16 lg:mb-24">
          
          {/* LEFT: WELCOME TEXT */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] opacity-60">
                GET IN TOUCH
              </span>
              <div className="h-[1px] w-12 bg-[#0a211f]/20" />
            </div>

            <h1 className="text-[2.8rem] sm:text-[4rem] lg:text-[4.8rem] leading-[1.02] tracking-[-0.03em] font-medium text-[#0a211f] mb-6">
              Let's build something{" "}
              <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
                impossible to ignore.
              </em>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl font-normal leading-relaxed opacity-80 max-w-2xl">
              Whether you are looking to launch a high-converting web platform, scale your brand via performance marketing, or integrate custom AI systems, we're ready to engineer your growth.
            </p>
          </div>

          {/* RIGHT: HERO CONTACT SHOWCASE WITH GLASS OVERLAY */}
          <div className="lg:col-span-5 w-full">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[#0a211f]/15 shadow-2xl group">
              <img
                src="https://plus.unsplash.com/premium_photo-1682309572625-791e25352998?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvbnRhY3QlMjB1c3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Contact Marketing Potter Team"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a211f]/90 via-[#0a211f]/20 to-transparent" />

              <div className="absolute top-6 right-6 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-[#d8ff85]">
                <FiStar className="w-5 h-5" />
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0a211f]/85 backdrop-blur-md border border-white/10 text-white flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#d8ff85] text-[#0a211f]">
                    <FiClock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#d8ff85] font-bold block">
                      QUICK RESPONSE
                    </span>
                    <span className="text-xs font-semibold">
                      We usually reply within one business day
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#d8ff85]">
                  DELHI NCR
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* QUICK ACTION BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 lg:mb-24">
          <a
            href="tel:+917668362967"
            className="flex items-center justify-between p-6 rounded-2xl bg-white border border-[#0a211f]/10 shadow-sm hover:border-[#e3a92b] hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#0a211f] text-[#d8ff85]">
                <FiPhoneCall className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider opacity-60 font-bold block">
                  CALL NOW
                </span>
                <span className="text-sm font-bold text-[#0a211f]">
                  +91 76683 62967
                </span>
              </div>
            </div>
            <FiArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e3a92b]" />
          </a>

          <a
            href="https://wa.me/917668362967"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-6 rounded-2xl bg-white border border-[#0a211f]/10 shadow-sm hover:border-[#e3a92b] hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#0a211f] text-[#d8ff85]">
                <FiMessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider opacity-60 font-bold block">
                  WHATSAPP NOW
                </span>
                <span className="text-sm font-bold text-[#0a211f]">
                  Chat on WhatsApp
                </span>
              </div>
            </div>
            <FiArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e3a92b]" />
          </a>

          <a
            href="mailto:contact.marketingpotter@gmail.com"
            className="flex items-center justify-between p-6 rounded-2xl bg-white border border-[#0a211f]/10 shadow-sm hover:border-[#e3a92b] hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#0a211f] text-[#d8ff85]">
                <FiMail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider opacity-60 font-bold block">
                  EMAIL NOW
                </span>
                <span className="text-sm font-bold text-[#0a211f] truncate max-w-[150px] sm:max-w-none">
                  contact.marketingpotter@gmail.com
                </span>
              </div>
            </div>
            <FiArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e3a92b]" />
          </a>
        </div>

        {/* MAIN CONTACT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* FORM CONTAINER WITH BORDER-B ONLY INPUTS */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-[#0a211f]/15 shadow-xl">
            {submitted ? (
              <div className="py-16 flex flex-col items-center text-center">
                <div className="p-4 rounded-full bg-[#0a211f] text-[#d8ff85] mb-4">
                  <FiCheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#0a211f] mb-2">
                  Proposal Request Received
                </h3>
                <p className="text-sm opacity-75 max-w-md mb-6">
                  Thank you for reaching out. We will review your requirements and get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="highlight-button-styling px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0a211f] mb-1">
                    Send Us a Message
                  </h3>
                  <p className="text-xs sm:text-sm opacity-60 font-mono uppercase tracking-wider">
                    Fill out the parameters below to initiate a consultation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* FULL NAME */}
                  <div className="relative flex flex-col gap-1 group">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Arhan Rizvi"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full py-3 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors placeholder:text-[#0a211f]/30"
                    />
                  </div>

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
                      className="w-full py-3 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors placeholder:text-[#0a211f]/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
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
                      className="w-full py-3 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors placeholder:text-[#0a211f]/30"
                    />
                  </div>

                  {/* SELECT SERVICE */}
                  <div className="relative flex flex-col gap-1 group">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                      Select Service <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full py-3 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors text-[#0a211f] cursor-pointer"
                    >
                      {SERVICES_OPTIONS.map((service, idx) => (
                        <option key={idx} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* OPTIONAL MESSAGE */}
                <div className="relative flex flex-col gap-1 group">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                      Project Details
                    </label>
                    <span className="text-[11px] font-mono opacity-40 uppercase">
                      Optional
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Describe your tech stack preferences, target goals, or timelines..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full py-3 bg-transparent border-b-2 border-[#0a211f]/20 text-sm font-medium focus:outline-none focus:border-[#0a211f] transition-colors resize-none placeholder:text-[#0a211f]/30"
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="highlight-button-styling w-full py-4 text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 mt-4 transition-transform active:scale-[0.99]"
                >
                  <span>Submit Request</span>
                  <FiSend className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* RIGHT SIDE DETAILS & SOCIAL CHANNELS */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
            
            {/* AGENCY LOCATION CARD */}
            <div className="p-8 rounded-3xl bg-[#0a211f] text-white flex flex-col justify-between min-h-[280px] shadow-xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-[#d8ff85] text-xs font-mono font-bold uppercase tracking-widest mb-4">
                  <FiMapPin className="w-4 h-4" />
                  <span>Based in</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Greater Noida, Delhi NCR
                </h3>
                <p className="text-sm opacity-80 leading-relaxed max-w-sm">
                  Serving businesses across Noida, Greater Noida, Delhi NCR, and India. Meetings are held online or by appointment.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 relative z-10 flex items-center justify-between text-xs font-mono opacity-60 uppercase tracking-widest">
                <span>MON - SAT: 10:00 - 19:00 IST</span>
                <span>NCR REGION</span>
              </div>
            </div>

            {/* SOCIAL MEDIA HANDLES GRID */}
            <div className="p-8 rounded-3xl border border-[#0a211f]/15 bg-white/60 backdrop-blur-md">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] opacity-60 block mb-6">
                CONTACT US DIRECTLY
              </span>

              <div className="grid grid-cols-2 gap-4">
                {DIRECT_CONTACT.map((handle, idx) => {
                  const IconComponent = handle.icon;
                  return (
                    <a
                      key={idx}
                      href={handle.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 rounded-2xl border border-[#0a211f]/10 bg-white hover:bg-[#0a211f] hover:text-white transition-all duration-300 group shadow-sm"
                    >
                      <IconComponent className="w-5 h-5 text-[#0a211f] group-hover:text-[#d8ff85] transition-colors" />
                      <span className="text-xs font-bold font-mono uppercase tracking-wider">
                        {handle.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}