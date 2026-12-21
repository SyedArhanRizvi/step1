"use client";

import React, { memo, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { FiArrowUpRight } from "react-icons/fi";

// 1 = down/right movement, -1 = up/left movement
const DIRECTION_MULTIPLIER = { down: 1, up: -1 };

// Static data lives outside the component: no state, no re-creation per render
const COLUMNS = [
  {
    id: "col-1",
    direction: "down", // Desktop (lg+): top->bottom | Mobile/Tablet: left->right
    duration: 34,
    offset: false,
    cards: [
      {
        id: "seo-aeo-geo",
        title: "SEO, AEO & GEO Services",
        link: "/digital-marketing/seo-services",
        tag: "SEO & Search Growth",
        img: "/home/s1/marketing-potter-seo-aeo-geo-services.jpg",
        alt: "SEO, AEO and GEO services by Marketing Potter for businesses in Delhi NCR",
        imageTitle: "SEO, AEO & GEO Services in Delhi NCR | Marketing Potter",
      },
      {
        id: "web-development",
        title: "Web Development",
        link: "/website-devlopment",
        tag: "Website Engineering",
        img: "/home/s1/marketing-potter-web-development-service.jpg",
        alt: "Website development services by Marketing Potter for Delhi NCR businesses",
        imageTitle: "Web Development Services in Delhi NCR | Marketing Potter",
      },
      {
        id: "digital-marketing",
        title: "Digital Marketing",
        link: "/digital-marketing",
        tag: "SEO, Google Ads & Meta Ads",
        img: "/home/s1/marketing-potter-digital-marketing-agency.jpg",
        alt: "Digital marketing agency services including SEO, Google Ads and Meta Ads in Delhi NCR",
        imageTitle: "Digital Marketing Agency in Delhi NCR | Marketing Potter",
      },
    ],
  },
  {
    id: "col-2",
    direction: "up", // Desktop (lg+): bottom->top | Mobile/Tablet: right->left
    duration: 28,
    offset: true,
    cards: [
      {
        id: "lead-generation",
        title: "Lead Generation",
        link: "/digital-marketing/lead-generation",
        tag: "Customer Acquisition",
        img: "/home/s1/marketing-potter-lead-generation-services.jpg",
        alt: "Lead generation services for Delhi NCR businesses using SEO and paid advertising",
        imageTitle: "Lead Generation Services in Delhi NCR | Marketing Potter",
      },
      {
        id: "creative-services",
        title: "Creative Services",
        link: "/creative-services",
        tag: "Creative Strategy",
        img: "/home/s1/marketing-potter-creative-services.jpg",
        alt: "Creative and digital marketing services by Marketing Potter for growing businesses",
        imageTitle: "Creative Services for Digital Growth | Marketing Potter",
      },
      {
        id: "custom-software",
        title: "Custom Software Development",
        link: "/custom-software",
        tag: "Software Engineering",
        img: "/home/s1/marketing-potter-custom-software-development-services.jpg",
        alt: "Custom software development services by Marketing Potter for businesses in Delhi NCR",
        imageTitle: "Custom Software Development in Delhi NCR | Marketing Potter",
      },
    ],
  },
  {
    id: "col-3",
    direction: "down", // Desktop (lg+): top->bottom | Mobile/Tablet: left->right
    duration: 40,
    offset: false,
    cards: [
      {
        id: "ai-solutions",
        title: "AI Solutions",
        link: "/ai-solutions",
        tag: "AI & Automation",
        img: "/home/s1/marketing-potter-ai-solutions.jpg",
        alt: "AI solutions and business automation services from Marketing Potter in Delhi NCR",
        imageTitle: "AI Solutions & Automation | Marketing Potter",
      },
      {
        id: "ecommerce-development",
        title: "E-commerce Development",
        link: "/website-devlopment/ecommerce-website",
        tag: "Online Store Development",
        img: "/home/s1/marketing-potter-ecommerce-development-services.jpg",
        alt: "E-commerce website development services for Delhi NCR retail brands and online stores",
        imageTitle: "E-commerce Development in Delhi NCR | Marketing Potter",
      },
      {
        id: "mobile-app-development",
        title: "Mobile App Development",
        link: "/app-development",
        tag: "Mobile Engineering",
        img: "/home/s1/marketing-potter-mobile-app-development-service.jpg",
        alt: "Mobile app development services by Marketing Potter for businesses in Delhi NCR",
        imageTitle: "Mobile App Development in Delhi NCR | Marketing Potter",
      },
      {
        id: "llm-integration",
        title: "LLM Integration",
        link: "/ai-solutions/llm-integration",
        tag: "AI Engineering",
        img: "/home/s1/marketing-potter-llm-integration-service.jpg",
        alt: "Large language model integration services for AI-powered business applications",
        imageTitle: "LLM Integration & AI Engineering | Marketing Potter",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Slider: memoized, zero state, smooth GSAP ticker loop               */
/* ------------------------------------------------------------------ */
const Slider = memo(function Slider() {
  const trackRefs = useRef([]);
  const stateRefs = useRef([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobileOrTab: "(max-width: 1023px)",
        isDesktop: "(min-width: 1024px)",
      },
      (context) => {
        const { isMobileOrTab } = context.conditions;
        const axis = isMobileOrTab ? "x" : "y";

        // Shared direction multiplier (1 / -1) eased on scroll direction change
        const scrollState = { dir: 1 };

        const items = COLUMNS.map((column, i) => {
          const el = trackRefs.current[i];
          if (!el) return null;

          const item = {
            el,
            base: DIRECTION_MULTIPLIER[column.direction],
            duration: column.duration,
            pos: 0,
            size: 0,
            speedScale: 1, // smoothly eases to 0 on column hover
            set: gsap.quickSetter(el, axis, "px"),
          };
          stateRefs.current[i] = item;
          return item;
        }).filter(Boolean);

        // Measure exact half-track size so loop wraps seamlessly
        const measure = () => {
          items.forEach((it) => {
            const nextSize =
              (isMobileOrTab ? it.el.scrollWidth : it.el.scrollHeight) / 2;
            if (nextSize > 0) {
              if (it.size > 0) {
                it.pos = (it.pos / it.size) * nextSize;
              }
              it.size = nextSize;
            }
          });
        };
        measure();

        const ro =
          typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(measure)
            : null;
        items.forEach((it) => ro && ro.observe(it.el));
        window.addEventListener("resize", measure, { passive: true });

        // Continuous ticker loop (never hits an end or stutters)
        const tick = (_time, deltaTime) => {
          const dt = Math.min(deltaTime, 100) / 1000;
          for (let i = 0; i < items.length; i++) {
            const it = items[i];
            if (!it.size) continue;
            const speed = it.size / it.duration;
            it.pos =
              (it.pos +
                it.base * scrollState.dir * it.speedScale * speed * dt) %
              it.size;
            it.set(it.pos < 0 ? it.pos : it.pos - it.size);
          }
        };
        gsap.ticker.add(tick);

        // Scroll direction smoothly reverses marquee
        let lastY = window.scrollY;
        let currentDirection = 1;
        let scrollTimeout;

        const handleScroll = () => {
          const y = window.scrollY;
          const diff = y - lastY;

          if (Math.abs(diff) > 5) {
            const newDirection = diff > 0 ? 1 : -1;
            if (newDirection !== currentDirection) {
              currentDirection = newDirection;
              gsap.to(scrollState, {
                dir: currentDirection,
                duration: 0.6,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
            lastY = y;
          }

          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => {
            lastY = window.scrollY;
          }, 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
          gsap.ticker.remove(tick);
          gsap.killTweensOf(scrollState);
          items.forEach((it) => gsap.killTweensOf(it));
          ro && ro.disconnect();
          window.removeEventListener("resize", measure);
          window.removeEventListener("scroll", handleScroll);
          clearTimeout(scrollTimeout);
        };
      }
    );

    return () => mm.revert();
  }, []);

  const handleMouseEnterTrack = (index) => {
    const item = stateRefs.current[index];
    if (item) {
      gsap.to(item, { speedScale: 0, duration: 0.35, overwrite: "auto" });
    }
  };

  const handleMouseLeaveTrack = (index) => {
    const item = stateRefs.current[index];
    if (item) {
      gsap.to(item, { speedScale: 1, duration: 0.45, overwrite: "auto" });
    }
  };

  return (
    <div
      className="relative flex w-full flex-col gap-3.5 sm:gap-4 lg:grid lg:h-[min(78vh,740px)] lg:grid-cols-3 lg:gap-4
        before:pointer-events-none before:absolute before:-inset-y-2 before:-left-4 before:z-10 before:w-10
      "
    >
      {COLUMNS.map((column, i) => (
        <div
          key={column.id}
          className={`relative w-full overflow-hidden lg:h-full lg:overflow-visible ${
            column.offset ? "lg:-translate-y-[4%]" : ""
          }`}
          onMouseEnter={() => handleMouseEnterTrack(i)}
          onMouseLeave={() => handleMouseLeaveTrack(i)}
        >
          <div
            className="flex flex-row gap-3.5 will-change-transform sm:gap-4 lg:flex-col"
            ref={(el) => (trackRefs.current[i] = el)}
          >
            {[...column.cards, ...column.cards].map((card, dupIndex) => {
              const isClone = dupIndex >= column.cards.length;
              return (
                <Link
                  key={`${card.id}-${dupIndex}`}
                  href={card.link}
                  title={card.imageTitle}
                  draggable={false}
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : undefined}
                  className="group relative block aspect-[4/5] w-44 flex-shrink-0 overflow-hidden rounded-2xl border border-[#011120]/10 theme-bg-dark text-left shadow-sm transition-[border-color,box-shadow] duration-500 ease-out hover:border-[#ad459e]/60 hover:shadow-[0_18px_35px_-12px_rgba(1,17,32,0.4)] sm:w-56 md:w-64 lg:aspect-[3/4] lg:w-full"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async"
                    src={card.img}
                    alt={card.alt}
                    title={card.imageTitle}
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover transform-gpu [backface-visibility:hidden] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />

                  {/* Top Arrow Pill */}
                  <div className="pointer-events-none absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#011120]/70 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-transparent group-hover:bg-[var(--color-primary)]">
                    <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* Locked Bottom Details Overlay */}
                  <span className="pointer-events-none absolute -inset-x-px -bottom-px flex flex-col bg-gradient-to-t from-[#011120] via-[#011120]/75 to-transparent px-3.5 pb-3.5 pt-12 text-white transform-gpu sm:px-4 sm:pb-4">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] theme-text-secondary">
                      {card.tag}
                    </span>
                    <span className="mt-1 text-xs font-semibold leading-snug text-white sm:text-sm">
                      {card.title}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
});

/* ------------------------------------------------------------------ */
export default function S1() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light theme-text-dark font-inter-tight px-4 py-12 sm:px-8 sm:py-16 md:px-10 lg:px-12 ">
      {/* Subtle Theme Radial Glow */}
      <div className="pointer-events-none absolute inset-0 theme-hero-radial" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-12 xl:gap-16">
        {/* Left Content Column */}
        <div className="z-10 flex max-w-2xl flex-col gap-5 sm:gap-6 lg:gap-7">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ad459e]/25 bg-white/75 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
            <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
            End-to-End Solutions
          </span>

          <h1 className="text-[2rem] leading-[1.08] font-semibold tracking-tight theme-text-dark sm:text-[2.75rem] md:text-[3.1rem] lg:text-[3.4rem] xl:text-[60px]">
            Custom solutions for{" "}
            <em className="font-instrument-serif italic font-normal theme-gradient-text">
              unmatched
            </em>
            <br className="hidden sm:inline" /> digital growth
            <sup className="ml-0.5 text-[0.34em] font-semibold tracking-normal theme-text-primary">
              TM
            </sup>
          </h1>

          <p className="max-w-lg text-sm leading-relaxed theme-text-muted sm:text-base lg:text-[17px]">
            Explore our comprehensive offerings spanning website engineering,
            mobile app development, artificial intelligence, and result-focused
            marketing campaigns.
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              href="#services"
              className="theme-gradient-btn rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 sm:px-7 sm:py-3.5 sm:text-[15px]"
            >
              Explore All Services
            </Link>
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold theme-text-dark transition-colors duration-300 hover:text-[var(--color-primary)] sm:text-[15px]"
            >
              <span>Get a custom quote</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Dynamic Column Marquee Container */}
        <Slider />
      </div>
    </section>
  );
}