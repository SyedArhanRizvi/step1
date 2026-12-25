"use client";

import React, { useContext } from "react";
import { PopupFormContext } from "@/context/Form.Context";

export default function S1() {
  const { openPopup } = useContext(PopupFormContext);

  return (
    <section className="relative isolate flex w-full flex-col lg:min-h-[100svh] overflow-hidden bg-black text-white lg:justify-center">
      {/* Background image: sabhi screens par */}
      <div className="absolute inset-0 -z-10">
        <img
          loading="eager"
          fetchPriority="high"
          decoding="async"
          src="/website-development/service/best-web-development.jpg"
          alt="Website development services by Marketing Potter, creating responsive, SEO-friendly websites for businesses in Greater Noida, Delhi NCR."
          title="Website Development Company in Greater Noida | Marketing Potter"
          className="block h-full! w-full object-cover object-[70%_center] brightness-[0.8] contrast-[1.05] lg:object-[75%_center]"
        />

        {/* Mobile/tablet: text readable rakhne ke liye overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black from-25% via-black/85 via-65% to-black/40 lg:hidden" />

        {/* Desktop: left side dark overlay */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black via-black/70 to-transparent lg:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-black/80 via-transparent to-black/30 lg:block" />
      </div>

      {/* Content */}
      <div className="mp-container relative mx-auto w-full py-16 sm:py-20 lg:py-28">
        <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl">
          <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-sm sm:tracking-[0.25em]">
            Website Development Services
          </span>

          <h1 className="mb-5 text-[clamp(2.25rem,6vw,4.5rem)] font-normal leading-[1.08] tracking-tight sm:mb-7">
            Website Development Company in{" "}
            <span className="font-serif font-light italic text-white">
              Greater Noida
            </span>
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Great code disappears into the experience. As a{" "}
            <strong>website development company</strong> built on SEO-first
            architecture, we blend fast-loading, search-optimized builds with
            clean design, so your website is fast, mobile-first and built to
            support calls, WhatsApp chats and genuine enquiries across Delhi NCR
            and India.
          </p>

          <button
            type="button"
            onClick={openPopup}
            className="theme-gradient-btn inline-flex w-full cursor-pointer items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold text-[#111111] sm:w-auto sm:text-base"
          >
            Book a Website Audit
          </button>
        </div>
      </div>

      {/* Side tagline: sirf badi screens par, taaki text se overlap na ho */}
      <div className="absolute bottom-10 right-12 hidden items-center gap-4 text-sm font-light uppercase tracking-widest text-white/70 xl:flex">
        <span className="inline-block h-px w-12 bg-white" />
        <span>
          Built with code,{" "}
          <em className="font-serif font-normal italic text-white">
            optimized for search
          </em>
        </span>
      </div>
    </section>
  );
}