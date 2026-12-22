import React from "react";
import Link from "next/link";

// Visible SEO content + FAQ section for Custom Software pages.
// FAQ text comes from data/custom-software-inner-services-meta.js and must
// match the FAQPage schema built from the same data in the page layouts.
const RELATED_LINKS = [
  { label: "Custom software development", href: "/custom-software" },
  { label: "CRM development services", href: "/custom-software/crm-development" },
  { label: "ERP software development", href: "/custom-software/erp-development" },
  { label: "Business automation services", href: "/custom-software/business-automation" },
  { label: "Dashboard development services", href: "/custom-software/dashboard-development" },
];

export default function SeoFaqSection({ meta }) {
  if (!meta) return null;
  const { seoContent, faqs = [], path } = meta;
  const related = RELATED_LINKS.filter((link) => link.href !== path);

  return (
    <section className="w-full background-color2 normal-text font-inter-tight border-b border-[#0a211f]/10">
      <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-8 lg:px-16 py-16 lg:py-24 space-y-12">
        {seoContent && (
          <div className="space-y-6">
            <h2 className="mp-h2 font-semibold tracking-tight text-[#0a211f]">
              {seoContent.heading}
            </h2>
            {seoContent.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mp-body text-[#0a211f]/85">
                {paragraph}
              </p>
            ))}
            {seoContent.subsections?.map((subsection) => (
              <div key={subsection.heading} className="space-y-3 pt-2">
                <h3 className="mp-h3 font-semibold tracking-tight text-[#0a211f]">
                  {subsection.heading}
                </h3>
                <p className="mp-body text-[#0a211f]/85">{subsection.body}</p>
              </div>
            ))}
            <p className="mp-body text-[#0a211f]/85">
              Related services:{" "}
              {related.map((link, index) => (
                <React.Fragment key={link.href}>
                  <Link href={link.href} className="font-semibold underline underline-offset-4">
                    {link.label}
                  </Link>
                  {index < related.length - 1 ? ", " : ". "}
                </React.Fragment>
              ))}
              To discuss your requirement,{" "}
              <Link href="/contact-us" className="font-semibold underline underline-offset-4">
                contact Marketing Potter
              </Link>{" "}
              or call / WhatsApp{" "}
              <a href="tel:+917668362967" className="font-semibold underline underline-offset-4">
                +91 76683 62967
              </a>{" "}
              or email{" "}
              <a
                href="mailto:contact.marketingpotter@gmail.com"
                className="font-semibold underline underline-offset-4"
              >
                contact.marketingpotter@gmail.com
              </a>
              . We are based in Greater Noida, Delhi NCR and work across India online or by
              appointment.
            </p>
          </div>
        )}

        {faqs.length > 0 && (
          <div className="space-y-6">
            <h2 className="mp-h2 font-semibold tracking-tight text-[#0a211f]">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.id || faq.question}
                  className="bg-white border border-[#0a211f]/15 rounded-[14px] px-5 py-4 sm:px-6"
                >
                  <summary className="mp-h3 font-semibold text-[#0a211f] cursor-pointer">
                    {faq.question}
                  </summary>
                  <p className="mp-body text-[#0a211f]/85 pt-3">{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="mp-body text-[#0a211f]/85">
              Still have a question?{" "}
              <Link href="/contact-us" className="font-semibold underline underline-offset-4">
                Talk to Marketing Potter
              </Link>{" "}
              about your software requirement.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
