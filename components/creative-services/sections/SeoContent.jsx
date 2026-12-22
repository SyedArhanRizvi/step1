import React from "react";
import Link from "next/link";
import { CREATIVE_FAQS } from "@/lib/creative-faqs";

// Keyword-focused SEO content + visible FAQs (matches FAQPage schema).
export default function SeoContent() {
  return (
    <section className="w-full background-color2 font-inter-tight text-[#0a211f] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1100px]">
        <h2 className="mp-h2 font-semibold">
          Creative design services in Greater Noida that support your marketing
        </h2>
        <p className="mp-body mt-4 text-[#0a211f]/75">
          Good creative is what makes people stop, understand your offer and
          contact you. Marketing Potter is a founder-led digital tech agency in
          Greater Noida, Delhi NCR, and our creative design services exist to
          support marketing — not to sit in a folder. We design the ad
          creatives, social media posts, reels and brand assets your campaigns
          need, with designer freelancers brought in when a project requires
          them, for businesses across Noida, Greater Noida, Delhi NCR and India.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mp-h3 font-bold">Ad creative design for Meta Ads</h3>
            <p className="mp-body mt-3 text-[#0a211f]/75">
              Most Facebook and Instagram ads fail on the creative, not the
              targeting. Our ad creative design covers static posts, carousels
              and short video ads sized for each placement, with a clear offer
              and a call, WhatsApp or enquiry action. Pair them with our{" "}
              <Link href="/digital-marketing/meta-ads-agency" className="font-semibold underline">
                Meta Ads agency services
              </Link>{" "}
              so the creative, audience and follow-up are planned together and
              tested against real enquiries.
            </p>
            <h3 className="mp-h3 mt-8 font-bold">Social media design, posts &amp; reels</h3>
            <p className="mp-body mt-3 text-[#0a211f]/75">
              A consistent Instagram and Facebook presence builds trust before
              a customer ever calls. We design social media posts, carousels,
              stories and reel covers in your brand style, and edit short-form
              reels from your phone footage with captions and clean pacing.
              It works best alongside our{" "}
              <Link href="/digital-marketing/social-media-marketing" className="font-semibold underline">
                social media marketing services
              </Link>
              , where content planning, design and posting follow one calendar.
            </p>
          </div>
          <div>
            <h3 className="mp-h3 font-bold">Logo design &amp; branding in Delhi NCR</h3>
            <p className="mp-body mt-3 text-[#0a211f]/75">
              Starting out or refreshing your look? Our branding services cover
              logo design, colour palette, typography and simple brand
              guidelines your team can actually follow — then we apply the same
              identity across your ads, social media, website, banners and
              printed material, so customers recognise you everywhere.
            </p>
            <h3 className="mp-h3 mt-8 font-bold">Graphic design for everyday marketing</h3>
            <p className="mp-body mt-3 text-[#0a211f]/75">
              Banners, flyers, brochures, price lists, offer posters and
              packaging artwork — the everyday graphic design a growing
              business needs, delivered in print-ready and digital formats.
              Tell us what you need through our{" "}
              <Link href="/contact-us" className="font-semibold underline">
                contact page
              </Link>{" "}
              and we will quote clearly before starting.
            </p>
          </div>
        </div>

        <h2 className="mp-h2 mt-16 font-semibold">
          Creative services FAQs — Greater Noida, Noida &amp; Delhi NCR
        </h2>
        <div className="mt-8 space-y-4">
          {CREATIVE_FAQS.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-[#0a211f]/10 bg-white/80 p-5 sm:p-6">
              <summary className="cursor-pointer text-base font-bold sm:text-lg">
                <h3 className="inline">{faq.question}</h3>
              </summary>
              <p className="mp-body mt-3 text-[#0a211f]/75">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="mp-body mt-10 text-[#0a211f]/75">
          Need ad creatives, social media design or branding? Call or WhatsApp{" "}
          <a href="https://wa.me/917668362967" target="_blank" rel="noreferrer" className="font-bold underline">
            +91 76683 62967
          </a>
          , email{" "}
          <a href="mailto:contact.marketingpotter@gmail.com" className="font-bold underline">
            contact.marketingpotter@gmail.com
          </a>
          , or{" "}
          <Link href="/contact-us" className="font-bold underline">
            send an enquiry
          </Link>{" "}
          — meetings are online or by appointment.
        </p>
      </div>
    </section>
  );
}
