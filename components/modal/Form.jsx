"use client";

import { submitEnquiry } from "@/lib/enquiry";
import { GENERAL_SERVICES } from "@/lib/enquiry-services";
import { useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { FiX, FiUser, FiPhone, FiMail, FiMessageSquare, FiBriefcase, FiSend, FiArrowRight, FiChevronDown, FiList, FiLock, FiLoader, FiLinkedin, FiInstagram, FiFacebook } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PopupFormContext } from "@/context/Form.Context";

const SERVICES = [...GENERAL_SERVICES, "Others"];
const PANEL_STARTS_LEFT = true; // offer panel side on desktop
const SWAP = { duration: 0.75, ease: [0.76, 0, 0.24, 1] };
const GRADIENT = "linear-gradient(to right, #ad459e, #fa9756)";
const PHONE = "+91 76683 62967";
const EMAIL = "contact.marketingpotter@gmail.com";
const SOCIALS = [
  ["WhatsApp", `https://wa.me/917668362967?text=${encodeURIComponent("Hi Marketing Potter, I'd like to know more about your services.")}`, FaWhatsapp],
  ["LinkedIn", "https://www.linkedin.com/in/the-marketing-potter", FiLinkedin],
  ["Instagram", "https://www.instagram.com/marketingpotter/", FiInstagram],
  ["Facebook", "https://www.facebook.com/marketingpotter.in", FiFacebook],
];
const EMPTY = { name: "", service: "", customService: "", phone: "", email: "", message: "" };
const LINK_BTN = "inline-flex items-center gap-1 text-xs font-medium text-[#ad459e] hover:underline";

// Saves the popup enquiry to the Google Sheet via /api/enquiry.
async function defaultSubmit(p) {
  await submitEnquiry({ source: "popup-form", name: p.name, phone: p.phone || "", email: p.email || "", service: p.service, message: p.message, extra: `Preferred contact: ${p.contactMethod}` });
}

const inputClass = (error, extra = "") =>
  `w-full rounded-xl border bg-white h-11 pl-9 pr-3 text-base lg:h-9 text-[#011120] outline-none transition placeholder:text-[#495464]/60 focus:border-[#ad459e] focus:ring-2 focus:ring-[#ad459e]/15 lg:text-[13px]! ${error ? "border-red-400" : "border-[#011120]/15"} ${extra}`;

function Field({ id, label, icon: Icon, error, action, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="sr-only">{label}</label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-[15px] lg:top-[11px] h-3.5 w-3.5 text-[#ad459e]" />
        {children}
        {action && <span className="absolute right-3 top-1/2 -translate-y-1/2">{action}</span>}
      </div>
      {error && <p id={`${id}-error`} role="alert" className="pt-1 text-[11px] leading-tight text-red-600">{error}</p>}
    </div>
  );
}

function PopupForm({ onClose, onSubmit }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const [emailMode, setEmailMode] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState(EMPTY);
  const isOther = values.service === "Others";
  const panelLeft = PANEL_STARTS_LEFT ? !emailMode : emailMode;
  const contactKey = emailMode ? "email" : "phone";

  // Scroll lock, focus, Escape and Tab trap
  useEffect(() => {
    const previous = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const { overflow, paddingRight } = document.body.style;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    dialogRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll("a[href],button:not([disabled]),input,select,textarea")].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      Object.assign(document.body.style, { overflow, paddingRight });
      previous?.focus?.();
    };
  }, [onClose]);

  const setField = (key) => (e) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined, contact: undefined }));
  };
  const setService = (service) => {
    setValues((v) => ({ ...v, service, customService: "" }));
    setErrors((er) => ({ ...er, service: undefined }));
  };
  const toggleMode = () => {
    setEmailMode((m) => !m);
    setErrors((er) => ({ ...er, contact: undefined }));
  };
  const a11y = (id, error) => ({ id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined, className: inputClass(error) });

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (isOther && values.customService.trim().length < 2) next.service = "Please tell us which service you need.";
    if (!values.service) next.service = "Please select a service.";
    if (emailMode) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.contact = "Please enter a valid email address.";
    } else {
      const digits = values.phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) next.contact = "Please enter a valid phone number.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      setTimeout(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setStatus("loading");
    try {
      await onSubmit({
        name: values.name.trim(),
        service: isOther ? values.customService.trim() : values.service,
        contactMethod: contactKey,
        phone: emailMode ? undefined : values.phone.trim(),
        email: emailMode ? values.email.trim() : undefined,
        message: values.message.trim(),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div layoutScroll initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] overflow-y-auto bg-[#011120]/75 backdrop-blur-sm"
        onMouseDown={(e) => (e.target === e.currentTarget || e.target === e.currentTarget.firstChild) && onClose()}>
        <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
          <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="popup-form-title" tabIndex={-1}
            initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.97 }} transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="relative isolate flex w-full max-w-[340px] sm:max-w-[360px] flex-col overflow-hidden rounded-3xl bg-[#F7F9F2] shadow-[0_40px_120px_-20px_rgba(1,17,32,0.7)] outline-none lg:max-w-[760px] lg:flex-row">
            <button type="button" onClick={onClose} aria-label="Close form" className="absolute right-2.5 top-2.5 z-30 grid h-7 w-7 cursor-pointer place-items-center bg-white text-[#011120] shadow-md transition hover:rotate-90">
              <FiX className="h-4 w-4" />
            </button>

            {/* Form panel */}
            <motion.section layout="position" transition={{ layout: SWAP }} className={`relative z-10 w-full bg-[#F7F9F2] px-5 py-7 sm:px-6 sm:py-8 lg:flex lg:w-1/2 lg:flex-col lg:p-6 ${panelLeft ? "lg:order-2" : "lg:order-1"}`}>
              {status === "success" ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="my-auto flex flex-col items-center gap-4 py-10 text-center">
                  <span style={{ backgroundImage: GRADIENT }} className="grid h-16 w-16 place-items-center rounded-full text-3xl text-white">✓</span>
                  <p className="text-2xl text-[#011120]">Thank you, <em className="theme-gradient-text font-instrument-serif">{values.name.trim().split(" ")[0]}!</em></p>
                  <p className="max-w-xs text-sm text-[#495464]">We&apos;ve received your request and will reach out to you on your {emailMode ? "email" : "phone number"} shortly.</p>
                  <button type="button" onClick={onClose} className="border border-[#ad459e]/30 px-6 py-2 text-sm text-[#ad459e] hover:bg-[#ad459e] hover:text-white">Close</button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5 lg:my-auto lg:gap-2">
                  <div className="pr-10">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ad459e]">Get a free quote</span>
                    <div id="popup-form-title" className="text-[1.35rem] font-light leading-tight tracking-tight text-[#011120] lg:text-[1.9rem]">
                      Let&apos;s grow <em className="theme-gradient-text font-instrument-serif">your business</em>
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-[#495464] lg:mt-1">Tell us about your project and we&apos;ll get back to you with the right plan.</p>
                  </div>

                  <Field id="pf-name" label="Full name" icon={FiUser} error={errors.name}>
                    <input type="text" autoComplete="name" placeholder="e.g. Rahul Sharma" value={values.name} onChange={setField("name")} {...a11y("pf-name", errors.name)} />
                  </Field>

                  <Field id="pf-contact" label={emailMode ? "Email" : "Phone number"} icon={emailMode ? FiMail : FiPhone} error={errors.contact}
                    action={<button type="button" onClick={toggleMode} className={`${LINK_BTN} lg:hidden`}>{emailMode ? "Use phone" : "Use email"}</button>}>
                    <input type={emailMode ? "email" : "tel"} autoComplete={emailMode ? "email" : "tel"} placeholder={emailMode ? "you@company.com" : "76683 62967"} value={values[contactKey]} onChange={setField(contactKey)} {...a11y("pf-contact", errors.contact)} className={inputClass(errors.contact, "!pr-24")} />
                  </Field>

                  {isOther ? (
                    <Field id="pf-custom" label="Your service" icon={FiBriefcase} error={errors.service}
                      action={<button type="button" onClick={() => setService("")} className={LINK_BTN}><FiList className="h-3 w-3" />Choose from list</button>}>
                      <input type="text" autoFocus placeholder="Tell us which service you need" value={values.customService} onChange={setField("customService")} {...a11y("pf-custom", errors.service)} className={inputClass(errors.service, "!pr-32")} />
                    </Field>
                  ) : (
                    <Field id="pf-service" label="Service" icon={FiBriefcase} error={errors.service}>
                      <select value={values.service} onChange={(e) => setService(e.target.value)} {...a11y("pf-service", errors.service)} className={inputClass(errors.service, "cursor-pointer appearance-none !pr-10")}>
                        <option value="" disabled>Select a service</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <FiChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#495464]" />
                    </Field>
                  )}

                  <Field id="pf-message" label="Message" icon={FiMessageSquare}>
                    <textarea id="pf-message" rows={1} placeholder="Tell us about your goals (optional)" value={values.message} onChange={setField("message")} className={inputClass(false, "resize-none py-2.5 lg:py-1.5")} />
                  </Field>

                  {status === "error" && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">Something went wrong while sending. Please try again.</p>}
                  <motion.button type="submit" disabled={status === "loading"} whileTap={{ scale: 0.98 }} style={{ backgroundImage: GRADIENT }} className="flex w-full cursor-pointer items-center justify-center gap-2 h-11 px-6 text-[13px] lg:h-9 text-white disabled:opacity-80">
                    {status === "loading" ? <><FiLoader className="h-4 w-4 animate-spin" />Sending...</> : <>Submit request<FiSend className="h-4 w-4" /></>}
                  </motion.button>
                  <p className="hidden items-center justify-center gap-1.5 text-[10px] lg:flex text-[#495464]"><FiLock className="h-3 w-3" />Your details are safe with us.</p>
                </form>
              )}
            </motion.section>

            {/* Offer panel: desktop only */}
            <motion.aside layout="position" transition={{ layout: SWAP }} className={`relative hidden flex-col justify-center gap-4 overflow-hidden bg-[#011120] bg-[radial-gradient(70%_50%_at_100%_0%,rgba(173,69,158,0.35),transparent),radial-gradient(60%_45%_at_0%_100%,rgba(250,151,86,0.2),transparent)] p-6 text-white lg:flex lg:w-1/2 ${panelLeft ? "lg:order-1" : "lg:order-2"}`}>
              <div className="text-[1.75rem] font-light leading-tight tracking-tight">Hurry! Get <em className="theme-gradient-text font-instrument-serif">20% off</em> your first project.</div>
              <p className="max-w-sm text-xs text-white/75">Websites, SEO and ads built to bring real enquiries, not just traffic. Send your enquiry today and we&apos;ll get back to you with the right plan.</p>
              <button type="button" onClick={toggleMode} className="inline-flex items-center gap-2 self-start text-xs underline underline-offset-[6px]">
                {emailMode ? "Prefer a call? Use phone instead" : "Prefer email? Get the offer by email"}<FiArrowRight className="h-4 w-4 text-[#fa9756]" />
              </button>
              <div className="space-y-2 border-t border-white/10 pt-3 text-xs">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Or reach us directly</p>
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3"><FiPhone className="text-[#fa9756]" />{PHONE}</a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 break-all"><FiMail className="text-[#fa9756]" />{EMAIL}</a>
                <div className="flex gap-2 pt-2">
                  {SOCIALS.map(([label, href, Icon]) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition hover:border-transparent hover:bg-[#ad459e]"><Icon className="h-3.5 w-3.5" /></a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}

export default function Form({ onSubmit = defaultSubmit }) {
  const { showFPopup, closePopup } = useContext(PopupFormContext);
  return <AnimatePresence>{showFPopup && <PopupForm key="popup-form" onClose={closePopup} onSubmit={onSubmit} />}</AnimatePresence>;
}