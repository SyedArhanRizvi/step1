"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiTarget,
  FiSearch,
  FiShoppingBag,
  FiVideo,
  FiMessageCircle,
  FiArrowUpRight,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const CAMPAIGN_SERVICES = [
  {
    id: "google-ads",
    title: "Google Ads",
    description:
      "Reach high-intent customers on Google through strategic PPC campaigns built to generate clicks, enquiries, and conversions.",
    icon: FiSearch,
    accent: "#fa9756",
    ctaLabel: "Setup Google Ads",
    ctaHref: "/contact-us?service=google-ads",
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    description:
      "Connect with your ideal audience across Facebook and Instagram through targeted campaigns that build demand and generate leads.",
    icon: FiTarget,
    accent: "#ad459e",
    ctaLabel: "Launch Meta Ads",
    ctaHref: "/contact-us?service=meta-ads",
  },
  {
    id: "shopping-ads",
    title: "Shopping & E-commerce Ads",
    description:
      "Showcase your products to shoppers actively exploring their options and drive qualified traffic to your online store.",
    icon: FiShoppingBag,
    accent: "#fa9756",
    ctaLabel: "Scale E-com Ads",
    ctaHref: "/contact-us?service=shopping-ads",
  },
  {
    id: "video-ads",
    title: "Video Ads (Engagement-Driven)",
    description:
      "Capture attention through compelling video campaigns that increase brand awareness, encourage engagement, and support customer acquisition.",
    icon: FiVideo,
    accent: "#ad459e",
    ctaLabel: "Build Video Ads",
    ctaHref: "/contact-us?service=video-ads",
  },
  {
    id: "whatsapp-ads",
    title: "WhatsApp Business Ads",
    description:
      "Turn Facebook and Instagram ad engagement into direct WhatsApp conversations, helping potential customers enquire and connect with your business.",
    icon: FiMessageCircle,
    accent: "#fa9756",
    ctaLabel: "Connect WhatsApp",
    ctaHref: "/contact-us?service=whatsapp-ads",
  },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011120]";

export default function CampaignServices() {
  const sectionRef = useRef(null);
  const gridContainerRef = useRef(null);
  const leftPinRef = useRef(null);
  const rightListRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Only activate pinning on lg screens (1024px and up)
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: gridContainerRef.current,
        start: "top 112px", // Matches top-28 (7rem = 112px)
        end: () => {
          // Calculate exact distance so left column unpins right as the bottom of the right list aligns
          const listHeight = rightListRef.current?.offsetHeight || 0;
          const pinHeight = leftPinRef.current?.offsetHeight || 0;
          return `+=${Math.max(0, listHeight - pinHeight)}`;
        },
        pin: leftPinRef.current,
        pinSpacing: false, // Prevents extra empty space from breaking the CSS grid
        anticipatePin: 1, // Smooths out the transition when pinning starts
        invalidateOnRefresh: true, // Recalculates heights cleanly on window resize
      });

      // Subtle smooth entrance for right-side list items as you scroll
      const items = gsap.utils.toArray(".service-item", rightListRef.current);
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              end: "top 60%",
              scrub: 0.5,
            },
          }
        );
      });

      return () => {
        st.kill();
      };
    });

    // Clean up all GSAP instances on unmount or breakpoint change
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="background-color2 font-inter-tight relative w-full overflow-x-clip px-5 py-16 text-[#011120] sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* ───────── HEADER ───────── */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:mb-16 lg:mb-20 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className="text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:col-span-7 lg:text-[3rem]">
            Components of our{" "}
            <span className="bg-gradient-to-r from-[#fa9756] to-[#ad459e] bg-clip-text font-instrument-serif font-normal italic tracking-normal text-transparent">
              campaign services
            </span>
          </h2>

          <p className="max-w-md text-[0.95rem] leading-[1.75] text-[#011120]/65 sm:text-base lg:col-span-5 lg:justify-self-end">
            Every campaign has one goal: reach the right audience and deliver tangible business
            results through performance-driven paid media.
          </p>
        </div>

        {/* ───────── IMAGE + SERVICE LIST ───────── */}
        <div
          ref={gridContainerRef}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16"
        >
          {/* Image (GSAP pinned on lg+) */}
          <div className="lg:col-span-5">
            <div ref={leftPinRef}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] sm:aspect-[16/10] lg:aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=85&w=1200"
                  alt="Google Ads and Meta Ads campaign analytics for lead generation in Greater Noida, Delhi NCR" title="Paid ads campaign management in Greater Noida"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011120]/70 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 max-w-xs text-lg font-medium leading-snug tracking-[-0.01em] text-white sm:bottom-7 sm:left-7 sm:text-xl">
                  Every click has{" "}
                  <span className="font-instrument-serif text-[1.15em] font-normal italic">
                    a purpose.
                  </span>
                </p>
              </div>

              <p className="mt-5 max-w-md text-sm leading-[1.75] text-[#011120]/60">
                Audience targeting, compelling creatives and performance optimisation, working
                together to turn advertising budgets into measurable business opportunities.
              </p>
            </div>
          </div>

          {/* Service list */}
          <ul
            ref={rightListRef}
            className="border-y border-[#011120]/10 lg:col-span-7"
          >
            {CAMPAIGN_SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <li
                  key={service.id}
                  className="service-item border-t border-[#011120]/10 first:border-t-0"
                >
                  <Link
                    href={service.ctaHref}
                    className={`group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 py-6 sm:gap-x-6 sm:py-8 ${focusRing}`}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#011120]/10 transition-colors duration-300 group-hover:border-transparent group-hover:bg-[#011120]"
                      style={{ color: service.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em] sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[0.9rem] leading-[1.7] text-[#011120]/65">
                        {service.description}
                      </p>
                      <span
                        className="mt-4 inline-block border-b pb-0.5 text-xs font-semibold text-[#011120]"
                        style={{ borderColor: service.accent }}
                      >
                        {service.ctaLabel}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#011120]/10 text-[#011120] transition-all duration-300 group-hover:border-[#011120] group-hover:bg-[#011120] group-hover:text-white"
                    >
                      <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ───────── CTA ───────── */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[1.25rem] bg-[#011120] px-6 py-9 text-white sm:px-10 sm:py-11 md:flex-row md:items-center lg:mt-24 lg:px-14">
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">
              Ready to turn your ad spend into{" "}
              <span className="font-instrument-serif font-normal italic text-[#fa9756]">
                measurable growth?
              </span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Tell us your goals and we will map the right mix of channels for your business.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="group inline-flex w-full items-center justify-between gap-4 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-[#011120] transition-colors hover:bg-[#fa9756] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:w-auto md:justify-center"
          >
            <span>Launch Your Campaign</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#011120] text-white">
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}