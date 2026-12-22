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
} from "react-icons/fi";

import { WEBSITE_SERVICES } from "@/lib/enquiry-services";

export default function S6({
  servicesOptions = WEBSITE_SERVICES,
  defaultService = "",
  source = "website-development",
  selectPlaceholder = "Select a service",
  formImage = "/form-section.jpg",
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitEnquiry({ source, ...formData });
      alert("Thank you! Your enquiry has been received. We will get back to you shortly.");
      setFormData({ name: "", email: "", phone: "", service: defaultService, message: "" });
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <section className="w-full background-color2 font-inter-tight theme-text-dark py-14 sm:py-16 lg:min-h-dvh lg:py-12 xl:py-20 lg:flex lg:items-center px-5 sm:px-8 lg:px-12 overflow-x-clip">
      <div className="mx-auto w-full max-w-[1340px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 xl:gap-12 items-center">
          {/* LEFT SIDE: Brand Visuals, Content & Connect CTAs */}
          <div className="lg:col-span-6 flex flex-col space-y-5 lg:space-y-4 xl:space-y-5">
            {/* Small Section Label */}
            <div className="inline-flex items-center gap-2 self-start">
              <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
              <span className="text-xs uppercase tracking-widest font-semibold theme-text-muted">
                Get In Touch
              </span>
            </div>

            {/* Featured Image with height auto & rounded-[14px] */}
            <div className="relative w-full h-auto lg:max-h-52 xl:max-h-60 rounded-[14px] overflow-hidden border theme-border-accent shadow-md">
              <img loading="lazy" decoding="async"
                src={formImage}
                alt="Start your website development project in Greater Noida — get a free enquiry call" title="Website development enquiry — Marketing Potter"
                className="w-full h-auto lg:max-h-52 xl:max-h-60 object-cover block"
              />
            </div>

            {/* Heading & Subtext */}
            <div>
              <h2 className="text-3xl sm:text-5xl lg:text-4xl xl:text-5xl font-light tracking-tight theme-text-dark mb-2 lg:mb-2.5 leading-[1.12]">
                Let&apos;s build something{" "}
                <em className="font-instrument-serif italic font-normal theme-text-primary">
                  extraordinary.
                </em>
              </h2>
              <p className="theme-text-muted text-sm sm:text-base lg:text-sm xl:text-base leading-relaxed font-normal">
                Ready to elevate your digital presence? Reach out directly via our
                social channels or submit your project details to request a
                tailored technical quote.
              </p>
            </div>

            {/* Quick Connects (Primary CTAs) */}
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider theme-text-muted font-semibold block">
                Direct Communication
              </span>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="tel:+917668362967"
                  className="group relative z-10 inline-flex items-center gap-2 bg-white hover:!bg-[var(--color-primary)] border theme-border-accent hover:!border-[var(--color-primary)] px-4 py-2 rounded-[14px] text-xs sm:text-sm font-medium text-[#111827] hover:!text-white transition-colors duration-200 shadow-xs cursor-pointer"
                >
                  <FiPhone className="h-4 w-4 text-[var(--color-primary)] group-hover:!text-white transition-colors duration-200" />
                  <span>Call Now</span>
                </a>

                <a
                  href="https://wa.me/917668362967"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative z-10 inline-flex items-center gap-2 bg-white hover:!bg-emerald-600 border theme-border-accent hover:!border-emerald-600 px-4 py-2 rounded-[14px] text-xs sm:text-sm font-medium text-[#111827] hover:!text-white transition-colors duration-200 shadow-xs cursor-pointer"
                >
                  <FiMessageSquare className="h-4 w-4 text-emerald-600 group-hover:!text-white transition-colors duration-200" />
                  <span>WhatsApp Now</span>
                </a>

                <a
                  href="https://chat.whatsapp.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative z-10 inline-flex items-center gap-2 bg-white hover:!bg-emerald-600 border theme-border-accent hover:!border-emerald-600 px-4 py-2 rounded-[14px] text-xs sm:text-sm font-medium text-[#111827] hover:!text-white transition-colors duration-200 shadow-xs cursor-pointer"
                >
                  <FiUsers className="h-4 w-4 text-emerald-600 group-hover:!text-white transition-colors duration-200" />
                  <span>Join Community</span>
                </a>
              </div>
            </div>

            {/* Social Connects */}
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider theme-text-muted font-semibold block">
                Contact Directly
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "WhatsApp", icon: FiMessageSquare, href: "https://wa.me/917668362967" },
                  { name: "Call Us", icon: FiPhone, href: "tel:+917668362967" },
                  { name: "Email Us", icon: FiSend, href: "mailto:contact.marketingpotter@gmail.com" },
                  { name: "LinkedIn", icon: FiLinkedin, href: "https://www.linkedin.com/in/the-marketing-potter" },
                  { name: "Instagram", icon: FiInstagram, href: "https://www.instagram.com/marketingpotter/" },
                  { name: "Facebook", icon: FiFacebook, href: "https://www.facebook.com/marketingpotter.in" },
                ].map((social) => {
                  const SocialIcon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="group relative z-10 inline-flex items-center gap-1.5 bg-white/90 hover:!bg-[var(--color-primary)] border theme-border-accent hover:!border-[var(--color-primary)] px-3 py-1.5 rounded-[14px] text-xs font-medium text-[#374151] hover:!text-white transition-colors duration-200 cursor-pointer"
                    >
                      <SocialIcon className="h-3.5 w-3.5 text-[#374151] group-hover:!text-white transition-colors duration-200" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Form with rounded-[14px] */}
          <div className="lg:col-span-6 theme-bg-light p-6 sm:p-8 lg:p-7 xl:p-9 rounded-[14px] border theme-border-accent shadow-lg">
            <div className="mb-5 lg:mb-4 xl:mb-6">
              <h3 className="text-2xl sm:text-3xl lg:text-2xl xl:text-3xl font-light theme-text-dark tracking-tight mb-1">
                Project Inquiry
              </h3>
              <p className="theme-text-muted text-xs sm:text-sm font-normal">
                Fill out the form below and our lead technical architect will get
                back to you shortly.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 lg:space-y-3 xl:space-y-4"
            >
              {/* Name & Email Row on sm+ to save vertical height on lg */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-4">
                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="name"
                    className="text-xs uppercase tracking-wider theme-text-muted font-semibold"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-[var(--color-primary)] focus:border-[var(--color-primary)]/80 py-1.5 lg:py-1 text-sm sm:text-base theme-text-dark outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="email"
                    className="text-xs uppercase tracking-wider theme-text-muted font-semibold"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-[var(--color-primary)] focus:border-[var(--color-primary)]/80 py-1.5 lg:py-1 text-sm sm:text-base theme-text-dark outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Phone & Service Row on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-4">
                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="phone"
                    className="text-xs uppercase tracking-wider theme-text-muted font-semibold"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-[var(--color-primary)] focus:border-[var(--color-primary)]/80 py-1.5 lg:py-1 text-sm sm:text-base theme-text-dark outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="service"
                    className="text-xs uppercase tracking-wider theme-text-muted font-semibold"
                  >
                    Select Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b-2 border-[var(--color-primary)] focus:border-[var(--color-primary)]/80 py-1.5 lg:py-1 text-sm sm:text-base theme-text-dark outline-none transition-colors cursor-pointer [&>option]:bg-white [&>option]:text-[#111827]"
                  >
                    <option value="" disabled>
                      {selectPlaceholder}
                    </option>
                    {servicesOptions.map((opt, index) => (
                      <option key={index} value={opt}>
                        {opt}
                      </option>
                    ))}
                    <option value="Other">Other Custom Requirement</option>
                  </select>
                </div>
              </div>

              {/* Message Field */}
              <div className="flex flex-col space-y-1">
                <label
                  htmlFor="message"
                  className="text-xs uppercase tracking-wider theme-text-muted font-semibold"
                >
                  Project Details / Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={2}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b-2 border-[var(--color-primary)] focus:border-[var(--color-primary)]/80 py-1.5 lg:py-1 text-sm sm:text-base theme-text-dark outline-none resize-none transition-colors"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full cursor-pointer inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:opacity-90 text-white font-semibold py-3 lg:py-2.5 px-6 rounded-[14px] transition-opacity duration-200 group mt-2 text-sm sm:text-base tracking-wide shadow-md"
              >
                <span>Submit Inquiry</span>
                <FiArrowUpRight className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}