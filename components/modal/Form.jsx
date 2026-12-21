"use client";

import { submitEnquiry, ENQUIRY_ERROR_MESSAGE } from "@/lib/enquiry";

import React, { useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  FiX,
  FiUser,
  FiPhone,
  FiMail,
  FiMessageSquare,
  FiBriefcase,
  FiSend,
  FiArrowRight,
  FiChevronDown,
  FiList,
  FiLock,
  FiZap,
  FiLoader,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PopupFormContext } from "@/context/Form.Context";

/* -------------------------------------------------------------------------- */
/*  CONFIG                                                                    */
/* -------------------------------------------------------------------------- */

const SERVICES = [
  "Website Development",
  "SEO Service",
  "Digital Marketing",
  "AI Solution",
  "Creative Services",
  "Others",
];

// Your logo (put the file in /public). Shown on a white chip so both
// dark and light logos stay visible. If the file is missing, a text
// wordmark is shown instead.
const LOGO_SRC = "/logo/marketing-potter.jpg";
const LOGO_ALT = "Marketing Potter";

// Which side the offer panel starts on (desktop). Clicking the
// "Prefer email?" button always swaps the two sides.
const PANEL_STARTS_LEFT = true;

// Set a real end date (e.g. "2026-12-31T23:59:59") to count down to it.
// Leave null to count down to the end of the visitor's current day.
const OFFER_END_DATE = null;

// Smooth, controlled easing for the left/right panel swap
const SWAP_TRANSITION = { duration: 0.75, ease: [0.76, 0, 0.24, 1] };

// Theme gradient (mirrors --gradient-primary in your global CSS)
const GRADIENT = "linear-gradient(to right, #ad459e, #fa9756)";

// ---- Marketing Potter contact details ----------------
const CONTACT = {
  phone: "+91 76683 62967",
  email: "contact.marketingpotter@gmail.com",
  whatsapp: "917668362967", // country code + number, digits only
};

const SOCIALS = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
      "Hi Marketing Potter, I'd like to know more about your services."
    )}`,
    Icon: FaWhatsapp,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/the-marketing-potter",
    Icon: FiLinkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/marketingpotter/",
    Icon: FiInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597725637528",
    Icon: FiFacebook,
  },
];

// Saves the popup enquiry to the Google Sheet via /api/enquiry.
async function defaultSubmit(payload) {
  await submitEnquiry({
    source: "popup-form",
    name: payload.name,
    phone: payload.phone || "",
    email: payload.email || "",
    service: payload.service,
    message: payload.message,
    extra: `Preferred contact: ${payload.contactMethod}`,
  });
}

/* -------------------------------------------------------------------------- */
/*  HELPERS                                                                   */
/* -------------------------------------------------------------------------- */

const pad = (n) => String(n).padStart(2, "0");

function useOfferCountdown() {
  const [secs, setSecs] = useState(null);

  useEffect(() => {
    const getEnd = () => {
      if (OFFER_END_DATE) return new Date(OFFER_END_DATE);
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      return end;
    };
    const tick = () =>
      setSecs(Math.max(0, Math.floor((getEnd() - new Date()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (secs === null) return null;
  return {
    h: Math.floor(secs / 3600),
    m: Math.floor((secs % 3600) / 60),
    s: secs % 60,
  };
}

const inputClass = (hasError, extra = "") =>
  `w-full rounded-xl border bg-white pl-10 pr-3.5 py-2.5 text-base sm:text-sm text-[#011120] placeholder:text-[#495464]/60 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#ad459e] focus:shadow-[0_0_0_4px_rgba(173,69,158,0.14)] ${
    hasError
      ? "border-red-400"
      : "border-[#011120]/15 hover:border-[#011120]/30"
  } ${extra}`;

/* -------------------------------------------------------------------------- */
/*  FIELD WRAPPER                                                             */
/* -------------------------------------------------------------------------- */

function Field({ id, label, icon: Icon, error, action, iconTop, children }) {
  return (
    <div className="min-w-0">
      <div className="mb-1 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-[11px] font-semibold uppercase tracking-wider text-[#495464]"
        >
          {label}
        </label>
        {action}
      </div>
      <div className="relative">
        <Icon
          className={`pointer-events-none absolute left-3.5 h-4 w-4 text-[#ad459e]/80 ${
            iconTop ? "top-3" : "top-1/2 -translate-y-1/2"
          }`}
        />
        {children}
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1 text-xs text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SUCCESS VIEW                                                              */
/* -------------------------------------------------------------------------- */

function SuccessView({ name, emailMode, onClose }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-[340px] flex-col items-center justify-center gap-4 text-center md:my-auto md:min-h-0 md:py-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        style={{ backgroundImage: GRADIENT }}
        className="grid h-16 w-16 place-items-center rounded-full shadow-[0_10px_30px_-6px_rgba(173,69,158,0.55)]"
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
          />
        </svg>
      </motion.div>
      <div className="space-y-1.5">
        <p className="text-2xl font-light tracking-tight text-[#011120]">
          Thank you,{" "}
          <em className="theme-gradient-text font-instrument-serif font-normal italic">
            {name.trim().split(" ")[0]}!
          </em>
        </p>
        <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#495464]">
          We&apos;ve received your request and will reach out to you on your{" "}
          {emailMode ? "email" : "phone number"} shortly.
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="rounded-xl border border-[#ad459e]/30 px-6 py-2 text-sm font-semibold text-[#ad459e] transition-colors hover:bg-[#ad459e] hover:text-white"
      >
        Close
      </button>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  POPUP                                                                     */
/* -------------------------------------------------------------------------- */

const formContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};
const formItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function PopupForm({ onClose, onSubmit }) {
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const isFirstRender = useRef(true);

  const time = useOfferCountdown();

  const [emailMode, setEmailMode] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState({
    name: "",
    service: "",
    customService: "",
    phone: "",
    email: "",
    message: "",
  });

  const isOther = values.service === "Others";

  // Is the offer panel currently on the left (desktop)?
  const panelLeft = PANEL_STARTS_LEFT ? !emailMode : emailMode;

  /* ---- modal behaviour: scroll lock, focus, escape, tab trap -------------- */
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    dialogRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll(
        'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  // On phones the panels are stacked: follow the swap by scrolling to top
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (window.innerWidth < 768) {
      overlayRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [emailMode]);

  /* ---- form logic --------------------------------------------------------- */
  const setField = (key) => (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((er) => ({ ...er, [key]: undefined, contact: undefined }));
  };

  const handleServiceChange = (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, service: val, customService: "" }));
    setErrors((er) => ({ ...er, service: undefined }));
  };

  const backToServiceList = () => {
    setValues((v) => ({ ...v, service: "", customService: "" }));
    setErrors((er) => ({ ...er, service: undefined }));
  };

  const toggleMode = () => {
    setEmailMode((m) => !m);
    setErrors((er) => ({ ...er, contact: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";

    if (isOther) {
      if (values.customService.trim().length < 2)
        next.service = "Please tell us which service you need.";
    } else if (!values.service) {
      next.service = "Please select a service.";
    }

    if (emailMode) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
        next.contact = "Please enter a valid email address.";
    } else {
      const digits = values.phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15)
        next.contact = "Please enter a valid phone number.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      setTimeout(() => {
        formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
      }, 0);
      return;
    }

    setStatus("loading");
    try {
      await onSubmit({
        name: values.name.trim(),
        service: isOther ? values.customService.trim() : values.service,
        contactMethod: emailMode ? "email" : "phone",
        phone: emailMode ? undefined : values.phone.trim(),
        email: emailMode ? values.email.trim() : undefined,
        message: values.message.trim(),
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  };

  const ribbonTime = time
    ? `${pad(time.h)}:${pad(time.m)}:${pad(time.s)}`
    : "--:--:--";

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        ref={overlayRef}
        layoutScroll
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] overflow-y-auto bg-[#011120]/75 backdrop-blur-sm"
        onMouseDown={(e) => {
          if (
            e.target === e.currentTarget ||
            e.target === e.currentTarget.firstChild
          )
            onClose();
        }}
      >
        <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-form-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="font-inter-tight relative isolate flex w-full max-w-[960px] flex-col overflow-hidden rounded-3xl bg-[#F7F9F2] shadow-[0_40px_120px_-20px_rgba(1,17,32,0.7)] outline-none md:flex-row"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close form"
              className="absolute right-3 cursor-pointer top-3 z-30 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#011120] shadow-md ring-1 ring-black/5 backdrop-blur transition-transform duration-300 hover:rotate-90 hover:scale-105"
            >
              <FiX className="h-5 w-5" />
            </button>

            {/* Mobile offer ribbon (desktop shows the full counter instead) */}
            <div className="flex items-center justify-center gap-2 bg-[#011120] px-14 py-2 text-xs font-semibold text-white md:hidden">
              <FiZap className="text-[#fa9756]" />
              <span>20% OFF</span>
              <span className="text-white/40">•</span>
              <span className="tabular-nums text-[#fa9756]">{ribbonTime}</span>
              <span className="text-white/70">left</span>
            </div>

            {/* ======================== FORM PANEL ======================== */}
            <motion.section
              layout="position"
              transition={{ layout: SWAP_TRANSITION }}
              className={`relative z-10 bg-[#F7F9F2] p-5 sm:p-6 lg:p-8 md:flex md:w-1/2 md:flex-col ${
                panelLeft
                  ? "order-1 md:order-2"
                  : "order-2 md:order-1"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <SuccessView
                    name={values.name}
                    emailMode={emailMode}
                    onClose={onClose}
                  />
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    variants={formContainer}
                    initial="hidden"
                    animate="show"
                    exit={{
                      opacity: 0,
                      y: -20,
                      transition: { duration: 0.25 },
                    }}
                    className="flex flex-col gap-3.5 md:my-auto"
                  >
                    {/* Header */}
                    <motion.div variants={formItem} className="pr-9">
                      <span className="theme-badge inline-flex items-center gap-2 rounded-full bg-[#ad459e]/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ad459e]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#fa9756]" />
                        Get a free quote
                      </span>
                      <p
                        id="popup-form-title"
                        className="mt-3 text-[1.6rem] font-light leading-[1.1] tracking-tight text-[#011120] sm:text-3xl"
                      >
                        Let&apos;s grow{" "}
                        <em className="theme-gradient-text font-instrument-serif font-normal italic">
                          your business
                        </em>
                      </p>
                      <p className="mt-1.5 text-[13px] leading-snug text-[#495464]">
                        Tell us about your project and we&apos;ll get back to
                        you with the right plan.
                      </p>
                    </motion.div>

                    {/* Name + Phone/Email */}
                    <motion.div
                      variants={formItem}
                      className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2"
                    >
                      <Field
                        id="pf-name"
                        label="Full name"
                        icon={FiUser}
                        error={errors.name}
                      >
                        <input
                          id="pf-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Rahul Sharma"
                          value={values.name}
                          onChange={setField("name")}
                          aria-invalid={!!errors.name}
                          aria-describedby={
                            errors.name ? "pf-name-error" : undefined
                          }
                          className={inputClass(!!errors.name)}
                        />
                      </Field>

                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={emailMode ? "email" : "phone"}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="min-w-0"
                        >
                          <Field
                            id={emailMode ? "pf-email" : "pf-phone"}
                            label={emailMode ? "Email" : "Phone number"}
                            icon={emailMode ? FiMail : FiPhone}
                            error={errors.contact}
                            action={
                              <button
                                type="button"
                                onClick={toggleMode}
                                className="text-xs font-medium text-[#ad459e] hover:underline lg:hidden"
                              >
                                {emailMode ? "Use phone" : "Use email"}
                              </button>
                            }
                          >
                            <input
                              id={emailMode ? "pf-email" : "pf-phone"}
                              type={emailMode ? "email" : "tel"}
                              inputMode={emailMode ? "email" : "tel"}
                              autoComplete={emailMode ? "email" : "tel"}
                              placeholder={
                                emailMode ? "you@company.com" : "76683 62967"
                              }
                              value={emailMode ? values.email : values.phone}
                              onChange={setField(
                                emailMode ? "email" : "phone"
                              )}
                              aria-invalid={!!errors.contact}
                              aria-describedby={
                                errors.contact
                                  ? `${
                                      emailMode ? "pf-email" : "pf-phone"
                                    }-error`
                                  : undefined
                              }
                              className={inputClass(!!errors.contact)}
                            />
                          </Field>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>

                    {/* Service: select -> input when "Others" */}
                    <motion.div variants={formItem}>
                      <AnimatePresence mode="wait" initial={false}>
                        {isOther ? (
                          <motion.div
                            key="service-input"
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -16 }}
                            transition={{ duration: 0.22 }}
                          >
                            <Field
                              id="pf-service-custom"
                              label="Your service"
                              icon={FiBriefcase}
                              error={errors.service}
                              action={
                                <button
                                  type="button"
                                  onClick={backToServiceList}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[#ad459e] hover:underline"
                                >
                                  <FiList className="h-3 w-3" />
                                  Choose from list
                                </button>
                              }
                            >
                              <input
                                id="pf-service-custom"
                                type="text"
                                autoFocus
                                placeholder="Tell us which service you need"
                                value={values.customService}
                                onChange={setField("customService")}
                                aria-invalid={!!errors.service}
                                aria-describedby={
                                  errors.service
                                    ? "pf-service-custom-error"
                                    : undefined
                                }
                                className={inputClass(!!errors.service)}
                              />
                            </Field>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="service-select"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 16 }}
                            transition={{ duration: 0.22 }}
                          >
                            <Field
                              id="pf-service"
                              label="Service"
                              icon={FiBriefcase}
                              error={errors.service}
                            >
                              <select
                                id="pf-service"
                                value={values.service}
                                onChange={handleServiceChange}
                                aria-invalid={!!errors.service}
                                aria-describedby={
                                  errors.service
                                    ? "pf-service-error"
                                    : undefined
                                }
                                className={`${inputClass(
                                  !!errors.service,
                                  "appearance-none pr-10 cursor-pointer"
                                )} ${
                                  values.service === ""
                                    ? "text-[#495464]/60"
                                    : "text-[#011120]"
                                }`}
                              >
                                <option value="" disabled>
                                  Select a service
                                </option>
                                {SERVICES.map((s) => (
                                  <option
                                    key={s}
                                    value={s}
                                    className="text-[#011120]"
                                  >
                                    {s}
                                  </option>
                                ))}
                              </select>
                              <FiChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#495464]" />
                            </Field>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={formItem}>
                      <Field
                        id="pf-message"
                        label="Message"
                        icon={FiMessageSquare}
                        iconTop
                      >
                        <textarea
                          id="pf-message"
                          rows={2}
                          placeholder="Tell us about your goals (optional)"
                          value={values.message}
                          onChange={setField("message")}
                          className={inputClass(false, "resize-none")}
                        />
                      </Field>
                    </motion.div>

                    {/* Submit */}
                    <motion.div variants={formItem} className="space-y-2">
                      <AnimatePresence initial={false}>
                        {status === "error" && (
                          <motion.p
                            role="alert"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"
                          >
                            Something went wrong while sending. Please try
                            again.
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <motion.button
                        type="submit"
                        disabled={status === "loading"}
                        whileHover={{
                          scale: status === "loading" ? 1 : 1.015,
                        }}
                        whileTap={{ scale: 0.98 }}
                        style={{ backgroundImage: GRADIENT }}
                        className="group relative cursor-pointer flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(173,69,158,0.55)] disabled:cursor-not-allowed disabled:opacity-80"
                      >
                        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        {status === "loading" ? (
                          <>
                            <FiLoader className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit request</span>
                            <FiSend className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </motion.button>

                      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#495464]">
                        <FiLock className="h-3 w-3" />
                        Your details are safe with us.
                      </p>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.section>

            {/* ===================== BRAND + OFFER PANEL ===================== */}
            <motion.aside
              layout="position"
              transition={{ layout: SWAP_TRANSITION }}
              className={`relative isolate flex flex-col overflow-hidden bg-[#011120] p-6 text-white sm:p-8 md:w-1/2 md:p-6 lg:p-8 ${
                panelLeft
                  ? "order-2 md:order-1"
                  : "order-1 md:order-2"
              }`}
            >
              {/* One soft brand glow, nothing busy */}
              <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#ad459e]/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#fa9756]/15 blur-3xl" />

              <div className="relative z-10 my-auto flex flex-col gap-6">
                {/* Logo */}
                <div className="inline-flex self-start ">
                  {logoFailed ? (
                    <span className="font-instrument-serif text-xl italic leading-none text-[#011120]">
                      Marketing{" "}
                      <span className="theme-gradient-text">Potter</span>
                    </span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img loading="lazy" decoding="async"
                      src={LOGO_SRC}
                      alt={LOGO_ALT}
                      onError={() => setLogoFailed(true)}
                      className="h-9 w-auto max-w-[190px] object-contain sm:h-10"
                    />
                  )}
                </div>

                {/* One heading + one paragraph */}
                <div className="space-y-3">
                  <p className="text-[2rem] font-light leading-[1.1] tracking-tight sm:text-[2.2rem]">
                    Hurry! Get{" "}
                    <em className="theme-gradient-text font-instrument-serif font-normal italic">
                      20% off
                    </em>{" "}
                    your first project.
                  </p>
                  <p className="max-w-sm text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    Websites, SEO and ads built to bring real enquiries, not
                    just traffic. Send your enquiry today and we&apos;ll get
                    back to you with the right plan.
                  </p>
                </div>

                {/* Swap contact method */}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-white underline decoration-white/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-[#fa9756]"
                >
                  {emailMode ? (
                    <FiPhone className="h-4 w-4 text-[#fa9756]" />
                  ) : (
                    <FiMail className="h-4 w-4 text-[#fa9756]" />
                  )}
                  {emailMode
                    ? "Prefer a call? Use phone instead"
                    : "Prefer email? Get the offer by email"}
                  <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                {/* Direct contact + socials */}
                <div className="space-y-3 border-t border-white/10 pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                    Or reach us directly
                  </span>

                  <div className="flex flex-col gap-2 text-sm">
                    <a
                      href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}
                      className="inline-flex items-center gap-3 self-start text-white/85 transition-colors hover:text-white"
                    >
                      <FiPhone className="h-4 w-4 text-[#fa9756]" />
                      {CONTACT.phone}
                    </a>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="inline-flex items-center gap-3 self-start break-all text-white/85 transition-colors hover:text-white"
                    >
                      <FiMail className="h-4 w-4 text-[#fa9756]" />
                      {CONTACT.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    {SOCIALS.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-[#ad459e] hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}

/* -------------------------------------------------------------------------- */
/*  EXPORT                                                                    */
/* -------------------------------------------------------------------------- */

function Form({ onSubmit = defaultSubmit }) {
  const { showFPopup, closePopup } = useContext(PopupFormContext);

  return (
    <AnimatePresence>
      {showFPopup && (
        <PopupForm
          key="popup-form"
          onClose={closePopup}
          onSubmit={onSubmit}
        />
      )}
    </AnimatePresence>
  );
}

export default Form;