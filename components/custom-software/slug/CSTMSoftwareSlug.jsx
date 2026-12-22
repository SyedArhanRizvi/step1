"use client";
import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S6 from "./sections/S6";
import S7 from "./sections/S7";
import S8 from "./sections/S8";
import S9 from "./sections/S9";
import SeoFaqSection from "../SeoFaqSection";
import { getCustomSoftwareMeta } from "@/data/custom-software-inner-services-meta";
import customSoftwareServices from "@/services/customSoftwares";

function CSTMSoftwareSlug({ slug }) {
  const data = customSoftwareServices.find((obj) => obj.slug === slug);
  const { section1, section2, section3, section4, section6 } = data;
  const meta = getCustomSoftwareMeta(data.slug);

  return (
    <>
      <S1 data={section1}></S1>
      <S2 data={section2}></S2>
      <S3 data={section3}></S3>
      <S4 data={section4}></S4>
      <S5></S5>
      <S6 data={section6}></S6>
      <SeoFaqSection meta={meta} />
      <S7 slug={slug}></S7>
      <S8></S8>
      <S9></S9>
    </>
  );
}

export default CSTMSoftwareSlug;
