import S6 from "@/components/services/website-development/sections/S6";
import { CREATIVE_SERVICES } from "@/lib/enquiry-services";
import React from "react";

function S7() {
  return <div className="background-color2 pt-16 sm:pt-20 lg:pt-24"> <S6 servicesOptions={CREATIVE_SERVICES} source="creative-services" selectPlaceholder="Select a creative service" /></div>;
}

export default S7;
