import React from "react";
import Link from "next/link";
import { HOME_FAQS } from "@/lib/home-faqs";
import {
  SeoShell,
  SeoHeading,
  SeoCard,
  FaqList,
  CtaPanel,
  seoLinkClass,
} from "@/components/seo/SeoSection";

// Visible keyword content + FAQs (matches FAQPage schema), designed as a
// native page section — hidden keyword text would be cloaking.
export default function SeoContent() {
  return (
    <SeoShell eyebrow="How clients find us">
      <SeoHeading>
        How businesses in Greater Noida actually find a{" "}
        <span className="theme-gradient-text">digital marketing agency</span>
      </SeoHeading>
      <p className="mp-body mt-4 max-w-3xl text-[#011120]/75">
        Most owners start the same way: a Google search for a service plus
        their city — “SEO agency in Greater Noida”, “Google Ads agency near
        me”, “Meta Ads agency in Delhi NCR” — then a shortlist, a few calls,
        and one deciding question:{" "}
        <strong>who will bring me enquiries I can count?</strong> That is
        exactly how Marketing Potter is built.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <SeoCard
          title="SEO services in Greater Noida & Delhi NCR"
          href="/digital-marketing/seo-services"
        >
          <p>
            Our{" "}
            <Link href="/digital-marketing/seo-services" className={seoLinkClass}>
              SEO services
            </Link>{" "}
            help your business rank on Google Search and Google Maps for the
            searches your customers actually type — your service, your area,
            and “near me”. Technical SEO, local SEO, Google Business Profile
            optimisation and content that answers real buyer questions build
            free, compounding enquiries month after month.
          </p>
        </SeoCard>
        <SeoCard
          title="Google Ads agency for calls & enquiries"
          href="/digital-marketing/google-ads-services"
        >
          <p>
            Need customers now, not in six months? Our{" "}
            <Link href="/digital-marketing/google-ads-services" className={seoLinkClass}>
              Google Ads management
            </Link>{" "}
            targets high-intent searches in Greater Noida, Noida and Delhi NCR
            with call and WhatsApp tracking on every campaign, so you know
            your exact cost per enquiry.
          </p>
        </SeoCard>
        <SeoCard
          title="Meta Ads agency for WhatsApp leads"
          href="/digital-marketing/meta-ads-agency"
        >
          <p>
            Facebook and Instagram ads work when the offer is clear and
            follow-up is instant. Our{" "}
            <Link href="/digital-marketing/meta-ads-agency" className={seoLinkClass}>
              Meta Ads services
            </Link>{" "}
            combine scroll-stopping creative, precise local targeting and
            click-to-WhatsApp campaigns for clinics, coaching, real estate,
            furniture, restaurants and local services.
          </p>
        </SeoCard>
        <SeoCard
          title="Landing pages & websites that convert"
          href="/website-devlopment/landing-pages"
        >
          <p>
            Ads cannot fix a weak website. We build fast, mobile-first{" "}
            <Link href="/website-devlopment/landing-pages" className={seoLinkClass}>
              landing pages
            </Link>{" "}
            and{" "}
            <Link href="/website-devlopment/business-website" className={seoLinkClass}>
              business websites
            </Link>{" "}
            with click-to-call, WhatsApp and enquiry forms above the fold —
            then connect every enquiry to tracking you can verify. See{" "}
            <Link href="/pricing" className={seoLinkClass}>
              transparent pricing
            </Link>{" "}
            and our{" "}
            <Link href="/digital-marketing/lead-generation" className={seoLinkClass}>
              lead generation
            </Link>{" "}
            approach.
          </p>
        </SeoCard>
      </div>

      <SeoHeading className="mt-16">
        Digital marketing agency FAQs — Greater Noida, Noida &amp; Delhi NCR
      </SeoHeading>
      <FaqList faqs={HOME_FAQS} />

      <CtaPanel heading="Ready to talk about your enquiries?">
        Call or WhatsApp us, email{" "}
        <a href="mailto:contact.marketingpotter@gmail.com" className="font-semibold text-white underline decoration-[#fa9756] decoration-2 underline-offset-4">
          contact.marketingpotter@gmail.com
        </a>
        , or send an enquiry — we usually reply within one business day.
      </CtaPanel>
    </SeoShell>
  );
}
