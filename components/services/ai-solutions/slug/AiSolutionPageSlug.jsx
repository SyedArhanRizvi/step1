import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S6 from "../../website-development/sections/S6";
import AiSeoContent from "../AiSeoContent";
import { getAiSeoBySlug } from "@/data/ai-seo-content";
import { AI_SERVICES, SERVICE_BY_SLUG } from "@/lib/enquiry-services";

function AiSolutionPageSlug({ data }) {
  const { section1, section2 } = data;
  const seo = getAiSeoBySlug(data.slug);

  return (
    <>
      <S1 {...section1}></S1>
      <S2 {...section2}></S2>
      <AiSeoContent seo={seo} />
      <div className="-mt-20 border-t border-[#d3d3d372]">
        <S6 servicesOptions={AI_SERVICES} defaultService={SERVICE_BY_SLUG[data.slug] || ""} source={`ai-solutions/${data.slug}`} selectPlaceholder="Select an AI service" />
      </div>
    </>
  );
}

export default AiSolutionPageSlug;
