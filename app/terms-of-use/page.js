export const metadata = {
  title: "Terms of Use | Marketing Potter",
  description:
    "Terms for using the Marketing Potter website and enquiring about SEO, Google Ads, Meta Ads and related services.",
};

export default function TermsOfUsePage() {
  return (
    <main className="background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-3xl space-y-8">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
            Marketing Potter · Greater Noida, Delhi NCR
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Terms of Use
          </h1>
          <p className="mt-4 theme-text-muted">Last updated: 21 December 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">About this website</h2>
          <p className="leading-relaxed theme-text-muted">
            This website describes services offered by Marketing Potter, a
            founder-led digital marketing studio based in Greater Noida, Delhi
            NCR. Specialist freelancers may be engaged for parts of a project
            where needed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">No guaranteed results</h2>
          <p className="leading-relaxed theme-text-muted">
            SEO, Google Ads and Meta Ads results depend on your market,
            competition, budget, offer, website and follow-up process. We do
            not guarantee specific rankings, leads, sales or revenue. Any
            timelines, deliverables and fees for paid work will be agreed in
            writing before work begins. Advertising spend payable to Google or
            Meta is separate from our service fees unless a proposal says
            otherwise.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Enquiries and proposals</h2>
          <p className="leading-relaxed theme-text-muted">
            Submitting an enquiry does not create a contract. A contract is
            formed only when scope, price and terms are agreed in writing and
            any required advance payment is received.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Content and acceptable use</h2>
          <p className="leading-relaxed theme-text-muted">
            Website content is provided for general information and may be
            updated without notice. Do not misuse this website, submit false
            enquiries, or attempt to access systems or data you are not
            authorised to use. Our name, logo and original content may not be
            reused commercially without permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="leading-relaxed theme-text-muted">
            Questions about these terms: email{" "}
            <a
              className="underline font-semibold"
              href="mailto:contact.marketingpotter@gmail.com"
            >
              contact.marketingpotter@gmail.com
            </a>{" "}
            or call/WhatsApp{" "}
            <a className="underline font-semibold" href="tel:+917668362967">
              +91 76683 62967
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
