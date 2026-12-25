"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState, useRef } from "react";
import {
  FiMapPin,
  FiArrowDown,
  FiUploadCloud,
  FiCheckCircle,
  FiSearch,
  FiTrendingUp,
  FiSend,
  FiUsers,
  FiAlertCircle,
  FiStar,
  FiBriefcase,
} from "react-icons/fi";

const INTERNSHIPS = [
  {
    id: "seo-intern",
    title: "SEO Executive Intern",
    category: "Search & Technical SEO",
    type: "Unpaid Internship",
    duration: "3 Months",
    location: "Noida / Greater Noida (Hybrid)",
    description:
      "Master on-page optimization, technical site audits, keyword research, and backlink strategies with guidance from experienced SEO and growth specialists.",
    skills: ["Keyword Research", "Google Search Console", "On-Page SEO", "Ahrefs/SEMrush"],
    icon: FiSearch,
  },
  {
    id: "marketing-intern",
    title: "Digital Marketing Intern",
    category: "Performance & Growth",
    type: "Unpaid Internship",
    duration: "3 Months",
    location: "Noida / Greater Noida (Hybrid)",
    description:
      "Assist in running Meta & Google Ad campaigns, copywriting, performance analytics tracking, and conversion funnel optimization.",
    skills: ["Meta Ads", "Content Strategy", "Analytics", "Campaign Optimization"],
    icon: FiTrendingUp,
  },
  {
    id: "lead-collector-intern",
    title: "B2B Lead Collector Intern",
    category: "Outreach & Growth Engine",
    type: "Unpaid Internship",
    duration: "3 Months",
    location: "Remote / Hybrid",
    description:
      "Build high-intent prospect lists across LinkedIn, Cold Email, and WhatsApp outreach pipelines for enterprise agency client acquisition.",
    skills: ["LinkedIn Sales Navigator", "Cold Emailing", "WhatsApp Marketing", "CRM Scraping"],
    icon: FiSend,
  },
  {
    id: "ambassador-intern",
    title: "Company Ambassador Intern",
    category: "Community & Branding",
    type: "Unpaid Internship",
    duration: "3 Months",
    location: "Campus / Remote",
    description:
      "Represent Marketing Potter across colleges, networking summits, and online communities to drive brand awareness and strategic leads.",
    skills: ["Public Relations", "Community Growth", "Event Networking", "Brand Advocacy"],
    icon: FiUsers,
  },
];

export default function S2() {
  const [selectedRole, setSelectedRole] = useState(INTERNSHIPS[0]);
  const [showForm, setShowForm] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleApplyClick = (role) => {
    setSelectedRole(role);
    setShowForm(true);
    setSubmitted(false);

    // Smooth scroll down to the bottom application form
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitEnquiry({
        source: "career-application",
        ...formData,
        service: selectedRole?.title || "",
        extra: resumeFile
          ? `Resume file selected: ${resumeFile.name} (ask candidate to email it)`
          : "No resume file selected",
      });
      setSubmitted(true);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <section id="open-positions" className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#0a211f]/10 overflow-hidden">
      <div className="mx-auto w-full mp-container">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col items-start max-w-3xl mb-16 lg:mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] opacity-60">
              CAREER OPPORTUNITIES
            </span>
            <div className="h-[1px] w-12 bg-[#0a211f]/20" />
          </div>

          <h2 className="text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.04] tracking-[-0.03em] font-medium text-[#0a211f] mb-4">
            Current Internship{" "}
            <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
              Openings
            </em>
          </h2>

          <p className="text-base sm:text-lg opacity-80 max-w-2xl leading-relaxed">
            Accelerate your career with real agency exposure. All roles are structured as 3-month intensive unpaid learning programs with hands-on client projects.
          </p>
        </div>

        {/* INTERNSHIP ROLES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-20 lg:mb-32">
          {INTERNSHIPS.map((role) => {
            const IconComponent = role.icon;
            const isSelected = selectedRole?.id === role.id && showForm;

            return (
              <div
                key={role.id}
                className={`group relative bg-white p-8 sm:p-10 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "border-[#e3a92b] ring-2 ring-[#e3a92b]/30 shadow-xl"
                    : "border-[#0a211f]/15 shadow-sm hover:shadow-xl hover:border-[#e3a92b]"
                }`}
              >
                <div>
                  {/* CARD HEADER */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="p-3.5 rounded-2xl bg-[#0a211f] text-[#d8ff85] group-hover:bg-[#e3a92b] group-hover:text-[#0a211f] transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0a211f]/5 text-[#0a211f]/80 border border-[#0a211f]/10">
                        {role.type}
                      </span>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#e3a92b]/20 text-[#0a211f]">
                        {role.duration}
                      </span>
                    </div>
                  </div>

                  {/* TITLE & CATEGORY */}
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/50 block mb-1">
                    {role.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0a211f] mb-3">
                    {role.title}
                  </h3>
                  
                  <p className="text-sm opacity-80 leading-relaxed mb-6 font-normal">
                    {role.description}
                  </p>

                  {/* SKILLS TAGS */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {role.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium px-3 py-1 rounded-lg bg-[#f7f9f2] text-[#0a211f]/80 border border-[#0a211f]/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CARD FOOTER / ACTION */}
                <div className="pt-6 border-t border-[#0a211f]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono opacity-60">
                    <FiMapPin className="w-3.5 h-3.5" />
                    <span>{role.location}</span>
                  </div>

                  <button
                    onClick={() => handleApplyClick(role)}
                    className="highlight-button-styling px-6 py-3 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                  >
                    <span>Apply Now</span>
                    <FiArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* EMBEDDED BOTTOM APPLICATION FORM (SHOWN ON CLICK & SCROLLED TO) */}
        {showForm && (
          <div
            ref={formRef}
            className="pt-12 scroll-mt-24 transition-all duration-500 animate-fadeIn"
          >
            <div className="bg-white rounded-3xl border border-[#0a211f]/15 shadow-2xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
              
              {/* TOP ACCENT BADGE */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-[#0a211f]/10">
                <div>
                  <div className="flex items-center gap-2 text-[#0a211f] text-xs font-mono font-bold uppercase tracking-widest mb-1">
                    <FiStar className="w-4 h-4 text-[#e3a92b]" />
                    <span>APPLICATION FORM</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0a211f]">
                    Applying for: <span className="text-[#e3a92b] font-instrument-serif italic font-normal">{selectedRole?.title}</span>
                  </h3>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-[#0a211f] text-[#d8ff85] font-mono text-xs font-bold uppercase tracking-wider">
                  3 Months Unpaid Internship
                </div>
              </div>

              {/* UNPAID NOTICE BANNER */}
              <div className="p-4 mb-8 rounded-2xl bg-[#e3a92b]/15 border border-[#e3a92b]/30 flex items-center gap-3 text-xs sm:text-sm text-[#0a211f]">
                <FiAlertCircle className="w-5 h-5 shrink-0 text-[#0a211f]" />
                <span>
                  <strong>Important Notice:</strong> This position is a structured 3-month unpaid learning and skill-building internship program with mentorship from senior leaders.
                </span>
              </div>

              {submitted ? (
                <div className="py-16 flex flex-col items-center text-center">
                  <div className="p-4 rounded-full bg-[#0a211f] text-[#d8ff85] mb-4">
                    <FiCheckCircle className="w-12 h-12" />
                  </div>
                  <h4 className="text-3xl font-bold text-[#0a211f] mb-2">
                    Application Received!
                  </h4>
                  <p className="text-base opacity-75 max-w-md mb-8 leading-relaxed">
                    Thank you for applying for the <strong>{selectedRole?.title}</strong> role. We will review your details and reach out via email. Please also email your resume to contact.marketingpotter@gmail.com.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setShowForm(false);
                    }}
                    className="highlight-button-styling px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {/* FULL NAME */}
                    <div className="relative flex flex-col gap-1 group">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Arhan Sabzwari"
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

                    {/* RESUME UPLOAD */}
                    <div className="relative flex flex-col gap-1 group">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                        Upload Resume (PDF/DOC) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative border-b-2 border-[#0a211f]/20 py-2 flex items-center justify-between">
                        <span className="text-sm font-medium text-[#0a211f]/70 truncate max-w-[200px] sm:max-w-xs">
                          {resumeFile ? resumeFile.name : "Select document..."}
                        </span>
                        <label className="cursor-pointer text-xs font-mono font-bold uppercase text-[#0a211f] bg-[#0a211f]/10 px-3.5 py-1.5 rounded-lg hover:bg-[#0a211f] hover:text-white transition-colors flex items-center gap-2">
                          <FiUploadCloud className="w-4 h-4" />
                          <span>Browse</span>
                          <input
                            type="file"
                            required
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={(e) => setResumeFile(e.target.files[0])}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* OPTIONAL COVER NOTE */}
                  <div className="relative flex flex-col gap-1 group">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider opacity-70 group-focus-within:opacity-100 transition-opacity">
                        Cover Note / Portfolio Links
                      </label>
                      <span className="text-[11px] font-mono opacity-40 uppercase">
                        Optional
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Why do you want to join this 3-month internship program at Marketing Potter?"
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
                    <span>Submit Application for {selectedRole?.title}</span>
                    <FiSend className="w-4 h-4" />
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}