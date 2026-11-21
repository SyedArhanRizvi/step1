"use client";

import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiStar, FiGlobe, FiCheckCircle } from "react-icons/fi";



export default function S6({ testimonials  }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay, testimonials.length]);

  const nextTestimonial = () => {
    setIsAutoplay(false);
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIsAutoplay(false);
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentSlide];

  return (
    <section className="w-full background-color2 font-inter-tight text-[#091e1c]  px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="mx-auto w-full max-w-[1360px] space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#091e1c]/10 pb-8">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#091e1c]/50 block">
              [ 02 // EUROPEAN VERDICT ]
            </span>
            <h3 className="text-3xl sm:text-5xl font-light tracking-tight text-[#091e1c]">
              Endorsed by{" "}
              <em className="font-instrument-serif italic font-normal text-[#091e1c]">
                industry leaders
              </em>
            </h3>
          </div>
          <div className="text-xs font-mono text-[#091e1c]/60 flex items-center gap-2">
            <span>{String(currentSlide + 1).padStart(2, '0')}</span>
            <span className="w-8 h-[1px] bg-[#091e1c]/20"></span>
            <span>{String(testimonials.length).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Minimal Light Editorial Card */}
        <div className="relative rounded-[2rem] bg-white border border-[#091e1c]/10 p-8 sm:p-14 lg:p-16 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-500">
          
          {/* Top Bar: Verification Badge & Floating Nav Controls */}
          <div className="flex items-center justify-between gap-4 border-b border-[#091e1c]/05 pb-6 mb-8 sm:mb-12">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#091e1c]/5 text-[#091e1c] text-[11px] font-mono tracking-wider uppercase font-medium">
                <FiCheckCircle className="w-3.5 h-3.5 text-[#091e1c]" />
                VERIFIED PARTNERSHIP
              </span>
              <div className="flex items-center gap-1 text-[#091e1c]">
                {[...Array(current.rating)].map((_, i) => (
                  <FiStar key={i} className="w-3.5 h-3.5 fill-[#091e1c] text-[#091e1c]" />
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#091e1c]/15 bg-white flex items-center justify-center text-[#091e1c] hover:bg-[#091e1c] hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-[#091e1c]/15 bg-white flex items-center justify-center text-[#091e1c] hover:bg-[#091e1c] hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quote Section */}
          <blockquote className="min-h-[140px] sm:min-h-[120px]">
            <p className="text-2xl sm:text-3xl lg:text-4xl text-[#091e1c] font-light leading-snug tracking-tight">
              &ldquo;{current.quote}&rdquo;
            </p>
          </blockquote>

          {/* Author Details Footer */}
          <div className="mt-10 sm:mt-14 pt-8 border-t border-[#091e1c]/08 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {current.avatar && (
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-12 h-12 rounded-full object-cover border border-[#091e1c]/10"
                />
              )}
              <div>
                <h4 className="text-base font-medium text-[#091e1c]">
                  {current.author}
                </h4>
                <p className="text-xs font-mono text-[#091e1c]/60 mt-0.5">
                  {current.role} - <span className="text-[#091e1c]">{current.company}</span>
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#091e1c]/60 bg-[#091e1c]/5 px-3.5 py-1.5 rounded-full border border-[#091e1c]/05 self-start sm:self-auto">
              <FiGlobe className="w-3.5 h-3.5 text-[#091e1c]" />
              <span>{current.location}</span>
            </div>
          </div>

          {/* Slide Indicator Dots */}
          <div className="mt-8 flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoplay(false);
                  setCurrentSlide(idx);
                }}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx ? "w-8 bg-[#091e1c]" : "w-2 bg-[#091e1c]/20 hover:bg-[#091e1c]/40"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}