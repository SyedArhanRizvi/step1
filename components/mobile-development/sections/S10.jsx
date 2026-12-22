"use client";
import S6 from "@/components/services/website-development/sections/S6";
import { MOBILE_SERVICES } from "@/lib/enquiry-services";
import React from "react";

function S10() {
  return <S6 servicesOptions={MOBILE_SERVICES} source="mobile-app-development" selectPlaceholder="Select an app service" />;
}

export default S10;
