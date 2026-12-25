import Link from "next/link";

const WEB = "/website-devlopment";
const img = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=700`;

const SERVICES = [
  [
    "Website Development",
    WEB,
    "1460925895917-afdab827c52f",
    "Fast, mobile-first business websites and landing pages in Greater Noida and Delhi NCR, built to turn visitors into calls and WhatsApp enquiries.",
    [
      ["Business Website", `${WEB}/business-website`],
      ["E-Commerce", `${WEB}/ecommerce-website`],
      ["SaaS Platforms", `${WEB}/saas-platforms`],
    ],
    "/website-development/service/seo-friendly-website-development.jpg",
  ],
  [
    "Digital Marketing",
    "/digital-marketing",
    "1551836022-d5d88e9218df",
    "SEO services, Google Ads management and Meta Ads campaigns for lead generation - planned, tracked and reported around real enquiries.",
    [
      ["SEO", "/digital-marketing/seo-services"],
      ["Google Ads", "/digital-marketing/google-ads-services"],
      ["Meta Ads", "/digital-marketing/meta-ads-agency"],
    ],
    "/digital-marketing/Creative Workspace Marketing Dashboard-1.jpg"
  ],
  [
    "App Development",
    "/app-development",
    "1512941937669-90a1b58e7e9c",
    "Android and iOS app development for businesses that need bookings, orders or customer accounts on mobile.",
    [
      ["Android", "/app-development/android-apps"],
      ["iOS", "/app-development/ios-apps"],
      ["Cross Platform", "/app-development/cross-platform-apps"],
    ],
    "/app-development/Neon App Strategy Roadmap.jpg"
  ],
  [
    "AI Solutions",
    "/ai-solutions",
    "1677442136019-21780efad99a",
    "AI chatbots and automation that answer common questions, capture enquiries and reduce manual follow-up work.",
    [
      ["AI Agents", "/ai-solutions/ai-agents"],
      ["RAG", "/ai-solutions/rag-development"],
      ["AI Automation", "/ai-solutions/ai-automation"],
    ],
    "/ai-solutions/Futuristic AI Automation Growth Workspace.png"
  ],
  [
    "Custom Web & SaaS Systems",
    `${WEB}/custom-web-applications`,
    "1555066931-4365d14bab8c",
    "Custom web applications, dashboards and CRM tools built around how your business actually works.",
    [
      ["Custom Web Apps", `${WEB}/custom-web-applications`],
      ["SaaS Platforms", `${WEB}/saas-platforms`],
    ],
    "/website-development/saas-development/Collaborative SaaS Product Roadmap Meeting.png"
  ],
  [
    "Creative Services",
    "/creative-services",
    "1600132806370-bf17e65e942f",
    "Memorable branding, logo design, graphic design, print ads, and packaging systems that make your brand unmistakable.",
    [
      ["Branding", "/creative-services#branding-identity"],
      ["Logo Design", "/creative-services#logo-design"],
      ["Packaging", "/creative-services#packaging-design"],
    ],
    "/creative-services/Creative Studio Branding Workspace.jpg"
  ],
];

export default function S4() {
  return (
    <section className="w-full bg-white py-16 text-[#011120] lg:py-24">
      <div className="mx-auto w-full mp-container">
        <div className="reveal max-w-3xl">
          <h2>
            Digital marketing and website services for{" "}
            <em className="serif-accent theme-gradient-text">
              every growth stage of your business
            </em>
          </h2>
          <p className="mt-4 text-[#495464]">
            From custom web and app engineering to performance marketing and AI
            solutions, we build every digital touchpoint to drive measurable
            growth.
          </p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([title, href, photo, text, links, img_src]) => (
            <article key={title} className="reveal group">
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[4/3] overflow-hidden rounded-3xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img_src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full! w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </Link>
              <h3 className="mt-5">
                <Link href={href} className="hover:text-[#ad459e]">
                  {title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-[#495464]">{text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {links.map(([label, to]) => (
                  <Link
                    key={to}
                    href={to}
                    className="rounded-full border border-[#011120]/15 px-3 py-1 text-xs transition hover:border-[#ad459e] hover:text-[#ad459e]"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
