"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

const AI_SERVICES = [
  {
    tagTop: "Workflow Automation",
    category: "AI-POWERED BUSINESS PROCESSES",
    title:
      "Reduce Repetitive Work With Intelligent AI Workflow Automation",
    href: "/services/ai/ai-automation",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    pill: "AI Workflow Automation",
  },
  {
    tagTop: "Intelligent Agents",
    category: "TASK AUTOMATION & EXECUTION",
    title:
      "Build Custom AI Agents to Handle Multi-Step Business Workflows",
    href: "/services/ai/ai-agents",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
    pill: "Custom AI Agents",
  },
  {
    tagTop: "Business Knowledge",
    category: "RAG & KNOWLEDGE RETRIEVAL",
    title:
      "Turn Business Documents Into Context-Aware AI Answers With RAG",
    href: "/services/ai/rag-development",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop",
    pill: "RAG Development",
  },
  {
    tagTop: "Customer Engagement",
    category: "AI CHATBOTS & CUSTOMER SUPPORT",
    title:
      "Answer Customer Questions Faster With AI-Powered Chatbots",
    href: "/services/ai/chatbots",
    image:
      "https://images.unsplash.com/photo-1714079761488-e0c9b9ac4138?q=80&w=800&auto=format&fit=crop",
    pill: "AI Chatbot Development",
  },
  {
    tagTop: "Custom AI Engineering",
    category: "LLM DEVELOPMENT & INTEGRATION",
    title:
      "Connect LLMs to Your Business Applications, Data, and Workflows",
    href: "/services/ai/llm-integration",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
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
      // Pause auto-sliding if dragging or if hovered over cards
      if (isDragging || isHoveredRef.current) return;

      const totalWidth = track.scrollWidth / 3;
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
  }, [isDragging]);

  return (
    <section className="relative w-full theme-bg-light font-inter-tight theme-text-dark select-none overflow-hidden py-16 sm:py-24">
      {/* SECTION HEADER */}
      <div className="mx-auto w-full max-w-[1366px] px-5 sm:px-10 text-center mb-10 sm:mb-14">
        <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase theme-text-primary block mb-3">
          EXPLORE OUR CAPABILITIES
        </span>
        <h2 className="text-4xl sm:text-6xl font-light tracking-tight theme-text-dark">
          Intelligent{" "}
          <em className="font-instrument-serif italic font-normal theme-gradient-text">
            AI services
          </em>{" "}
          we build
        </h2>
      </div>

      {/* INFINITE SLIDING & DRAGGABLE TRACK */}
      <div
        className="w-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="flex gap-4 sm:gap-6 w-max px-6">
          {INFINITE_SERVICES.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={(e) => {
                if (isDragging) e.preventDefault();
              }}
              className="relative w-[280px] sm:w-[340px] lg:w-[380px] h-[380px] sm:h-[460px] lg:h-[500px] shrink-0 rounded-2xl overflow-hidden group shadow-md border border-[#011120]/10 block"
            >
              {/* Full Card Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:blur-md"
                />
                {/* Dark Brand Overlay for High Contrast & Legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#011120]/80 via-[#011120]/40 to-[#011120]/90 group-hover:bg-[#011120]/70 transition-colors duration-500" />
              </div>

              {/* Card Content Container */}
              <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between text-white">
                {/* Top Badge / Brand Name */}
                <div className="text-base sm:text-lg font-semibold tracking-tight text-white/90">
                  {item.tagTop}
                </div>

                {/* Bottom Title, Category & Pill Tag */}
                <div className="flex flex-col items-start gap-2">
                  <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#fa9756]">
                    {item.category}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-instrument-serif leading-snug font-normal text-white group-hover:text-white/95 transition-colors">
                    {item.title}
                  </h3>

                  {/* Pill Link Badge (Reveals/Highlights on Hover using Primary Color Accent) */}
                  {item.pill && (
                    <div className="mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span className="inline-block text-xs font-medium px-3.5 py-1 rounded-full border border-white/30 bg-[#ad459e]/20 backdrop-blur-md text-white group-hover:bg-[#ad459e] group-hover:border-[#ad459e] transition-all duration-200 shadow-sm">
                        {item.pill}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}