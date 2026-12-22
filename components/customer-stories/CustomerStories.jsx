import React from "react";
import Link from "next/link";
import { CUSTOMER_STORIES } from "@/lib/customer-stories";

export default function CustomerStories({ headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark border-t border-[#011120]/10 py-16 sm:py-24">
      <div className="relative z-10 mx-auto w-full mp-container">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ad459e]/25 bg-white/75 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
          <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
          Customer Stories · Delhi NCR
        </span>
        <Heading className="mt-5 max-w-3xl">
          Client work across Delhi NCR, described honestly
        </Heading>
        <p className="mp-para mt-5 max-w-3xl theme-text-muted">
          Websites and campaigns we have delivered for businesses in Delhi
          NCR — what was built, what was run, and the enquiries it was
          planned around. No invented ratings, no borrowed numbers.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CUSTOMER_STORIES.map((client) => (
            <article
              key={client.name}
              className="flex flex-col rounded-3xl border border-[#011120]/10 bg-white/80 p-7 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#ad459e]/40 hover:shadow-lg"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] theme-text-primary">
                {client.sector}
              </p>
              <h3 className="mt-2">{client.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed theme-text-muted sm:text-base">
                {client.story}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {client.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-[#ad459e]/20 bg-[#ad459e]/[0.06] px-3 py-1 text-[11px] font-semibold theme-text-dark"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article className="flex flex-col justify-center rounded-3xl theme-bg-dark p-7 text-white shadow-sm">
            <h3>Your business could be next</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Tell us what enquiries your business needs, and we will plan
              the website and campaigns around them.
            </p>
            <Link
              href="/contact-us"
              className="theme-gradient-btn mt-6 inline-flex w-fit items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300"
            >
              Start your enquiry
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
