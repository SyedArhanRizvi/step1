import React from "react";
import S6 from "../../website-development/sections/S6";
import { AI_SERVICES } from "@/lib/enquiry-services";

function S5() {
  return (
    <div className="pt-16 sm:pt-20 lg:pt-24 background-color2">
      <S6 servicesOptions={AI_SERVICES} source="ai-solutions" selectPlaceholder="Select an AI service" />
    </div>
  );
}

export default S5;
