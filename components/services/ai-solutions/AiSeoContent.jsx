import React from "react";
import Link from "next/link";
import {
  SeoShell,
  SeoHeading,
  SeoCard,
  FaqList,
  CtaPanel,
  RelatedPills,
} from "@/components/seo/SeoSection";

// Visible keyword content + FAQ section for AI Solutions pages, designed
// as a native section. `seo` comes from data/ai-seo-content.js — the same
// object the layouts use for metadata and FAQ schema.
export default function AiSeoContent({ seo, faqHeading }) {
  if (!seo) return null;
  return (
    <SeoShell eyebrow="AI solutions">
      <SeoHeading>{seo.h1} — what to know first</SeoHeading>
      <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-10">
        {seo.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="mp-body text-[#011120]/75">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {seo.sections.map((section) => (
          <SeoCard key={section.h2} title={section.h2}>
            <p>{section.body}</p>
            {section.links?.length ? (
              <RelatedPills links={section.links} />
            ) : null}
          </SeoCard>
        ))}
      </div>

      <SeoHeading className="mt-16">
        {faqHeading || `${seo.serviceName} — frequently asked questions`}
      </SeoHeading>
      <FaqList faqs={seo.faqs} />

      <CtaPanel heading="Ready to talk through your workflow?">
        Tell us where manual work slows your business down and we will scope
        an honest AI plan — no guaranteed numbers, just a clear first step.
      </CtaPanel>
    </SeoShell>
  );
}
