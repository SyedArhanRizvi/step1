import S6 from "@/components/services/website-development/sections/S6";
import { SOFTWARE_SERVICES, SERVICE_BY_SLUG } from "@/lib/enquiry-services";
import React from "react";

function S7({ slug }) {
  return <div className="background-color2 pt-16 sm:pt-20 lg:pt-24"><S6 servicesOptions={SOFTWARE_SERVICES} defaultService={SERVICE_BY_SLUG[slug] || ""} source={slug ? `custom-software/${slug}` : "custom-software"} selectPlaceholder="Select a software service" /></div>;
}

export default S7;
