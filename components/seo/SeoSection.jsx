import React from "react";
import Link from "next/link";

// Shared design primitives for the keyword/FAQ content sections.
// These sections are real, visible page content (Google penalises hidden
// keyword text), so they are styled as native Marketing Potter sections:
// navy #011120, magenta #ad459e, orange #fa9756 on off-white #F7F9F2,
// with the site-wide type scale (.mp-h2 / .mp-h3 / .mp-body).

export const seoLinkClass =
  "font-semibold text-[#ad459e] underline decoration-[#fa9756] decoration-2 underline-offset-4 hover:text-[#011120] transition-colors";

export function SeoShell({ eyebrow, children, className = "" }) {
  return (
    <section
      className={`relative w-full overflow-hidden border-t-[1px] border-t-[#cdcdcd60] bg-[#F7F9F2] font-inter-tight text-[#011120] py-16 lg:py-24 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#ad459e]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#fa9756]/10 blur-3xl"
      />
      {/* Site-standard container: 1280px max-width, same padding as
          every other section (.mp-container in globals.css). */}
      <div className="mp-container relative">
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ad459e]/30 bg-white/70 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#ad459e]">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756]" />
            {eyebrow}
          </span>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function SeoHeading({ children, className = "" }) {
  return (
    <h2 className={`mp-h2 mt-5 font-semibold tracking-tight ${className}`}>
      {children}
    </h2>
  );
}

export function SeoCard({ title, href, children }) {
  const heading = href ? (
    <Link href={href} className="hover:text-[#ad459e] transition-colors">
      {title}
    </Link>
  ) : (
    title
  );
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-[#011120]/10 bg-white p-6 shadow-[0_2px_16px_-8px_rgba(1,17,32,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-16px_rgba(173,69,158,0.35)] sm:p-7">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ad459e] to-[#fa9756] opacity-70 transition-opacity group-hover:opacity-100"
      />
      <h3 className="mp-h3 font-bold tracking-tight">{heading}</h3>
      <div className="mp-body mt-3 text-[#011120]/75">{children}</div>
    </article>
  );
}

export function FaqList({ faqs }) {
  return (
    <div className="mt-8 space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-2xl border border-[#011120]/10 bg-white px-5 py-5 shadow-[0_2px_16px_-10px_rgba(1,17,32,0.2)] sm:px-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <h3 className="mp-h3 inline font-bold tracking-tight">
              {faq.question}
            </h3>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] text-lg font-semibold leading-none text-white transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mp-body mt-3 text-[#011120]/75">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedPills({ links }) {
  if (!links?.length) return null;
  return (
    <div className="mt-10 flex flex-wrap items-center gap-2.5">
      <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#011120]/50">
        Explore
      </span>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-full border border-[#011120]/15 bg-white px-4 py-2 text-sm font-semibold transition-all hover:border-[#ad459e]/50 hover:text-[#ad459e] hover:shadow-[0_8px_24px_-8px_rgba(173,69,158,0.35)]"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export function CtaPanel({ heading, children }) {
  return (
    <div className="relative mt-14 overflow-hidden rounded-[2rem] bg-[#011120] px-6 py-10 text-white sm:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ad459e]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#fa9756]/15 blur-3xl"
      />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="mp-h3 tracking-tight">
            {heading}
          </p>
          <p className="mp-body mt-3 text-white/75">{children}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href="https://wa.me/917668362967"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] px-6 py-3.5 font-semibold text-white shadow-[0_10px_25px_-8px_rgba(173,69,158,0.6)] transition-transform hover:scale-[1.03]"
          >
            WhatsApp +91 76683 62967
          </a>
          <Link
            href="/contact-us"
            className="rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Send an enquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
