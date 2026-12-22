import Link from "next/link";

const ALL_SERVICES = [
  {
    slug: "android-apps",
    name: "Android App Development",
    href: "/app-development/android-apps",
    description:
      "Custom native Android apps with Kotlin, Jetpack Compose, API integration and Google Play launch support.",
  },
  {
    slug: "ios-apps",
    name: "iOS App Development",
    href: "/app-development/ios-apps",
    description:
      "Custom native iPhone and iPad apps with Swift and SwiftUI, API integration and App Store preparation.",
  },
  {
    slug: "cross-platform-apps",
    name: "Cross-Platform App Development",
    href: "/app-development/cross-platform-apps",
    description:
      "Flutter and React Native apps for iOS and Android from a shared codebase, with testing and store launch support.",
  },
];

export default function RelatedServices({ currentSlug }) {
  const related = ALL_SERVICES.filter((service) => service.slug !== currentSlug);

  return (
    <section className="relative w-full theme-bg-light theme-text-dark py-16 sm:py-20 px-5 sm:px-10 lg:px-16 border-t theme-border-accent">
      <div className="mx-auto w-full max-w-[1366px] space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2 className="mp-h2 font-light tracking-tight">
            Related Mobile App Development Services
          </h2>
          <p className="mp-body theme-text-muted">
            Compare native and cross-platform options, or see all{" "}
            <Link href="/app-development" className="underline underline-offset-4">
              mobile app development services
            </Link>{" "}
            from Marketing Potter in Greater Noida, Delhi NCR. Not sure which route fits
            your product and budget?{" "}
            <Link href="/contact-us" className="underline underline-offset-4">
              Talk to us about your app
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {related.map((service) => (
            <article
              key={service.slug}
              className="rounded-2xl border theme-border-accent bg-white/70 p-6 space-y-2"
            >
              <h3 className="mp-h3 font-semibold tracking-tight">
                <Link href={service.href} className="hover:underline underline-offset-4">
                  {service.name}
                </Link>
              </h3>
              <p className="mp-body theme-text-muted">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
