import React from "react";
import Link from "next/link";
import {
  SeoShell,
  SeoHeading,
  SeoCard,
  RelatedPills,
  seoLinkClass,
} from "@/components/seo/SeoSection";

// Per-service keyword content, designed as a native section. Copy comes
// from seoContent in data/digital-marketing-inner-services-meta.js (same
// file as metadata and FAQs), rendered above the visible FAQ accordion.
export default function SeoContent({ content }) {
  if (!content) return null;
  return (
    <SeoShell eyebrow="What to know first">
      <SeoHeading>{content.heading}</SeoHeading>
      <p className="mp-body mt-4 max-w-3xl text-[#011120]/75">
        {content.intro}
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {content.points.map((point) => (
          <SeoCard key={point.heading} title={point.heading}>
            <p>{point.text}</p>
          </SeoCard>
        ))}
      </div>

      <RelatedPills links={content.links} />
      <p className="mp-body mt-8 text-[#011120]/75">
        Call or WhatsApp{" "}
        <a href="tel:+917668362967" className={seoLinkClass}>
          +91 76683 62967
        </a>{" "}
        or{" "}
        <Link href="/contact-us" className={seoLinkClass}>
          send an enquiry
        </Link>
        .
      </p>
    </SeoShell>
  );
}
