"use client";

import Link from "next/link";
import PopupButton from "@/components/modal/PopupButton";
import "./about.css";

const PILLARS = [
  ["SEO Services", "Local search visibility"],
  ["Google & Meta Ads", "Lead generation campaigns"],
  ["Website Development", "Landing pages that convert"],
];

export default function S1() {
  return (
    <section className="w-full overflow-hidden bg-[#011120] bg-[radial-gradient(55%_60%_at_0%_0%,rgba(173,69,158,0.3),transparent_70%),radial-gradient(45%_55%_at_100%_100%,rgba(250,151,86,0.18),transparent_70%)] py-14 text-white sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full mp-container items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] xl:gap-20">
        <div className="rise">
          <p className="text-sm text-[#fa9756]">Digital Marketing Agency in Greater Noida, Delhi NCR</p>
          <h1 className="mt-4">
            Digital Marketing Agency in Greater Noida{" "}
            <em className="serif-accent theme-gradient-text block">Built to Generate Enquiries</em>
          </h1>
          <p className="mt-5 max-w-xl text-white/75">
            <strong className="text-white">Marketing Potter</strong> is a focused digital marketing agency in Greater Noida, serving businesses across Noida, Delhi NCR and India. We help local businesses get more calls, WhatsApp chats and form enquiries through SEO services, Google Ads, Meta Ads and fast, conversion-focused websites - without inflated claims or vanity metrics.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PopupButton className="theme-gradient-btn cursor-pointer rounded-full px-7 py-3.5 text-sm transition">Scale Your Brand</PopupButton>
            <Link href="/our-work" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold transition hover:border-[#fa9756]">Our Work</Link>
          </div>
          <ul className="mt-10 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
            {PILLARS.map(([title, text]) => (
              <li key={title}>
                <span className="serif-accent block text-2xl">{title}</span>
                <span className="text-sm text-white/60">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Arched frame: a nod to Indian jharokha windows. */}
        <div className="rise relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-b-3xl rounded-t-[999px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about/about-mp.jpg" alt="Marketing Potter team planning SEO, ads and website strategy in Greater Noida, Delhi NCR" fetchPriority="high" decoding="async" className="absolute inset-0 h-full! w-full object-cover" />
        </div>
      </div>
    </section>
  );
}