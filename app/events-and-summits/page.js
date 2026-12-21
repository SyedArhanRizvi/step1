import Link from "next/link";

export const metadata = {
  title: 'Events & Summits | Marketing Potter',
  description: 'Marketing Potter events, summits and community sessions in Greater Noida, Delhi NCR. No upcoming events are currently announced.',
};

const CARDS = [
  { title: 'Book an online consultation', description: 'Tell us about your business and we will review your website, ads and enquiry flow with you, online or by appointment in Greater Noida.', href: '/contact-us', linkText: 'Contact us' },
  { title: 'Read our guides', description: 'Practical notes on SEO, Google Ads, Meta Ads and landing pages for Indian businesses that want calls and WhatsApp enquiries.', href: '/tech-guides', linkText: 'Explore guides' },
  { title: 'Invite us to speak or collaborate', description: 'Running a business meetup, college session or community event in Delhi NCR? Invite us to talk about lead generation for local businesses.', href: '/contact-us', linkText: 'Send an invitation' },
];

export default function Page() {
  return (
    <main className="background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1280px]">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
          Marketing Potter · Greater Noida, Delhi NCR
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
          Events & summits
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed theme-text-muted max-w-3xl">
          We are a new, founder-led studio, so we would rather be honest than invent a calendar: no Marketing Potter events are currently announced. As we grow, this page will list workshops, meetups and summits we host or attend in Delhi NCR and online. Until then, the fastest way to meet us is a short online consultation about your enquiries.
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
            Talk to us about your enquiries
          </Link>
        </div>
      </div>
    </main>
  );
}
