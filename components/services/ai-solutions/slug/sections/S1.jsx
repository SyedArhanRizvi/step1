"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  FiStar,
  FiArrowUpRight,
  FiZap,
  FiSettings,
  FiCpu,
  FiMessageSquare,
  FiSend,
  FiShield,
  FiDatabase,
  FiCheckCircle,
} from "react-icons/fi";

const AI_SOLUTIONS_DATA = {
  id: "ai",
  title: "AI Solutions",
  subtitle: "Integrate generative AI, smart agents, and workflow automations.",
  link: "/ai-solutions",
  icon: FiCpu,
  items: [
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
  ],
};

const DEFAULT_CARDS = [
  {
    id: "agent-card-1",
    title: "Automate Complex Tasks With AI Agents",
    description:
      "Utilise AI agents to perform tasks, handle multi-step tasks, and automate repetitive processes within your business.",
  },
  {
    id: "agent-card-2",
    title: "Connect Your Entire Business Workflow",
    description:
      "Use APIs, Business Applications and AI Agents to work together to automate tasks.",
  },
];

// Marquee tuning
const MARQUEE_COPIES = 6; // enough copies to cover very wide screens
const MARQUEE_SPEED = 55; // px per second
const MARQUEE_LERP = 0.08; // smoothing for speed / direction changes

const inputClass =
  "w-full px-4 py-2.5 sm:py-3 rounded-xl bg-white/[0.07] border border-white/15 text-sm text-white placeholder-white/40 transition-all hover:border-white/25 focus:outline-none focus:border-[#ad459e]/70 focus:ring-2 focus:ring-[#ad459e]/60";

const labelClass =
  "block text-xs font-semibold uppercase tracking-wider text-white/85 mb-1.5";

export default function S1({
  tagline = "AI AGENTS THAT WORK BEYOND AUTOMATION",
  titlePrefix = "Stop Managing Every Task. Let Intelligent AI Agents",
  titleItalic = "Take the Lead",
  titleSuffix = "",
  description = "The nature of business is changing. Being able to respond quickly is providing an edge. Manual processes will take up a lot of time. Intelligent AI agents can process information, organize, and manage your workflow throughout your business. With Marketing Potter we can help you implement bespoke AI agent solutions to help you streamline your processes, become more responsive, and get your business ready for the next step. Start working smarter with the systems you build.",
  marqueeItems = AI_SOLUTIONS_DATA.items,
  serviceName = "AI Agents",
  cards = DEFAULT_CARDS,
}) {
  const marqueeTrackRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Smooth, jitter-free infinite marquee driven by a single GSAP ticker
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track || !marqueeItems.length) return;

    const count = marqueeItems.length;
    let period = 0; // exact distance of one full set (includes gaps)
    let x = 0;
    let velocity = -MARQUEE_SPEED; // current px/s (negative = moving left)
    let targetDir = -1;

    const measure = () => {
      const first = track.children[0];
      const next = track.children[count];
      if (!first || !next) return;
      period = next.offsetLeft - first.offsetLeft;
      if (period > 0) x = ((x % period) - period) % period;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    if (document.fonts?.ready) document.fonts.ready.then(measure);

    // Direction follows scroll direction, eased (never hard-stops)
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 2) {
        targetDir = y > lastY ? -1 : 1;
        lastY = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = (_time, deltaTime) => {
      if (!period) return;
      const dt = Math.min(deltaTime, 50) / 1000; // clamp after tab switches
      const targetVelocity = targetDir * MARQUEE_SPEED;
      velocity += (targetVelocity - velocity) * (1 - Math.pow(1 - MARQUEE_LERP, dt * 60));

      x += velocity * dt;
      if (x <= -period) x += period;
      else if (x > 0) x -= period;

      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [marqueeItems]);

  const duplicatedMarquee = Array.from({ length: MARQUEE_COPIES }).flatMap(
    (_, copy) => marqueeItems.map((item) => ({ ...item, copy }))
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      return;
    }
    try {
      await submitEnquiry({ source: "ai-solutions", ...formData });
      setFormSubmitted(true);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    }
  };

  return (
    <section
      aria-label={AI_SOLUTIONS_DATA.title}
      className="relative w-full min-h-[100svh] bg-[#011120] font-inter-tight text-white pt-24 lg:pt-20 pb-8 sm:pb-12 flex flex-col justify-between overflow-hidden isolate"
    >
      {/* AI LAYER DARK GRADIENT BACKGROUND */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#011120] via-[#07192e] to-[#020b14]" />
        <div className="absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#ad459e]/20 blur-3xl transform-gpu" />
        <div className="absolute top-1/3 -right-16 sm:right-0 w-72 sm:w-[420px] h-72 sm:h-[420px] rounded-full bg-[#fa9756]/15 blur-3xl transform-gpu" />
        <div className="absolute bottom-0 left-1/3 w-80 sm:w-[460px] h-64 rounded-full bg-[#0ea5e9]/10 blur-3xl transform-gpu" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_85%)]" />
      </div>

      {/* MAIN HERO CONTENT */}
      <div className="mx-auto w-full max-w-[1366px] px-4 sm:px-8 lg:px-16 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 xl:gap-16 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-7 min-w-0">
            {/* Tagline Badge */}
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white bg-white/[0.06] backdrop-blur-md">
              <FiStar className="h-3.5 w-3.5 text-[#fa9756] shrink-0" />
              <span className="leading-snug">{tagline}</span>
            </span>

            {/* Main Story Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-light tracking-tight leading-[1.1] text-white ">
              {titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                {titleItalic}
              </em>{" "}
              {titleSuffix}
            </h1>

            {/* Narrative */}
            <p className="text-white/80 text-sm sm:text-base lg:text-lg font-normal leading-relaxed max-w-2xl">
              {description}
            </p>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full pt-1">
              {cards.map((card, index) => {
                const CardIcon = index === 0 ? FiDatabase : FiShield;
                return (
                  <div
                    key={card.id || index}
                    className="group flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/[0.05] backdrop-blur-md border border-white/10 transition-all duration-300 hover:bg-white/[0.08] hover:border-[#fa9756]/40 hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ad459e]/30 to-[#fa9756]/20 border border-white/15 flex items-center justify-center shrink-0">
                      <CardIcon className="w-[18px] h-[18px] text-[#fa9756]" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-semibold text-white leading-snug">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Quick Service Inquiry Form */}
          <div className="lg:col-span-5 w-full relative min-w-0">
            {/* Gradient border wrapper */}
            <div className="relative w-full rounded-2xl sm:rounded-[28px] p-px bg-gradient-to-br from-white/25 via-white/5 to-[#ad459e]/40 shadow-2xl shadow-black/40">
              <div className="relative w-full bg-[#061526]/90 backdrop-blur-xl rounded-[15px] sm:rounded-[27px] p-5 sm:p-8 overflow-hidden">
                <div className="absolute -top-8 -right-8 w-40 h-40 bg-[#ad459e]/20 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#fa9756]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-2.5 mb-5 sm:mb-6 relative z-10">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[#fa9756] block">
                    START YOUR PROJECT
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white leading-tight">
                    Accelerate your{" "}
                    <em className="font-instrument-serif italic font-normal theme-gradient-text">
                      {serviceName}
                    </em>
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Send us your requirement and we will review it and
                    reply with the next steps for your workflow.
                  </p>
                </div>

                {formSubmitted ? (
                  <div
                    role="status"
                    className="py-10 sm:py-12 flex flex-col items-center justify-center text-center space-y-3 relative z-10"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] text-white flex items-center justify-center shadow-md">
                      <FiCheckCircle className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-white">
                      Inquiry Received!
                    </h4>
                    <p className="text-xs sm:text-sm text-white/75 max-w-xs">
                      Thanks — your enquiry has been received. We will
                      reply on the contact details you shared.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-3.5 sm:space-y-4 relative z-10"
                  >
                    <div>
                      <label htmlFor="s1-name" className={labelClass}>
                        Full Name
                      </label>
                      <input
                        id="s1-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="e.g. Alex Rivera"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div className="min-w-0">
                        <label htmlFor="s1-email" className={labelClass}>
                          Work Email
                        </label>
                        <input
                          id="s1-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="alex@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div className="min-w-0">
                        <label htmlFor="s1-phone" className={labelClass}>
                          Phone Number
                        </label>
                        <input
                          id="s1-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          placeholder="+91 76683 62967"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="s1-message" className={labelClass}>
                        Project Message
                      </label>
                      <textarea
                        id="s1-message"
                        name="message"
                        required
                        rows={3}
                        placeholder={`Tell us about your ${serviceName} goals or existing data stack...`}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full theme-gradient-btn inline-flex items-center justify-center gap-2.5 py-3 sm:py-3.5 px-6 rounded-xl font-semibold text-sm text-white transition-all shadow-lg shadow-[#ad459e]/20 hover:shadow-[#ad459e]/40 hover:brightness-110 active:scale-[0.99] mt-1 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061526]"
                    >
                      <span>Request Technical Roadmap</span>
                      <FiSend className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INFINITE AI SOLUTIONS MARQUEE */}
      <div className="w-full relative z-10 pt-10 sm:pt-14">
        <div className="mx-auto w-full max-w-[1366px] px-4 sm:px-8 lg:px-16 mb-3 flex items-center justify-between gap-4">
          <Link
            href={AI_SOLUTIONS_DATA.link}
            title={`${AI_SOLUTIONS_DATA.title} - ${AI_SOLUTIONS_DATA.subtitle}`}
            className="text-xs font-semibold uppercase tracking-widest text-[#fa9756] hover:underline underline-offset-4"
          >
            {AI_SOLUTIONS_DATA.title}
          </Link>
          <span className="text-[11px] text-white/60 hidden sm:inline text-right">
            {AI_SOLUTIONS_DATA.subtitle}
          </span>
        </div>

        {/* Mask-based edge fade: no overlay layers, blends with any backdrop */}
        <div
          className="relative w-full overflow-hidden py-2"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <div
            ref={marqueeTrackRef}
            className="flex items-center gap-3 sm:gap-4 w-max"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            {duplicatedMarquee.map((item, idx) => {
              const IconComponent = item.icon || FiCpu;
              const linkTitle = `${item.label} - ${item.subtitle}`;
              const isClone = item.copy > 0;

              return (
                <Link
                  key={`${item.href}-${idx}`}
                  href={item.href}
                  title={linkTitle}
                  aria-label={isClone ? undefined : linkTitle}
                  aria-hidden={isClone ? "true" : undefined}
                  tabIndex={isClone ? -1 : undefined}
                  className="group relative flex items-center gap-3 sm:gap-3.5 bg-[#0b2037] hover:bg-[#10294a] border border-white/15 hover:border-[#fa9756]/60 px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-2xl transition-colors duration-300 shrink-0"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#ad459e]/30 to-[#fa9756]/20 border border-white/15 text-[#fa9756] flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap group-hover:text-[#fa9756] transition-colors">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="bg-gradient-to-r from-[#ad459e] to-[#fa9756] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <span className="text-[11px] text-white/65 font-normal line-clamp-1 max-w-[180px] sm:max-w-[230px]">
                        {item.subtitle}
                      </span>
                    )}
                  </div>

                  <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#fa9756] text-white group-hover:text-[#011120] flex items-center justify-center transition-colors shrink-0 ml-1">
                    <FiArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}