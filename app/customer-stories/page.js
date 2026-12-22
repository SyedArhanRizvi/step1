import Link from "next/link";
import CustomerStories from "@/components/customer-stories/CustomerStories";

export const metadata = {
  title: 'Customer Stories | Marketing Potter',
  description: 'Customer stories from Marketing Potter: websites, Google Ads and Meta Ads delivered for KR Furniture, Sophisticate Decor, Comfortify, Dr Azmaa and Top Medical Equipments in Delhi NCR.',
};

export default function Page() {
  return (
    <main className="background-color2 theme-text-dark">
      <div className="mx-auto w-full mp-container py-20 lg:py-28">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] theme-text-muted mb-4">
          Marketing Potter · Greater Noida, Delhi NCR
        </p>
        <h1 className="max-w-3xl">
          Customer stories, told honestly
        </h1>
        <p className="mp-para mt-6 theme-text-muted max-w-3xl">
          These are projects we have completed for clients in Delhi NCR —
          the website built, the campaigns run, and the enquiries each was
          planned around. We describe the work in our own words: no
          invented quotes, ratings or result numbers.
        </p>
        <div className="mt-10">
          <Link
            href="/contact-us"
            className="theme-gradient-btn inline-block rounded-full px-7 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start your enquiry
          </Link>
        </div>
      </div>
      <CustomerStories />
    </main>
  );
}
