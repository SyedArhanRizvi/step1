import React from "react";
import AiSeoContent from "../AiSeoContent";
import { AI_HUB_SEO } from "@/data/ai-seo-content";

// Visible SEO content + FAQs (same data as hub metadata/FAQ schema).
function S8() {
  return <AiSeoContent seo={AI_HUB_SEO} faqHeading="AI solutions - frequently asked questions" />;
}

export default S8;
