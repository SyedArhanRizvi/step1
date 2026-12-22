"use client";

import React from "react";
import Link from "next/link";
import {
  FiZap,
  FiSettings,
  FiCpu,
  FiMessageSquare,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";

const DEFAULT_AI_SERVICES = [
  {
    label: "AI Automation",
    subtitle: "Automate complex business processes seamlessly",
    href: "/ai-solutions/ai-automation",
    icon: FiZap,
    badge: "New",
  },
  {
    label: "AI Agents",
    subtitle: "Autonomous intelligent agents to handle tasks",
    href: "/ai-solutions/ai-agents",
    icon: FiSettings,
    badge: "Hot",
  },
  {
    label: "RAG Development",
    subtitle: "Supercharge insights using your internal data",
    href: "/ai-solutions/rag-development",
    icon: FiCpu,
  },
  {
    label: "Chatbots",
    subtitle: "Conversational AI assistants for websites and WhatsApp",
    href: "/ai-solutions/chatbots",
    icon: FiMessageSquare,
  },
  {
    label: "LLM Integration",
    subtitle: "Embed OpenAI, Claude, or custom LLMs into apps",
    href: "/ai-solutions/llm-integration",
    icon: FiCpu,
  },
];

const DEFAULT_HIGHLIGHT_POINTS = [
  {
    icon: FiTrendingUp,
    title: "Save Time Without Compromising Quality or Security",
    description:
      "Automate repetitive tasks, increase efficiency and integrate your current software. With our AI automation solutions your team will work faster while ensuring high quality standards and secure data. Get ready to automate your business today by creating your AI solution.",
  },
  {
    icon: FiShield,
    title: "Integrated human + AI workflow",
    description:
      "Connect AI tools with your existing processes to reduce manual work and improve team productivity. Let automation handle repetitive tasks while your people focus on work that creates real value.",
  },
];

export default function S2({
  eyebrow = "AI SOLUTIONS - INTEGRATE GENERATIVE AI, SMART AGENTS & WORKFLOW AUTOMATIONS",
  titlePrefix = "Transform Everyday Business Operations",
  titleItalic = "With AI Integration.",
  titleSuffix = "",
  storyProblem = "Looking to automate business processes, improve operational efficiency, and accelerate growth? Our AI solutions help businesses integrate intelligent technologies into their existing systems, streamline complex workflows, and reduce repetitive tasks. From AI integration and workflow automation to custom AI development, Marketing Potter delivers end-to-end AI services that help businesses work smarter, adapt faster, and scale with confidence.",
  imageSrc = "/ai-solutions/Futuristic AI Automation Growth Workspace.png",
  services = DEFAULT_AI_SERVICES,
  highlights = DEFAULT_HIGHLIGHT_POINTS,
}) {
  return (
    <section className="relative w-full theme-bg-light py-16 sm:py-24 lg:py-32 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT SIDE: Storytelling Copy & AI Value Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 lg:pr-4">
            {/* Header Block */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase theme-text-primary">
                  {eyebrow}
                </span>
                <span className="h-[1px] w-12 theme-border-accent bg-[#ad459e]/30 inline-block" />
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] theme-text-dark">
                {titlePrefix}{" "}
                <em className="font-instrument-serif italic font-normal theme-gradient-text block sm:inline">
                  {titleItalic}
                </em>{" "}
                {titleSuffix}
              </h2>

              <p className="text-sm sm:text-base lg:text-lg font-normal leading-relaxed theme-text-muted pt-2 max-w-xl">
                {storyProblem}
              </p>
            </div>

            {/* Core Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t theme-border-accent border-[#ad459e]/15">
              {highlights.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <div key={index} className="space-y-2.5">
                    <div className="w-10 h-10 rounded-lg bg-[#ad459e]/10 flex items-center justify-center theme-text-primary">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight leading-snug theme-text-dark">
                      {point.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed theme-text-muted">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Visual Showcase Frame + Services Below Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col space-y-6">
            <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] rounded-[24px] overflow-hidden shadow-2xl border border-[#011120]/10">
              <img loading="lazy" decoding="async"
                src={imageSrc}
                alt="AI automation for business workflows in Delhi NCR — save time on repetitive tasks" title="AI automation services in Delhi NCR"
                className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.05]"
              />
              {/* Dark Brand Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/80 via-[#011120]/20 to-transparent pointer-events-none" />

              {/* Bottom Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#011120]/80 backdrop-blur-md border border-white/10 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#fa9756]">
                    Start with one workflow
                  </p>
                  <p className="text-sm font-medium text-white">
                    Map the bottleneck first, automate the smallest useful version, and measure it against your current process.
                  </p>
                </div>
                <span className="w-3 h-3 rounded-full bg-[#fa9756] shadow-[0_0_8px_#fa9756] animate-pulse shrink-0" />
              </div>
            </div>

            {/* Services Grid Pills Aligned Below Image on Right Side */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider theme-text-muted">
                  Explore Core AI Capabilities
                </span>
          
              </div>
              <div className="flex flex-wrap gap-2.5">
                {services.map((item, idx) => {
                  const Icon = item.icon;
                  const linkTitle = item.subtitle
                    ? `${item.label} - ${item.subtitle}`
                    : item.label;

                  return (
                    <Link
                      key={item.href || idx}
                      href={item.href}
                      title={linkTitle}
                      aria-label={linkTitle}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#011120]/15 bg-white/70 text-xs sm:text-sm font-medium hover:border-[#ad459e] hover:bg-white hover:text-[#ad459e] transition-all duration-200 group shadow-sm"
                    >
                      <Icon className="w-3.5 h-3.5 theme-text-muted group-hover:theme-text-primary transition-colors" />
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="ml-1 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#fa9756] text-white font-semibold shadow-xs">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}