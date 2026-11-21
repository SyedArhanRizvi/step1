"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const BASE_CLASSES = [
  "w-4",
  "h-4",
  "-ml-2",
  "-mt-2",
  "bg-brand-cream",
  "mix-blend-difference",
];

const EXPAND_CLASSES = [
  "w-24",
  "h-24",
  "-ml-12",
  "-mt-12",
  "bg-brand-mint",
  "mix-blend-normal",
];

/**
 * Global custom cursor.
 *
 * Mounted once in app/layout.jsx so it's active on every page. It follows
 * the pointer with a smoothed trail (via GSAP's ticker) and expands into
 * an "Expand +" bubble whenever the pointer is over ANY element in the
 * document that carries a literal `expand` class - cards today, anything
 * else tomorrow. Detection is done with event delegation on `document`,
 * so it works for elements that don't exist yet at mount time too.
 *
 * On touch / coarse-pointer devices it renders nothing and leaves the
 * native cursor alone.
 */
export default function CustomCursor() {
  const cursorRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const cursorEl = cursorRef.current;
    const textEl = textRef.current;
    if (!cursorEl || !textEl) return;

    document.documentElement.classList.add("has-fine-pointer");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Smoothly trail the real pointer, updated every animation frame.
    const ticker = () => {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      gsap.set(cursorEl, { x: curX, y: curY });
    };
    gsap.ticker.add(ticker);

    const expand = () => {
      cursorEl.classList.remove(...BASE_CLASSES);
      cursorEl.classList.add(...EXPAND_CLASSES);
      textEl.classList.remove("opacity-0");
      textEl.classList.add("opacity-100");
    };

    const collapse = () => {
      cursorEl.classList.remove(...EXPAND_CLASSES);
      cursorEl.classList.add(...BASE_CLASSES);
      textEl.classList.remove("opacity-100");
      textEl.classList.add("opacity-0");
    };

    const handleMouseOver = (e) => {
      if (e.target.closest(".expand")) expand();
    };
    const handleMouseOut = (e) => {
      const target = e.target.closest(".expand");
      const stillInsideExpand =
        e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".expand");
      if (target && !stillInsideExpand) collapse();
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      gsap.ticker.remove(ticker);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.documentElement.classList.remove("has-fine-pointer");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full
        pointer-events-none transition-all duration-300 ease-brand-out
        ${BASE_CLASSES.join(" ")}`}
    >
      <span
        ref={textRef}
        className="whitespace-nowrap text-xs font-semibold text-brand-deep opacity-0 transition-opacity duration-200 delay-75"
      >
        Expand +
      </span>
    </div>
  );
}