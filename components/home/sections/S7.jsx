"use client";

import React from "react";
import Link from "next/link";

export default function S7() {
  // Service teams, grouped into three flow-chains that fan out from the hub
  // Existing visual properties and avatar images are preserved.
  const teamChains = [
    {
      id: "top",
      teams: [
        {
          id: "t1",
          title: "Website Development",
          href: "/website-devlopment",
          bg: "bg-[#fce7f3]",
          textColor: "text-[#831843]",
          avatar: "/home/s8/website-development2.jpg",
          x: 41.7,
          y: 23.3,
        },
        {
          id: "t2",
          title: "Mobile Development",
          href: "/app-development",
          bg: "bg-[#bbf7d0]",
          textColor: "text-[#14532d]",
          avatar: "/home/s8/app-deve.jpg",
          x: 67.4,
          y: 19.8,
        },
        {
          id: "t3",
          title: "AI Solutions",
          href: "/ai-solutions",
          bg: "bg-[#18181b]",
          textColor: "text-[#f472b6]",
          avatar: "/home/s8/ai-2.jpg",
          x: 88.9,
          y: 14.8,
        },
      ],
    },
    {
      id: "mid",
      teams: [
        {
          id: "t4",
          title: "Digital Marketing",
          href: "/digital-marketing",
          bg: "bg-[#581c87]",
          textColor: "text-[#f472b6]",
          avatar: "/home/s8/digital-marketing2.jpg",
          x: 35.4,
          y: 53.1,
        },
        {
          id: "t5",
          title: "Custom Software",
          href: "/custom-software",
          bg: "bg-[#fbcfe8]",
          textColor: "text-[#831843]",
          avatar: "/home/s8/website-development.jpg",

          x: 57.2,
          y: 51.9,
        },
        {
          id: "t6",
          title: "Creative Services",
          href: "/creative-services",
          bg: "bg-[#bfdbfe]",
          textColor: "text-[#1e3a8a]",
          avatar: "/home/s8/creative-design.jpg",
          x: 84.2,
          y: 48.3,
        },
      ],
    },
    {
      id: "bottom",
      teams: [
        {
          id: "t7",
          title: "SEO",
          href: "/digital-marketing/seo-services",
          bg: "bg-[#bae6fd]",
          textColor: "text-[#0369a1]",
          avatar:
            "/home/s8/seo.jpg",
          x: 42.9,
          y: 76.2,
        },
        {
          id: "t8",
          title: "AI Automation",
          href: "/ai-solutions/ai-automation",
          bg: "bg-[#d9f99d]",
          textColor: "text-[#365314]",
          avatar: "/home/s8/ai-4.jpg",
          x: 66.6,
          y: 83.3,
        },
        {
          id: "t9",
          title: "Branding & Identity",
          href: "/creative-services",
          bg: "bg-[#14532d]",
          textColor: "text-[#86efac]",
          avatar: "/home/s8/brand-identity.jpg",
          x: 88.8,
          y: 90,
        },
      ],
    },
  ];

  // Array of services with custom routes, badge colors, text colors, and optional icons/images
  const services = [
    {
      id: 1,
      title: "Website Development",
      href: "/website-devlopment",
      bg: "bg-[#c0f056]",
      textColor: "text-[#111111]",
      img: "/home/s8/website-development.jpg",
    },
    {
      id: 2,
      title: "Business Website",
      href: "/home/s8/website-development3.jpg",
      bg: "bg-[#bfe0ff]",
      textColor: "text-[#111111]",
    },
    {
      id: 3,
      title: "E-Commerce Website",
      href: "/website-devlopment/ecommerce-website",
      bg: "bg-[#291720]",
      textColor: "text-[#f3a6cf]",
    },
    {
      id: 4,
      title: "Mobile Development",
      href: "/app-development",
      bg: "bg-[#e8ebdc]",
      textColor: "text-[#111111]",
      img: "/home/s8/app-deve3.jpg",
    },
    {
      id: 5,
      title: "React Native Apps",
      href: "/app-development/cross-platform-apps",
      bg: "bg-[#e2e2d0]",
      textColor: "text-[#111111]",
      img:  "/home/s8/app-deve.jpg",
    },
    {
      id: 6,
      title: "AI Solutions",
      href: "/ai-solutions",
      bg: "bg-[#0b2b22]",
      textColor: "text-[#c0f056]",
    },
    {
      id: 7,
      title: "AI Automation",
      href: "/ai-solutions/ai-automation",
      bg: "bg-[#a5f36e]",
      textColor: "text-[#111111]",
    },
    {
      id: 8,
      title: "AI Agents",
      href: "/ai-solutions/ai-agents",
      bg: "bg-[#184d43]",
      textColor: "text-[#a5f36e]",
    },
    {
      id: 9,
      title: "RAG Development",
      href: "/ai-solutions/rag-development",
      bg: "bg-[#bfdbfe]",
      textColor: "text-[#111111]",
    },
    {
      id: 10,
      title: "Digital Marketing",
      href: "/digital-marketing",
      bg: "bg-[#104a62]",
      textColor: "text-[#ffffff]",
      img:  "/home/s8/digital-merketing.jpg",
    },
    {
      id: 11,
      title: "SEO",
      href: "/digital-marketing/seo-services",
      bg: "bg-[#eedec5]",
      textColor: "text-[#111111]",
    },
    {
      id: 12,
      title: "Google Ads",
      href: "/digital-marketing/google-ads-services",
      bg: "bg-[#1f5f4b]",
      textColor: "text-[#a5f36e]",
      img: "/home/s8/google-ads.jpg",
    },
    {
      id: 13,
      title: "Meta Ads",
      href: "/digital-marketing/meta-ads-agency",
      bg: "bg-[#ebe7d8]",
      textColor: "text-[#111111]",
    },
    {
      id: 14,
      title: "Custom Software",
      href: "/custom-software",
      bg: "bg-[#331818]",
      textColor: "text-[#ff9999]",
    },
    {
      id: 15,
      title: "CRM Development",
      href: "/custom-software/crm-development",
      bg: "bg-[#c4f06a]",
      textColor: "text-[#111111]",
    },
    {
      id: 16,
      title: "Branding & Identity",
      href: "/creative-services",
      bg: "bg-[#bae6fd]",
      textColor: "text-[#111111]",
      img:  "/home/s8/brand-identity2.jpg",
    },
    {
      id: 17,
      title: "...and more",
      href: "/creative-services",
      bg: "bg-[#e2e4d5]",
      textColor: "text-[#555555]",
    },
  ];

  // Hub position within the same 0-100 percentage space as the team nodes above.
  const HUB = { x: 10.2, y: 53.1 };

  // Build a smooth quadratic-curve arrow path (in percentage-space, scaled to a
  // 650x420 viewBox) between two points, bowing away from the hub row.
  const buildPath = (from, to, bow) => {
    const x1 = (from.x / 100) * 650;
    const y1 = (from.y / 100) * 420;
    const x2 = (to.x / 100) * 650;
    const y2 = (to.y / 100) * 420;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + bow;
    return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  };

  const allTeams = teamChains.flatMap((c) => c.teams);

  return (
    <section className="w-full background-color2 px-5 pb-16 sm:px-8 sm:pb-20 md:px-12 md:pb-28 text-[#111111]">
      {/* Container wrapper locked to max 1366px */}
      <div className="mx-auto flex w-full max-w-[1366px] flex-col items-center gap-12 sm:gap-16">
        {/* ---------------- Header Section ---------------- */}
        <div className="flex flex-col items-center text-center gap-3 max-w-4xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] theme-text-dark">
            Our Services
          </span>
          <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4.2rem] font-inter-tight leading-[1.06] tracking-tight theme-text-dark">
            20+ Scalable Services Across <br className="hidden sm:inline" />
            <em className="font-instrument-serif font-normal italic">
              Marketing, Technology
            </em>{" "}
            & Digital Innovation
          </h2>
        </div>

        {/* ---------------- Interactive Flow Node Map ---------------- */}
        <div className="relative w-full overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-center gap-10 lg:gap-8 relative z-10">
            {/* Left Box: Array Loop of Services */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 max-w-full lg:max-w-[560px]">
              {services.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium ${item.bg} ${item.textColor} shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md active:scale-95`}
                >
                  {item.img && (
                    <span className="relative h-5 w-5 overflow-hidden rounded-md flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img loading="lazy" decoding="async"
                        src={item.img}
                        alt={`${item.title} — Marketing Potter work in Greater Noida, Delhi NCR`} title={item.title}
                        className="h-full w-full object-cover"
                      />
                    </span>
                  )}
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>

            {/* Right side: Hub + Team flow diagram (desktop) / simple grid (mobile) */}
            <div className="relative w-full lg:w-[640px] flex-shrink-0">
              {/* ---- Desktop / tablet: full flow diagram ---- */}
              <div className="relative hidden sm:block w-full aspect-[650/420]">
                {/* Ambient glow behind the whole diagram */}
                <div className="absolute left-[8%] top-1/2 -translate-y-1/2 w-[55%] h-[70%] bg-gradient-to-r from-[#a5f36e]/25 via-[#38ef7d]/15 to-transparent blur-3xl pointer-events-none" />

                {/* Arrow paths, drawn behind the nodes */}
                <svg
                  viewBox="0 0 650 420"
                  className="absolute inset-0 w-full h-full overflow-visible"
                  fill="none"
                >
                  <defs>
                    <marker
                      id="s7-arrowhead"
                      markerWidth="8"
                      markerHeight="8"
                      refX="5"
                      refY="4"
                      orient="auto"
                    >
                      <path d="M0,0 L8,4 L0,8 Z" fill="#a5f36e" />
                    </marker>
                  </defs>

                  {/* Top chain: hub -> Website Dev -> Mobile Dev -> AI Solutions */}
                  <path
                    d={buildPath(HUB, teamChains[0].teams[0], -30)}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                  <path
                    d={buildPath(
                      teamChains[0].teams[0],
                      teamChains[0].teams[1],
                      -14,
                    )}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                  <path
                    d={buildPath(
                      teamChains[0].teams[1],
                      teamChains[0].teams[2],
                      -14,
                    )}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />

                  {/* Middle chain: hub -> Digital Marketing -> Custom Software -> Creative Services */}
                  <path
                    d={buildPath(HUB, teamChains[1].teams[0], 0)}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                  <path
                    d={buildPath(
                      teamChains[1].teams[0],
                      teamChains[1].teams[1],
                      -8,
                    )}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                  <path
                    d={buildPath(
                      teamChains[1].teams[1],
                      teamChains[1].teams[2],
                      -10,
                    )}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />

                  {/* Bottom chain: hub -> SEO -> AI Automation -> Branding & Identity */}
                  <path
                    d={buildPath(HUB, teamChains[2].teams[0], 30)}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                  <path
                    d={buildPath(
                      teamChains[2].teams[0],
                      teamChains[2].teams[1],
                      18,
                    )}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                  <path
                    d={buildPath(
                      teamChains[2].teams[1],
                      teamChains[2].teams[2],
                      16,
                    )}
                    stroke="#a5f36e"
                    strokeWidth="2"
                    markerEnd="url(#s7-arrowhead)"
                  />
                </svg>

                {/* Hub logo */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-[20px] bg-[#0c241c] text-[#a5f36e] shadow-xl border border-[#1b4335] transition-transform duration-300 hover:scale-110 z-10"
                  style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
                >
                  <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-10 sm:h-10">
                    <path
                      d="M17.5 5.5c-1.4-1.2-3.2-1.9-5.1-1.7-3.2.3-5.8 2.9-6.1 6.1-.3 3.6 2.2 6.7 5.5 7.4v3.2l4.4-3.3-4.4-3.3v2.1c-1.8-.6-3.1-2.4-2.9-4.4.2-1.9 1.7-3.5 3.6-3.7 1.2-.1 2.3.3 3.1 1.1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Team nodes */}
                {allTeams.map((team) => (
                  <Link
                    key={team.id}
                    href={team.href}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-10"
                    style={{ left: `${team.x}%`, top: `${team.y}%` }}
                  >
                    <div className="relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-110">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img loading="lazy" decoding="async"
                        src={team.avatar}
                        alt={`${team.title} at Marketing Potter, digital tech agency in Greater Noida`} title={team.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span
                      className={`-mt-1.5 whitespace-nowrap rounded-full px-3 py-0.5 text-[11px] font-semibold ${team.bg} ${team.textColor}`}
                    >
                      {team.title}
                    </span>
                  </Link>
                ))}
              </div>

              {/* ---- Mobile: hub above, simple 3-col grid below (no curved arrows) ---- */}
              <div className="flex sm:hidden flex-col items-center gap-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#0c241c] text-[#a5f36e] shadow-xl border border-[#1b4335]">
                  <svg viewBox="0 0 24 24" className="w-9 h-9">
                    <path
                      d="M17.5 5.5c-1.4-1.2-3.2-1.9-5.1-1.7-3.2.3-5.8 2.9-6.1 6.1-.3 3.6 2.2 6.7 5.5 7.4v3.2l4.4-3.3-4.4-3.3v2.1c-1.8-.6-3.1-2.4-2.9-4.4.2-1.9 1.7-3.5 3.6-3.7 1.2-.1 2.3.3 3.1 1.1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="grid grid-cols-3 gap-x-3 gap-y-6">
                  {allTeams.map((team) => (
                    <Link
                      key={team.id}
                      href={team.href}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" decoding="async"
                          src={team.avatar}
                          alt={`${team.title} at Marketing Potter, digital tech agency in Greater Noida`} title={team.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span
                        className={`-mt-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${team.bg} ${team.textColor}`}
                      >
                        {team.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
