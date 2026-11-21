"use client";

import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";


export default function S8({ faqs  }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="w-full background-color2 font-inter-tight text-[#091e1c] pb-20 sm:pb-28 lg:pb-36 px-4 sm:px-10 lg:px-20 overflow-hidden">
      <div className="w-full max-w-none space-y-16">
        
        {/* Full Width Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#091e1c]/15 pb-10">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#091e1c]/50 block">
              [ 04 // TRANSPARENT EXECUTION ]
            </span>
            <h3 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#091e1c] leading-none">
              Frequently asked{" "}
              <em className="font-instrument-serif italic font-normal text-[#091e1c]">
                questions.
              </em>
            </h3>
          </div>
          <span className="text-xs font-mono text-[#091e1c]/60 uppercase tracking-widest shrink-0">
            [ DIRECT ARCHITECT ANSWERS ]
          </span>
        </div>

        {/* Edge-to-Edge Editorial List */}
        <div className="w-full border-t border-[#091e1c]/15">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            const indexNumber = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={idx}
                className="w-full border-b border-[#091e1c]/15 transition-colors duration-300"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-8 sm:py-12 flex items-start justify-between text-left gap-8 cursor-pointer group"
                >
                  <div className="flex items-start gap-6 sm:gap-16 w-full">
                    <span className="text-xs sm:text-sm font-mono text-[#091e1c]/40 font-semibold pt-1">
                      {indexNumber}
                    </span>
                    <span className={`text-xl sm:text-3xl lg:text-4xl font-light tracking-tight text-[#091e1c] transition-opacity duration-300 ${isOpen ? "opacity-100 font-normal" : "opacity-75 group-hover:opacity-100"}`}>
                      {faq.q}
                    </span>
                  </div>

                  <div className={`mt-1 p-3 rounded-full border border-[#091e1c]/20 shrink-0 transition-all duration-300 ${isOpen ? "bg-[#091e1c] text-white border-[#091e1c] rotate-180" : "bg-transparent text-[#091e1c] group-hover:bg-[#091e1c] group-hover:text-white"}`}>
                    {isOpen ? <FiMinus className="w-5 h-5" /> : <FiPlus className="w-5 h-5" />}
                  </div>
                </button>

                {/* Collapsible Content */}
                <div 
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-10 sm:pb-14" : "grid-rows-[0fr] opacity-0 pb-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-12 sm:pl-28 pr-4 sm:pr-24">
                      <p className="text-base sm:text-xl lg:text-2xl text-[#091e1c]/70 font-light leading-relaxed max-w-5xl">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}