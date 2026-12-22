import React from "react";
import Link from "next/link";
import { WORK_FAQS } from "@/lib/work-faqs";

// Keyword-focused SEO content + visible FAQs (matches FAQPage schema).
export default function WorkSeoContent() {
  return (
    <section className="w-full background-color2 font-inter-tight text-[#0a211f] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1100px]">
        <h2 className="mp-h2 font-semibold">
          Digital marketing portfolio: SEO, ads and websites for Delhi NCR businesses
        </h2>
        <p className="mp-body mt-4 max-w-3xl text-[#0a211f]/75">
          Marketing Potter is a founder-led digital marketing agency in Greater
          Noida. The projects above show how we combine{" "}
          <Link href="/digital-marketing/seo-services" className="font-semibold underline">local SEO services</Link>,{" "}
          <Link href="/digital-marketing/google-ads-services" className="font-semibold underline">Google Ads</Link>,{" "}
          <Link href="/digital-marketing/meta-ads-agency" className="font-semibold underline">Meta Ads</Link> and{" "}
          <Link href="/website-devlopment/business-website" className="font-semibold underline">business websites</Link>{" "}
          into one enquiry system — so a customer who finds you on Google or
          Instagram can call, WhatsApp or submit a form in seconds, and you can
          see exactly which channel produced that enquiry.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            ["Local SEO & Google Maps", "Google Business Profile, reviews and location pages that help clinics, shops and services appear when nearby customers search “near me” in Greater Noida, Noida and Delhi NCR."],
            ["Paid ads with tracking", "Google Search and Meta click-to-WhatsApp campaigns with call and form tracking on every rupee of ad spend — reported as cost per enquiry, not impressions."],
            ["Websites that convert", "Fast, mobile-first landing pages and websites with click-to-call and WhatsApp above the fold, built by a software engineer who also runs the campaigns."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl border border-[#0a211f]/10 bg-white/80 p-6">
              <h3 className="mp-h3 font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-[#0a211f]/75">{text}</p>
            </div>
          ))}
        </div>

        <h2 className="mp-h2 mt-16 font-semibold">Our work — frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {WORK_FAQS.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-[#0a211f]/10 bg-white/80 p-5 sm:p-6">
              <summary className="cursor-pointer text-base font-bold sm:text-lg">
                <h3 className="inline">{faq.question}</h3>
              </summary>
              <p className="mt-3 leading-relaxed text-[#0a211f]/75">{faq.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-[#0a211f]/75">
          Want this kind of enquiry system for your business?{" "}
          <Link href="/contact-us" className="font-bold underline">Contact Marketing Potter</Link>{" "}
          or WhatsApp <a href="https://wa.me/917668362967" target="_blank" rel="noreferrer" className="font-bold underline">+91 76683 62967</a>.
        </p>
      </div>
    </section>
  );
}
