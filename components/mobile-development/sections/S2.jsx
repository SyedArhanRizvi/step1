"use client";

import React from "react";
import Link from "next/link";
import {
  FiZap,
  FiArrowUpRight,
  FiLayout,
  FiPhoneCall,
} from "react-icons/fi";

const DEFAULT_HIGHLIGHT_POINTS = [
  {
    icon: FiLayout,
    title: "High-Performance and Engaging UI/UX",
    description:
      "Marketing Potter designs mobile interfaces around user behaviour, clear navigation, and simple interactions. From onboarding and dashboards to forms, search, and checkout flows, every interface is planned to make important actions easier to complete.",
    detailParagraph:
      "Responsive layouts, optimized assets, efficient rendering, and device testing help deliver smooth experiences across supported devices. The objective is to make your application intuitive, accessible, and engaging without compromising performance.",
    linkHref: "/contact-us",
    linkLabel: "Learn More",
  },
  {
    icon: FiZap,
    title: "AI-Powered Integration",
    description:
      "Marketing Potter develops AI-powered mobile applications that integrate suitable AI models, large language models (LLMs), and external APIs into practical business workflows. Features include conversational assistants, intelligent search, content summarization, document extraction, personalized recommendations, and task automation.",
    detailParagraph:
      "Every AI integration is evaluated according to its business value, data requirements, response time, operating cost, and security needs. This keeps AI functionality focused on solving real problems rather than adding complexity without a clear purpose.",
    linkHref: "/contact-us",
    linkLabel: "Learn More",
  },
];

export default function S2({
  eyebrow = "WHY CHOOSE MARKETING POTTER FOR MOBILE APP DEVELOPMENT",
  titlePrefix = "From Engineering to Scale: Mobile Apps Built Around",
  titleItalic = "Real Business Needs",
  storyProblem = "Mobile application development goes far beyond designing screens and navigation. Behind every responsive interface, application logic, database operations, API integrations, authentication, and network requests work together to deliver a reliable user experience.",
  storySolution = "Marketing Potter approaches app development as a complete engineering process, covering product planning, UI/UX design, technology selection, backend architecture, application testing, and deployment. The focus is on building applications that work reliably across supported devices, handle expected user demand, protect sensitive data, and remain maintainable as business requirements evolve.",
  storyTarget = "For businesses looking for a mobile app development company in Greater Noida, Noida or Delhi NCR, Marketing Potter combines product-focused development with practical engineering to transform ideas into functional digital products, serving clients across India online or by appointment.",
  imageSrc = "/app-development/Neon Mobile App Development Studio.jpg",
  highlights = DEFAULT_HIGHLIGHT_POINTS,
}) {
  return (
    <section className="relative w-full theme-bg-light py-12 sm:py-16 lg:py-24 px-4 sm:px-8 lg:px-14 xl:px-16 font-inter-tight theme-text-dark overflow-x-clip">
      <div className="mx-auto w-full max-w-[1366px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* LEFT SIDE: Editorial Story & Primary CTA */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col space-y-5 sm:space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-inter-tight text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase theme-text-primary leading-snug">
                {eyebrow}
              </span>
              <span className="h-[1px] w-10 sm:w-12 shrink-0 theme-border-accent border-t inline-block" />
            </div>

            <h2 className="font-inter-tight text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-light tracking-tight leading-[1.14] theme-text-dark">
              {titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                {titleItalic}
              </em>
            </h2>

            <div className="space-y-4 font-inter-tight text-base sm:text-[17px] font-normal leading-relaxed theme-text-muted pt-1">
              <p>{storyProblem}</p>
              <p>{storySolution}</p>
              <p className="font-medium theme-text-dark">{storyTarget}</p>
            </div>

            {/* Call to Action Button */}
            <div className="pt-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2.5 theme-gradient-btn px-6 sm:px-7 py-3.5 rounded-full font-inter-tight text-sm sm:text-base font-medium transition-all duration-300 w-full sm:w-auto"
              >
                <FiPhoneCall className="w-4 h-4 shrink-0" />
                <span>Get a Call Back</span>
                <FiArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: Preserved Image Frame + Highlight Cards Below */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Preserved Image Frame */}
            <div className="relative w-full aspect-[4/5] max-h-[520px] rounded-[24px] overflow-hidden shadow-xl border theme-border-accent group mx-auto">
              <img loading="lazy" decoding="async"
                src={imageSrc}
                alt="Mobile app development company in Greater Noida, Delhi NCR - Marketing Potter"
                title="Mobile app development company in Greater Noida, Delhi NCR - Marketing Potter"
                className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)]/85 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Core Service Highlights Stacked Beneath Image */}
            <div className="grid grid-cols-1 gap-5">
              {highlights.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <div
                    key={index}
                    className="space-y-3.5 group flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white/85 border theme-border-accent hover:border-[var(--color-primary)] transition-all duration-300 shadow-sm"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center theme-text-primary group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors duration-300">
                          <IconComponent className="w-5 h-5 group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h3 className="font-inter-tight text-base sm:text-lg font-semibold tracking-tight leading-snug theme-text-dark">
                          {point.title}
                        </h3>
                      </div>

                      <p className="font-inter-tight text-sm leading-relaxed theme-text-muted pt-1">
                        {point.description}
                      </p>

                      {point.detailParagraph && (
                        <p className="font-inter-tight text-xs sm:text-sm leading-relaxed theme-text-muted/85">
                          {point.detailParagraph}
                        </p>
                      )}
                    </div>

                    {point.linkHref && (
                      <div className="pt-3 border-t border-black/10">
                        <Link
                          href={point.linkHref}
                          className="inline-flex items-center gap-1.5 font-inter-tight text-xs sm:text-sm font-semibold hover:theme-text-secondary transition-colors"
                        >
                          <span>{point.linkLabel}</span>
                          <FiArrowUpRight className="w-4 h-4 shrink-0" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}