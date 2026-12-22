import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S6 from "@/components/services/website-development/sections/S6";
import S8 from "./sections/S8";
import SeoContent from "./SeoContent";
import PPC from "./sections/PPC";
import Meta from "./sections/Meta";
import { digitalMarketingInnerMeta } from "@/data/digital-marketing-inner-services-meta";
import { DIGITAL_SERVICES, SERVICE_BY_SLUG } from "@/lib/enquiry-services";

function DMSlugPage({ data, slug }) {
  const { section1, section2, section3, section4, section8 } = data;
  // FAQs + SEO content come from the meta data file: the same faqs array
  // feeds the FAQPage schema in app/digital-marketing/[slug]/layout.js,
  // so visible FAQs and schema can never drift apart.
  const meta = digitalMarketingInnerMeta.find((service) => service.slug === slug);
  const faqData = { ...section8, faqs: meta?.faqs ?? section8?.faqs ?? [] };

  return (
    <>
      <S1 serviceData={section1}></S1>
      <S2 introData={section2}></S2>
      <S3 serviceImpactData={section3}></S3>
      {slug === "google-ads-services" ? (
        <PPC />
      ) : (
        <S4 teamImpactData={section4}></S4>
      )}

      {(slug === "meta-ads-agency") && <Meta />}
      <S6 servicesOptions={DIGITAL_SERVICES} defaultService={SERVICE_BY_SLUG[slug] || ""} source={`digital-marketing/${slug}`} selectPlaceholder="Select a marketing service"></S6>
      <SeoContent content={meta?.seoContent} />
      <S8 faqData={faqData}></S8>
    </>
  );
}

export default DMSlugPage;
