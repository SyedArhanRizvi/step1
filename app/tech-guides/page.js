import Link from "next/link";

export const metadata = {
  title: 'Tech Guides | Marketing Potter',
  description: 'Practical guides on SEO, Google Ads, Meta Ads, landing pages and WhatsApp follow-up for businesses in India that want more enquiries.',
};

const CARDS = [
  { title: 'SEO services guide', description: 'How technical SEO, local search and content work together so nearby customers can find and contact your business.', href: '/digital-marketing/seo-services', linkText: 'Read the SEO guide' },
  { title: 'Google Ads guide', description: 'Search campaigns built around high-intent keywords, call and WhatsApp actions, and conversion tracking you can verify.', href: '/digital-marketing/google-ads-services', linkText: 'Read the Google Ads guide' },
  { title: 'Meta Ads guide', description: 'Facebook and Instagram campaigns with lead forms, WhatsApp destinations and creatives tested against enquiries.', href: '/digital-marketing/meta-ads-agency', linkText: 'Read the Meta Ads guide' },
  { title: 'Landing pages guide', description: 'Fast, mobile-first pages with one clear action, so ad clicks turn into enquiries instead of bouncing.', href: '/website-devlopment/landing-pages', linkText: 'Read the landing page guide' },
  { title: 'Lead generation guide', description: 'How SEO, ads, landing pages and follow-up fit together into one enquiry system for your business.', href: '/digital-marketing/lead-generation', linkText: 'Read the lead generation guide' },
  { title: 'All articles', description: 'Longer reads on digital marketing, websites, apps and AI for businesses in Delhi NCR and across India.', href: '/blogs', linkText: 'Visit the blog' },
];

export default function Page() {
  return (
    <main className="background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1280px]">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
          Marketing Potter · Guides
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
          Guides that help you get enquiries
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed theme-text-muted max-w-3xl">
          Plain-language guides for business owners who want calls, WhatsApp chats and form enquiries — not jargon. Start with the service you are considering, then read the related articles on our blog.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-[#011120]/10 bg-white/70 p-7 shadow-sm flex flex-col"
            >
              <h2 className="text-lg font-bold theme-text-dark mb-3">{card.title}</h2>
              <p className="text-sm sm:text-base leading-relaxed theme-text-muted flex-1">
                {card.description}
              </p>
              <Link
                href={card.href}
                className="mt-5 text-sm font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4"
              >
                {card.linkText} →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact-us"
            className="theme-gradient-btn inline-block rounded-full px-7 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Ask us a question
          </Link>
        </div>
      </div>
    </main>
  );
}
