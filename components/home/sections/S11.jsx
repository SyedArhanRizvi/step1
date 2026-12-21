"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function S11() {
  const [blogs] = useState([
    {
      id: "blog-1",
      category: "WORK WITH THE BEST",
      titlePrefix: "Digital marketing with personal attention, ",
      titleItalic: "with specialists when you need them",
      subheading:
        "Work with a focused studio and specialists — designers, strategists, copywriters and creatives — matched to your project.",
      description:
        "You always know who is working on your account. Marketing Potter is led by a software engineer in Greater Noida, with SEO experts, paid-media specialists, designers and copywriters brought in as freelancers when a project needs them.",
      href: "/blogs",
      bgColor: "bg-[#1d1918]",
      textColor: "text-[#f8a58d]",
      descColor: "text-[#d88975]",
      dividerColor: "border-[#f8a58d]/30",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
      reverse: false, // Text Left, Image Right
    },
    {
      id: "blog-2",
      category: "SPEED AND SCALE ON SPEED DIAL",
      titlePrefix: "Start small, measure enquiries, ",
      titleItalic: "then scale what works",
      subheading:
        "You do not need a big retainer or a long lock-in to test digital marketing. Start with one channel, track every call and WhatsApp enquiry, and grow from real numbers.",
      description:
        "Your ad accounts, website, analytics and data stay in your name. We report cost per enquiry in plain language, so you can decide with confidence.",
      href: "/blogs",
      bgColor: "bg-[#1a3832]",
      textColor: "text-[#8dfdba]",
      descColor: "text-[#62b988]",
      dividerColor: "border-[#8dfdba]/30",
      img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
      reverse: true, // Image Left, Text Right
    },
  ]);

  return (
    <section className="w-full flex flex-col">
      {blogs.map((blog) => (
        <div
          key={blog.id}
          className={`w-full flex flex-col lg:flex-row ${
            blog.reverse ? "lg:flex-row-reverse" : ""
          } ${blog.bgColor}`}
        >
          {/* Content Side */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-20 lg:py-24">
            <div className="flex flex-col gap-6 max-w-xl">
              {/* Category Subtag */}
              <div className="flex flex-col gap-3">
                <span className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${blog.textColor}`}>
                  {blog.category}
                </span>
                <div className={`w-full border-b ${blog.dividerColor}`} />
              </div>

              {/* Main Heading */}
              <h2 className={`text-[2.2rem] sm:text-[3.2rem] lg:text-[3.8rem] font-inter-tight leading-[1.08] tracking-tight ${blog.textColor}`}>
                {blog.titlePrefix}
                <em className="font-instrument-serif font-normal italic">
                  {blog.titleItalic}
                </em>
              </h2>

              {/* Subheading Highlight */}
              <p className={`text-lg sm:text-xl md:text-2xl font-inter-tight font-medium leading-snug ${blog.textColor}`}>
                {blog.subheading}
              </p>

              {/* Description Paragraph */}
              <p className={`text-xs sm:text-sm font-inter-tight leading-relaxed ${blog.descColor}`}>
                {blog.description}
              </p>
            </div>

            {/* Read Blog Button */}
            <div className="pt-8 sm:pt-12">
              <Link
                href={blog.href}
                className="inline-block theme-gradient-btn rounded-full px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300"
              >
                Read blog
              </Link>
            </div>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-1/2 min-h-[350px] sm:min-h-[450px] lg:min-h-[650px] relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              src={blog.img}
              alt={`${blog.titlePrefix} — Marketing Potter digital marketing blog`} title={blog.titlePrefix}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
        </div>
      ))}
    </section>
  );
}