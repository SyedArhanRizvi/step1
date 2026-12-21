"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { FiArrowUpRight } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

const AI_SERVICES = [
  {
    tagTop: "Workflow Automation",
    category: "AI-POWERED BUSINESS PROCESSES",
    title: "Reduce Repetitive Work With Intelligent AI Workflow Automation",
    href: "/ai-solutions/ai-automation",
    image: "/ai-solutions/Neon AI Assistant Multitasking Hub.png",
    pill: "AI Automation",
    badge: "New",
  },
  {
    tagTop: "Intelligent Agents",
    category: "TASK AUTOMATION & EXECUTION",
    title: "Build Custom AI Agents to Handle Multi-Step Business Workflows",
    href: "/ai-solutions/ai-agents",
    image: "/ai-solutions/Futuristic Multitasking Robot Assistant.png",
    pill: "AI Agents",
    badge: "Hot",
  },
  {
    tagTop: "Business Knowledge",
    category: "RAG & KNOWLEDGE RETRIEVAL",
    title: "Turn Business Documents Into Context-Aware AI Answers With RAG",
    href: "/ai-solutions/rag-development",
    image: "/ai-solutions/Neon AI Knowledge Hub.png",
    pill: "RAG Development",
  },
  {
    tagTop: "Customer Engagement",
    category: "AI CHATBOTS & CUSTOMER SUPPORT",
    title: "Answer Customer Questions Faster With AI-Powered Chatbots",
    href: "/ai-solutions/chatbots",
    image: "/ai-solutions/Neon 24_7 AI Chatbot Assistant.png",
    pill: "Chatbots",
  },
  {
    tagTop: "Custom AI Engineering",
    category: "LLM DEVELOPMENT & INTEGRATION",
    title: "Connect LLMs to Your Business Applications, Data, and Workflows",
    href: "/ai-solutions/llm-integration",
    image: "/ai-solutions/Neon AI Ecosystem Brain.png",
    pill: "LLM Integration",
  },
];

const INFINITE_SERVICES = [...AI_SERVICES, ...AI_SERVICES, ...AI_SERVICES];

export default function AiServicesSlider() {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const isHoveredRef = useRef(false);
  const scrollDirectionRef = useRef("down");
  const lastScrollY = useRef(0);
  const draggableInstance = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY.current) {
          scrollDirectionRef.current = "down";
        } else if (currentScrollY < lastScrollY.current) {
          scrollDirectionRef.current = "up";
        }
        lastScrollY.current = currentScrollY;
      };

      window.addEventListener("scroll", handleScroll, { passive: true });

      let currentX = 0;
      const baseSpeed = 1.2;

      const updateSlider = () => {
        if (isDragging || isHoveredRef.current) return;

        const totalWidth = track.scrollWidth / 3;
        if (!totalWidth) return;

        const directionMultiplier = scrollDirectionRef.current === "down" ? -1 : 1;
        currentX += baseSpeed * directionMultiplier;

        if (currentX <= -totalWidth * 2) {
          currentX = -totalWidth;
        } else if (currentX >= 0) {
          currentX = -totalWidth;
        }

        gsap.set(track, { x: currentX });
      };

      gsap.ticker.add(updateSlider);

      const draggable = Draggable.create(track, {
        type: "x",
        inertia: true,
        onDragStart: () => setIsDragging(true),
        onDragEnd: function () {
          setIsDragging(false);
          currentX = this.x;
        },
        onDrag: function () {
          currentX = this.x;
        },
      });

      draggableInstance.current = draggable[0];

      return () => {
        window.removeEventListener("scroll", handleScroll);
        gsap.ticker.remove(updateSlider);
        if (draggableInstance.current) {
          draggableInstance.current.kill();
        }
      };
    });

    return () => mm.revert();
  }, [isDragging]);

  return (
    <section className="relative w-full theme-bg-light font-inter-tight theme-text-dark select-none overflow-hidden py-14 sm:py-20 lg:py-24 border-b border-[#011120]/15">
      {/* SECTION HEADER */}
      <div className="mx-auto w-full max-w-[1366px] px-4 sm:px-8 lg:px-10 text-center mb-10 sm:mb-12 lg:mb-14">
        <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase theme-text-primary block mb-3">
          EXPLORE OUR CAPABILITIES
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight theme-text-dark">
          Intelligent{" "}
          <em className="font-instrument-serif italic font-normal theme-gradient-text">
            AI services
          </em>{" "}
          we build
        </h2>
      </div>

      {/* MOBILE & TABLET (< lg): Extra-Tall Glass Cards With Default Blur */}
      <div className="mx-auto w-full max-w-[1366px] px-4 sm:px-8 lg:hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {AI_SERVICES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col justify-between min-h-[520px] sm:min-h-[540px] overflow-hidden rounded-2xl border border-white/20 bg-[#011120]/35 backdrop-blur-md shadow-md transition-transform duration-300 active:scale-[0.99]"
            >
              {/* Full Card Background Image (Blurred by default on mobile/tablet) */}
              <img loading="lazy" decoding="async"
                src={item.image}
                alt={`${item.title} services in Greater Noida — AI solutions by Marketing Potter`} title={item.title}
                className="absolute inset-0 h-full w-full object-cover object-top blur-[2px] scale-105 transition-transform duration-500 ease-out group-hover:scale-110"
              />
              {/* Translucent Glass Tint */}
              <div className="absolute inset-0 bg-[#011120]/30 pointer-events-none" />

              {/* Top Row */}
              <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#011120]/45 backdrop-blur-md border border-white/20 px-3 py-1 text-xs font-semibold tracking-tight text-white">
                  {item.tagTop}
                </span>

                {item.badge && (
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Bottom Glass Content Panel */}
              <div className="relative z-10 m-3 sm:m-4 mt-auto rounded-xl bg-[#011120]/50 backdrop-blur-md border border-white/15 p-4 sm:p-5 flex flex-col gap-2">
                <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.15em] uppercase text-[#fa9756] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                  {item.category}
                </span>

                <h3 className="text-lg sm:text-xl font-instrument-serif leading-[1.28] font-normal text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {item.title}
                </h3>

                <div className="pt-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#ad459e]/90 to-[#fa9756]/90 text-white shadow-sm">
                    <span>{item.pill}</span>
                    <FiArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* DESKTOP (lg+): Infinite Sliding & Draggable Track (Blur Only on Hover) */}
      <div
        className="hidden lg:block w-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="flex items-stretch gap-6 w-max px-6">
          {INFINITE_SERVICES.map((item, index) => (
            <Link
              key={`${item.href}-${index}`}
              href={item.href}
              onClick={(e) => {
                if (isDragging) e.preventDefault();
              }}
              className="relative w-[390px] h-[520px] shrink-0 rounded-2xl overflow-hidden group shadow-lg border border-white/20 bg-[#011120]/40 backdrop-blur-md flex flex-col justify-between"
            >
              {/* Full Card Background Image (No default blur after lg; blurs only on hover) */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img loading="lazy" decoding="async"
                  src={item.image}
                  alt={`${item.title} services in Greater Noida — AI solutions by Marketing Potter`} title={item.title}
                  className="w-full h-full object-cover object-top blur-none transition-all duration-500 ease-out lg:group-hover:scale-105 lg:group-hover:blur-md"
                />
                {/* Translucent Glass Overlay */}
                <div className="absolute inset-0 bg-[#011120]/30 transition-all duration-500 ease-out lg:group-hover:bg-[#011120]/65 pointer-events-none" />
              </div>

              {/* Top Badge Row */}
              <div className="relative z-10 p-6 flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#011120]/50 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-sm font-semibold tracking-tight text-white shadow-sm">
                  {item.tagTop}
                </span>

                {item.badge && (
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Content: Sits at bottom by default, smoothly moves & aligns to center on hover */}
              <div className="relative z-10 mt-auto p-6 flex flex-col items-start text-left gap-2.5 transition-all duration-500 ease-out lg:group-hover:-translate-y-16 lg:group-hover:items-center lg:group-hover:text-center">
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#fa9756] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  {item.category}
                </span>

                <h3 className="text-2xl font-instrument-serif leading-[1.28] font-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  {item.title}
                </h3>

                {/* Click Link Pill: Appears smoothly on hover */}
                <div className="mt-2 max-h-0 opacity-0 translate-y-3 overflow-hidden transition-all duration-500 ease-out lg:group-hover:max-h-14 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-[#ad459e] to-[#fa9756] text-white shadow-md">
                    <span>{item.pill}</span>
                    <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 lg:group-hover:translate-x-0.5 lg:group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}