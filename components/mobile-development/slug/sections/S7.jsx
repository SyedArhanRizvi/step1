import React from "react";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";

// Visible FAQs come from data/mobile-app-dev-meta.js — the same array used
// for the FAQPage schema in app/app-development/[slug]/layout.js, so the
// schema always matches the text on the page.
export default function S7({ faqs = [], serviceName = "Mobile App Development" }) {
  if (!faqs.length) return null;

  const midPoint = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, midPoint), faqs.slice(midPoint)];

  return (
    <section className="relative w-full theme-bg-light theme-text-dark py-16 sm:py-24 px-5 sm:px-10 lg:px-16 border-t theme-border-accent">
      <div className="mx-auto w-full max-w-[1366px] space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="mp-h2 font-light tracking-tight">
            {serviceName} FAQs
          </h2>
          <p className="mp-body theme-text-muted">
            Common questions about cost, timelines, technology choices and store
            launch. For an estimate for your own app,{" "}
            <Link href="/contact-us" className="underline underline-offset-4">
              contact Marketing Potter
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-4">
              {column.map((faq) => (
                <details
                  key={faq.id || faq.question}
                  className="group border theme-border-accent rounded-2xl bg-white/70 overflow-hidden [&[open]]:bg-white"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none select-none">
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight leading-snug">
                      {faq.question}
                    </h3>
                    <span className="shrink-0 theme-text-primary transition-transform duration-300 group-open:rotate-180">
                      <FiChevronDown className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="px-5 pb-6 sm:px-6 border-t border-black/5">
                    <p className="mp-body theme-text-muted pt-4">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
