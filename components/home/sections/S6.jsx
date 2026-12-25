const stats = [
  {
    id: "01",
    title: "Top 10",
    subtitle: "Search Rankings",
    description:
      "We target high-value, high-volume keywords and optimize your website, blogs, articles, and other content to improve your visibility and compete for top search rankings.",
  },
  {
    id: "02",
    title: "Qualified",
    subtitle: "Organic Leads",
    description:
      "We don't just bring traffic to your business. We focus on attracting the right audience and turning organic visibility into qualified leads with real business potential.",
  },
  {
    id: "03",
    title: "24/7",
    subtitle: "Digital Presence",
    description:
      "Your business stays visible beyond working hours. We strengthen your presence across search engines, social media, and digital platforms so your audience can find and connect with you anytime, anywhere.",
  },
  {
    id: "04",
    title: "Long-Term",
    subtitle: "Platform Growth",
    description:
      "Your investment should keep creating value over time. We continuously maintain, optimize, and upgrade your digital platforms to keep them relevant, high-performing, and ready to scale with your business.",
  },
];

export default function S6() {
  return (
    <section className="w-full bg-[#F7F9F2] py-14 theme-text-dark sm:py-20 lg:py-28">
      <div className="mx-auto flex w-full mp-container flex-col items-center gap-10 sm:gap-14">
        <div className="flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] theme-text-primary">
            SUCCESS IN NUMBERS
          </span>
          <h2 className="theme-text-dark">
            Transparent pricing, measured by{" "}
            <em className="font-instrument-serif theme-text-primary sm:block">cost per enquiry</em>
          </h2>
        </div>

        {/* 1 column on phones, 2 x 2 on tablets, wider two-column layout on desktop */}
        <div className="grid w-full grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 md:gap-y-10 lg:gap-x-20 lg:gap-y-12">
          {stats.map((stat) => (
            <div key={stat.id} className="flex min-w-0 flex-col items-center gap-2 border-b pb-6 text-center theme-border-accent lg:flex-row-reverse lg:items-baseline lg:justify-between lg:gap-8 lg:pb-10 lg:text-left">
              <div className="font-instrument-serif whitespace-nowrap text-5xl leading-none sm:text-6xl md:text-7xl lg:text-[6.5rem]">
                {stat.id}
              </div>
              <div className="min-w-0 lg:max-w-sm">
                <h3 className="text-lg! uppercase leading-snug theme-text-dark sm:text-lg! lg:text-xl!">
                  {stat.title}{" "}
                  <span className="block font-normal theme-text-muted lg:inline">{stat.subtitle}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed theme-text-muted md:text-[15px] lg:text-base">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}