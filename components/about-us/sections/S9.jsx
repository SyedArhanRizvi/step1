import Link from "next/link";
import { ABOUT_FAQS as FAQS } from "@/lib/about-faqs";

const LINKS = [["SEO services", "/digital-marketing/seo-services"], ["Google Ads", "/digital-marketing/google-ads-services"], ["Meta Ads", "/digital-marketing/meta-ads-agency"], ["Pricing", "/pricing"], ["Tech guides", "/tech-guides"]];

export default function S9() {
  return (
    <section className="w-full bg-[#F7F9F2] px-4 py-16 text-[#011120] sm:px-6 lg:py-24">
      <div className="reveal mx-auto w-full max-w-3xl">
        <h2 className="text-center">About our digital marketing services in Delhi NCR</h2>
        <div className="mt-10 border-b border-[#011120]/15">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group border-t border-[#011120]/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <h3>{faq.question}</h3>
                <span aria-hidden="true" className="text-2xl text-[#ad459e] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-[#495464]">{faq.answer}</p>
            </details>
          ))}
        </div>
        <nav aria-label="Explore more" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          {LINKS.map(([label, href]) => <Link key={href} href={href} className="underline decoration-[#ad459e] decoration-2 underline-offset-4">{label}</Link>)}
        </nav>
      </div>
    </section>
  );
}