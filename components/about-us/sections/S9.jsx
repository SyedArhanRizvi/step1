import Link from "next/link";
import { ABOUT_FAQS as FAQS } from "@/lib/about-faqs";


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
                <h3 className="inline">{faq.question}</h3>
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
