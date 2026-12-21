"use client";

import PopupButton from "@/components/modal/PopupButton";

import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

// 1 = down/right movement, -1 = up/left movement
const DIRECTION_MULTIPLIER = { down: 1, up: -1 };

// Static data lives outside the component: no state, no re-creation per render
const COLUMNS = [
  {
    id: "col-1",
    direction: "down", // Desktop: top->bottom | Mobile: left->right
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
    direction: "up", // Desktop: bottom->top | Mobile: right->left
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
    direction: "down", // Desktop: top->bottom | Mobile: left->right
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
/* Slider: memoized, no state, driven entirely by the GSAP ticker      */
/* ------------------------------------------------------------------ */
const Slider = memo(function Slider() {
  const trackRefs = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)",
      },
      (context) => {
        const { isMobile } = context.conditions;
        const axis = isMobile ? "x" : "y";

        // Shared direction multiplier (1 / -1), eased on scroll direction change
        const state = { dir: 1 };

        const items = COLUMNS.map((column, i) => {
          const el = trackRefs.current[i];
          return el
            ? {
                el,
                base: DIRECTION_MULTIPLIER[column.direction],
                duration: column.duration,
                pos: 0,
                size: 0,
                set: gsap.quickSetter(el, axis, "px"),
              }
            : null;
        }).filter(Boolean);

        // Size of one set of cards (track holds the cards twice)
        const measure = () => {
          items.forEach((it) => {
            it.size = (isMobile ? it.el.scrollWidth : it.el.scrollHeight) / 2;
          });
        };
        measure();

        // Re-measure on resize / image load so the loop never drifts or gaps
        const ro =
          typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(measure)
            : null;
        items.forEach((it) => ro && ro.observe(it.el));
        window.addEventListener("resize", measure, { passive: true });

        // Infinite loop: wraps manually, so it works in BOTH directions
        // and can never reach a start/end and stop.
        const tick = (_time, deltaTime) => {
          const dt = Math.min(deltaTime, 100) / 1000; // clamp big frame gaps
          for (let i = 0; i < items.length; i++) {
            const it = items[i];
            if (!it.size) continue;
            const speed = it.size / it.duration; // px per second
            it.pos = (it.pos + it.base * state.dir * speed * dt) % it.size;
            // map to range [-size, 0) -> seamless with duplicated cards
            it.set(it.pos < 0 ? it.pos : it.pos - it.size);
          }
        };
        gsap.ticker.add(tick);

        // Scroll direction -> reverses carousel smoothly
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
              gsap.to(state, {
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

        // Cleanup (runs on breakpoint change and unmount)
        return () => {
          gsap.ticker.remove(tick);
          gsap.killTweensOf(state);
          ro && ro.disconnect();
          window.removeEventListener("resize", measure);
          window.removeEventListener("scroll", handleScroll);
          clearTimeout(scrollTimeout);
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="relative flex flex-col gap-3 w-full md:grid md:grid-cols-3 md:gap-4 md:h-[min(78vh,760px)]">
      {COLUMNS.map((column, i) => (
        <div
          key={column.id}
          className={`relative w-full overflow-hidden md:h-full md:overflow-visible ${
            column.offset ? "md:-translate-y-[4%]" : ""
          }`}
        >
          <div
            className="flex flex-row gap-3 will-change-transform md:flex-col md:gap-4"
            ref={(el) => (trackRefs.current[i] = el)}
          >
            {[...column.cards, ...column.cards].map((card, dupIndex) => {
              // Second set exists only for the seamless loop:
              // hide it from screen readers and the tab order
              const isClone = dupIndex >= column.cards.length;
              return (
                <Link
                  key={`${card.id}-${dupIndex}`}
                  href={card.link}
                  target="_blank"
                  draggable={false}
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : undefined}
                  className="expand group relative block aspect-[3/4] w-48 sm:w-64 md:w-full flex-shrink-0 overflow-hidden rounded-2xl theme-bg-dark theme-border-accent border text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async"
                    src={card.img}
                    alt={card.alt}
                    title={card.imageTitle}
                    decoding="async"
                    draggable={false}
                    className="h-full w-full cursor-pointer object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-[#011120]/95 via-[#011120]/60 to-transparent px-4 py-3.5 text-[13px] font-semibold tracking-tight theme-text-light">
                    <span className="theme-text-secondary">{card.title}</span>
                    <span className="mt-0.5 theme-text-muted text-[11px] font-normal">
                      {card.tag}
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
    <section className="relative min-h-screen w-full overflow-hidden theme-bg-dark theme-hero-radial px-5 py-7 sm:px-8 sm:py-10 md:px-12 md:py-16 theme-text-light">
      {/* Container wrapper locked to max 1366px */}
      <div className="mx-auto grid w-full max-w-[1366px] grid-cols-1 items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-12 lg:gap-16">
        {/* ---------------- Copy ---------------- */}
        <div className="flex max-w-3xl flex-col gap-7 z-10">
          <span className="inline-flex w-fit items-center gap-2 rounded-full theme-badge px-3.5 py-1.5 text-[12.5px] uppercase tracking-[0.14em]">
            <span className="h-1.5 w-1.5 rounded-full theme-badge-dot" />
            DIGITAL GROWTH & ENGINEERING AGENCY
          </span>

          <h1 className="text-[2.4rem] leading-[1.04] font-inter-tight sm:text-[3.2rem] lg:text-[4.2rem] theme-text-light">
            Rank Higher. <br />
            <span className="theme-gradient-text font-bold">
              Convert Faster.
            </span>
            <br />
            Grow Without Limits.
          </h1>

          <p className="max-w-xl font-inter-tight leading-relaxed theme-text-muted2 sm:text-lg">
            Marketing Potter is an{" "}
            <strong>
              {" "}
              India-based digital growth and engineering agency operating from
              Delhi NCR,
            </strong>{" "}
            helping small businesses and growing brands attract qualified
            traffic, build high-performance websites, and generate more
            enquiries and sales. We combine technical SEO, strategic content,
            and conversion-focused web development to help businesses build a
            stronger digital presence.
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-5">
            <PopupButton className="rounded-full theme-gradient-btn px-7 py-3.5 text-[15px] font-medium font-inter-tight transition-all duration-300 cursor-pointer">
              Get a Free Website & SEO Review
            </PopupButton>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-inter-tight transition-colors theme-text-secondary hover:theme-text-primary"
            >
              Explore Our Work →
            </Link>
          </div>
        </div>

        {/* ---------------- Slider Grid ---------------- */}
        <Slider />
      </div>
    </section>
  );
}