"use client";

import { useEffect, useState } from "react";

export default function CardPopup({ card, onClose }) {
  // Drives the enter/exit transition via Tailwind's opacity/scale utilities.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger the enter transition on the next frame after mount.
    const raf = requestAnimationFrame(() => setVisible(true));

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleClose() {
    setVisible(false);
    // Wait for the exit transition before actually unmounting via the
    // parent's onClose.
    setTimeout(onClose, 220);
  }

  if (!card) return null;

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && handleClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      className={`fixed inset-0 z-[9998] flex items-center justify-center bg-[#08120e]/72 p-6 backdrop-blur-md transition-opacity duration-300 ${
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        className={`relative grid w-full max-w-[920px] max-h-[88vh] grid-cols-1 overflow-hidden rounded-3xl bg-brand-panel shadow-[0_40px_80px_rgba(0,0,0,0.45)] transition-all duration-300 ease-brand-out md:grid-cols-[1.1fr_1fr] ${
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-[18px] top-[18px] z-10 flex h-[38px] w-[38px] items-center justify-center rounded-full border border-brand-cream/20 bg-brand-cream/10 text-lg text-brand-cream"
        >
          ✕
        </button>

        <div className="h-full min-h-[220px] bg-[#0a1a15] md:min-h-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src={card.img}
            alt={`${card.title} services in Greater Noida — Marketing Potter`} title={card.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto p-6 sm:p-9">
          <span className="text-xs uppercase tracking-[0.12em] text-brand-mint-soft">
            {card.tag}
          </span>
          <h3
            id="popup-title"
            className="text-2xl font-semibold text-brand-cream sm:text-3xl"
          >
            {card.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-brand-muted">
            {card.desc}
          </p>
        </div>
      </div>
    </div>
  );
}