import React from "react";
import S4 from "../../sections/S4";
import S6 from "../../sections/S6";
import { WEBSITE_SERVICES, SERVICE_BY_SLUG } from "@/lib/enquiry-services";

function S7({ slug }) {
  return (
    <div className="">
      <S6 servicesOptions={WEBSITE_SERVICES} defaultService={SERVICE_BY_SLUG[slug] || ""} source={slug ? `website-development/${slug}` : "website-development"} selectPlaceholder="Select a web service" />
    </div>
  );
}

export default S7;
