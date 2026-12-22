"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

function S4() {
  return (
    <section className="relative w-full overflow-hidden theme-bg-light px-5 pb-16 sm:px-8 sm:pb-20 md:px-12 md:pb-28 theme-text-dark">
      <div className="mx-auto flex w-full max-w-[1366px] flex-col-reverse items-center gap-10 lg:flex-row lg:items-stretch lg:gap-16">
        
        {/* ---------------- Image Left Side ---------------- */}
        <div className="relative w-full flex justify-center items-center overflow-hidden lg:w-[46%]">
          <div className="relative aspect-video w-full overflow-hidden rounded-[14px] theme-border-accent border shadow-md">
            <Image
              src={'/home/s4/digital-marketing-&-creative-agency-delhi-ncr.jpg'}
              alt="Digital marketing and creative agency in Delhi NCR — branding, SEO and ads that stand out" title="Creative digital marketing agency in Delhi NCR"
              fill
              priority
              className="object-cover rounded-[14px]"
            />
          </div>
        </div>

        {/* ---------------- Copy Right Side ---------------- */}
        <div className="flex w-full flex-col items-center text-center lg:w-[54%] lg:items-start lg:text-left">
          <div className="w-full theme-border-accent border-b pb-3">
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] theme-text-primary">
             CREATIVITY BUILT AROUND YOUR BUSINESS{" "}
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="mt-7 font-inter-tight text-[2.4rem] font-bold leading-[1.1] theme-text-dark sm:text-[3.2rem] lg:text-[3.6rem]">
         Local SEO that helps customers in{" "}
            <em className="font-instrument-serif font-normal theme-text-primary">
              Greater Noida &amp; Delhi NCR find you first.
            </em>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-relaxed theme-text-dark font-medium sm:text-xl">
           Marketing Potter combines creative strategy, digital marketing, and technology to help businesses strengthen their online presence, reach the right audience, and turn more visitors into customers.
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed theme-text-muted">
          From SEO, Google Ads, and Meta Ads to website, mobile app, and custom software development, we build digital solutions around your business goals. Whether you're growing in Delhi NCR, expanding across India, or targeting international markets, we bring strategy, creativity, and engineering together to support sustainable growth.
          </p>

          <Link
            href="/contact-us"
            title="Start Taking Your Business Further"
            className="mt-9 inline-flex items-center justify-center rounded-full theme-gradient-btn px-7 py-3.5 text-[15px] font-medium text-white shadow-md transition-all duration-300"
          >
            Let's Grow Your Business →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default S4;