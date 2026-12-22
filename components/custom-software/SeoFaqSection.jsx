import React from "react";
import Link from "next/link";
import {
  SeoShell,
  SeoHeading,
  SeoCard,
  FaqList,
  CtaPanel,
  RelatedPills,
  seoLinkClass,
} from "@/components/seo/SeoSection";

// Visible keyword content + FAQ section for Custom Software pages,
// designed as a native section. FAQ text comes from
// data/custom-software-inner-services-meta.js and must match the FAQPage
// schema built from the same data in the page layouts.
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
    <SeoShell eyebrow="Custom software">
      {seoContent && (
        <>
          <SeoHeading>{seoContent.heading}</SeoHeading>
          <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-10">
            {seoContent.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mp-body text-[#011120]/75">
                {paragraph}
              </p>
            ))}
          </div>
          {seoContent.subsections?.length ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {seoContent.subsections.map((subsection) => (
                <SeoCard key={subsection.heading} title={subsection.heading}>
                  <p>{subsection.body}</p>
                </SeoCard>
              ))}
            </div>
          ) : null}
          <RelatedPills links={related} />
          <p className="mp-body mt-8 text-[#011120]/75">
            To discuss your requirement,{" "}
            <Link href="/contact-us" className={seoLinkClass}>
              contact Marketing Potter
            </Link>{" "}
            or call / WhatsApp{" "}
            <a href="tel:+917668362967" className={seoLinkClass}>
              +91 76683 62967
            </a>{" "}
            or email{" "}
            <a href="mailto:contact.marketingpotter@gmail.com" className={seoLinkClass}>
              contact.marketingpotter@gmail.com
            </a>
            . We are based in Greater Noida, Delhi NCR and work across India
            online or by appointment.
          </p>
        </>
      )}

      {faqs.length > 0 && (
        <>
          <SeoHeading className="mt-16">Frequently asked questions</SeoHeading>
          <FaqList faqs={faqs} />
          <CtaPanel heading="Still have a question about your software requirement?">
            Talk to Marketing Potter about scope, cost and timelines before
            you commit to anything.
          </CtaPanel>
        </>
      )}
    </SeoShell>
  );
}
