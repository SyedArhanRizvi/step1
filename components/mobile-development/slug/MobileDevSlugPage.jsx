"use client";
import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S7 from "./sections/S7";
import RelatedServices from "./sections/RelatedServices";
import mobileDevelopmentServices from "@/services/mobileDevelopment";
import { mobileAppInnerServiceMeta } from "@/data/mobile-app-dev-meta";
import EnquiryForm from "@/components/services/website-development/sections/S6";
import { MOBILE_SERVICES, SERVICE_BY_SLUG } from "@/lib/enquiry-services";

function MobileDevSlugPage({ slug }) {
  const data = mobileDevelopmentServices.find((item) => item.slug === slug);
  const pageMeta = mobileAppInnerServiceMeta.find((item) => item.slug === slug);

  if (!data) return null;

  const { section1, section2, section3 } = data;

  return (
    <>
      <S1 serviceData={section1} />
      <S2 serviceData={section2} />
      <S3 serviceData={section3} />
      <RelatedServices currentSlug={slug} />
      <EnquiryForm servicesOptions={MOBILE_SERVICES} defaultService={SERVICE_BY_SLUG[slug] || ""} source={`mobile-app-development/${slug}`} selectPlaceholder="Select an app service" />
      <S7 faqs={pageMeta?.faqs || []} serviceName={pageMeta?.serviceName} />
    </>
  );
}

export default MobileDevSlugPage;
