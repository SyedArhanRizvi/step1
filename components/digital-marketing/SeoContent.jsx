import React from "react";
import Link from "next/link";

// Keyword-focused SEO content for the /digital-marketing hub:
// Greater Noida intent, honest positioning, internal links to every
// inner service plus pricing and contact.
const SERVICES = [
  {
    href: "/digital-marketing/seo-services",
    heading: "SEO services in Greater Noida & Delhi NCR",
    text: "Technical, on-page and local SEO plus Google Business Profile optimisation, so customers searching for your service and area find you on Google Search and Maps. SEO compounds: visibility built this month keeps producing calls and WhatsApp enquiries without paying for every click.",
  },
  {
    href: "/digital-marketing/google-ads-services",
    heading: "Google Ads agency in Noida & Greater Noida",
    text: "Search, Shopping, YouTube and Performance Max campaigns targeted at people actively looking for what you sell, with call and enquiry tracking on every campaign. Ad spend is paid directly to Google from your own account.",
  },
  {
    href: "/digital-marketing/meta-ads-agency",
    heading: "Meta Ads agency in Delhi NCR",
    text: "Facebook, Instagram and Click-to-WhatsApp ads with creative testing, qualifying lead forms and retargeting, optimised for genuine enquiries rather than cheap clicks.",
  },
  {
    href: "/digital-marketing/social-media-marketing",
    heading: "Social media marketing in Greater Noida",
    text: "Instagram, Facebook and LinkedIn content planned around your services and customer questions, so buyers who check your profile before calling find a business they can trust.",
  },
  {
    href: "/digital-marketing/lead-generation",
    heading: "Lead generation services in India",
    text: "SEO, Google Ads and Meta Ads combined with conversion-focused landing pages and WhatsApp follow-up, measured by qualified calls and enquiries, not vanity metrics.",
  },
];

export default function SeoContent() {
  return (
    <section className="w-full bg-[#F7F9F2] font-inter-tight text-[#011120] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 border-b border-[#011120]/10">
      <div className="mx-auto w-full max-w-[1100px]">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          Digital marketing agency in Greater Noida, measured in enquiries
        </h2>
        <p className="mt-4 leading-relaxed text-[#011120]/75">
          Most business owners in Greater Noida, Noida and Delhi NCR do not
          need more impressions. They need the phone to ring, WhatsApp chats
          to start and enquiry forms to arrive from people who can actually
          buy. Marketing Potter is a founder-led digital marketing agency in
          Greater Noida serving businesses across India, online and by
          appointment. Strategy, tracking and reporting stay with the
          founder, with specialist freelancers brought in where a project
          needs them, and every account and dataset stays in your name.
        </p>
        <p className="mt-3 leading-relaxed text-[#011120]/75">
          We do not guarantee rankings, lead counts or revenue, because no
          honest agency can. What we commit to is a clear scope, correct
          conversion tracking, and reporting that connects spend to calls,
          WhatsApp chats and enquiries so you can decide what to scale.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div key={service.href}>
              <h3 className="text-lg sm:text-xl font-bold">
                <Link href={service.href} className="underline decoration-2 underline-offset-4">
                  {service.heading}
                </Link>
              </h3>
              <p className="mt-2 leading-relaxed text-[#011120]/75">{service.text}</p>
            </div>
          ))}
          <div>
            <h3 className="text-lg sm:text-xl font-bold">Pricing and getting started</h3>
            <p className="mt-2 leading-relaxed text-[#011120]/75">
              See our{" "}
              <Link href="/pricing" className="font-semibold underline">digital marketing pricing</Link>{" "}
              for current plans, or{" "}
              <Link href="/contact-us" className="font-semibold underline">contact us</Link>{" "}
              for a scope based on your goals. Call or WhatsApp{" "}
              <a href="tel:+917668362967" className="font-semibold underline">+91 76683 62967</a>{" "}
              or email{" "}
              <a href="mailto:contact.marketingpotter@gmail.com" className="font-semibold underline">
                contact.marketingpotter@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
