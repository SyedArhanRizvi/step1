import React from "react";
import Link from "next/link";

// Per-service SEO content section. Copy comes from seoContent in
// data/digital-marketing-inner-services-meta.js (same file as the
// metadata and FAQs), rendered above the visible FAQ accordion.
export default function SeoContent({ content }) {
  if (!content) return null;
  return (
    <section className="w-full bg-white font-inter-tight text-[#011120] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 border-b border-[#011120]/10">
      <div className="mx-auto w-full max-w-[1100px]">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          {content.heading}
        </h2>
        <p className="mt-4 leading-relaxed text-[#011120]/75">{content.intro}</p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {content.points.map((point) => (
            <div key={point.heading}>
              <h3 className="text-lg font-bold">{point.heading}</h3>
              <p className="mt-2 leading-relaxed text-[#011120]/75">{point.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 leading-relaxed text-[#011120]/75">
          Related:{" "}
          {content.links.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? " · " : ""}
              <Link href={link.href} className="font-semibold underline">
                {link.label}
              </Link>
            </span>
          ))}
          . Call or WhatsApp{" "}
          <a href="tel:+917668362967" className="font-semibold underline">+91 76683 62967</a>.
        </p>
      </div>
    </section>
  );
}
