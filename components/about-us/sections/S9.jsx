import Link from "next/link";

const FAQS = [
  {
    question: "What does Marketing Potter do?",
    answer:
      "Marketing Potter is a digital marketing agency in Greater Noida, Delhi NCR. We provide SEO services, Google Ads management, Meta Ads (Facebook and Instagram advertising), lead generation campaigns, website development and landing pages for small and growing businesses across Noida, Greater Noida, Delhi NCR and India.",
  },
  {
    question: "Which businesses do you help with lead generation?",
    answer:
      "We work with local service businesses that depend on enquiries — clinics, salons, gyms, furniture stores, real estate firms, education providers, retailers and B2B service companies. If your customers search on Google or scroll Instagram before calling, we can help them find and contact you.",
  },
  {
    question: "Are you an SEO agency in Noida or Greater Noida?",
    answer:
      "We are based in Greater Noida, Delhi NCR, and serve clients across Noida, Greater Noida, Ghaziabad, Delhi and the wider NCR, as well as businesses elsewhere in India. Meetings are held online or by appointment.",
  },
  {
    question: "Do you guarantee first-page Google rankings or a fixed number of leads?",
    answer:
      "No — and you should be careful with any agency that does. Rankings and lead volumes depend on competition, budget, your offer and follow-up speed. What we guarantee is clear scope, proper tracking, honest reporting on enquiries, and steady optimisation of your SEO and ad campaigns.",
  },
  {
    question: "How much does digital marketing cost with Marketing Potter?",
    answer:
      "Our lead generation packages start at ₹14,999 for setup and campaign management, with growth packages for local businesses that also need a website and local SEO. Advertising spend payable to Google or Meta is separate. See our pricing page for current packages.",
  },
  {
    question: "How do I contact Marketing Potter?",
    answer:
      "Call or WhatsApp us on +91 76683 62967, email contact.marketingpotter@gmail.com, or connect with us on LinkedIn. You can also submit the enquiry form on this page and we will get back to you shortly.",
  },
];

export default function S9() {
  return (
    <section className="relative w-full background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12 border-t border-[#011120]/10">
      <div className="mx-auto w-full max-w-[1000px]">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
          Frequently Asked Questions
        </p>
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-10">
          About our digital marketing services in Delhi NCR
        </h2>

        <div className="space-y-4">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-[#011120]/10 bg-white/70 p-6"
            >
              <summary className="cursor-pointer text-base sm:text-lg font-bold theme-text-dark">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm sm:text-base leading-relaxed theme-text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-sm sm:text-base theme-text-muted">
          Explore our{" "}
          <Link href="/digital-marketing/seo-services" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            SEO services
          </Link>
          ,{" "}
          <Link href="/digital-marketing/google-ads-services" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            Google Ads
          </Link>
          ,{" "}
          <Link href="/digital-marketing/meta-ads-agency" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            Meta Ads
          </Link>{" "}
          and{" "}
          <Link href="/pricing" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            pricing
          </Link>
          , or read practical advice in our{" "}
          <Link href="/tech-guides" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            tech guides
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
