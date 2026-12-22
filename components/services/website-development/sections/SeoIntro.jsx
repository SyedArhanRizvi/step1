import Link from "next/link";

// Keyword intro + internal links for the website development hub and inner
// service pages. Founder-led, Greater Noida / Delhi NCR, serving India;
// websites are built to support calls, WhatsApp chats and enquiries.
const CONTENT = {
  hub: {
    heading: "Website development services in Greater Noida, Delhi NCR",
    intro: [
      "Marketing Potter is a founder-led digital tech agency in Greater Noida, Delhi NCR, serving businesses across India online and by appointment. As a website development company in Greater Noida, we build mobile-first, SEO-friendly websites that support your marketing: clear service pages, click-to-call and WhatsApp buttons, and enquiry forms that make it easy for visitors to contact you.",
      "Whether you need a business website, an online store, a campaign landing page or custom software, the scope, timeline and quote are agreed around your requirements before development begins — no guaranteed rankings or enquiry numbers, just a sound technical and content foundation.",
    ],
    points: [
      ["Built for enquiries, not just looks", "Service pages, calls to action and contact options are planned around how your customers actually enquire — by call, WhatsApp or form."],
      ["SEO foundations from day one", "One clear heading structure, descriptive titles and metadata, internal links and fast, responsive layouts help search engines understand your pages."],
      ["Honest, scoped quotes", "Website development cost depends on pages, design, integrations and content. Share your requirements and we will scope it before quoting."],
    ],
    links: [
      ["/website-devlopment/business-website", "Business website development"],
      ["/website-devlopment/ecommerce-website", "Ecommerce website development"],
      ["/website-devlopment/landing-pages", "Landing page design services"],
      ["/website-devlopment/custom-web-applications", "Custom web applications"],
      ["/digital-marketing/seo-services", "SEO services"],
    ],
  },
  "business-website": {
    heading: "Business website development in Greater Noida that supports enquiries",
    intro: [
      "A professional business website should answer three questions quickly: what you do, who you serve, and how to contact you. Marketing Potter builds business websites for companies in Greater Noida, Noida and across Delhi NCR and India, with clear service pages, WhatsApp and click-to-call options, and enquiry forms.",
      "Because we enter through marketing first, your website is planned alongside SEO, Google Ads and Meta Ads, so visitors from search and campaigns land on pages that explain your offer and make the next step obvious.",
    ],
    points: [
      ["Pages your customers look for", "Home, about, individual service pages and contact — structured around your services and the searches your customers make."],
      ["Mobile-first and search-ready", "Responsive layouts, descriptive headings and metadata, and internal linking give your business website a clean SEO foundation."],
      ["Easy to update and grow", "Editing access, content help and support are agreed during planning, so the site can grow with your business."],
    ],
    links: [
      ["/website-devlopment/landing-pages", "Landing pages for ads"],
      ["/website-devlopment/portfolio-website", "Portfolio websites"],
      ["/digital-marketing/seo-services", "SEO services"],
      ["/digital-marketing/lead-generation", "Lead generation"],
    ],
  },
  "portfolio-website": {
    heading: "Portfolio website design and development in Delhi NCR",
    intro: [
      "Your portfolio website is often the first impression a client or employer checks. Marketing Potter designs portfolio websites for freelancers, consultants and creative professionals in Delhi NCR and across India, presenting your projects, skills and experience in one place you control.",
      "Project galleries and case studies explain not just what you made, but your role and approach — with clear contact and WhatsApp options so interested visitors can enquire without friction.",
    ],
    points: [
      ["Show your strongest work", "Selected projects with useful descriptions help visitors judge your expertise quickly, on mobile and desktop."],
      ["Found for your name and skills", "Descriptive titles, headings and project pages support searches for your name, role and services."],
      ["Update it yourself", "Where agreed, an editing interface lets you add projects and articles without editing code."],
    ],
    links: [
      ["/website-devlopment/business-website", "Business websites"],
      ["/website-devlopment/landing-pages", "Landing pages"],
      ["/our-work", "Our work"],
    ],
  },
  "ecommerce-website": {
    heading: "Ecommerce website development in Delhi NCR and India",
    intro: [
      "Selling online in India means UPI and card payments, cash on delivery where suitable, shipping and returns, and product pages customers can find on Google. Marketing Potter builds ecommerce websites for businesses in Greater Noida, Delhi NCR and across India — on Shopify, Magento or custom development, chosen around your catalogue and operations.",
      "Ecommerce website development cost in India depends on platform, catalogue size, design and integrations, plus recurring plan, app and payment-gateway fees. We scope the full picture before quoting, and can connect your store with Google Ads and Meta Ads.",
    ],
    points: [
      ["A store customers can shop on mobile", "Product categories, search and filters, cart and checkout designed for phones first."],
      ["Payments, shipping and orders", "Payment gateways, shipping configuration, inventory and order management set up around your process."],
      ["Product SEO foundations", "Useful product and category content, metadata, internal links and structured data help search engines understand your catalogue."],
    ],
    links: [
      ["/website-devlopment/business-website", "Business websites"],
      ["/digital-marketing/google-ads-services", "Google Ads services"],
      ["/digital-marketing/meta-ads-agency", "Meta Ads agency"],
      ["/digital-marketing/seo-services", "SEO services"],
    ],
  },
  "landing-pages": {
    heading: "Landing page design services for Google Ads and Meta Ads",
    intro: [
      "Sending paid clicks to a general homepage wastes budget: visitors have to hunt for the offer they clicked on. Our landing page design services in Delhi NCR build one focused page per campaign — matching your ad's promise, explaining the offer, and asking for one action: a call, a WhatsApp chat or an enquiry form.",
      "Pages are mobile-first and fast, with conversion tracking for Google Ads and Meta Pixel set up where scoped, so you can see which campaigns produce enquiries — not just clicks.",
    ],
    points: [
      ["Ad-to-page message match", "Headline, offer and call to action repeat what your Google Ads or Meta Ads promised."],
      ["Tracked enquiries", "Form, call and WhatsApp actions can be measured in your ad accounts and analytics."],
      ["Honest expectations", "A landing page supports enquiries; results still depend on your offer, targeting, pricing and budget. No lead numbers are guaranteed."],
    ],
    links: [
      ["/digital-marketing/google-ads-services", "Google Ads services"],
      ["/digital-marketing/meta-ads-agency", "Meta Ads agency"],
      ["/digital-marketing/lead-generation", "Lead generation"],
      ["/website-devlopment/business-website", "Business websites"],
    ],
  },
  "custom-web-applications": {
    heading: "Custom web application development in Delhi NCR",
    intro: [
      "When spreadsheets and ready-made tools stop fitting your process, custom web application development builds software around how your business actually works. Marketing Potter, based in Greater Noida, Delhi NCR, develops dashboards, customer portals, booking systems and internal tools for businesses across India.",
      "Every application is scoped first — users, roles, data, integrations and security — so cost and timeline are based on defined requirements, with ownership and handover agreed before development begins.",
    ],
    points: [
      ["Dashboards and portals", "Role-based access, reports and workflows that replace manual copy-paste between tools."],
      ["API integrations", "Connect CRMs, payment gateways and other systems through supported APIs and webhooks."],
      ["Built to maintain and grow", "Architecture, testing, backups and support are planned for the application's expected workload."],
    ],
    links: [
      ["/website-devlopment/saas-platforms", "SaaS platform development"],
      ["/website-devlopment/business-website", "Business websites"],
      ["/ai-solutions", "AI solutions"],
    ],
  },
  "saas-platforms": {
    heading: "SaaS development company in Delhi NCR, serving India",
    intro: [
      "Turning a software idea into a product people pay for needs more than screens: user accounts, workspaces, subscription billing, admin tools and data isolation between customers. As a SaaS development company in Delhi NCR, Marketing Potter builds SaaS MVPs and multi-tenant B2B platforms for founders and businesses across India.",
      "SaaS development cost in India depends on features, user roles, integrations and infrastructure. We help prioritise the essential first version, then scope phases honestly so you validate with real users before building everything.",
    ],
    points: [
      ["MVP first, then grow", "Core workflow, authentication, dashboard and one billing path — the smallest useful product."],
      ["Multi-tenant foundations", "Organisation workspaces, roles and permissions designed so customer data stays separated."],
      ["Subscriptions and integrations", "Recurring billing, payment gateways and third-party APIs integrated where your product needs them."],
    ],
    links: [
      ["/website-devlopment/custom-web-applications", "Custom web applications"],
      ["/website-devlopment/landing-pages", "Landing pages for launch"],
      ["/ai-solutions", "AI solutions"],
    ],
  },
};

export default function SeoIntro({ slug = "hub" }) {
  const content = CONTENT[slug] || CONTENT.hub;
  return (
    <section className="relative w-full background-color2 theme-text-dark font-inter-tight py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1000px]">
        <h2 className="mp-h2 font-semibold tracking-tight mb-6">{content.heading}</h2>
        {content.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="mp-body theme-text-muted mb-5">
            {paragraph}
          </p>
        ))}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          {content.points.map(([title, text]) => (
            <div key={title}>
              <h3 className="mp-h3 font-semibold tracking-tight mb-2">{title}</h3>
              <p className="mp-body theme-text-muted">{text}</p>
            </div>
          ))}
        </div>
        <p className="mp-body theme-text-muted mt-10">
          Explore{" "}
          {content.links.map(([href, label], index) => (
            <span key={href}>
              {index > 0 && (index === content.links.length - 1 ? " and " : ", ")}
              <Link href={href} className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
                {label}
              </Link>
            </span>
          ))}
          , or{" "}
          <Link href="/contact-us" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            contact Marketing Potter
          </Link>{" "}
          on WhatsApp at{" "}
          <a href="https://wa.me/917668362967" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            +91 76683 62967
          </a>{" "}
          or email{" "}
          <a href="mailto:contact.marketingpotter@gmail.com" className="font-semibold underline decoration-[#ad459e] decoration-2 underline-offset-4">
            contact.marketingpotter@gmail.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
