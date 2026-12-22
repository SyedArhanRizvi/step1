import React from "react";
import Link from "next/link";
import { CREATIVE_FAQS } from "@/lib/creative-faqs";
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
export default function SeoContent() {
  return (
    <SeoShell eyebrow="Creative services">
      <SeoHeading>
        Creative design services in Greater Noida that{" "}
        <span className="theme-gradient-text">support your marketing</span>
      </SeoHeading>
      <p className="mp-body mt-4 max-w-3xl text-[#011120]/75">
        Good creative is what makes people stop, understand your offer and
        contact you. Marketing Potter is a focused digital tech agency in
        Greater Noida, Delhi NCR, and our creative design services exist to
        support marketing — not to sit in a folder. We design the ad
        creatives, social media posts, reels and brand assets your campaigns
        need, with designer freelancers brought in when a project requires
        them, for businesses across Noida, Greater Noida, Delhi NCR and India.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <SeoCard title="Ad creative design for Meta Ads">
          <p>
            Most Facebook and Instagram ads fail on the creative, not the
            targeting. Our ad creative design covers static posts, carousels
            and short video ads sized for each placement, with a clear offer
            and a call, WhatsApp or enquiry action. Pair them with our{" "}
            <Link href="/digital-marketing/meta-ads-agency" className={seoLinkClass}>
              Meta Ads agency services
            </Link>{" "}
            so the creative, audience and follow-up are planned together and
            tested against real enquiries.
          </p>
        </SeoCard>
        <SeoCard title="Social media design, posts & reels">
          <p>
            A consistent Instagram and Facebook presence builds trust before a
            customer ever calls. We design social media posts, carousels,
            stories and reel covers in your brand style, and edit short-form
            reels from your phone footage with captions and clean pacing. It
            works best alongside our{" "}
            <Link href="/digital-marketing/social-media-marketing" className={seoLinkClass}>
              social media marketing services
            </Link>
            , where content planning, design and posting follow one calendar.
          </p>
        </SeoCard>
        <SeoCard title="Logo design & branding in Delhi NCR">
          <p>
            Starting out or refreshing your look? Our branding services cover
            logo design, colour palette, typography and simple brand
            guidelines your team can actually follow — then we apply the same
            identity across your ads, social media, website, banners and
            printed material, so customers recognise you everywhere.
          </p>
        </SeoCard>
        <SeoCard title="Graphic design for everyday marketing">
          <p>
            Banners, flyers, brochures, price lists, offer posters and
            packaging artwork — the everyday graphic design a growing business
            needs, delivered in print-ready and digital formats. Tell us what
            you need through our{" "}
            <Link href="/contact-us" className={seoLinkClass}>
              contact page
            </Link>{" "}
            and we will quote clearly before starting.
          </p>
        </SeoCard>
      </div>

      <SeoHeading className="mt-16">
        Creative services FAQs — Greater Noida, Noida &amp; Delhi NCR
      </SeoHeading>
      <FaqList faqs={CREATIVE_FAQS} />

      <CtaPanel heading="Need ad creatives, social media design or branding?">
        Email{" "}
        <a href="mailto:contact.marketingpotter@gmail.com" className="font-semibold text-white underline decoration-[#fa9756] decoration-2 underline-offset-4">
          contact.marketingpotter@gmail.com
        </a>{" "}
        or send an enquiry — meetings are online or by appointment.
      </CtaPanel>
    </SeoShell>
  );
}
