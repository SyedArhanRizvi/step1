import React from "react";
import SeoFaqSection from "../SeoFaqSection";
import { customSoftwareHubMeta } from "@/data/custom-software-inner-services-meta";

// Visible FAQ + SEO content for the Custom Software hub.
// (Previously a click-to-open accordion with answers hidden from the DOM
// until interaction; now rendered with details/summary so visible FAQ
// text matches the FAQPage schema from the same data file.)
export default function S7() {
  return <SeoFaqSection meta={customSoftwareHubMeta} />;
}
