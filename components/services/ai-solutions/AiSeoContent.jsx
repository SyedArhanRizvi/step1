import React from "react";
import Link from "next/link";

// Visible SEO content + FAQ section for AI Solutions pages.
// `seo` comes from data/ai-seo-content.js — the same object the layouts use
// for metadata and FAQ schema, so visible FAQs and schema always match.
export default function AiSeoContent({ seo, faqHeading }) {
  if (!seo) return null;
  return (
    <section className="w-full theme-bg-light font-inter-tight theme-text-dark py-16 sm:py-24 px-5 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-[1000px]">
        <h2 className="mp-h2 font-semibold">{seo.h1} — what to know first</h2>
        {seo.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="mp-body mt-4 text-[#0a211f]/80">
            {paragraph}
          </p>
        ))}

        {seo.sections.map((section) => (
          <div key={section.h2} className="mt-12">
            <h2 className="mp-h2 font-semibold">{section.h2}</h2>
            <p className="mp-body mt-3 text-[#0a211f]/80">{section.body}</p>
            {section.links?.length ? (
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="mp-body font-medium underline underline-offset-4 hover:theme-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}

        <h2 className="mp-h2 mt-16 font-semibold">
          {faqHeading || `${seo.serviceName} — frequently asked questions`}
        </h2>
        <div className="mt-6 divide-y divide-[#011120]/10 border-y border-[#011120]/10">
          {seo.faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="mp-h3 cursor-pointer list-none font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                {faq.question}
              </summary>
              <p className="mp-body mt-3 text-[#0a211f]/80">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="mp-body mt-10 text-[#0a211f]/80">
          Ready to talk through your workflow?{" "}
          <Link href="/contact-us" className="font-medium underline underline-offset-4">
            Contact Marketing Potter
          </Link>{" "}
          or call/WhatsApp{" "}
          <a href="tel:+917668362967" className="font-medium underline underline-offset-4">
            +91 76683 62967
          </a>
          .
        </p>
      </div>
    </section>
  );
}
