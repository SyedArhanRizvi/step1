"use client";
import S6 from "@/components/services/website-development/sections/S6";
import { SOFTWARE_SERVICES } from "@/lib/enquiry-services";
import React from "react";

function S5() {
  return <S6 servicesOptions={SOFTWARE_SERVICES} source="custom-software" selectPlaceholder="Select a software service" />;
}

export default S5;
