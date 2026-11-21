import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S6 from "@/components/services/website-development/sections/S6";
import S7 from "./sections/S7";
import S8 from "./sections/S8";
import S9 from "./sections/S9";
import PPC from "./sections/PPC";
import Meta from "./sections/Meta";

function DMSlugPage({ data, slug }) {
  const { section1, section2, section3, section4, section8 } = data;

  return (
    <>
      <S1 serviceData={section1}></S1>
      <S2 introData={section2}></S2>
      <S3 serviceImpactData={section3}></S3>
      {slug === "google-ads-services" ? (
        <PPC />
      ) : (
        <S4 teamImpactData={section4}></S4>
      )}
      {(slug === "google-ads-services") && <S5></S5>}

      {(slug === "meta-ads-agency") && <Meta />}
      <S6></S6>
      <S8 faqData={section8}></S8>
      <S9></S9>
    </>
  );
}

export default DMSlugPage;
