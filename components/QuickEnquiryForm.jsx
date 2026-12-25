"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import { FiSend, FiMessageSquare } from "react-icons/fi";

const EMPTY = { name: "", email: "", phone: "", message: "" };
const FIELD =
  "w-full min-w-0 rounded-xl border border-[#011120]/15 bg-[#F7F9F2] px-3.5 py-2 text-[#011120] placeholder:text-[#495464]/70 outline-none transition focus:border-[#ad459e] focus:ring-2 focus:ring-[#ad459e]/25";

// Keeps digits only and drops a pasted +91 or leading 0.
const cleanPhone = (value) => {
  let digits = value.replace(/\D/g, "");
  if (digits.length >= 12 && digits.startsWith("91")) digits = digits.slice(2);
  return digits.replace(/^0+/, "").slice(0, 10);
};

export default function QuickEnquiryForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const update = (key) => (e) => {
    const value = key === "phone" ? cleanPhone(e.target.value) : e.target.value;
    setFormData((old) => ({ ...old, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await submitEnquiry({ source: "quick-enquiry", ...formData });
      setFormData(EMPTY);
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 4000);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-4 rounded-3xl border border-[#011120]/10 bg-white p-4 xl:p-5">
      <div className="space-y-1">
        <p className="flex items-center gap-2 text-base font-semibold text-[#011120]">
          <FiMessageSquare className="h-4 w-4 text-[#ad459e]" /> Quick enquiry
        </p>
        <p className="text-xs text-[#495464]">
          Have a question or project in mind? Reach out to our team directly.
        </p>
      </div>

      {formSubmitted ? (
        <p role="status" className="rounded-2xl bg-[#011120] p-4 text-center text-xs font-medium text-white">
          Thank you! Your message has been received. We will get back to you shortly.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" name="name" autoComplete="name" aria-label="Your name" placeholder="Your name" required value={formData.name} onChange={update("name")} className={FIELD} />
          <input type="email" name="email" autoComplete="email" aria-label="Email address" placeholder="Email address" required value={formData.email} onChange={update("email")} className={FIELD} />
          <input type="tel" name="phone" inputMode="numeric" autoComplete="tel-national" aria-label="Mobile number" placeholder="Mobile number" required pattern="[6-9][0-9]{9}" title="Enter a 10-digit mobile number" value={formData.phone} onChange={update("phone")} className={FIELD} />
          <textarea name="message" rows={3} aria-label="Your message" placeholder="Your message" required value={formData.message} onChange={update("message")} className={`${FIELD} resize-none`} />
          <button type="submit" disabled={sending} className="theme-gradient-btn flex w-full items-center justify-center gap-2 py-2.5 text-sm transition disabled:opacity-60">
            <FiSend className="h-3.5 w-3.5" /> {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}