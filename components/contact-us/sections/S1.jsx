"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState } from "react";
import Link from "next/link";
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
  FiSearch,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";

const SERVICES_OPTIONS = [
  "SEO Services",
  "Google Ads",
  "Meta Ads (Facebook & Instagram)",
  "Lead Generation",
  "Website Development",
  "Landing Page",
  "Social Media Marketing",
  "Other",
];

const DIRECT_CONTACT = [
  { name: "WhatsApp", url: "https://wa.me/917668362967", icon: FiMessageSquare },
  { name: "Call Us", url: "tel:+917668362967", icon: FiPhoneCall },
  { name: "Email Us", url: "mailto:contact.marketingpotter@gmail.com", icon: FiMail },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/the-marketing-potter", icon: FiLinkedin },
  { name: "Instagram", url: "https://www.instagram.com/marketingpotter/", icon: FiInstagram },
];

const NEXT_STEPS = [
  {
    icon: FiMessageSquare,
    title: "1. Tell us about your business",
    description:
      "Call, WhatsApp or send the form below. Tell us what you sell, where your customers are, and how many enquiries you need.",
  },
  {
    icon: FiSearch,
    title: "2. Free review of your online presence",
    description:
      "We review your Google visibility, website, ads and WhatsApp follow-up, then explain in plain language what is working and what is not.",
  },
  {
    icon: FiTrendingUp,
    title: "3. A clear plan with honest pricing",
    description:
      "You get a written scope for SEO, Google Ads or Meta Ads with tracking set up around calls and enquiries — no inflated claims, no pressure to sign.",
  },
];

const FAQS = [
  {
    question: "How quickly will Marketing Potter reply?",
    answer:
      "We usually reply within one business day, Monday to Saturday, 10:00–19:00 IST. WhatsApp is the fastest way to reach us.",
  },
  {
    question: "Do I need a website before running Google Ads or Meta Ads?",
    answer:
      "Not always. Many local businesses start with a focused landing page or WhatsApp lead campaign, then build a full website once enquiries start coming in. We will recommend the smallest setup that can generate enquiries for your business.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We are based in Greater Noida, Delhi NCR, and work with businesses across Noida, Greater Noida, Ghaziabad, Delhi and India. Meetings are held online or by appointment.",
  },
  {
    question: "What should I share in my first message?",
    answer:
      "Your business name, city, what you sell, your current website or Instagram page if you have one, and roughly how many enquiries you want each month. That is enough for a useful first reply.",
  },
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
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await submitEnquiry({ source: "contact-page", ...formData });
      setSubmitted(true);
    } catch {
      setError(ENQUIRY_ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl border border-[#011120]/20 bg-white px-4 py-3 text-base text-[#011120] placeholder:text-[#495464]/60 focus:outline-none focus:border-[#ad459e] focus:ring-2 focus:ring-[#ad459e]/20 transition";
  const labelClass =
    "text-xs font-mono font-bold uppercase tracking-wider text-[#495464]";

  return (
    <main className="relative w-full overflow-x-clip background-color2 font-inter-tight theme-text-dark">
      {/* HERO */}
      <section className="px-4 pt-12 pb-10 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20 lg:pb-16">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <p className="mb-4 flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted">
              Contact Marketing Potter
              <span className="h-px w-10 bg-[#ad459e]/40" aria-hidden="true" />
            </p>
            <h1 className="mp-h1 font-semibold">
              Let&apos;s get your business{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                more enquiries.
              </em>
            </h1>
            <p className="mp-body mt-5 max-w-xl theme-text-muted">
              Marketing Potter is a digital marketing agency in Greater Noida,
              Delhi NCR. Tell us about your business and we will help you get
              more calls, WhatsApp chats and form enquiries through SEO
              services, Google Ads, Meta Ads and landing pages that convert.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <a
                href="https://wa.me/917668362967?text=Hi%20Marketing%20Potter%2C%20I%20want%20more%20enquiries%20for%20my%20business."
                target="_blank"
                rel="noreferrer"
                className="theme-gradient-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition"
              >
                <FiMessageSquare className="h-4 w-4 shrink-0" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+917668362967"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#011120]/20 bg-white px-6 py-3.5 text-sm font-semibold theme-text-dark transition hover:border-[#ad459e]"
              >
                <FiPhoneCall className="h-4 w-4 shrink-0 theme-text-primary" />
                +91 76683 62967
              </a>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm theme-text-muted">
              <span className="inline-flex items-center gap-2">
                <FiClock className="h-4 w-4 shrink-0 theme-text-primary" /> Mon–Sat, 10:00–19:00 IST
              </span>
              <span className="inline-flex items-center gap-2">
                <FiMapPin className="h-4 w-4 shrink-0 theme-text-primary" /> Greater Noida, Delhi NCR
              </span>
            </p>
          </div>

          <figure className="relative min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border theme-border-accent shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/contact-us/contact-hero.svg"
                alt="Marketing Potter shaping digital growth for a local business — pottery craft with call, WhatsApp, search and enquiry growth icons"
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs theme-text-muted sm:text-sm">
              Shaped by hand, grown with data — SEO, Google Ads and Meta Ads
              built around real enquiries.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* QUICK CONTACT */}
      <section className="px-4 pb-12 sm:px-8 lg:px-12 lg:pb-16" aria-label="Quick contact options">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Call now", value: "+91 76683 62967", href: "tel:+917668362967", icon: FiPhoneCall },
            { label: "WhatsApp now", value: "Chat on WhatsApp", href: "https://wa.me/917668362967", icon: FiMessageSquare },
            { label: "Email now", value: "contact.marketingpotter@gmail.com", href: "mailto:contact.marketingpotter@gmail.com", icon: FiMail },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border theme-border-accent bg-white p-5 shadow-sm transition hover:border-[#ad459e]/40 hover:shadow-md"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 rounded-xl theme-bg-dark p-3 theme-text-secondary">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-mono font-bold uppercase tracking-wider theme-text-muted">
                    {item.label}
                  </span>
                  <span className="block break-all text-sm font-bold theme-text-dark sm:break-normal">
                    {item.value}
                  </span>
                </span>
              </span>
              <FiArrowUpRight className="h-5 w-5 shrink-0 theme-text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="px-4 pb-12 sm:px-8 lg:px-12 lg:pb-16">
        <div className="mx-auto w-full max-w-[1280px]">
          <h2 className="mp-h2 font-semibold">What happens after you contact us?</h2>
          <p className="mp-body mt-3 max-w-3xl theme-text-muted">
            No sales pressure and no jargon. Whether you need local SEO in
            Greater Noida, a Google Ads campaign for immediate calls, or Meta
            Ads for WhatsApp leads, the first conversation is about your
            customers and the enquiries you need.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <article key={step.title} className="min-w-0 rounded-3xl border theme-border-accent bg-white/80 p-6 shadow-sm">
                <span className="mb-4 inline-flex rounded-2xl theme-bg-dark p-3 theme-text-secondary">
                  <step.icon className="h-5 w-5" />
                </span>
                <h3 className="mp-h3 font-bold theme-text-dark">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed theme-text-muted sm:text-base">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-2 text-sm">
            {[
              ["SEO Services", "/digital-marketing/seo-services"],
              ["Google Ads", "/digital-marketing/google-ads-services"],
              ["Meta Ads", "/digital-marketing/meta-ads-agency"],
              ["Lead Generation", "/digital-marketing/lead-generation"],
              ["Pricing", "/pricing"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-[#011120]/15 bg-white px-4 py-2 font-semibold theme-text-dark transition hover:border-[#ad459e] hover:text-[#ad459e]"
              >
                {label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* FORM + DETAILS */}
      <section className="px-4 pb-14 sm:px-8 lg:px-12 lg:pb-20">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 rounded-3xl border theme-border-accent bg-white p-5 shadow-xl sm:p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <span className="mb-4 inline-flex rounded-full theme-bg-dark p-4 theme-text-secondary">
                  <FiCheckCircle className="h-10 w-10" />
                </span>
                <h2 className="mp-h3 font-bold theme-text-dark">Enquiry received</h2>
                <p className="mx-auto mt-2 max-w-md text-sm theme-text-muted sm:text-base">
                  Thank you for reaching out to Marketing Potter. We will
                  review your requirements and get back to you shortly, usually
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="theme-gradient-btn mt-6 rounded-full px-6 py-3 text-sm font-semibold transition"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <h2 className="mp-h3 font-bold theme-text-dark">Send us a message</h2>
                  <p className="mt-1 text-sm theme-text-muted">
                    Share a few details and we will reply with next steps for
                    your SEO, Google Ads or Meta Ads enquiry.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="contact-name" className={labelClass}>Your name *</label>
                    <input id="contact-name" type="text" required autoComplete="name" placeholder="Your full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
                  </div>
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="contact-phone" className={labelClass}>Phone / WhatsApp *</label>
                    <input id="contact-phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="contact-email" className={labelClass}>Email address</label>
                    <input id="contact-email" type="email" autoComplete="email" inputMode="email" placeholder="you@business.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                  </div>
                  <div className="flex min-w-0 flex-col gap-2">
                    <label htmlFor="contact-service" className={labelClass}>Service needed *</label>
                    <select id="contact-service" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className={`${inputClass} cursor-pointer`}>
                      {SERVICES_OPTIONS.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex min-w-0 flex-col gap-2">
                  <label htmlFor="contact-message" className={labelClass}>Tell us about your business</label>
                  <textarea id="contact-message" rows={4} placeholder="Example: I run a furniture store in Greater Noida and need more WhatsApp enquiries from Google and Instagram ads." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputClass} resize-y`} />
                </div>
                {error ? (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>
                ) : null}
                <button type="submit" disabled={submitting} className="theme-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider transition disabled:cursor-not-allowed disabled:opacity-60">
                  <span>{submitting ? "Sending..." : "Submit enquiry"}</span>
                  <FiSend className="h-4 w-4 shrink-0" />
                </button>
                <p className="text-center text-xs theme-text-muted">
                  Your details are used only to respond to this enquiry. See our{" "}
                  <Link href="/privacy-policy" className="font-semibold theme-text-primary underline">Privacy Policy</Link>.
                </p>
              </form>
            )}
          </div>

          <aside className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl theme-bg-dark theme-hero-radial p-6 theme-text-light shadow-xl sm:p-8">
              <p className="mb-4 flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest theme-text-secondary">
                <FiMapPin className="h-4 w-4 shrink-0" /> Based in
              </p>
              <h2 className="mp-h3 font-bold">Greater Noida, Delhi NCR</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                Serving businesses across Noida, Greater Noida, Ghaziabad,
                Delhi NCR and India. Meetings are held online or by
                appointment — we are a founder-led studio, so you always speak
                directly with the person responsible for your marketing.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs font-mono uppercase tracking-widest theme-text-muted2">
                <span>Mon–Sat · 10:00–19:00 IST</span>
                <span>Delhi NCR</span>
              </div>
            </div>

            <div className="rounded-3xl border theme-border-accent bg-white/70 p-6 sm:p-8">
              <h2 className="mb-5 text-xs font-mono font-bold uppercase tracking-[0.2em] theme-text-muted">
                Contact us directly
              </h2>
              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                {DIRECT_CONTACT.map((handle) => (
                  <a
                    key={handle.name}
                    href={handle.url}
                    target={handle.url.startsWith("http") ? "_blank" : undefined}
                    rel={handle.url.startsWith("http") ? "noreferrer" : undefined}
                    className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#011120]/10 bg-white p-4 theme-text-dark shadow-sm transition hover:bg-[#011120] hover:text-white"
                  >
                    <handle.icon className="h-5 w-5 shrink-0" />
                    <span className="truncate text-xs font-bold font-mono uppercase tracking-wider">{handle.name}</span>
                  </a>
                ))}
              </div>
              <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed theme-text-muted">
                <FiTarget className="mt-0.5 h-4 w-4 shrink-0 theme-text-primary" />
                Prefer email? Write to{" "}
                <a href="mailto:contact.marketingpotter@gmail.com" className="break-all font-semibold theme-text-dark underline hover:text-[#ad459e]">
                  contact.marketingpotter@gmail.com
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto w-full max-w-[1000px]">
          <h2 className="mp-h2 font-semibold">Contact FAQs</h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((faq) => (
              <details key={faq.question} className="rounded-2xl border theme-border-accent bg-white/80 p-5 sm:p-6">
                <summary className="cursor-pointer text-base font-bold theme-text-dark sm:text-lg">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed theme-text-muted sm:text-base">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}