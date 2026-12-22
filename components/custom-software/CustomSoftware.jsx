import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S6 from "./sections/S6";
import S8 from "./sections/S8";
import SeoFaqSection from "./SeoFaqSection";
import { customSoftwareHubMeta } from "@/data/custom-software-inner-services-meta";

function CustomSoftware() {
  return (
    <>
      <S1></S1>
      <S2></S2>
      <S3></S3>
      <S4></S4>
      <div className="background-color2 pt-20 lg:pt-32"><S5></S5></div>
      <S6></S6>
      <SeoFaqSection meta={customSoftwareHubMeta} />
      <S8></S8>
    </>
  );
}

export default CustomSoftware;
