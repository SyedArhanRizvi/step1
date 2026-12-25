import React from "react";
import Link from "next/link";
import { WORK_FAQS } from "@/lib/work-faqs";
import {
  SeoShell,
  SeoHeading,
  SeoCard,
  FaqList,
  CtaPanel,
  seoLinkClass,
} from "@/components/seo/SeoSection";

// Visible keyword content + FAQs (matches FAQPage schema), designed as a
// native page section.
export default function WorkSeoContent() {
  return (
    <SeoShell eyebrow="What the work shows">
      <SeoHeading>
        Digital marketing portfolio: SEO, ads and websites for{" "}
        <span className="theme-gradient-text">Delhi NCR businesses</span>
      </SeoHeading>
      <p className="mp-body mt-4 max-w-3xl text-[#011120]/75">
        Marketing Potter is a focused digital marketing agency in Greater
        Noida. The projects above show how we combine{" "}
        <Link href="/digital-marketing/seo-services" className={seoLinkClass}>
          local SEO services
        </Link>
        ,{" "}
        <Link href="/digital-marketing/google-ads-services" className={seoLinkClass}>
          Google Ads
        </Link>
        ,{" "}
        <Link href="/digital-marketing/meta-ads-agency" className={seoLinkClass}>
          Meta Ads
        </Link>{" "}
        and{" "}
        <Link href="/website-devlopment/business-website" className={seoLinkClass}>
          business websites
        </Link>{" "}
        into one enquiry system - so a customer who finds you on Google or
        Instagram can call, WhatsApp or submit a form in seconds, and you can
        see exactly which channel produced that enquiry.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <SeoCard title="Local SEO & Google Maps">
          <p>
            Google Business Profile, reviews and location pages that help
            clinics, shops and services appear when nearby customers search
            “near me” in Greater Noida, Noida and Delhi NCR.
          </p>
        </SeoCard>
        <SeoCard title="Paid ads with tracking">
          <p>
            Google Search and Meta click-to-WhatsApp campaigns with call and
            form tracking on every rupee of ad spend - reported as cost per
            enquiry, not impressions.
          </p>
        </SeoCard>
        <SeoCard title="Websites that convert">
          <p>
            Fast, mobile-first landing pages and websites with click-to-call
            and WhatsApp above the fold, built by a software engineer who
            also runs the campaigns.
          </p>
        </SeoCard>
      </div>

      <SeoHeading className="mt-16">
        Our work - frequently asked questions
      </SeoHeading>
      <FaqList faqs={WORK_FAQS} />

      <CtaPanel heading="Want this kind of enquiry system for your business?">
        Tell us what enquiries your business needs and we will reply with the
        right plan - meetings are online or by appointment.
      </CtaPanel>
    </SeoShell>
  );
}
