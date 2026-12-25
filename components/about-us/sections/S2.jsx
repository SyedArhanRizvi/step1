import Link from "next/link";

const INDUSTRIES = ["Real Estate", "Retail & D2C", "Healthcare", "Education", "SaaS & Tech", "B2B Services"];

export default function S2() {
  return (
    <section className="w-full bg-white py-16 text-[#011120] lg:py-24">
      <div className="mx-auto grid w-full mp-container items-center gap-10 lg:grid-cols-2 xl:gap-16">
        <div className="reveal">
          <h2>A lead generation agency for businesses that <em className="serif-accent theme-gradient-text">need customers, not just clicks.</em></h2>
          <p className="mt-6 font-medium">Marketing Potter is a digital marketing agency in Greater Noida helping small businesses, clinics, furniture stores, salons, gyms, real estate firms and service providers across Noida, Greater Noida and Delhi NCR turn online searches into real enquiries.</p>
          <p className="mt-4 text-[#495464]">Most business owners in India do not need more traffic reports - they need the phone to ring. That is why our SEO services, Google Ads management and Meta Ads campaigns are planned around one outcome: qualified enquiries you can follow up on call and WhatsApp. Marketing Potter is led personally by a software engineer, so your landing pages, tracking and follow-up systems are built properly from day one, with SEO experts, paid media specialists, designers and copywriters brought in as freelancers when your project needs them. Every strategy is built for your market, your budget and your city - never copy-pasted from a template.</p>
          <ul aria-label="Industries we help" className="mt-6 flex flex-wrap gap-2">
            {INDUSTRIES.map((name) => <li key={name} className="rounded-full border border-[#011120]/15 px-4 py-1.5 text-sm">{name}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href="/customer-stories" className="theme-gradient-btn rounded-full px-7 py-3.5 text-sm font-semibold transition">Customer Stories</Link>
            <Link href="/blogs" className="text-sm font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">Read Agency Insights &amp; Blogs</Link>
          </div>
        </div>
        <figure className="reveal">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/DigitalMarketingGrowthWorkspace.png" alt="Digital marketing agency in Greater Noida planning SEO and Google Ads campaigns for local businesses" loading="lazy" decoding="async" className="absolute inset-0 h-full! w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-[#495464]">Based in Greater Noida, Delhi NCR. Personally led.</figcaption>
        </figure>
      </div>
    </section>
  );
}