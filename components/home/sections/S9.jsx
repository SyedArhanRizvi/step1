"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Haider Ali",
    company: "Sophisticated Décor",
    service: "Website Development",
    testimonial:
      "Marketing Potter understood our vision for Sophisticated Décor and turned it into a professional website that reflects our brand. The overall design and presentation made our online presence look more polished and credible.",
  },
  {
    id: 2,
    name: "Anshu Singh",
    company: "CRC Maesta",
    service: "Campaign Landing Page",
    testimonial:
      "Marketing Potter developed a dedicated landing page for our CRC Maesta campaign. The page presented the project information in a clear and engaging way, giving our campaign a focused online presence.",
  },
  {
    id: 3,
    name: "Dr. Azmaa",
    company: "Personal Medical Portfolio",
    service: "Website Development",
    testimonial:
      "Marketing Potter helped create my personal medical portfolio website with a clean and professional presentation. It provides a structured way to showcase my professional profile, qualifications, and medical experience.",
  },
  {
    id: 4,
    name: "Amaan",
    company: "Noida Sofa Maker",
    service: "Website Development, Meta Ads & Google Ads",
    testimonial:
      "Marketing Potter helped us build our website and manage Google and Meta advertising campaigns. Having our website and digital advertising aligned made it easier to present our sofa business online and reach potential customers.",
  },
  {
    id: 5,
    name: "Ayaan",
    company: "KR Furniture",
    service: "Website Development & Google Ads",
    testimonial:
      "Marketing Potter developed a website for KR Furniture and supported us with Google Ads campaigns. The website gave our business a professional digital presence, while the campaigns helped us promote our furniture offerings online.",
  },
  {
    id: 6,
    name: "Agera Capital",
    company: "Agera Capital",
    service: "Website Development",
    testimonial:
      "Marketing Potter worked on our website with a focus on professional presentation and clear communication. The result gave Agera Capital a structured online presence that better represents our business.",
  },
  {
    id: 7,
    name: "Aishwarya Foods and Exports",
    company: "Aishwarya Foods and Exports",
    service: "Website Development",
    testimonial:
      "Marketing Potter developed our website to present our food and export business professionally. The website helps communicate our business offerings and gives potential customers and partners a better understanding of our company.",
  },
];

// Row 2 is the same list reversed so the rows never mirror each other.
const ROW_1_ITEMS = TESTIMONIALS;
const ROW_2_ITEMS = [...TESTIMONIALS].reverse();
const ROWS = [ROW_1_ITEMS, ROW_2_ITEMS];

// Constant drift speed in px/second (same feel on every screen size).
const BASE_SPEEDS = [42, 34];
// Extra px/second added while the page is being scrolled.
const MAX_SCROLL_BOOST = 140;

const getInitials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("");

export default function S9() {
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [reduced, setReduced] = useState(false);

  // Respect "reduce motion": show a swipeable row instead of auto-moving
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const tracks = rowRefs.current.filter(Boolean);
    if (!tracks.length) return;

    // Loop distance = exact width of ONE set of cards (including gaps).
    // Measured from card positions so there is no half-gap jump at the seam.
    const widths = tracks.map(() => 0);
    const offsets = tracks.map(() => 0);

    const measure = () => {
      tracks.forEach((track, i) => {
        const perSet = ROWS[i].length;
        const first = track.children[0];
        const second = track.children[perSet];
        if (first && second) {
          widths[i] = second.offsetLeft - first.offsetLeft;
        }
      });
    };

    const render = () => {
      tracks.forEach((track, i) => {
        const W = widths[i];
        if (!W) return;
        const o = offsets[i];
        // Row 1 travels right-to-left, row 2 left-to-right
        const x = i === 0 ? -o : o - W;
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
    };

    measure();
    render();

    // Re-measure when layout changes (resize, fonts, orientation change)
    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    tracks.forEach((t) => ro.observe(t));
    if (document.fonts?.ready) document.fonts.ready.then(() => measure());

    // Scroll only gives a gentle speed boost. The direction never flips and
    // the speed never drops to zero, so the rows can't stop or stutter.
    let lastY = window.scrollY;
    let targetBoost = 0;
    let boost = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastY);
      lastY = y;
      targetBoost = Math.min(delta * 4, MAX_SCROLL_BOOST);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Only animate while the section is on screen
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "100px" }
    );
    if (sectionRef.current) io.observe(sectionRef.current);

    const tick = (_time, deltaTime) => {
      if (!visible) return;
      // Clamp so a background-tab pause or a long frame can't cause a jump
      const dt = Math.min(deltaTime / 1000, 0.05);

      targetBoost *= Math.exp(-dt * 3); // boost fades out smoothly
      boost += (targetBoost - boost) * (1 - Math.exp(-dt * 6)); // eased

      tracks.forEach((_, i) => {
        const W = widths[i];
        if (!W) return;
        offsets[i] = (offsets[i] + (BASE_SPEEDS[i] + boost) * dt) % W;
      });
      render();
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  const renderCard = (item, key) => {
    const isSelected = selectedCard === key;
    // Some clients are a business only (name === company), so don't repeat it
    const showCompany = item.company && item.company !== item.name;

    return (
      <button
        key={key}
        type="button"
        aria-pressed={isSelected}
        onClick={() => setSelectedCard(key)}
        className={`group flex w-[270px] min-[400px]:w-[300px] sm:w-[340px] lg:w-[360px] flex-shrink-0 snap-start flex-col justify-between gap-5 sm:gap-6 rounded-2xl border bg-[#faf9f2] p-5 sm:p-6 text-left transition-[border-color,box-shadow] duration-300 hover:border-current/25 hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.15)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isSelected
            ? "border-current/40 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.25)]"
            : "border-current/10"
        } min-h-[300px] sm:min-h-[280px]`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-current/10 text-xs font-semibold theme-text-dark">
              {getInitials(item.name)}
            </span>
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="text-sm font-medium theme-text-dark">
                {item.name}
              </span>
              {showCompany && (
                <span className="text-xs theme-text-dark opacity-60">
                  {item.company}
                </span>
              )}
            </div>
          </div>

          <p className="text-[13px] sm:text-[13.5px] leading-relaxed theme-text-dark opacity-80 whitespace-normal">
            &ldquo;{item.testimonial}&rdquo;
          </p>
        </div>

        <div className="border-t border-current/10 pt-4">
          <span className="block text-[11px] theme-text-dark opacity-50">
            Service
          </span>
          <span className="text-sm font-semibold tracking-tight theme-text-dark opacity-80 whitespace-normal">
            {item.service}
          </span>
        </div>
      </button>
    );
  };

  // Two copies of each row make the loop seamless. With reduced motion we
  // render a single swipeable copy instead.
  const copies = reduced ? 1 : 2;
  const buildRow = (items, prefix) =>
    Array.from({ length: copies }).flatMap((_, c) =>
      items.map((item) => renderCard(item, `${prefix}-${c}-${item.id}`))
    );

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden background-color2 px-5 pb-16 sm:px-8 sm:pb-20 md:px-12 md:pb-28"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1366px] flex-col gap-10 sm:gap-12 md:gap-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] theme-text-dark opacity-75">
            Don&apos;t just take it from us
          </span>
          <h2 className="text-[2rem] sm:text-[3.2rem] lg:text-[4rem] font-inter-tight leading-[1.08] theme-text-dark">
            Creative wins,{" "}
            <em className="font-instrument-serif font-normal italic theme-text-primary">
              told by
            </em>
            <br />
            <em className="font-instrument-serif font-normal italic theme-text-primary">
              our customers
            </em>
          </h2>
        </div>

        {/* Sliders Area */}
        <div
          className="relative flex flex-col gap-4 sm:gap-6 w-full py-4
            before:pointer-events-none before:absolute before:-inset-y-4 before:-left-6 before:z-10 before:w-12 before:sm:w-28
            before:bg-gradient-to-r before:from-[#f5f4ec] before:to-transparent
            after:pointer-events-none after:absolute after:-inset-y-4 after:-right-6 after:z-10 after:w-12 after:sm:w-28
            after:bg-gradient-to-l after:from-[#f5f4ec] after:to-transparent"
        >
          {[ROW_1_ITEMS, ROW_2_ITEMS].map((items, i) => (
            <div
              key={i}
              className={`relative w-full [contain:paint] ${
                reduced
                  ? "overflow-x-auto snap-x snap-mandatory pb-2"
                  : "overflow-hidden"
              }`}
            >
              <div
                ref={(el) => (rowRefs.current[i] = el)}
                className="flex flex-nowrap gap-4 sm:gap-5 w-max [backface-visibility:hidden] [will-change:transform]"
              >
                {buildRow(items, `row${i + 1}`)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}