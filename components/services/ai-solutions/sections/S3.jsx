"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiCpu, FiShield, FiZap, FiBookOpen } from "react-icons/fi";

export default function S3() {
  return (
    <section className="w-full theme-bg-light py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16 font-inter-tight theme-text-dark overflow-hidden">
      <div className="mx-auto w-full max-w-[1366px] space-y-28 sm:space-y-36 lg:space-y-48">
        
        {/* ========================================================================= */}
        {/* STORY BLOCK 1: CUSTOM AI BRAND MODELS (Editorial Split with Metric Cards) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* IMAGE & STAT OVERLAY COLUMN */}
          <div className="lg:col-span-6 w-full relative">
            <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[560px] rounded-[32px] overflow-hidden shadow-2xl border border-[#011120]/10 group">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
                alt="Custom AI Brand Models and Enterprise Fine-Tuning"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/80 via-[#011120]/20 to-transparent pointer-events-none" />
              
              {/* Overlay Stat Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 sm:p-6 bg-[#011120]/80 backdrop-blur-xl rounded-2xl border border-white/10 text-white flex items-center justify-between shadow-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold font-inter-tight theme-text-secondary">10x Speed</p>
                  <p className="text-xs sm:text-sm text-white/80">Faster On-Brand Content Deployment</p>
                </div>
                <div className="h-10 w-[1px] bg-white/20" />
                <div>
                  <p className="text-2xl sm:text-3xl font-bold font-inter-tight theme-text-secondary">100%</p>
                  <p className="text-xs sm:text-sm text-white/80">Brand Consistency & Safety</p>
                </div>
              </div>
            </div>
          </div>

          {/* EDITORIAL CONTENT COLUMN */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase theme-text-primary flex items-center gap-2">
                <FiCpu className="w-4 h-4" /> Custom LLM & AI Engineering
              </span>
              <div className="w-full h-[1px] bg-[#ad459e]/20 mt-1" />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-5xl font-light tracking-tight leading-[1.12] theme-text-dark">
              Custom AI Models.{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                Built Around
              </em>{" "}
              Your Business.
            </h2>

            <h3 className="text-lg sm:text-xl font-medium tracking-tight theme-text-dark">
              Stop Juggling AI Models. Train an LLM on Your Business Data.
            </h3>

            <p className="text-sm sm:text-base leading-relaxed theme-text-muted font-normal">
              Generic AI models often lack the context needed to solve your unique business challenges. With Marketing Potter, you can bring your business knowledge into AI-powered workflows through RAG Development, custom AI Agents, and LLM Integration. Give your teams faster access to relevant information, reduce repetitive tasks, and build AI systems that support real business operations.
            </p>

            {/* Feature Bullet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 shrink-0 mt-0.5 theme-text-primary" />
                <span className="text-sm font-medium theme-text-dark">Fine-tuned on exact brand tone</span>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="w-5 h-5 shrink-0 mt-0.5 theme-text-primary" />
                <span className="text-sm font-medium theme-text-dark">Zero data leaks or third-party training</span>
              </div>
            </div>

            {/* Internal Blog Links & CTA */}
            <div className="pt-4 space-y-4 border-t border-[#ad459e]/20">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm theme-text-muted">
                <FiBookOpen className="w-4 h-4 theme-text-primary" />
                <span>Related Insights:</span>
                <Link href="/blog/why-generic-ai-fails-brands" className="underline hover:theme-text-primary font-medium transition-colors">
                  Why Generic AI Fails Brands
                </Link>
                <span>•</span>
                <Link href="/blog/fine-tuning-vs-prompt-engineering" className="underline hover:theme-text-primary font-medium transition-colors">
                  Fine-Tuning vs. Prompting
                </Link>
              </div>

              <div>
                <Link
                  href="/services/ai/llm-integration"
                  className="theme-gradient-btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300"
                >
                  <span>Explore Custom LLMs</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>


       {/* ========================================================================= */}
      {/* SECTION / STORY BLOCK 2: AI CHATBOTS & RAG DEVELOPMENT                   */}
      {/* ========================================================================= */}
      <div className="bg-[#011120]/5 rounded-[36px] p-8 sm:p-12 lg:p-16 border border-[#011120]/10 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase theme-text-primary flex items-center gap-2">
            <FiShield className="w-4 h-4" /> AI CHATBOTS & RAG DEVELOPMENT
          </span>
          
          <h2 className="text-3xl sm:text-5xl lg:text-5xl font-light tracking-tight leading-[1.12] theme-text-dark">
            Stop Losing Leads to{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              Slow Responses and Hard-to-Find Information
            </em>
          </h2>

          <p className="text-base sm:text-lg theme-text-muted leading-relaxed">
            Your customers require fast responses, and your team needs accurate information. We develop AI chatbots to ensure efficient conversations with your customers. We also provide RAG solutions to make knowledge within your business easily accessible. Whether you are looking to improve customer service or allow easier access to information, we assist you in AI end-to-end solutions.
          </p>
        </div>

        {/* BENTO GRID OF CAPABILITIES & VISUAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Bento Card 1: Visual Showcase */}
          <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden min-h-[300px] lg:min-h-[400px] border border-[#011120]/10 shadow-lg group">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
              alt="AI Chatbots and Knowledge Base Integration"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/90 via-[#011120]/40 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
              <span className="text-xs font-bold tracking-widest uppercase text-[#fa9756] mb-1">REAL-TIME CONVERSATIONS</span>
              <h3 className="text-xl sm:text-2xl font-medium">Instant Knowledge Access & Query Resolution</h3>
              <p className="text-xs sm:text-sm text-white/80 mt-2">Connect internal documentation directly to intelligent AI customer service interfaces.</p>
            </div>
          </div>

          {/* Bento Card 2: Interactive Capabilities Container */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-white/60 backdrop-blur-md p-6 sm:p-8 rounded-[28px] border border-[#011120]/10 shadow-sm">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold tracking-tight theme-text-dark">
                Make Every Interaction Smarter With AI
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-3.5 rounded-xl bg-white/80 border border-[#011120]/5 shadow-xs">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#ad459e] text-white text-xs font-bold shrink-0">1</span>
                  <div>
                    <h4 className="text-sm font-semibold theme-text-dark">Instant Answers, Better Experiences</h4>
                    <p className="text-xs theme-text-muted mt-0.5">Resolve customer queries faster with intelligent AI chatbots.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-xl bg-white/80 border border-[#011120]/5 shadow-xs">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#ad459e] text-white text-xs font-bold shrink-0">2</span>
                  <div>
                    <h4 className="text-sm font-semibold theme-text-dark">Get More From Your Business Data</h4>
                    <p className="text-xs theme-text-muted mt-0.5">Connect your documents and knowledge sources to AI for faster, context-aware answers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-xl bg-white/80 border border-[#011120]/5 shadow-xs">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#ad459e] text-white text-xs font-bold shrink-0">3</span>
                  <div>
                    <h4 className="text-sm font-semibold theme-text-dark">Let AI Handle the Repetitive Work</h4>
                    <p className="text-xs theme-text-muted mt-0.5">Automate routine processes with AI workflow automation so your team can focus on higher-value work.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t border-[#011120]/10 space-y-4">
              <Link
                href="/services/ai/rag-development"
                className="theme-gradient-btn inline-flex items-center justify-center w-full gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300"
              >
                <span>Discover Chatbots & RAG</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>


      {/* ========================================================================= */}
      {/* SECTION / STORY BLOCK 5: WHY BUSINESSES CHOOSE MARKETING POTTER           */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* CONTENT COLUMN */}
        <div className="lg:col-span-6 flex flex-col space-y-6 order-2 lg:order-1">
          <div className="space-y-2">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase theme-text-primary flex items-center gap-2">
              <FiZap className="w-4 h-4" /> WHY BUSINESSES CHOOSE MARKETING POTTER
            </span>
            <div className="w-full h-[1px] bg-[#ad459e]/20 mt-1" />
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-5xl font-light tracking-tight leading-[1.12] theme-text-dark">
            More Than AI Development.{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              A Smarter Way
            </em>{" "}
            to Grow.
          </h2>

          <h3 className="text-lg sm:text-xl font-medium tracking-tight theme-text-dark">
            We Eliminate Bottlenecks and Unlock Business Potentials.
          </h3>

          <p className="text-sm sm:text-base leading-relaxed theme-text-muted font-normal">
            Time-consuming manual tasks, delayed customer responses, and scattered business information can quietly affect productivity and customer satisfaction. Marketing Potter helps businesses to identify these friction points and explore how intelligent technology can turn them into opportunities for improvement. Our AI automation solutions help streamline repetitive processes, while AI chatbots can provide round-the-clock assistance for common customer enquiries. With RAG-powered knowledge systems, business teams can also retrieve relevant information from connected business documents and knowledge sources more efficiently. By applying these capabilities where they create practical value, we help enterprise teams spend less time on routine work and more time on customer relationships, strategic decisions, and activities that contribute to business growth.
          </p>

          {/* Core Value Highlights List */}
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-5 h-5 shrink-0 mt-0.5 theme-text-primary" />
              <p className="text-sm font-medium theme-text-dark">We focus on business goals, not just technology.</p>
            </div>
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-5 h-5 shrink-0 mt-0.5 theme-text-primary" />
              <p className="text-sm font-medium theme-text-dark">Connect AI with your internal business knowledge.</p>
            </div>
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-5 h-5 shrink-0 mt-0.5 theme-text-primary" />
              <p className="text-sm font-medium theme-text-dark">Bring automation, AI agents, and intelligent chatbots together.</p>
            </div>
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-5 h-5 shrink-0 mt-0.5 theme-text-primary" />
              <p className="text-sm font-medium theme-text-dark">Reduce repetitive work without losing sight of quality.</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4 border-t border-[#ad459e]/20">
            <div>
              <Link
                href="/book-a-demo"
                className="theme-gradient-btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300"
              >
                <span>Partner With Marketing Potter</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* VISUAL DISPLAY COLUMN */}
        <div className="lg:col-span-6 w-full order-1 lg:order-2">
          <div className="relative w-full rounded-[32px] overflow-hidden shadow-2xl border border-[#011120]/10 bg-white/60 p-4 sm:p-6 space-y-4">
            <div className="relative w-full h-[280px] sm:h-[340px] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
                alt="Marketing Potter AI Integration Strategy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/70 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 bg-[#011120]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#fa9756] animate-pulse" /> Business Transformation Engine
              </div>
            </div>

            {/* Console Output Simulation */}
            <div className="p-4 rounded-xl bg-[#011120] text-white space-y-2 font-mono text-xs shadow-inner">
              <div className="flex items-center justify-between opacity-60 text-[10px] uppercase border-b border-white/10 pb-1">
                <span>STRATEGY_HUB // MARKETING_POTTER</span>
                <span className="text-[#fa9756]">STATUS: ACTIVE</span>
              </div>
              <p className="text-[#fa9756]">&gt; Eliminating operational bottlenecks...</p>
              <p className="opacity-80">&gt; Integrating multi-agent automation &amp; RAG layers...</p>
              <p className="opacity-80">&gt; Workflow optimization complete (Focus shift to revenue growth)</p>
            </div>
          </div>
        </div>

      </div>

      </div>
    </section>
  );
}