import Link from "next/link";
import { FiHome, FiActivity, FiTrendingUp, FiZap, FiShoppingCart, FiMapPin, FiArrowUpRight, FiStar } from "react-icons/fi";

const SEO = ["SEO", "/digital-marketing/seo-services"];
const WEB = ["Website Development", "/website-devlopment"];

const item = (title, tagline, Icon, focus, links, file, description, alt, imageTitle) => ({
  title, tagline, Icon, focus, links, image: `/home/fields/${file}.jpg`, description, alt, imageTitle: `${imageTitle} | Marketing Potter`,
});

const industries = [
  item("Real Estate", "Attract genuine buyers and high-value investors", FiHome, "High-Intent Buyer Acquisition", [SEO, WEB], "Real-Estate-Digital-Marketing-Desk",
    "Real estate businesses need more than property listings to generate consistent enquiries. Our <strong>real estate SEO</strong> and web development strategies help builders, property developers, brokers, and agencies rank higher in local search and attract genuine buyers through local SEO and conversion-focused websites, not just website traffic.",
    "Real estate digital marketing workspace illustrating SEO and website strategies for property developers and real estate agencies in Delhi NCR.", "Real Estate SEO & Digital Marketing in Delhi NCR"),
  item("Healthcare", "Build trust and attract the right patients", FiActivity, "Qualified Patient Enquiries", [SEO, WEB], "Modern-Healthcare-Desk-with-Digital-Booking%20Tools",
    "Patients research extensively before choosing a provider, making visibility and credibility critical. Our <strong>healthcare SEO</strong> and website development help clinics, hospitals, and practitioners rank for relevant local searches while building a fast, trustworthy website that converts visitors into booked appointments.",
    "Healthcare workspace with digital booking tools representing clinic website development, healthcare SEO, and online patient appointments.", "Healthcare SEO & Clinic Website Development"),
  item("Finance & Insurance", "Earn trust and convert high-value leads", FiTrendingUp, "Qualified Consultation Requests", [SEO, WEB], "Trusted-Finance-Marketing-Workspace",
    "Financial and insurance services face intense competition for search visibility and require strong credibility signals to convert visitors. Our <strong>finance SEO</strong> and website development solutions help NBFCs, insurance advisors, and financial consultants rank for commercial-intent searches while building websites that reflect trust, compliance, and clarity, turning enquiries into consultations.",
    "Finance marketing workspace representing SEO and website development for financial consultants, insurance advisors, and finance businesses.", "Finance & Insurance SEO and Website Development"),
  item("Startups", "Build visibility from day one", FiZap, "Organic Traffic Growth & CAC Reduction", [SEO, WEB], "Build-Launch-Grow-Startup-Growth-Dashboard",
    "Startups need to establish search presence fast, without the budget for long-term brand-building alone. Our <strong>startup SEO</strong> and web development services help early-stage businesses launch fast, SEO-ready websites and build organic visibility that compounds, so growth doesn't depend entirely on paid acquisition.",
    "Startup growth dashboard representing digital product development, startup SEO, and scalable online business growth.", "Startup SEO & Website Development for Growing Businesses"),
  item("E-Commerce", "Turn browsers into repeat buyers", FiShoppingCart, "Conversion Rate & Repeat Purchases", [SEO, ["E-Commerce Website", "/website-devlopment/ecommerce-website"]], "Modern-E-commerce-Growth-Showcase",
    "E-commerce brands lose sales to slow websites and poor product visibility, not just competition. Our <strong>e-commerce SEO</strong> and website development services improve product page rankings, site speed, and checkout experience, helping you convert search traffic into actual orders, not abandoned carts.",
    "E-commerce growth showcase representing online store development, product visibility, e-commerce SEO, and online sales growth.", "E-commerce SEO & Online Store Development"),
  item("Local Businesses", "Win customers searching nearby, right now", FiMapPin, "Local Search Visibility & Footfall", [SEO, ["Lead Generation", "/digital-marketing/lead-generation"]], "Local-SEO-Cafe-Visibility-Boost",
    "Local businesses depend on being visible the exact moment someone nearby is searching. Our local SEO and Google Business Profile optimization help shops, service providers, and local brands rank in map results and local search, turning nearby searches into walk-ins, calls, and bookings.",
    "Cafe local SEO and digital visibility concept illustrating Google Business Profile optimization and attracting nearby customers.", "Local SEO & Google Business Profile Optimization"),
];

export default function FieldsWeServe() {
  return (
    // overflow-x-clip (not hidden) so position: sticky keeps working
    <section className="w-full overflow-x-clip background-color2 theme-text-dark py-14 lg:py-24">
      <div className="mx-auto mb-10 w-full mp-container text-center lg:mb-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#011120]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
          <FiStar className="h-3.5 w-3.5 theme-text-primary" /> Fields we serve
        </p>
        <h2 className="mx-auto mt-5 max-w-4xl">
          Industries our digital marketing agency <span className="font-instrument-serif theme-text-primary">Marketing Potter</span> helps grow
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-[#495464]">
          From ranking higher on Google to building websites that convert, we provide industry-focused <strong>SEO, web development,</strong> AI, and digital marketing solutions designed around the unique needs of each business.
        </p>
      </div>

      {/* Phone: 1 column. Tablet: 2 columns. Desktop: stacked wide cards. */}
      <div className="mx-auto grid w-full mp-container grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:flex-col lg:gap-10">
        {industries.map(({ title, tagline, Icon, focus, links, image, description, alt, imageTitle }, i) => (
          <article key={title} style={{ "--top": `${88 + i * 12}px` }} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#011120]/10 bg-white shadow-[0_-8px_30px_-12px_rgba(1,17,32,0.18)] lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 lg:p-5 xl:gap-12 xl:p-6 [@media(min-width:1024px)_and_(min-height:680px)]:sticky [@media(min-width:1024px)_and_(min-height:680px)]:top-(--top)">
            {/* Natural image ratio, so nothing is cut */}
            <div className={`overflow-hidden lg:rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={alt} title={imageTitle} loading="lazy" decoding="async" className="block h-auto w-full" />
            </div>
            <div className="flex flex-1 flex-col p-5 lg:p-2">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider theme-text-primary">
                <Icon className="h-4 w-4 shrink-0" /> {focus}
              </p>
              <h3 className="mt-3">{title}</h3>
              <p className="mt-1 font-instrument-serif text-lg theme-text-primary">{tagline}</p>
              <p className="mt-3 text-[15px]! leading-relaxed text-[#495464]" dangerouslySetInnerHTML={{ __html: description }} />
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {links.map(([label, href]) => (
                  <Link key={href} href={href} className="inline-flex items-center gap-1.5 rounded-full border border-[#011120]/15 px-4 py-2 text-xs font-semibold transition hover:border-[#ad459e] hover:text-[#ad459e]">
                    {label} <FiArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}