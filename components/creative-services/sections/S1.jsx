"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import gsap from "gsap";

const CREATIVE_SERVICES_ITEMS = [
  {
    label: "Branding & Identity Development",
    subtitle: "Complete brand guidelines, voice, and assets",
    href: "/creative-services#branding-identity",
  },
  {
    label: "Graphic Design",
    subtitle: "Eye-catching graphic production across all mediums",
    href: "/creative-services#graphic-design",
  },
  {
    label: "Logo Design",
    subtitle: "Distinctive, iconic vector logo designs",
    href: "/creative-services#logo-design",
  },
  {
    label: "Print Advertising Design",
    subtitle: "High-impact visual collateral for print publications",
    href: "/creative-services#print-advertising-design",
  },
  {
    label: "Packaging Design",
    subtitle: "Unforgettable physical product packaging systems",
    href: "/creative-services#packaging-design",
  },
];

export default function S1() {
  const marqueeRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const marqueeTrack = marqueeRef.current;
    if (!marqueeTrack) return;

    const ctx = gsap.context(() => {
      const totalWidth = marqueeTrack.scrollWidth / 3;
      if (!totalWidth) return;

      gsap.set(marqueeTrack, { x: 0 });

      const tween = gsap.to(marqueeTrack, {
        x: -totalWidth,
        duration: 30,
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

      let lastY = window.scrollY;
      let lastDir = 1;

      const handleScroll = () => {
        const y = window.scrollY;
        const dir = y > lastY ? 1 : y < lastY ? -1 : lastDir;

        if (dir !== 0 && dir !== lastDir) {
          gsap.to(tween, {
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
        window.removeEventListener("scroll", handleScroll);
      };
    }, marqueeTrack);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full min-h-[90vh] lg:h-screen lg:min-h-0 flex flex-col justify-between font-inter-tight background-color2 pb-5 sm:pb-6 lg:pb-5 overflow-hidden border-b theme-border-accent">
      {/* BACKGROUND IMAGE WITH THEME RADIAL OVERLAY */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img loading="lazy" decoding="async"
          src="/creative-services/Neon-lit graphic design studio.jpg"
          alt="Creative design services in Greater Noida — ad creatives, social media design and branding"
          title="Creative design services in Greater Noida"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 theme-hero-radial bg-black/40" />
      </div>

      {/* HERO MAIN CONTENT */}
      <div className="relative z-10 flex-1 min-h-0 w-full max-w-[1450px] mx-auto px-5 sm:px-10 lg:px-16 pt-8 pb-6 lg:py-6 flex items-center lg:overflow-hidden">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3.5 sm:space-y-4 lg:space-y-4 xl:space-y-5">
            {/* Top Tag Pill */}
            <div className="inline-flex items-center gap-2 theme-badge px-3.5 py-1 rounded-full theme-bg-light shadow-sm">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest theme-text-secondary">
                CREATIVE SERVICES & BRANDING
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-[3.75rem] font-light tracking-tight leading-[1.08] theme-text-light">
              Creative design services in Greater Noida for{" "}
              <em className="font-instrument-serif italic font-normal theme-gradient-accent-text">
                ads, social media &amp; branding
              </em>
            </h1>

            {/* Subtitle */}
            <p className="theme-text-light text-sm sm:text-base lg:text-base xl:text-lg font-medium leading-relaxed max-w-xl">
              Ad creatives, social media posts, reels and branding that support your marketing and enquiries. Founder-led in Greater Noida, Delhi NCR, with designer freelancers when your project needs them — serving businesses across India online or by appointment.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1.5 lg:pt-2">
              <Link
                href="/contact-us"
                className="theme-gradient-btn font-bold text-xs sm:text-[13px] py-3 px-6 lg:px-7 inline-flex items-center gap-2 rounded-full shadow-lg transition-all duration-300"
              >
                <span>Discuss Your Creative Needs</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
<Link
  href="tel:+917668362967"
  className="theme-bg-light theme-text-dark font-bold text-xs sm:text-[13px] py-3 px-6 lg:px-7 inline-flex items-center gap-2 rounded-full shadow-md border theme-border-accent hover:opacity-90 transition-all duration-300"
>
  <span>Call Now</span>
</Link>
            </div>
          </div>
        </div>
      </div>

      {/* INFINITE GSAP MARQUEE TRACK */}
      <div className="relative z-10 shrink-0 w-full overflow-hidden py-3 border-t theme-border-accent bg-black/20 backdrop-blur-md">
        <div
          ref={marqueeRef}
          className="flex flex-nowrap gap-3.5 sm:gap-5 px-4 w-max will-change-transform"
          onMouseEnter={() => tweenRef.current?.pause()}
          onMouseLeave={() => tweenRef.current?.play()}
        >
          {[
            ...CREATIVE_SERVICES_ITEMS,
            ...CREATIVE_SERVICES_ITEMS,
            ...CREATIVE_SERVICES_ITEMS,
          ].map((item, idx) => (
            <Link
              key={`${item.href}-${idx}`}
              href={item.href}
              className="group relative shrink-0 flex items-center gap-2 theme-bg-light hover:theme-gradient-btn theme-text-dark hover:theme-text-light px-4 py-2.5 rounded-full transition-all duration-300 shadow-md border theme-border-accent cursor-pointer"
            >
              <span className="text-xs font-bold tracking-tight whitespace-nowrap theme-text-dark group-hover:text-white">
                {item.label}
              </span>

              <FiArrowUpRight className="w-3.5 h-3.5 theme-text-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}