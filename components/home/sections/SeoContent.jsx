import React from "react";
import Link from "next/link";
import { HOME_FAQS } from "@/lib/home-faqs";

// Keyword-focused SEO content + visible FAQs (matches FAQPage schema).
export default function SeoContent() {
  return (
    <section className="w-full background-color2 font-inter-tight text-[#0a211f] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src="/logo/marketing-potter.jpg"
            alt="Marketing Potter — Digital Tech Agency in Greater Noida, Delhi NCR" title="Marketing Potter — Digital Tech Agency"
            width={640}
            height={240}
            className="w-full max-w-[320px] rounded-2xl object-cover"
          />
          <div>
            <h2 className="mp-h2 font-semibold">
              How businesses in Greater Noida actually find a digital marketing agency
            </h2>
            <p className="mp-body mt-3 text-[#0a211f]/75">
              Most owners start the same way: a Google search for a service plus
              their city — “SEO agency in Greater Noida”, “Google Ads agency near
              me”, “Meta Ads agency in Delhi NCR” — then a shortlist, a few calls,
              and one deciding question: <strong>who will bring me enquiries I can
              count?</strong> That is exactly how Marketing Potter is built.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mp-h3 font-bold">SEO services in Greater Noida &amp; Delhi NCR</h3>
            <p className="mt-3 leading-relaxed text-[#0a211f]/75">
              Our <Link href="/digital-marketing/seo-services" className="font-semibold underline">SEO services</Link> help
              your business rank on Google Search and Google Maps for the searches
              your customers actually type — your service, your area, and “near me”.
              Technical SEO, local SEO, Google Business Profile optimisation and
              content that answers real buyer questions build free, compounding
              enquiries month after month.
            </p>
            <h3 className="mp-h3 mt-8 font-bold">Google Ads agency for calls &amp; enquiries</h3>
            <p className="mt-3 leading-relaxed text-[#0a211f]/75">
              Need customers now, not in six months? Our{" "}
              <Link href="/digital-marketing/google-ads-services" className="font-semibold underline">Google Ads management</Link>{" "}
              targets high-intent searches in Greater Noida, Noida and Delhi NCR
              with call and WhatsApp tracking on every campaign, so you know your
              exact cost per enquiry.
            </p>
          </div>
          <div>
            <h3 className="mp-h3 font-bold">Meta Ads agency for WhatsApp leads</h3>
            <p className="mt-3 leading-relaxed text-[#0a211f]/75">
              Facebook and Instagram ads work when the offer is clear and follow-up
              is instant. Our <Link href="/digital-marketing/meta-ads-agency" className="font-semibold underline">Meta Ads services</Link>{" "}
              combine scroll-stopping creative, precise local targeting and
              click-to-WhatsApp campaigns for clinics, coaching, real estate,
              furniture, restaurants and local services.
            </p>
            <h3 className="mp-h3 mt-8 font-bold">Landing pages &amp; websites that convert</h3>
            <p className="mt-3 leading-relaxed text-[#0a211f]/75">
              Ads cannot fix a weak website. We build fast, mobile-first{" "}
              <Link href="/website-devlopment/landing-pages" className="font-semibold underline">landing pages</Link> and{" "}
              <Link href="/website-devlopment/business-website" className="font-semibold underline">business websites</Link>{" "}
              with click-to-call, WhatsApp and enquiry forms above the fold — then
              connect every enquiry to tracking you can verify. See{" "}
              <Link href="/pricing" className="font-semibold underline">transparent pricing</Link> and our{" "}
              <Link href="/digital-marketing/lead-generation" className="font-semibold underline">lead generation</Link> approach.
            </p>
          </div>
        </div>

        <h2 className="mp-h2 mt-16 font-semibold">
          Digital marketing agency FAQs — Greater Noida, Noida &amp; Delhi NCR
        </h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-[#0a211f]/10 bg-white/80 p-5 sm:p-6">
              <summary className="cursor-pointer text-base font-bold sm:text-lg">
                <h3 className="inline">{faq.question}</h3>
              </summary>
              <p className="mt-3 leading-relaxed text-[#0a211f]/75">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-[#0a211f]/75">
          Ready to talk? Call or WhatsApp{" "}
          <a href="https://wa.me/917668362967" target="_blank" rel="noreferrer" className="font-bold underline">+91 76683 62967</a>,
          email <a href="mailto:contact.marketingpotter@gmail.com" className="font-bold underline">contact.marketingpotter@gmail.com</a>,
          or <Link href="/contact-us" className="font-bold underline">send an enquiry</Link> — we usually reply within one business day.
        </p>
      </div>
    </section>
  );
}
