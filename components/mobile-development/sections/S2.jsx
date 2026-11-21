"use client";

import React from "react";
import Link from "next/link";
import { 
  FiZap, 
  FiCheckCircle, 
  FiArrowUpRight,
  FiLayout,
  FiPhoneCall
} from "react-icons/fi";

const DEFAULT_HIGHLIGHT_POINTS = [
  {
    icon: FiLayout,
    title: "High-Performance and Engaging UI/UX",
    description:
      "Marketing Potter designs mobile interfaces around user behaviour, clear navigation, and simple interactions. From onboarding and dashboards to forms, search, and checkout flows, every interface is planned to make important actions easier to complete.",
    detailParagraph:
      "Responsive layouts, optimized assets, efficient rendering, and device testing help deliver smooth experiences across supported devices. The objective is to make your application intuitive, accessible, and engaging without compromising performance.",
    linkHref: "/services/mobile/ui-ux-design",
    linkLabel: "Learn More",
  },
  {
    icon: FiZap,
    title: "AI-Powered Integration",
    description:
      "Marketing Potter develops AI-powered mobile applications that integrate suitable AI models, large language models (LLMs), and external APIs into practical business workflows. Features include conversational assistants, intelligent search, content summarization, document extraction, personalized recommendations, and task automation.",
    detailParagraph:
      "Every AI integration is evaluated according to its business value, data requirements, response time, operating cost, and security needs. This keeps AI functionality focused on solving real problems rather than adding complexity without a clear purpose.",
    linkHref: "/services/mobile/mobile-ai-integration",
    linkLabel: "Learn More",
  },
];

export default function S2({
  eyebrow = "WHY CHOOSE MARKETING POTTER FOR MOBILE APP DEVELOPMENT",
  titlePrefix = "From Engineering to Scale: Mobile Apps Built Around",
  titleItalic = "Real Business Needs",
  storyProblem = "Mobile application development goes far beyond designing screens and navigation. Behind every responsive interface, application logic, database operations, API integrations, authentication, and network requests work together to deliver a reliable user experience.",
  storySolution = "Marketing Potter approaches app development as a complete engineering process, covering product planning, UI/UX design, technology selection, backend architecture, application testing, and deployment. The focus is on building applications that work reliably across supported devices, handle expected user demand, protect sensitive data, and remain maintainable as business requirements evolve.",
  storyTarget = "For businesses looking for a mobile app development company in Delhi NCR, Marketing Potter combines product-focused development with practical engineering to transform ideas into functional digital products.",
  imageSrc = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
  highlights = DEFAULT_HIGHLIGHT_POINTS,
}) {
  return (
    <section className="relative w-full theme-bg-light py-12 sm:py-16 lg:py-20 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT SIDE: Storytelling Copy & Value Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Header Block */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.2em] uppercase theme-text-primary">
                  {eyebrow}
                </span>
                <span className="h-[1px] w-12 theme-border-accent border-t inline-block" />
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-[1.15] theme-text-dark">
                {titlePrefix}{" "}
                <em className="font-instrument-serif italic font-normal theme-gradient-text">
                  {titleItalic}
                </em>
              </h2>

              <div className="space-y-3 text-sm sm:text-base font-normal leading-relaxed theme-text-muted pt-2">
                <p>{storyProblem}</p>
                <p>{storySolution}</p>
                <p className="font-medium theme-text-dark">{storyTarget}</p>
              </div>

              {/* Call to Action Button */}
              <div className="pt-2">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-3 theme-gradient-btn px-6 py-3 rounded-full text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all duration-300"
                >
                  <FiPhoneCall className="w-4 h-4" />
                  <span>Get a Call Back</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Core Service Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t theme-border-accent">
              {highlights.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <div key={index} className="space-y-3 group flex flex-col justify-between p-4 rounded-2xl bg-white/70 border theme-border-accent hover:border-[var(--color-primary)] transition-all duration-300 shadow-sm">
                    <div className="space-y-2">
                    <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center theme-text-primary group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors duration-300">
  <IconComponent className="w-4 h-4 group-hover:text-white transition-colors duration-300" />
</div>
                      <h3 className="text-sm sm:text-base font-semibold tracking-tight leading-snug theme-text-dark">
                        {point.title}
                      </h3>
                      <p className="text-xs leading-relaxed theme-text-muted">
                        {point.description}
                      </p>
                      {point.detailParagraph && (
                        <p className="text-[11px] leading-relaxed theme-text-muted/80 pt-1">
                          {point.detailParagraph}
                        </p>
                      )}
                    </div>

                    {point.linkHref && (
                      <div className="pt-2 border-t border-black/5">
                        <Link
                          href={point.linkHref}
                          className="inline-flex items-center gap-1 text-xs font-mono font-bold theme-text-primary hover:theme-text-secondary transition-colors"
                        >
                          <span>{point.linkLabel}</span>
                          <FiArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

          {/* RIGHT SIDE: Compact Controlled Visual Showcase Frame */}
          <div className="lg:col-span-5 relative w-full aspect-[4/5] max-h-[520px] rounded-[24px] overflow-hidden shadow-xl border theme-border-accent group mx-auto">
            <img
              src={imageSrc}
              alt="Marketing Potter Mobile App Engineering"
              className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)]/85 via-transparent to-transparent pointer-events-none" />

            {/* Top Floating Tag */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/50 text-[10px] font-mono font-semibold theme-text-dark flex items-center gap-1.5 shadow-sm">
              <FiCheckCircle className="theme-text-primary w-3.5 h-3.5" />
              <span>TESTED ON 500+ DEVICES</span>
            </div>

            {/* Bottom Floating Card */}
            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider theme-text-primary">
                  DELHI NCR MOBILE ENGINEERING
                </p>
                <p className="text-xs sm:text-sm font-semibold theme-text-dark leading-tight">
                  Scalable Apps Built Around Business Needs
                </p>
              </div>

              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 theme-bg-dark hover:bg-[var(--color-primary)] text-white text-[11px] font-mono font-medium py-2 px-3 rounded-lg transition-all shrink-0 group/btn"
              >
                <span>Discuss Project</span>
                <FiArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}