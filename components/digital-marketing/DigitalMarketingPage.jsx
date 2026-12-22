import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S9 from "./sections/S9";
import S6 from "../services/website-development/sections/S6";
import { DIGITAL_SERVICES } from "@/lib/enquiry-services";
import S8 from "./sections/S8";
import CampaignServices from "./sections/CampaignServices";
import SeoContent from "./SeoContent";
import { DIGITAL_MARKETING_FAQS } from "@/data/digital-marketing-hub";

function DigitalMarketingPage() {
  return (
    <>
      <S1></S1>
      <S2></S2>
      <S3></S3>
      <S4></S4>
      <CampaignServices />
      <S5></S5>
      <div className="">
        <S6 servicesOptions={DIGITAL_SERVICES} source="digital-marketing" selectPlaceholder="Select a marketing service"></S6>
      </div>
      <SeoContent />
      <S8
        faqs={DIGITAL_MARKETING_FAQS}
        para="Honest answers on cost, timelines, account ownership and how we measure calls, WhatsApp chats and enquiries."
      ></S8>
      <S9></S9>
    </>
  );
}

export default DigitalMarketingPage;
