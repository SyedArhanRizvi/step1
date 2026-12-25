"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useState, useRef } from "react";
import {
  FiCheck,
  FiZap,
  FiArrowRight,
  FiShield,
  FiSend,
  FiCheckCircle,
  FiStar,
  FiTrendingUp,
  FiShoppingBag,
  FiCpu,
  FiLayers,
  FiTarget,
  FiTag,
  FiPercent,
  FiX,
  FiChevronDown,
  FiAward,
  FiClock,
  FiUsers,
} from "react-icons/fi";

const PRICING_PACKAGES = [
  {
    id: "lead-starter",
    title: "Instant Leads & Enquiries",
    subtitle: "For Small Local Businesses & Urgent Launches",
    rawPrice: 14999,
    price: "₹14,999",
    period: "one-time setup + campaign management",
    popular: false,
    badge: "Fastest ROI",
    icon: FiTarget,
    outcomes:
      "Designed for businesses that need calls, WhatsApp chats, and direct leads today-without paying for bloated multi-page websites.",
    features: [
      "High-Converting 1-Page Landing Page",
      "Meta Ads (FB/IG) Lead Setup",
      "Google Search Ads Setup",
      "WhatsApp & Call Direct Integration",
      "Lead Capture Form & Instant Email Alerts",
      "7 Days Campaign Management & Optimization",
    ],
    highlights: [
      "Fast, Focused Launch",
      "Direct Lead Generation",
      "WhatsApp Integration",
    ],
  },
  {
    id: "growth-engine",
    title: "Local Growth & Dominance",
    subtitle: "For Salons, Gyms, Furniture Stores & Clinics",
    rawPrice: 29999,
    price: "₹29,999",
    period: "one-time setup + 1st month SEO",
    popular: true,
    badge: "Most Popular",
    icon: FiTrendingUp,
    outcomes:
      "Complete digital presence for local service brands looking to capture nearby organic search traffic and convert high-intent visitors.",
    features: [
      "5–7 Page High-Performance Website",
      "Local SEO & Google Business Profile Setup",
      "Full Digital Marketing Campaign Setup",
      "Social Media Branding Templates",
      "Speed & Mobile Optimisation",
      "30 Days Campaign & Keyword Tracking",
    ],
    highlights: [
      "Complete Digital Presence",
      "Local SEO Dominance",
      "30-Day Optimization",
    ],
  },
  {
    id: "enterprise-scale",
    title: "Manufacturer & E-Com Engine",
    subtitle: "For Factories, D2C Brands & Manufacturers",
    rawPrice: 59999,
    price: "₹59,999",
    period: "full launch setup",
    popular: false,
    badge: "Full Dominance",
    icon: FiShoppingBag,
    outcomes:
      "End-to-end e-commerce and B2B growth engine designed for large order volumes, catalog management, and aggressive scaling.",
    features: [
      "Full E-Commerce Store / Catalog System",
      "Omnichannel Digital Campaigns (Meta + Google)",
      "Complete Social Media Account Management",
      "National SEO & B2B Keyword Strategy",
      "Dedicated Technical Maintenance Team",
      "Payment Gateway & Logistics Integration",
    ],
    highlights: [
      "E-Commerce Ready",
      "Omnichannel Marketing",
      "Dedicated Support Team",
    ],
  },
];

const CUSTOM_SOLUTIONS = [
  {
    id: "custom-crm",
    title: "Custom CRM System",
    subtitle: "Tailored Lead Pipelines & Automated Follow-ups",
    icon: FiLayers,
    features: [
      "Custom Lead Status Workflows",
      "Team Task & Call Logs",
      "Automated WhatsApp & Email Triggers",
      "Analytics & Revenue Dashboards",
    ],
    highlights: [
      "Automated Workflows",
      "Team Collaboration",
      "Revenue Analytics",
    ],
  },
  {
    id: "custom-software-app",
    title: "Custom Mobile App / Software",
    subtitle: "Full-Stack Native Apps & Scalable Platforms",
    icon: FiCpu,
    features: [
      "Cross-Platform iOS & Android Apps",
      "Scalable Cloud Backend Architecture",
      "Custom API & Payment Integrations",
      "Maintenance & Support Options",
    ],
    highlights: [
      "Native Performance",
      "Cloud Scalability",
      "Enterprise Security",
    ],
  },
];

export default function S2() {
  const [selectedPackage, setSelectedPackage] = useState(PRICING_PACKAGES[1]);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // COUPON STATE
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [showCouponInput, setShowCouponInput] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  });

  const checkoutRef = useRef(null);

  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg);
    setSubmitted(false);
    setCouponCode("");
    setAppliedCoupon(null);
    setCouponError("");
    setShowCouponInput(false);
    
    // Smooth scroll to checkout
    setTimeout(() => {
      if (checkoutRef.current) {
        checkoutRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  const handleApplyCoupon = () => {
    setCouponError("");
    const cleanCode = couponCode.trim().toUpperCase();

    if (!cleanCode) {
      setCouponError("Please enter a valid promo code.");
      return;
    }

    if (!selectedPackage?.rawPrice) {
      setCouponError("Discount coupons apply to fixed outcome packages.");
      return;
    }

    // Deduct 10% for any entered code
    const discountAmount = Math.round(selectedPackage.rawPrice * 0.1);
    const finalPrice = selectedPackage.rawPrice - discountAmount;

    setAppliedCoupon({
      code: cleanCode,
      discountPercent: 10,
      discountAmount,
      finalPrice,
    });
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
    setShowCouponInput(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);


    const priceDisplay = appliedCoupon
      ? `₹${appliedCoupon.finalPrice.toLocaleString("en-IN")} (Applied 10% Code: ${appliedCoupon.code})`
      : selectedPackage?.price || "Custom Quote";

    const concatenatedMessage = `
Selected Package: ${selectedPackage?.title}
Final Price: ${priceDisplay}
Coupon Applied: ${appliedCoupon ? `${appliedCoupon.code} (-10%)` : "None"}
User Location: ${formData.location}
User Notes: ${formData.message || "N/A"}
    `.trim();

    const finalPayload = {
      ...formData,
      message: concatenatedMessage,
      packageId: selectedPackage?.id,
      packageTitle: selectedPackage?.title,
      coupon: appliedCoupon ? appliedCoupon.code : null,
      finalAmount: appliedCoupon ? appliedCoupon.finalPrice : selectedPackage?.rawPrice,
    };

    try {
      await submitEnquiry({
        source: "pricing-package",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: selectedPackage?.title || "",
        message: concatenatedMessage,
        extra: `Package: ${finalPayload.packageId || ""} | Coupon: ${finalPayload.coupon || "None"} | Amount: ${finalPayload.finalAmount || ""}`,
      });
      setSubmitted(true);
    } catch {
      alert(ENQUIRY_ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price) => {
    return price.toLocaleString("en-IN");
  };

  return (
    <section id="pricing-tiers" className="relative w-full background-color2 normal-text font-inter-tight py-20 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#0a211f]/10 overflow-hidden">
      <div className="mx-auto w-full mp-container">
        
        {/* HERO OUTCOME POSITIONING HEADER */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] opacity-60">
              REAL BUSINESS RESULTS
            </span>
            <div className="h-[1px] w-12 bg-[#0a211f]/20" />
          </div>

          <h2 className="text-[2.6rem] sm:text-[3.8rem] lg:text-[4.6rem] leading-[1.04] tracking-[-0.03em] font-medium text-[#0a211f] mb-6">
            You don't need a website.{" "}
            <em className="font-instrument-serif italic font-normal text-[#e3a92b]">
              You need paying customers.
            </em>
          </h2>

          <p className="text-base sm:text-lg opacity-80 leading-relaxed font-normal">
            Forget bloated agency packages and useless features. We package high-converting landing pages, targeted ads, and local SEO to generate instant enquiries for your business.
          </p>
        </div>

        {/* PACKAGE CATEGORIES: OUTCOME TIERS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {PRICING_PACKAGES.map((pkg) => {
            const IconComp = pkg.icon;
            const isSelected = selectedPackage?.id === pkg.id;

            return (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-3xl p-8 sm:p-10 border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "ring-4 ring-[#0a211f] border-transparent shadow-2xl scale-[1.02]"
                    : pkg.popular
                    ? "border-[#e3a92b] shadow-2xl ring-2 ring-[#e3a92b]/30"
                    : "border-[#0a211f]/15 shadow-sm hover:shadow-xl hover:border-[#0a211f]/30"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#0a211f] text-[#d8ff85] font-mono text-xs font-bold uppercase tracking-widest shadow-md">
                    {pkg.badge}
                  </div>
                )}

                <div>
                  {/* CARD TOP */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="p-3.5 rounded-2xl bg-[#0a211f] text-[#d8ff85]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0a211f]/5 text-[#0a211f]/80 border border-[#0a211f]/10">
                      {pkg.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0a211f] mb-1">
                    {pkg.title}
                  </h3>
                  <p className="text-xs font-mono text-[#0a211f]/60 font-semibold mb-6">
                    {pkg.subtitle}
                  </p>

                  {/* PRICE DISPLAY */}
                  <div className="mb-6 pb-6 border-b border-[#0a211f]/10">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-bold font-mono text-[#0a211f]">
                        {pkg.price}
                      </span>
                    </div>
                    <span className="text-xs font-mono opacity-60 block mt-1">
                      {pkg.period}
                    </span>
                  </div>

                  {/* OUTCOMES PARAGRAPH */}
                  <p className="text-xs opacity-75 leading-relaxed mb-6 font-normal">
                    {pkg.outcomes}
                  </p>

                  {/* INCLUDED FEATURES LIST */}
                  <div className="flex flex-col gap-3 mb-8">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider opacity-60">
                      What's Included:
                    </span>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="p-1 rounded-full bg-[#0a211f]/5 text-[#0a211f] mt-0.5">
                          <FiCheck className="w-3.5 h-3.5 text-[#0a211f]" />
                        </div>
                        <span className="text-xs font-medium text-[#0a211f]/85 leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SELECT ACTION BUTTON */}
                <button
                  onClick={() => handleSelectPackage(pkg)}
                  className={`w-full py-4 text-xs font-bold uppercase tracking-wider rounded-full inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                    isSelected
                      ? "highlight-button-styling"
                      : pkg.popular
                      ? "highlight-button-styling"
                      : "normal-button"
                  }`}
                >
                  <span>{isSelected ? "✓ Selected" : "Select Package"}</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* CUSTOM ENTERPRISE SOFTWARE & CRM */}
        <div className="background-color rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d8ff85]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-12 pb-8 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-[#d8ff85] text-xs font-mono font-bold uppercase tracking-widest mb-2">
                <FiStar className="w-4 h-4" />
                <span>CUSTOM ENTERPRISE SOLUTIONS</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold">
                Need Custom CRM, Mobile Apps or Software?
              </h3>
            </div>

            <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-[#d8ff85] font-bold uppercase tracking-wider">
              PRICE ON REQUEST
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CUSTOM_SOLUTIONS.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#d8ff85]/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-xl bg-[#d8ff85] text-[#0a211f]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">{item.title}</h4>
                        <span className="text-xs font-mono opacity-60">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5 my-6">
                      {item.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <FiCheck className="w-4 h-4 text-[#d8ff85]" />
                          <span className="text-xs opacity-80">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      handleSelectPackage({
                        ...item,
                        price: "Custom Quote",
                        rawPrice: null,
                        outcomes:
                          "Custom engineering project tailored to complex business workflows, multi-platform mobile apps, or internal CRM automation.",
                      })
                    }
                    className="w-full py-3 px-6 rounded-full border border-white/20 hover:bg-[#d8ff85] hover:text-[#0a211f] transition-all text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 mt-4"
                  >
                    <span>Request Custom Proposal</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* CHECKOUT PANEL */}
        {selectedPackage && (
          <div ref={checkoutRef} className="mt-16 scroll-mt-10">
            <div className="bg-white rounded-3xl border-2 border-[#0a211f]/20 shadow-2xl overflow-hidden">
              
              {/* Checkout Header */}
              <div className="background-color p-8 sm:p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#d8ff85]/10 rounded-full blur-[80px]" />
                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                      Complete Your Booking
                    </h3>
                    <p className="text-[#d8ff85] text-sm font-mono">
                      Secure your package - No payment required now
                    </p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-[#d8ff85] text-[#0a211f] text-xs font-mono font-bold uppercase tracking-wider">
                    {selectedPackage.badge || "Custom Solution"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 sm:p-10">
                
                {/* LEFT - Package Summary with Features */}
                <div className="space-y-6">
                  <div className="background-color2 rounded-2xl p-6 sm:p-8">
                    <h4 className="text-xl font-bold text-[#0a211f] mb-4">
                      {selectedPackage.title}
                    </h4>
                    
                    {/* Price Display */}
                    <div className="bg-white rounded-xl p-4 mb-6 border border-[#0a211f]/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#0a211f]/60">Package Price:</span>
                        <span className={`font-mono font-bold ${appliedCoupon ? 'line-through text-[#0a211f]/40' : 'text-[#0a211f] text-lg'}`}>
                          {selectedPackage.price}
                        </span>
                      </div>

                      {appliedCoupon && (
                        <>
                          <div className="flex items-center justify-between text-[#0a211f] mb-2">
                            <span className="text-sm font-medium flex items-center gap-1">
                              <FiPercent className="w-4 h-4" />
                              Coupon Applied ({appliedCoupon.code}):
                            </span>
                            <span className="font-mono font-bold">
                              -₹{formatPrice(appliedCoupon.discountAmount)}
                            </span>
                          </div>
                          <div className="border-t border-[#0a211f]/10 pt-3 flex items-center justify-between">
                            <span className="font-bold text-[#0a211f]">Final Investment:</span>
                            <span className="text-2xl font-bold font-mono text-[#0a211f]">
                              ₹{formatPrice(appliedCoupon.finalPrice)}
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Key Features Highlights */}
                    {selectedPackage.highlights && (
                      <div className="mb-6">
                        <h5 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0a211f]/60 mb-3">
                          Key Benefits You'll Get
                        </h5>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {selectedPackage.highlights.map((highlight, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-3 border border-[#0a211f]/10">
                              <FiAward className="w-5 h-5 text-[#0a211f] mb-2" />
                              <span className="text-xs font-semibold text-[#0a211f] block">
                                {highlight}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Full Features List */}
                    {selectedPackage.features && (
                      <div className="mb-6">
                        <h5 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0a211f]/60 mb-3">
                          Complete Package Includes
                        </h5>
                        <div className="space-y-2.5">
                          {selectedPackage.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2.5">
                              <FiCheck className="w-4 h-4 text-[#0a211f] mt-0.5 shrink-0" />
                              <span className="text-sm text-[#0a211f]/80">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Coupon Section */}
                    <div className="border-t border-[#0a211f]/10 pt-4">
                      {!appliedCoupon && (
                        <button
                          onClick={() => setShowCouponInput(!showCouponInput)}
                          className="text-sm font-medium text-[#0a211f] hover:text-[#0a211f]/70 flex items-center gap-2"
                        >
                          <FiTag className="w-4 h-4" />
                          Have a promo code?
                          <FiChevronDown className={`w-4 h-4 transition-transform ${showCouponInput ? 'rotate-180' : ''}`} />
                        </button>
                      )}

                      {showCouponInput && !appliedCoupon && selectedPackage.rawPrice && (
                        <div className="flex gap-2 mt-3">
                          <input
                            type="text"
                            placeholder="Enter code (e.g., OFFER10)"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="flex-1 px-4 py-2.5 bg-white border-2 border-[#0a211f]/20 rounded-full focus:outline-none focus:border-[#0a211f] text-sm font-mono uppercase"
                          />
                          <button
                            onClick={handleApplyCoupon}
                            className="highlight-button-styling px-6 text-xs font-bold uppercase tracking-wider"
                          >
                            Apply
                          </button>
                        </div>
                      )}

                      {appliedCoupon && (
                        <div className="flex items-center justify-between bg-[#d8ff85]/20 border border-[#d8ff85] rounded-full p-3 px-4">
                          <span className="text-sm font-bold text-[#0a211f]">
                            ✓ {appliedCoupon.code} applied (-10%)
                          </span>
                          <button
                            onClick={handleRemoveCoupon}
                            className="text-[#0a211f]/60 hover:text-[#0a211f]"
                          >
                            <FiX className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {couponError && (
                        <p className="text-sm text-red-600 mt-2">{couponError}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm text-[#0a211f]/70">
                    <FiShield className="w-5 h-5 text-[#0a211f] shrink-0" />
                    <p>No payment required now. Our team will contact you within 2 business hours to discuss your project and strategy.</p>
                  </div>
                </div>

                {/* RIGHT - Form */}
                <div>
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 background-color rounded-full flex items-center justify-center mx-auto mb-6">
                        <FiCheckCircle className="w-10 h-10 text-[#d8ff85]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#0a211f] mb-2">
                        Request Received! 🎉
                      </h3>
                      <p className="text-[#0a211f]/70 mb-6">
                        Thank you! We will review your goals and contact you shortly.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", email: "", phone: "", location: "", message: "" });
                        }}
                        className="normal-button px-6 py-3 text-xs font-bold uppercase tracking-wider"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <h4 className="text-xl sm:text-2xl font-bold text-[#0a211f]">
                          Enter Your Details to Lock In This Package
                        </h4>
                        <p className="text-sm text-[#0a211f]/60 mt-1">
                          Fill in your info below to reserve this pricing tier.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/70 mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Arhan Sabzwari"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 bg-transparent border-2 border-[#0a211f]/20 rounded-xl focus:outline-none focus:border-[#0a211f] transition-colors text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/70 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. arhan@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 bg-transparent border-2 border-[#0a211f]/20 rounded-xl focus:outline-none focus:border-[#0a211f] transition-colors text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/70 mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +91 76683 62967"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 bg-transparent border-2 border-[#0a211f]/20 rounded-xl focus:outline-none focus:border-[#0a211f] transition-colors text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/70 mb-2">
                            Business Location *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Noida, Delhi NCR"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full px-4 py-3 bg-transparent border-2 border-[#0a211f]/20 rounded-xl focus:outline-none focus:border-[#0a211f] transition-colors text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0a211f]/70 mb-2">
                          Specific Business Goals (Optional)
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Tell us about your business and what you want to achieve..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 bg-transparent border-2 border-[#0a211f]/20 rounded-xl focus:outline-none focus:border-[#0a211f] transition-colors text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="highlight-button-styling w-full py-4 text-sm font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? (
                          <>
                            <span className="animate-spin">⏳</span>
                            Processing...
                          </>
                        ) : (
                          <>
                            <FiSend className="w-4 h-4" />
                            Confirm & Submit Request
                            {appliedCoupon && " (10% Off Applied)"}
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TRUST BADGES */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="w-14 h-14 background-color rounded-full flex items-center justify-center mx-auto mb-4">
              <FiShield className="w-7 h-7 text-[#d8ff85]" />
            </div>
            <h4 className="font-bold text-[#0a211f] mb-1">No Risk</h4>
            <p className="text-sm text-[#0a211f]/60">Free strategy call before any commitment</p>
          </div>
          <div className="p-6">
            <div className="w-14 h-14 background-color rounded-full flex items-center justify-center mx-auto mb-4">
              <FiClock className="w-7 h-7 text-[#d8ff85]" />
            </div>
            <h4 className="font-bold text-[#0a211f] mb-1">Fast Results</h4>
            <p className="text-sm text-[#0a211f]/60">See improvements within weeks</p>
          </div>
          <div className="p-6">
            <div className="w-14 h-14 background-color rounded-full flex items-center justify-center mx-auto mb-4">
              <FiUsers className="w-7 h-7 text-[#d8ff85]" />
            </div>
            <h4 className="font-bold text-[#0a211f] mb-1">Proven Track Record</h4>
            <p className="text-sm text-[#0a211f]/60">Trusted by 500+ businesses</p>
          </div>
        </div>
      </div>
    </section>
  );
}