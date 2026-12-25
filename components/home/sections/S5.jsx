import Link from "next/link";

const CARDS = [
  {
    titlePrefix: "Strategic",
    titleSuffix: "Content & SEO",
    desc: "We create strategic, SEO-optimized content tailored to your business, helping search engines understand your brand and connecting your business with the right audience.",
    img: "/home/s5/Content-Strategy-Workspace.jpg",
    alt: "SEO and content strategy services helping businesses improve search visibility and attract qualified organic traffic.",
    title: "Strategic Content & SEO Services | Marketing Potter",
    link: "/digital-marketing/seo-services",
  },
  {
    titlePrefix: "Digital",
    titleSuffix: "Platforms Built for Growth",
    desc: "We build high-performance websites, SaaS platforms, and e-commerce solutions designed around your business goals, customer experience, and long-term growth.",
    img: "/home/s5/Warm-Web-Development-Workspace.jpg",
    alt: "Website, SaaS, and e-commerce development solutions designed for business growth and better customer experiences.",
    title: "Website, SaaS & E-commerce Development | Marketing Potter",
    link: "/website-devlopment",
  },
  {
    titlePrefix: "AI-Powered",
    titleSuffix: "Marketing & Branding",
    desc: "We build distinctive brands and drive qualified leads through SEO, search marketing, social media marketing, and AI-powered digital strategies that help your business reach more customers.",
    img: "/home/s5/AI-Powered-Marketing-Strategy-Workspace.jpg",
    alt: "AI-powered digital marketing and branding combining SEO, search advertising, and social media strategies to generate leads.",
    title: "AI-Powered Marketing & Branding | Marketing Potter",
    link: "/digital-marketing",
  },
];

export default function S5() {
  return (
    <section className="relative w-full overflow-hidden py-16 theme-bg-dark theme-text-light sm:py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[450px] w-[750px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#ad459e]/20 blur-[130px]" />

      <div className="relative mx-auto flex w-full mp-container flex-col gap-10 sm:gap-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] theme-border-accent">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ad459e]" />
            <span className="theme-gradient-text">Pillars of Digital Excellence</span>
          </span>
          <h2 className="theme-text-light">
            Lead generation strategies that{" "}
            <span className="theme-gradient-text">
              <em className="font-instrument-serif pr-1">Transform</em> Your Business
            </span>{" "}
            Into a Brand.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-7">
          {CARDS.map((card) => (
            <article key={card.link} className="group relative mx-auto flex w-full max-w-xl flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-2.5 transition duration-500 hover:-translate-y-1 hover:border-[#ad459e]/60 hover:shadow-[0_24px_50px_-20px_rgba(173,69,158,0.5)] focus-within:border-[#ad459e] md:last:col-span-2 md:last:w-[calc(50%-0.75rem)] lg:last:col-span-1 lg:last:w-full">
              {/* Natural image ratio: nothing is cropped and no blank space is left */}
              <div className="overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={card.img} alt={card.alt} title={card.title} className="block h-auto w-full" />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5 xl:px-4">
                <h3 className="theme-text-light">
                  <span className="theme-gradient-text">{card.titlePrefix}</span>{" "}
                  <em>{card.titleSuffix}</em>
                </h3>
                <p className="mt-3 text-sm leading-relaxed theme-text-muted2">{card.desc}</p>
                <Link href={card.link} title={card.title} className="mt-auto inline-flex self-start pt-5 text-sm font-semibold text-[#fa9756] after:absolute after:inset-0">
                  Learn More <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}