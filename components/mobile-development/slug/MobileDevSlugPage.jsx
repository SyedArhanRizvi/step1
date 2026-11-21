"use client"
import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S7 from "./sections/S7";

function MobileDevSlugPage({ data }) {
  const { section1, section2, section3, section4, section5, section7 } = data;

  return (
    <>
      <S1 serviceData={section1}></S1>
      <S2 serviceData={section2}></S2>
      <S3 serviceData={section3}></S3>
      <S7 faqs={section7}></S7>
    </>
  );
}

export default MobileDevSlugPage;
