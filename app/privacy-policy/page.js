export const metadata = {
  title: "Privacy Policy | Marketing Potter",
  description:
    "How Marketing Potter collects, uses and protects enquiry information submitted through this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="background-color2 theme-text-dark font-inter-tight py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-3xl space-y-8">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
            Marketing Potter · Greater Noida, Delhi NCR
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 theme-text-muted">Last updated: 21 December 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Information we collect</h2>
          <p className="leading-relaxed theme-text-muted">
            When you submit an enquiry form, call or message us on WhatsApp, or
            email us, we may collect your name, phone number, email address,
            business details and the message you send. We do not ask for
            payment card details through this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">How we use it</h2>
          <p className="leading-relaxed theme-text-muted">
            We use enquiry information only to respond to you, understand your
            requirements, prepare a proposal and, if you become a client,
            deliver and support the agreed services. Enquiries submitted
            through our forms are stored in a private Google Sheet accessible
            only to Marketing Potter.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Sharing</h2>
          <p className="leading-relaxed theme-text-muted">
            We do not sell your personal information. We may share relevant
            details with specialist freelancers working on your project, or
            with service providers such as Google (for form storage) and
            Meta/Google advertising platforms if you ask us to run campaigns
            for you. We may disclose information if required by law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Retention and your choices</h2>
          <p className="leading-relaxed theme-text-muted">
            We keep enquiry records only as long as needed for follow-up,
            client work and legal or accounting requirements. You can ask us
            to correct or delete your information, or to stop contacting you,
            at any time.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="leading-relaxed theme-text-muted">
            Marketing Potter, Greater Noida, Delhi NCR, India. Email{" "}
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
