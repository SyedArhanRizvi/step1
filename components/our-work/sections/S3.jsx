import Link from "next/link";
import ShowcaseMedia from "./ShowcaseMedia";
import "./showcase.css";

const A = ({ href, children }) => (
  <Link
    href={href}
    className="font-semibold text-[#011120] underline decoration-[#ad459e] decoration-2 underline-offset-4 hover:text-[#ad459e]"
  >
    {children}
  </Link>
);
const SEO = <A href="/digital-marketing/seo-services">SEO</A>;
const GOOGLE = <A href="/digital-marketing/google-ads-services">Google Ads</A>;
const META = <A href="/digital-marketing/meta-ads-agency">Meta Ads</A>;

const PROJECTS = [
  {
    name: "Comfortify",
    tag: "Website Development & Growth, Delhi NCR",
    title: "High-performance web & full-funnel growth for",
    media: "/about/Comfortify Luxury Website Showcase.png",
    text: (
      <>
        For Comfortify, a service-driven furniture brand operating across Delhi
        NCR, we engineered a lightning-fast, conversion-focused website paired
        with end-to-end {SEO}, {GOOGLE}, and {META} campaigns to generate
        consistent local service enquiries.
      </>
    ),
    points: [
      "High-Speed Service Architecture",
      "Local Delhi NCR SEO Dominance",
      "Targeted Google & Meta Ad Funnels",
      "Conversion-Optimized Enquiry Flow",
    ],
    cta: "Start Similar Project",
  },
  {
    name: "Top Medical Equipments",
    tag: "E-Commerce & Catalog Systems, Pan-India",
    title: "Custom equipment catalog & admin engine for",
    media: "/about/Modern Medical Equipment Portfolio Workspace.png",
    text: (
      <>
        Built for a Meerut-based supplier serving clients all across India, this
        e-commerce-style platform showcases hospital beds, medical machinery,
        and commercial gym equipment, complete with dedicated single product
        pages, instant enquiry capture, and a powerful admin dashboard to manage
        products and leads effortlessly.
      </>
    ),
    points: [
      "Full Admin Panel for Product & Enquiry Management",
      "Structured Product Listings & Detailed Single Product Pages",
      "Mobile-Friendly & High-Speed Performance Across Devices",
    ],
    cta: "Request Custom Platform",
  },
  {
    name: "Sophisticate Decor",
    tag: "High-Impact Campaign Pages, Gurugram",
    title: "Interior web & ad funnels for",
    media:
      "/about/Sophisticate Decor Interior Design Showcase.png",
    text: (
      <>
        For Sophisticate Decor in Gurugram, we crafted an editorial
        interior-design showcase paired with high-converting {META} and {GOOGLE}{" "}
        campaigns that turn residential and commercial design searches into
        qualified consultations.
      </>
    ),
    points: [
      "Bespoke interior portfolio experience",
      "Integrated with Meta & Google paid campaigns",
    ],
    cta: "Launch Your Campaign",
  },
  {
    name: "Dr Azmaa",
    tag: "Healthcare Portfolio & Social Media, Noida",
    title: "High-trust medical portfolio & social presence for",
    media:
      "/about/Dr. Aazma Healthcare Website Showcase.png",
    text: (
      <>
        For Dr Azmaa’s clinic in Noida, we built a high-performance,
        patient-friendly portfolio website alongside strategic{" "}
        <A href="/digital-marketing/social-media-marketing">
          Social Media Management
        </A>{" "}
        to strengthen local patient trust, simplify appointment bookings, and
        grow clinic visibility.
      </>
    ),
    points: [
      "Portfolio landing page + social growth",
      "Fast mobile experience & local patient engagement",
    ],
    cta: "Build Your Brand Presence",
  },
];

export default function S3() {
  return (
    <section className="w-full bg-[#F7F9F2] text-[#011120]">
      {PROJECTS.map((p, i) => (
        <div
          key={p.name}
          className={`py-14 sm:py-20 ${i % 2 ? "bg-white" : ""}`}
        >
          <div className="showcase-reveal mx-auto grid w-full mp-container items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-16">
            <div
              className={`min-w-0 lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}
            >
              <p className="text-sm font-semibold text-[#ad459e]">{p.tag}</p>
              <h3 className="mt-3">
                {p.title}{" "}
                <em className="font-instrument-serif theme-gradient-text">
                  {p.name}
                </em>
              </h3>
              <p className="mt-4 text-[#495464]">{p.text}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ad459e]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact-us"
                className="mt-7 inline-block rounded-full border border-[#011120]/20 px-6 py-3 text-sm font-semibold transition hover:border-[#ad459e] hover:text-[#ad459e]"
              >
                {p.cta} →
              </Link>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <ShowcaseMedia src={p.media} alt={`${p.name} website showcase`} />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
