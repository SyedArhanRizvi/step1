"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";

const CREATIVE_ITEMS = [
  {
    id: 1,
    client: "Figma",
    services: "eBook & Digital Reports, Copywriting Services, Concept Creation, Print Design",
    image: "https://picsum.photos/seed/figma-creative/1200/900",
    category: "Branding & Print",
  },
  {
    id: 2,
    client: "Microsoft",
    services: "Immersive Experiences, Motion Design, Video Production",
    image: "https://picsum.photos/seed/microsoft-creative/1200/900",
    category: "3D & Motion",
  },
  {
    id: 3,
    client: "Linear",
    services: "Brand Identity, Product Packaging, Web Editorial Design",
    image: "https://picsum.photos/seed/linear-creative/1200/900",
    category: "Brand Systems",
  },
  {
    id: 4,
    client: "Atlassian",
    services: "Digital Campaigns, Social Art Direction, Motion Graphics",
    image: "https://picsum.photos/seed/atlassian-creative/1200/900",
    category: "Digital Campaigns",
  },
  {
    id: 5,
    client: "Stripe",
    services: "Editorial Reports, Visual Systems, Print Collateral",
    image: "https://picsum.photos/seed/stripe-creative/1200/900",
    category: "Editorial Design",
  },
  {
    id: 6,
    client: "Vercel",
    services: "Custom Typography, Brand Identity, UI Assets",
    image: "https://picsum.photos/seed/vercel-creative/1200/900",
    category: "Typography & Brand",
  },
  {
    id: 7,
    client: "Airbnb",
    services: "Concept Creation, Art Direction, Photography Assets",
    image: "https://picsum.photos/seed/airbnb-creative/1200/900",
    category: "Art Direction",
  },
  {
    id: 8,
    client: "Spotify",
    services: "Key Visuals, Motion System, Social Media Templates",
    image: "https://picsum.photos/seed/spotify-creative/1200/900",
    category: "Motion & Media",
  },
  {
    id: 9,
    client: "Nike",
    services: "Packaging Design, Retail Collateral, Print Advertising",
    image: "https://picsum.photos/seed/nike-creative/1200/900",
    category: "Packaging",
  },
  {
    id: 10,
    client: "Apple",
    services: "3D Product Visuals, Creative Direction, Digital Displays",
    image: "https://picsum.photos/seed/apple-creative/1200/900",
    category: "3D Renderings",
  },
  {
    id: 11,
    client: "Framermotion",
    services: "Interactive Assets, Component Graphics, UI Direction",
    image: "https://picsum.photos/seed/framer-creative/1200/900",
    category: "UI Graphics",
  },
  {
    id: 12,
    client: "Acne Studios",
    services: "Lookbooks, Fashion Editorial, Print Collateral",
    image: "https://picsum.photos/seed/acne-creative/1200/900",
    category: "Editorial",
  },
  {
    id: 13,
    client: "Ray-Ban",
    services: "Social Campaigns, Billboard Artwork, Concept Art",
    image: "https://picsum.photos/seed/rayban-creative/1200/900",
    category: "Advertising",
  },
  {
    id: 14,
    client: "Polestar",
    services: "Minimalist Brand Assets, Launch Artwork, CGI",
    image: "https://picsum.photos/seed/polestar-creative/1200/900",
    category: "CGI & CGI Visuals",
  },
  {
    id: 15,
    client: "Notion",
    services: "Illustration Systems, Community Graphics, Print Collateral",
    image: "https://picsum.photos/seed/notion-creative/1200/900",
    category: "Illustration",
  },
  {
    id: 16,
    client: "Kith",
    services: "Packaging Systems, Merchandise Art Direction, Brand Identity",
    image: "https://picsum.photos/seed/kith-creative/1200/900",
    category: "Brand & Packaging",
  },
  {
    id: 17,
    client: "Ritz-Carlton",
    services: "Luxury Hospitality Print, Fine Art Direction, Brand Identity",
    image: "https://picsum.photos/seed/ritz-creative/1200/900",
    category: "Luxury Branding",
  },
  {
    id: 18,
    client: "Aesop",
    services: "Packaging Layouts, Spatial Graphics, Minimalist Editorial",
    image: "https://picsum.photos/seed/aesop-creative/1200/900",
    category: "Packaging & Layout",
  },
  {
    id: 19,
    client: "Sonos",
    services: "Sound & Visual Identity, Retail Graphics, Product Launch",
    image: "https://picsum.photos/seed/sonos-creative/1200/900",
    category: "Visual Identity",
  },
  {
    id: 20,
    client: "Balenciaga",
    services: "Experimental Motion, Campaign Visuals, Conceptual Graphic Art",
    image: "https://picsum.photos/seed/balenciaga-creative/1200/900",
    category: "Experimental",
  },
];

export default function S4() {
  return (
    <section className="relative w-full background-color2 py-16 sm:py-24 font-inter-tight border-t border-[#0a211f]/10 overflow-hidden">
      {/* Top Center Aligned Header */}
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center px-5 mb-14 md:mb-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#0a211f]/20 px-3.5 py-1.5 text-[12px] uppercase tracking-[0.16em] normal-text font-semibold mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0a211f]" />
          Portfolio Showcase
        </span>

        <h2 className="text-[2.5rem] normal-text leading-[1.05] font-inter-tight sm:text-[3.6rem] md:text-[4.2rem]">
          Crafted with purpose,{" "}
          <em className="font-instrument-serif italic font-normal">
            built to inspire
          </em>
        </h2>

        <p className="mt-4 max-w-xl normal-text text-base sm:text-lg opacity-75 leading-relaxed">
          A curated archive of brand systems, motion design, digital reports, and high-impact visual communications crafted for forward-thinking brands.
        </p>
      </div>

      {/* Full Width 2-Column Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2">
        {CREATIVE_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            initial="initial"
            whileHover="hover"
            className="group relative aspect-[4/3] sm:aspect-[16/11] md:aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden bg-[#0a211f]/10 cursor-pointer"
          >
            {/* Background Creative Image with Smooth Framer Motion Zoom */}
            <motion.img
              src={item.image}
              alt={`${item.client} creative work`}
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.05 },
              }}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className="h-full w-full object-cover"
            />

            {/* Dark Gradient Overlay for Typography Contrast */}
            <motion.div
              variants={{
                initial: { opacity: 0.35 },
                hover: { opacity: 0.65 },
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10"
            />

            {/* Center "Expand +" Pill Button (Reference Image Styling) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                variants={{
                  initial: { opacity: 0, scale: 0.8 },
                  hover: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex items-center gap-1.5 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-xl"
              >
                <span>Connect Us</span>
                <FiPlus className="w-3.5 h-3.5" />
              </motion.div>
            </div>

            {/* Bottom Content Area (Matches Reference Image Typography Layout) */}
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 md:p-10 flex flex-col gap-1 text-white z-10">
              <h3 className="font-instrument-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-wide flex items-baseline gap-1.5">
                {item.client}
                <span className="text-xl sm:text-2xl font-sans font-light opacity-80">+</span>
              </h3>

              <p className="text-[11px] sm:text-[12.5px] font-normal tracking-wide text-white/80 line-clamp-1 max-w-xl">
                {item.services}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}