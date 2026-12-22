import React from "react";
import S1 from "./sections/S1";
import S2 from "@/components/home/sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S6 from "./sections/S6";
import S5 from "./sections/S5";
import S7 from "./sections/S7";
import S8 from "./sections/S8";
import S9 from "./sections/S9";
import S10 from "./sections/S10";
import { WEBSITE_DEVELOPMENT_FAQS } from "@/data/website-development-faq";
import SeoIntro from "./sections/SeoIntro";

function WebsitePage() {
  return (
    <>
      <S1></S1>
      <SeoIntro slug="hub" />
      
      <S3></S3>
      <S5></S5>
      <S4></S4>
      <div className="background-color2  pt-16 sm:pt-20 lg:pt-24"><S6></S6></div>
       <S2></S2>
      <S7></S7>
      <S8></S8>
    
      <S9></S9>
       
      <S10 faqs={WEBSITE_DEVELOPMENT_FAQS}></S10>
    </>
  );
}

export default WebsitePage;
