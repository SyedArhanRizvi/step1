import Link from "next/link";

export const metadata = {
  title: 'Customer Stories | Marketing Potter',
  description: 'Customer stories from Marketing Potter will be published here with client permission, real numbers and the work behind them.',
};

const CARDS = [
  { title: 'See what we offer', description: 'SEO, Google Ads and Meta Ads planned around calls, WhatsApp chats and form enquiries, supported by landing pages and tracking.', href: '/digital-marketing', linkText: 'Explore digital marketing' },
  { title: 'How working with us looks', description: 'Founder-led communication, specialist freelancers when a project needs them, and reporting on enquiries rather than vanity metrics.', href: '/about-us', linkText: 'About Marketing Potter' },
  { title: 'Become an early client story', description: 'Early clients get direct founder attention and clear, honest reporting. Tell us what enquiries your business needs.', href: '/pricing', linkText: 'See pricing' },
];

export default function Page() {
  return (
    <main className="background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1280px]">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
          Marketing Potter · Greater Noida, Delhi NCR
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
          Customer stories, told honestly
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed theme-text-muted max-w-3xl">
          Marketing Potter is new, and we removed every unverified testimonial and result claim from this website. As our first clients complete work with us, their stories will appear here — with their permission, the actual service delivered, and enquiry numbers we can stand behind. No borrowed logos, no invented ratings.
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
            Start your enquiry
          </Link>
        </div>
      </div>
    </main>
  );
}
