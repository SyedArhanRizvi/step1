"use client";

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
  FiCheckCircle 
} from "react-icons/fi";

const DEFAULT_AI_MARQUEE_ITEMS = [
  {
    label: "AI Automation",
    subtitle: "Automate complex business processes seamlessly",
    href: "/services/ai/ai-automation",
    icon: FiZap,
    badge: "New",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=300&auto=format&fit=crop",
  },
  {
    label: "AI Agents",
    subtitle: "Autonomous intelligent agents to handle tasks",
    href: "/services/ai/ai-agents",
    icon: FiSettings,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=300&auto=format&fit=crop",
  },
  {
    label: "RAG Development",
    subtitle: "Supercharge insights using your internal data",
    href: "/services/ai/rag-development",
    icon: FiCpu,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=300&auto=format&fit=crop",
  },
  {
    label: "Chatbots",
    subtitle: "Conversational AI assistants available 24/7",
    href: "/services/ai/chatbots",
    icon: FiMessageSquare,
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=300&auto=format&fit=crop",
  },
  {
    label: "LLM Integration",
    subtitle: "Embed OpenAI, Claude, or custom LLMs into apps",
    href: "/services/ai/llm-integration",
    icon: FiCpu,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=300&auto=format&fit=crop",
  },
  {
    label: "GenAI Applications",
    subtitle: "Custom generative text, image, and data tools",
    href: "/services/ai/genai-applications",
    icon: FiZap,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop",
  },
];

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

export default function S1({
  tagline = "AI AGENTS THAT WORK BEYOND AUTOMATION",
  titlePrefix = "Stop Managing Every Task. Let Intelligent AI Agents",
  titleItalic = "Take the Lead",
  titleSuffix = "",
  description = "The nature of business is changing. Being able to respond quickly is providing an edge. Manual processes will take up a lot of time. Intelligent AI agents can process information, organize, and manage your workflow throughout your business. With Marketing Potter we can help you implement bespoke AI agent solutions to help you streamline your processes, become more responsive, and get your business ready for the next step. Start working smarter with the systems you build.",
  backgroundImage = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop",
  marqueeItems = DEFAULT_AI_MARQUEE_ITEMS,
  serviceName = "AI Agents",
  cards = DEFAULT_CARDS,
}) {
  const marqueeTrackRef = useRef(null);
  const tweenRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  // GSAP Infinite Scroll Directional Marquee
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;

    let tween;

    const timer = setTimeout(() => {
      const totalWidth = track.scrollWidth / 2;

      gsap.set(track, { x: -totalWidth });

      tween = gsap.to(track, {
        x: 0,
        duration: 32,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => {
            const val = parseFloat(x);
            return ((val % totalWidth) - totalWidth) % totalWidth;
          }),
        },
      });

      tweenRef.current = tween;
    }, 150);

    let lastY = window.scrollY;
    let lastDir = 0;

    const handleScroll = () => {
      const y = window.scrollY;
      const dir = y > lastY ? 1 : y < lastY ? -1 : lastDir;

      if (dir !== 0 && dir !== lastDir && tweenRef.current) {
        gsap.to(tweenRef.current, {
          timeScale: dir === 1 ? -1 : 1,
          duration: 0.4,
          overwrite: "auto",
        });
        lastDir = dir;
      }
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      if (tween) tween.kill();
    };
  }, [marqueeItems]);

  const duplicatedMarquee = [...marqueeItems, ...marqueeItems];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
  };

  return (
    <section className="relative w-full min-h-screen background-color2 font-inter-tight normal-text pt-18 pb-12 sm:pb-16 flex flex-col justify-between overflow-hidden">
      
      {/* BACKGROUND IMAGE WITH LIGHTING OVERLAYS */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src={backgroundImage}
          alt="AI Sub Service Background"
          className="w-full h-full object-cover object-center opacity-15 filter brightness-90 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#8ecad6]/80 via-[#8ecad6]/95 to-[#8ecad6]" />
        <div className="absolute inset-0 bg-[radial-gradient(#091e1c_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />
      </div>

      {/* MAIN HERO CONTENT */}
      <div className="mx-auto w-full max-w-[1366px] px-5 sm:px-10 lg:px-16 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Storytelling Narrative & Cards */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 sm:space-y-8">
            
            {/* Tagline Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-[#091e1c]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#091e1c] bg-white/40 backdrop-blur-md shadow-xs">
              <FiStar className="h-3.5 w-3.5 theme-text-secondary animate-spin-slow" />
              {tagline}
            </span>

            {/* Main Story Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.08] text-[#091e1c]">
              {titlePrefix}{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-text">
                {titleItalic}
              </em>{" "}
              {titleSuffix}
            </h1>

            {/* Narrative */}
            <p className="text-[#091e1c]/85 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
              {description}
            </p>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-2">
              {cards.map((card, index) => {
                const CardIcon = index === 0 ? FiDatabase : FiShield;
                return (
                  <div key={card.id || index} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/30 backdrop-blur-xs border border-[#091e1c]/10">
                    <CardIcon className="w-5 h-5 theme-text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#091e1c]">{card.title}</h4>
                      <p className="text-xs opacity-75 mt-0.5">{card.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* RIGHT COLUMN: Quick Service Inquiry Form */}
          <div className="lg:col-span-5 w-full relative">
            <div className="relative w-full bg-white/70 backdrop-blur-xl rounded-[28px] p-6 sm:p-8 border border-white/60 shadow-2xl">
              
              {/* Form Decorative Lighting */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ad459e]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-3 mb-6">
                <span className="text-[11px] font-bold tracking-widest uppercase theme-text-primary block">
                  START YOUR PROJECT
                </span>
                <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-[#091e1c]">
                  Accelerate your{" "}
                  <em className="font-instrument-serif italic font-normal theme-gradient-text">
                    {serviceName}
                  </em>
                </h3>
                <p className="text-xs sm:text-sm opacity-75 leading-normal text-[#091e1c]">
                  Send us your requirement and our AI engineering team will prepare an architectural roadmap for you.
                </p>
              </div>

              {formSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#ad459e] text-white flex items-center justify-center shadow-md">
                    <FiCheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-semibold text-[#091e1c]">Inquiry Received!</h4>
                  <p className="text-xs opacity-80 max-w-xs text-[#091e1c]">
                    Our AI consultants are reviewing your details. Expect an email reply within 4 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#091e1c] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#091e1c]/15 text-sm text-[#091e1c] placeholder-[#091e1c]/40 focus:outline-none focus:ring-2 focus:ring-[#ad459e] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#091e1c] mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#091e1c]/15 text-sm text-[#091e1c] placeholder-[#091e1c]/40 focus:outline-none focus:ring-2 focus:ring-[#ad459e] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#091e1c] mb-1.5">
                      Project Requirement
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder={`Tell us about your ${serviceName} goals or existing data stack...`}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#091e1c]/15 text-sm text-[#091e1c] placeholder-[#091e1c]/40 focus:outline-none focus:ring-2 focus:ring-[#ad459e] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full theme-gradient-btn inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-semibold text-sm transition-all shadow-md mt-2 group"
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

      {/* INFINITE DYNAMIC AI SERVICES MARQUEE */}
      <div className="w-full relative z-10 pt-12 sm:pt-16 overflow-hidden">
        
        {/* Edge Gradients matching background */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#8ecad6] via-[#8ecad6]/80 to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#8ecad6] via-[#8ecad6]/80 to-transparent z-20" />

        <div className="relative w-full overflow-hidden py-2">
          <div
            ref={marqueeTrackRef}
            className="flex items-center gap-3 sm:gap-5 w-max will-change-transform"
          >
            {duplicatedMarquee.map((item, idx) => {
              const IconComponent = item.icon || FiCpu;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  className="group relative flex items-center gap-4 bg-white/80 hover:bg-white border border-[#091e1c]/15 hover:border-[#ad459e]/50 px-4 py-3 sm:px-5 sm:py-3.5 rounded-[20px] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 shrink-0 backdrop-blur-md"
                >
                  {/* Thumbnail / Icon Badge */}
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-[#091e1c] text-white flex items-center justify-center shrink-0 shadow-xs">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.label}
                        className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <IconComponent className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Service Info */}
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-[#091e1c] whitespace-nowrap group-hover:theme-text-primary transition-colors">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="bg-[#fa9756] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <span className="text-[11px] text-[#091e1c]/70 font-normal line-clamp-1 max-w-[220px] hidden sm:block">
                        {item.subtitle}
                      </span>
                    )}
                  </div>

                  {/* Arrow Icon */}
                  <div className="w-7 h-7 rounded-full bg-[#091e1c]/5 group-hover:bg-[#ad459e] text-[#091e1c] group-hover:text-white flex items-center justify-center transition-colors shrink-0 ml-1">
                    <FiArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
