import { notFound } from "next/navigation";
import MobileDevSlugPage from "@/components/mobile-development/slug/MobileDevSlugPage";
import { mobileAppInnerServiceMeta } from "@/data/mobile-app-dev-meta";

export default async function Page({ params }) {
  const { slug } = await params;
  const exists = mobileAppInnerServiceMeta.some((item) => item.slug === slug);

  if (!exists) {
    notFound();
  }

  // Pass only the slug: the service data contains icon components,
  // which cannot cross the server/client boundary as props.
  return <MobileDevSlugPage slug={slug} />;
}
