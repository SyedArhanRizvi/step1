"use client";

import PopupButton from "@/components/modal/PopupButton";

import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

// 1 = down movement, -1 = up movement
const DIRECTION_MULTIPLIER = { down: 1, up: -1 };

const card = (id, title, link, tag, file, alt, imageTitle) => ({
  id, title, link, tag, img: `/home/s1/marketing-potter-${file}.jpg`, alt, imageTitle,
});

// Static data lives outside the component: no state, no re-creation per render
const COLUMNS = [
  {
    id: "col-1",
    direction: "down",
    duration: 34,
    offset: false,
    cards: [
      card("seo-aeo-geo", "SEO, AEO & GEO Services", "/digital-marketing/seo-services", "SEO & Search Growth", "seo-aeo-geo-services", "SEO, AEO and GEO services by Marketing Potter for businesses in Delhi NCR", "SEO, AEO & GEO Services in Delhi NCR | Marketing Potter"),
      card("web-development", "Web Development", "/website-devlopment", "Website Engineering", "web-development-service", "Website development services by Marketing Potter for Delhi NCR businesses", "Web Development Services in Delhi NCR | Marketing Potter"),
      card("digital-marketing", "Digital Marketing", "/digital-marketing", "SEO, Google Ads & Meta Ads", "digital-marketing-agency", "Digital marketing agency services including SEO, Google Ads and Meta Ads in Delhi NCR", "Digital Marketing Agency in Delhi NCR | Marketing Potter"),
    ],
  },
  {
    id: "col-2",
    direction: "up",
    duration: 28,
    offset: true,
    cards: [
      card("lead-generation", "Lead Generation", "/digital-marketing/lead-generation", "Customer Acquisition", "lead-generation-services", "Lead generation services for Delhi NCR businesses using SEO and paid advertising", "Lead Generation Services in Delhi NCR | Marketing Potter"),
      card("creative-services", "Creative Services", "/creative-services", "Creative Strategy", "creative-services", "Creative and digital marketing services by Marketing Potter for growing businesses", "Creative Services for Digital Growth | Marketing Potter"),
      card("custom-software", "Custom Software Development", "/custom-software", "Software Engineering", "custom-software-development-services", "Custom software development services by Marketing Potter for businesses in Delhi NCR", "Custom Software Development in Delhi NCR | Marketing Potter"),
    ],
  },
  {
    id: "col-3",
    direction: "down",
    duration: 40,
    offset: false,
    cards: [
      card("ai-solutions", "AI Solutions", "/ai-solutions", "AI & Automation", "ai-solutions", "AI solutions and business automation services from Marketing Potter in Delhi NCR", "AI Solutions & Automation | Marketing Potter"),
      card("ecommerce-development", "E-commerce Development", "/website-devlopment/ecommerce-website", "Online Store Development", "ecommerce-development-services", "E-commerce website development services for Delhi NCR retail brands and online stores", "E-commerce Development in Delhi NCR | Marketing Potter"),
      card("mobile-app-development", "Mobile App Development", "/app-development", "Mobile Engineering", "mobile-app-development-service", "Mobile app development services by Marketing Potter for businesses in Delhi NCR", "Mobile App Development in Delhi NCR | Marketing Potter"),
      card("llm-integration", "LLM Integration", "/ai-solutions/llm-integration", "AI Engineering", "llm-integration-service", "Large language model integration services for AI-powered business applications", "LLM Integration & AI Engineering | Marketing Potter"),
    ],
  },
];

const ALL_LINKS = COLUMNS.flatMap((column) => column.cards);
const ROWS = [ALL_LINKS.slice(0, 5), ALL_LINKS.slice(5)];

/* Phones and tablets: text links only, pure CSS slider (smooth on iOS Safari) */
function LinkSlider() {
  return (
    <nav aria-label="Our services" className="flex min-w-0 flex-col gap-3 lg:hidden">
      <style>{`
        @keyframes s1-slide { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
        .s1-track { display: flex; width: max-content; animation: s1-slide 30s linear infinite; }
        .s1-row:active .s1-track, .s1-row:focus-within .s1-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .s1-row { overflow-x: auto; }
          .s1-track { animation: none !important; }
          .s1-clone { display: none; }
        }
      `}</style>
      {ROWS.map((row, i) => (
        <div key={i} className="s1-row w-full overflow-hidden">
          <div className="s1-track" style={i ? { animationDirection: "reverse" } : undefined}>
            {[false, true].map((isClone) => (
              <ul key={String(isClone)} aria-hidden={isClone || undefined} className={`flex shrink-0 gap-3 pr-3 ${isClone ? "s1-clone" : ""}`}>
                {row.map((item) => (
                  <li key={item.id}>
                    <Link href={item.link} target="_blank" tabIndex={isClone ? -1 : undefined} className="block whitespace-nowrap rounded-full border theme-border-accent bg-white/5 px-5 py-3 text-sm font-semibold theme-text-light">
                      {item.title} <span aria-hidden="true" className="theme-text-secondary">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

/* Desktop image columns, driven by the GSAP ticker */
const Slider = memo(function Slider() {
  const trackRefs = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Shared direction multiplier (1 / -1), eased on scroll direction change
      const state = { dir: 1 };
      const items = COLUMNS.map((column, i) => {
        const el = trackRefs.current[i];
        return el
          ? { el, base: DIRECTION_MULTIPLIER[column.direction], duration: column.duration, pos: 0, size: 0, set: gsap.quickSetter(el, "y", "px") }
          : null;
      }).filter(Boolean);

      // Size of one set of cards (track holds the cards twice)
      const measure = () => items.forEach((it) => (it.size = it.el.scrollHeight / 2));
      measure();
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
      items.forEach((it) => ro && ro.observe(it.el));

      const tick = (_time, deltaTime) => {
        const dt = Math.min(deltaTime, 100) / 1000;
        for (const it of items) {
          if (!it.size) continue;
          it.pos = (it.pos + it.base * state.dir * (it.size / it.duration) * dt) % it.size;
          it.set(it.pos < 0 ? it.pos : it.pos - it.size);
        }
      };
      gsap.ticker.add(tick);

      // Scroll direction reverses the carousel smoothly
      let lastY = window.scrollY;
      const handleScroll = () => {
        const diff = window.scrollY - lastY;
        if (Math.abs(diff) <= 5) return;
        lastY = window.scrollY;
        gsap.to(state, { dir: diff > 0 ? 1 : -1, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      };
      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        gsap.ticker.remove(tick);
        gsap.killTweensOf(state);
        ro && ro.disconnect();
        window.removeEventListener("scroll", handleScroll);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="relative hidden w-full min-w-0 lg:grid lg:h-[min(78vh,760px)] lg:grid-cols-3 lg:gap-4">
      {COLUMNS.map((column, i) => (
        <div key={column.id} className={`relative h-full w-full ${column.offset ? "-translate-y-[4%]" : ""}`}>
          <div className="flex flex-col will-change-transform" ref={(el) => { trackRefs.current[i] = el; }}>
            {[...column.cards, ...column.cards].map((item, dupIndex) => {
              const isClone = dupIndex >= column.cards.length;
              return (
                // pb-4 (not gap) keeps both halves equal, so the loop has no jump
                <div key={`${item.id}-${dupIndex}`} className="pb-4">
                  <Link href={item.link} target="_blank" draggable={false} aria-hidden={isClone || undefined} tabIndex={isClone ? -1 : undefined} className="expand group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl border text-left theme-bg-dark theme-border-accent">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img loading="lazy" decoding="async" src={item.img} alt={item.alt} title={item.imageTitle} draggable={false} className="absolute inset-0 h-full! w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
                    <span className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-[#011120]/95 via-[#011120]/60 to-transparent px-4 py-3.5 text-[13px] font-semibold tracking-tight theme-text-light">
                      <span className="theme-text-secondary">{item.title}</span>
                      <span className="mt-0.5 text-[11px] font-normal theme-text-muted">{item.tag}</span>
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
});

export default function S1() {
  return (
    <section className="relative w-full overflow-hidden py-10 theme-bg-dark theme-hero-radial theme-text-light sm:py-14 lg:min-h-screen lg:py-16">
      {/* minmax(0,1fr) stops the slider from stretching the page on small screens */}
      <div className="mx-auto grid w-full mp-container grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        {/* ---------------- Copy ---------------- */}
        <div className="z-10 flex min-w-0 max-w-3xl flex-col gap-6 lg:gap-7">
          <span className="inline-flex w-fit max-w-full items-center gap-2 rounded-2xl theme-badge px-3.5 py-1.5 text-[11px] uppercase tracking-[0.08em] sm:text-[12.5px] sm:tracking-[0.14em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full theme-badge-dot" />
            DIGITAL MARKETING AGENCY IN GREATER NOIDA, DELHI NCR
          </span>

          <h1 className="theme-text-light">
            Digital Marketing Agency in Greater Noida for{" "}
            <span className="theme-gradient-text font-bold">
              More Calls, WhatsApp Chats &amp; Enquiries
            </span>
          </h1>

          <p className="max-w-xl leading-relaxed theme-text-muted2 sm:text-lg">
            Marketing Potter helps small businesses in Greater Noida, Noida and Delhi NCR get found on Google and turn searches into customers with <strong>SEO services, Google Ads, Meta Ads and landing pages</strong> - measured in calls and enquiries, not likes and impressions.
          </p>

          <div className="mt-1 flex flex-col items-stretch gap-4 text-center sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <PopupButton className="cursor-pointer rounded-full theme-gradient-btn px-6 py-3.5 text-[15px] font-medium transition-all duration-300">
              Get a Free Website & SEO Review
            </PopupButton>
            <Link href="/our-work" className="inline-flex items-center justify-center gap-1.5 text-[14.5px] theme-text-secondary">
              Explore Our Work →
            </Link>
          </div>
        </div>

        <LinkSlider />
        <Slider />
      </div>
    </section>
  );
}