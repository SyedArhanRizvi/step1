import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S4 from "./sections/S4";
import S10 from "../../website-development/sections/S10";

function AiSolutionPageSlug({ data }) {
  const { section1, section2, faqs } = data;

  return (
    <>
      <S1 {...section1}></S1>
      <S2 {...section2}></S2>
      <S10 faqs={faqs}></S10>
      <S4></S4>
    </>
  );
}

export default AiSolutionPageSlug;
