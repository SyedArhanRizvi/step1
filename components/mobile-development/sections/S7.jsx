"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  FiSmartphone,
  FiRepeat,
  FiPhone,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";
import gsap from "gsap";

const SERVICES_ITEMS = [
  {
    id: "android",
    label: "Android Apps",
    subtitle: "Native Android App Development",
    description:
      "Marketing Potter offers Android app development services to help startups, businesses, and companies build applications for Android. Marketing Potter uses modern tools for native Android development, such as Kotlin and Jetpack Compose, to create intuitive apps with efficient data management, integrations, push notifications, and a reliable backend. Android apps are built with functionality, device compatibility, performance, and future development in mind.",
    href: "/services/mobile/android-apps",
    icon: FiSmartphone,
    image:
      "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "ios",
    label: "iOS Apps",
    subtitle: "Native iOS App Development",
    description:
      "Marketing Potter provides iOS app development services to help you create applications for iPhone and other supported Apple devices. Marketing Potter develops clean applications using Swift, SwiftUI, and other native frameworks to deliver secure experiences, smooth interactions, and reliable API integrations. The applications follow Apple's platform guidelines and are developed for the supported devices and operating system versions.",
    href: "/services/mobile/ios-apps",
    icon: FiSmartphone,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "cross-platform",
    label: "Cross Platform Apps",
    subtitle: "Cross-Platform Mobile App Development",
    description:
      "Marketing Potter develops cross-platform mobile applications using frameworks such as React Native and Flutter, allowing your business to build applications for both Android and iOS. This approach reduces duplicated development work and simplifies feature maintenance. Marketing Potter selects the appropriate technology according to your product requirements, application complexity, budget, and future development plans.",
    href: "/services/mobile/cross-platform-apps",
    icon: FiRepeat,
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "react-native",
    label: "React Native Apps",
    subtitle: "React Native App Development",
    description:
      "Marketing Potter specializes in React Native app development to help you build maintainable mobile applications for Android and iOS. Marketing Potter uses React Native with JavaScript or TypeScript to create fast, responsive applications. Reusable React components support maintainable development, while native modules provide access to platform-specific features when required. The applications include API integrations, device capabilities, and efficient data handling. Performance profiling, optimization, and platform testing help deliver a consistent user experience.",
    href: "/services/mobile/react-native-apps",
    icon: FiPhone,
    badge: "Top Pick",
    image:
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop",
  },
];

const COUNT = SERVICES_ITEMS.length;
const SPEED = 55; // pixels per second

export default function S7() {
  const trackRef = useRef(null); // visible window (overflow hidden)
  const rowRef = useRef(null); // moving strip

  // Two identical sets => seamless loop
  const carouselItems = [...SERVICES_ITEMS, ...SERVICES_ITEMS];

  useEffect(() => {
    const track = trackRef.current;
    const row = rowRef.current;
    if (!track || !row) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Everything that can pause / reverse the slider lives here (no React state,
    // so hovering never re-renders the cards).
    const state = { hover: false, focus: false, touch: false, visible: true };
    let direction = 1;
    let tween = null;

    const apply = () => {
      if (!tween) return;
      const paused =
        reduceMotion ||
        state.hover ||
        state.focus ||
        state.touch ||
        !state.visible;
      gsap.to(tween, {
        timeScale: paused ? 0 : direction,
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
      });
    };

    // Exact distance of one full set (includes the gaps, so the loop has no jump)
    const build = () => {
      const progress = tween ? tween.progress() : 0;
      if (tween) tween.kill();
      gsap.set(row, { x: 0 });

      const first = row.children[0];
      const second = row.children[COUNT];
      if (!first || !second) return;

      const distance = second.offsetLeft - first.offsetLeft;
      if (!distance) return;

      tween = gsap.fromTo(
        row,
        { x: 0 },
        {
          x: -distance,
          duration: distance / SPEED,
          ease: "none",
          repeat: -1,
          force3D: true,
        },
      );
      tween.progress(progress);
      apply();
    };

    build();

    /* ---------- pause / resume ---------- */
    const onEnter = (e) => {
      if (e.pointerType !== "mouse") return;
      state.hover = true;
      apply();
    };
    const onLeave = (e) => {
      if (e.pointerType !== "mouse") return;
      state.hover = false;
      apply();
    };
    const onFocusIn = () => {
      state.focus = true;
      apply();
    };
    const onFocusOut = () => {
      state.focus = false;
      apply();
    };

    // Touch devices: tap a card to open it, tap again / outside to close
    const onDocPointerDown = (e) => {
      if (e.pointerType === "mouse") return;
      const card = row.contains(e.target) ? e.target.closest("article") : null;
      const wasOpen = card?.dataset.open === "true";
      row
        .querySelectorAll('article[data-open="true"]')
        .forEach((c) => (c.dataset.open = "false"));
      if (card && !wasOpen) card.dataset.open = "true";
      state.touch = !!row.querySelector('article[data-open="true"]');
      apply();
    };

    track.addEventListener("pointerenter", onEnter);
    track.addEventListener("pointerleave", onLeave);
    track.addEventListener("focusin", onFocusIn);
    track.addEventListener("focusout", onFocusOut);
    document.addEventListener("pointerdown", onDocPointerDown, {
      passive: true,
    });

    /* ---------- only animate while on screen ---------- */
    const observer = new IntersectionObserver(
      ([entry]) => {
        state.visible = entry.isIntersecting;
        apply();
      },
      { threshold: 0 },
    );
    observer.observe(track);

    /* ---------- page scroll direction reverses the slider ---------- */
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const next = y > lastY ? 1 : y < lastY ? -1 : direction;
      lastY = y;
      if (next !== direction) {
        direction = next;
        apply();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- rebuild on resize (card widths change per breakpoint) ---------- */
    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(resizeTimer);
      observer.disconnect();
      track.removeEventListener("pointerenter", onEnter);
      track.removeEventListener("pointerleave", onLeave);
      track.removeEventListener("focusin", onFocusIn);
      track.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointerdown", onDocPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (tween) tween.kill();
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg3 normal-text px-4 py-16 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* HEADER */}
        <div className="mb-12 grid gap-6 sm:gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:mb-20">
          <div className="max-w-4xl">
            <div className="mb-4 sm:mb-6 flex items-center gap-3">
              <span className="h-px w-8 sm:w-10 bg-[#0a211f]/40" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] normal-text/70 font-semibold">
                07 / Mobile Engineering
              </span>
            </div>

            <h2 className="text-[2.2rem] min-[400px]:text-[2.6rem] sm:text-[3.8rem] lg:text-[5.2rem] xl:text-[6rem] leading-[0.98] tracking-[-0.03em] font-light normal-text">
              Mobile products
              <br />
              <em className="font-serif italic font-normal">built to move.</em>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed normal-text/80 font-normal">
              From native platforms to cross-platform ecosystems, we engineer
              mobile experiences that are fast, scalable, and designed around
              real-world product requirements.
            </p>
          </div>
        </div>

        {/* SERVICE TRACK */}
        <div className="relative">
          {/* Top Metadata */}
          <div className="mb-4 sm:mb-5 flex items-center justify-between border-b border-[#0a211f]/15 pb-3 sm:pb-4">
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] normal-text/60 font-semibold">
              Selected capabilities
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] normal-text/60 font-semibold">
              {String(COUNT).padStart(2, "0")} services
            </span>
          </div>

          {/* GSAP TRACK */}
          <div ref={trackRef} className="overflow-hidden py-2">
            <div
              ref={rowRef}
              className="flex w-max flex-nowrap gap-3 sm:gap-5 will-change-transform"
            >
              {carouselItems.map((item, index) => {
                const Icon = item.icon;
                const isClone = index >= COUNT;
                const number = String((index % COUNT) + 1).padStart(2, "0");

                return (
                  <article
                    key={`${item.id}-${index}`}
                    data-open="false"
                    tabIndex={isClone ? -1 : 0}
                    aria-hidden={isClone ? true : undefined}
                    className="group relative shrink-0 overflow-hidden rounded-[18px] sm:rounded-[22px] w-[230px] min-[400px]:w-[250px] sm:w-[300px] lg:w-[330px] h-[370px] min-[400px]:h-[390px] sm:h-[440px] lg:h-[470px] border border-white/10 bg-[#071512] outline-none transition-colors duration-500 hover:border-[var(--color-primary)]/50 focus-visible:border-[var(--color-primary)]/60 data-[open=true]:border-[var(--color-primary)]/50 [contain:layout_paint]"
                  >
                    {/* CARD IMAGE & OVERLAYS */}
                    <div className="absolute inset-0">
                      <img
                        src={item.image}
                        alt={item.label}
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105 group-focus-within:scale-105 group-data-[open=true]:scale-105"
                      />

                      <div className="absolute inset-0 bg-[#061512]/30" />
                      <div className="absolute inset-x-0 bottom-0 h-[85%] bg-gradient-to-t from-[#061512] via-[#061512]/85 to-transparent" />

                      {/* cheap glow (gradient instead of a heavy blur filter) */}
                      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 bg-[radial-gradient(circle_at_85%_30%,rgba(173,69,158,0.28),transparent_55%)] group-hover:opacity-100 group-focus-within:opacity-100 group-data-[open=true]:opacity-100" />
                    </div>

                    {/* CARD TOP */}
                    <div className="relative z-10 flex items-start justify-between p-4 sm:p-5">
                      <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-white/60">
                        SERVICE / {number}
                      </span>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 theme-text-secondary transition-colors duration-300 group-hover:border-[var(--color-secondary)] group-hover:bg-[var(--color-secondary)] group-hover:text-white group-data-[open=true]:border-[var(--color-secondary)] group-data-[open=true]:bg-[var(--color-secondary)] group-data-[open=true]:text-white">
                        <Icon className="h-4 w-4 group-hover:text-white group-data-[open=true]:text-white transition-colors duration-300" />
                      </div>
                    </div>

                    {/* CARD CONTENT */}
                    <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5">
                      {item.badge && (
                        <div className="mb-3">
                          <span className="inline-flex rounded-full theme-gradient-btn px-2.5 py-0.5 font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.15em] text-white shadow-sm">
                            {item.badge}
                          </span>
                        </div>
                      )}

                      <div className="mb-3">
                        <h3 className="text-xl min-[400px]:text-2xl sm:text-3xl font-medium leading-[1] tracking-[-0.03em] text-white">
                          {item.label}
                        </h3>

                        <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-white/70">
                          {item.subtitle}
                        </p>
                      </div>

                      {/* DETAILS (hover on desktop, tap / focus on touch & keyboard) */}
                      <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100">
                        <div className="overflow-hidden">
                          <div className="border-t border-white/15 pt-3">
                            <p className="mb-3 text-[11px] sm:text-xs leading-relaxed text-white/80 line-clamp-5 sm:line-clamp-6">
                              {item.description}
                            </p>

                            <Link
                              href={item.href}
                              tabIndex={isClone ? -1 : undefined}
                              className="inline-flex items-center gap-2 rounded-full theme-gradient-btn px-3.5 py-2 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white shadow-md transition-opacity duration-300 hover:opacity-90"
                            >
                              Explore service
                              <FiArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* DEFAULT PROMPT */}
                      <div className="mt-3 flex items-center gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.12em] theme-text-secondary opacity-70 transition-opacity duration-300 group-hover:hidden group-focus-within:hidden group-data-[open=true]:hidden">
                        <FiCheckCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        <span className="hidden [@media(hover:hover)]:inline">
                          Hover to explore
                        </span>
                        <span className="[@media(hover:hover)]:hidden">
                          Tap to explore
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* BOTTOM TRACK INFO */}
          <div className="mt-4 sm:mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#0a211f]/15" />
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] normal-text/50 font-medium">
              Scroll to explore
            </span>
            <div className="h-px w-8 sm:w-12 bg-[#0a211f]/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
