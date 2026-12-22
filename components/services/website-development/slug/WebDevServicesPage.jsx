import React from "react";
import S1 from "./sections/S1";
import S2 from "@/components/home/sections/S2";
import S3 from "../sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S6 from "./sections/S6";
import S7 from "./sections/S8";
import S8 from "./sections/S7";
import S9 from "../sections/S9";
import S10 from "../sections/S10";
import SeoIntro from "../sections/SeoIntro";

function WebDevServicesPage({ data }) {
  const { section1, section3, section4, section5, faq } = data;

  return (
    <>
      <S1 {...section1}></S1>
      <SeoIntro slug={data.slug} />
      {/* <S2></S2>  */}
      <S3 data={section3}></S3>
      <S4 {...section4}></S4>
      <S5 {...section5}></S5>
      <S6></S6>
      <S7></S7>
      <S8 slug={data.slug}></S8>
      <S10 faqs={faq}></S10>
    </>
  );
}

export default WebDevServicesPage;
