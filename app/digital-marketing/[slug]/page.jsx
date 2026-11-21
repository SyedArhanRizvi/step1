import DMSlugPage from "@/components/digital-marketing/slug/DMSlugPage";
import digitalMarketingServices from "@/services/digitalMarketing";
import { notFound } from "next/navigation";

async function Page({ params }) {
  const { slug } = await params;

  const pageData = digitalMarketingServices.filter(
    (ob) => ob.slug === slug
  );

  const data = pageData[0];

  if (!data) {
    notFound();
  }

  return <DMSlugPage data={data} slug={slug} />;
}

export default Page;