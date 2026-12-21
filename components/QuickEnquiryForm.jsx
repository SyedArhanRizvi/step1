"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import { FiSend, FiMessageSquare } from "react-icons/fi";

export default function QuickEnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitEnquiry({ source: "quick-enquiry", ...formData });
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 4000);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-[#0a211f]/10 shadow-sm space-y-4">
      <div className="space-y-1">
        <h3 className="text-base font-bold text-[#0a211f] flex items-center gap-2">
          <FiMessageSquare className="w-4 h-4 text-[#0a211f]" /> Quick Enquiry
        </h3>
        <p className="text-xs text-[#0a211f]/60">
          Have a question or project in mind? Reach out to our team directly.
        </p>
      </div>

      {formSubmitted ? (
        <div className="bg-[#0a211f] text-white p-4 rounded-2xl text-xs text-center font-medium animate-fadeIn">
          ✓ Thank you! Your message has been received. We will get back to you
          shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full bg-[#f9f9f6] border border-[#0a211f]/15 rounded-xl px-3.5 py-2 text-xs text-[#0a211f] placeholder:text-[#0a211f]/40 outline-none focus:border-[#0a211f] transition-all"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-[#f9f9f6] border border-[#0a211f]/15 rounded-xl px-3.5 py-2 text-xs text-[#0a211f] placeholder:text-[#0a211f]/40 outline-none focus:border-[#0a211f] transition-all"
            />
          </div>
          <div>
            <textarea
              rows={3}
              placeholder="Your Message..."
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full bg-[#f9f9f6] border border-[#0a211f]/15 rounded-xl px-3.5 py-2 text-xs text-[#0a211f] placeholder:text-[#0a211f]/40 outline-none focus:border-[#0a211f] transition-all resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-[#0a211f] hover:bg-[#0a211f]/90 text-white font-medium py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-sm active:scale-98"
          >
            <FiSend className="w-3.5 h-3.5" /> Send Message
          </button>
        </form>
      )}
    </div>
  );
}